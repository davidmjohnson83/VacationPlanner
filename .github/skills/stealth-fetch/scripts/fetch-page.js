/**
 * fetch-page.js — Universal stealth browser fetch for bot-protected pages
 *
 * Works across a wide range of sites:
 *   - Standard sites (Total Wine, most retail/travel): fast, 200 OK
 *   - Cloudflare-protected (Viator, TripAdvisor): HTTP 403 but page JS renders content
 *   - Heavy SPAs (React/Next.js apps): need networkidle + scroll trigger
 *   - Cookie-wall sites: attempts to dismiss common consent dialogs
 *   - CAPTCHA-gated sites: keeps browser open, prompts user to solve it, then auto-captures
 *
 * Why headless:false?
 *   Cloudflare/DataDome fingerprint the browser's rendering pipeline, not just JS properties.
 *   headless Chromium is detected regardless of other patches. A real visible window is required.
 *
 * Why NOT playwright-extra stealth plugin?
 *   Testing confirmed that stealth's JS injections trigger *additional* detection on
 *   Cloudflare-protected pages (viator.com returns empty body with stealth plugin enabled).
 *   The minimal webdriver patch below is more effective.
 *
 * Install (one-time):
 *   npm install rebrowser-playwright
 *   npx playwright install chrome   (if Chrome binary is not already downloaded)
 *
 * Usage:
 *   node fetch-page.js "https://www.totalwine.com"
 *   node fetch-page.js "https://www.viator.com/..." 8000   (limit to 8000 chars)
 *
 * Programmatic:
 *   const { fetchPage } = require('./.github/skills/stealth-fetch/scripts/fetch-page');
 *   const text = await fetchPage('https://...');
 *   const text = await fetchPage('https://...', { maxChars: 5000, strategy: 'spa' });
 */

const { chromium } = require('rebrowser-playwright');

// ─── CAPTCHA detection signatures ────────────────────────────────────────────

const CAPTCHA_SELECTORS = [
  // Cloudflare Turnstile
  'iframe[src*="challenges.cloudflare.com"]',
  '#cf-turnstile', '.cf-turnstile',
  // reCAPTCHA (Google)
  'iframe[src*="google.com/recaptcha"]',
  '.g-recaptcha', '#recaptcha',
  // hCaptcha
  'iframe[src*="hcaptcha.com"]',
  '.h-captcha',
  // Generic
  'iframe[src*="captcha"]',
  '[class*="captcha"]', '[id*="captcha"]',
];

const CAPTCHA_TEXT_SIGNALS = [
  'verify you are human', 'are you a robot',
  'complete the security check', 'bot check',
  'i am not a robot', 'press & hold',
  'verification required',
];

// ─── 8 stealth patches (injected before any page JS runs) ────────────────────
// Source: github.com/greekr4/playwright-bot-bypass (stealth-template.mjs)

const STEALTH_INIT_SCRIPT = `
  // 1. navigator.webdriver — delete from prototype (stronger than Object.defineProperty)
  delete Object.getPrototypeOf(navigator).webdriver;

  // 2. chrome.runtime (Cloudflare & sannysoft check for this)
  if (!window.chrome) window.chrome = {};
  if (!window.chrome.runtime) {
    window.chrome.runtime = {
      PlatformOs: { MAC: 'mac', WIN: 'win', ANDROID: 'android', CROS: 'cros', LINUX: 'linux', OPENBSD: 'openbsd' },
      PlatformArch: { ARM: 'arm', X86_32: 'x86-32', X86_64: 'x86-64' },
      PlatformNaclArch: { ARM: 'arm', X86_32: 'x86-32', X86_64: 'x86-64' },
      RequestUpdateCheckStatus: { THROTTLED: 'throttled', NO_UPDATE: 'no_update', UPDATE_AVAILABLE: 'update_available' },
      OnInstalledReason: { INSTALL: 'install', UPDATE: 'update', CHROME_UPDATE: 'chrome_update', SHARED_MODULE_UPDATE: 'shared_module_update' },
      OnRestartRequiredReason: { APP_UPDATE: 'app_update', OS_UPDATE: 'os_update', PERIODIC: 'periodic' }
    };
  }

  // 3. navigator.plugins — 3 realistic plugins (Cloudflare Bot Management checks this)
  Object.defineProperty(navigator, 'plugins', {
    get: () => {
      const arr = [
        { name: 'Chrome PDF Plugin', filename: 'internal-pdf-viewer', description: 'Portable Document Format' },
        { name: 'Chrome PDF Viewer', filename: 'mhjfbmdgcfjbbpaeojofohoefgiehjai', description: '' },
        { name: 'Native Client', filename: 'internal-nacl-plugin', description: '' }
      ];
      arr.forEach(p => { try { p.__proto__ = Plugin.prototype; } catch(e) {} });
      try { arr.__proto__ = PluginArray.prototype; } catch(e) {}
      return arr;
    }
  });

  // 4. navigator.languages — must match Accept-Language header (Akamai cross-checks)
  Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] });

  // 5. Permissions API normalization (PerimeterX checks)
  try {
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === 'notifications'
        ? Promise.resolve({ state: Notification.permission })
        : originalQuery(parameters);
  } catch(e) {}

  // 6. hardwareConcurrency & deviceMemory
  Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });
  try { Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 }); } catch(e) {}

  // 7. outerWidth/outerHeight offset (headless has outer === inner — dead giveaway)
  Object.defineProperty(window, 'outerWidth',  { get: () => window.innerWidth  + 16 });
  Object.defineProperty(window, 'outerHeight', { get: () => window.innerHeight + 88 });

  // 8. Canvas fingerprint noise (Cloudflare Turnstile)
  const _getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(type, ...args) {
    const ctx = _getContext.call(this, type, ...args);
    if (type === '2d' && ctx) {
      const _getImageData = ctx.getImageData.bind(ctx);
      ctx.getImageData = function(x, y, w, h) {
        const data = _getImageData(x, y, w, h);
        for (let i = 0; i < data.data.length; i += 400) { data.data[i] ^= 1; }
        return data;
      };
    }
    return ctx;
  };
`;

const STRATEGIES = {
  /**
   * auto — tries 'fast' then 'slow'. Recommended default.
   * Uses shorter per-strategy timeouts (20s each) to avoid long hangs.
   */
  auto: 'auto',

  /**
   * fast — waitUntil:'domcontentloaded' + 4s. Best for standard sites (Total Wine, etc.).
   */
  fast: 'fast',

  /**
   * spa — waitUntil:'load' + scroll + 5s. Best for React/Next.js SPAs with deferred content.
   */
  spa: 'spa',

  /**
   * slow — waitUntil:'load' + scroll + 8s. Best for Cloudflare-protected sites (Viator).
   * Proven approach: the page JS renders content after load even when HTTP status is 403.
   * Does NOT use networkidle — that hangs indefinitely on Cloudflare 403 responses.
   */
  slow: 'slow',
};

/**
 * Fetch a page and return its visible text, trying strategies until one yields content.
 * If a CAPTCHA is detected the browser stays visible and the user is prompted to solve it;
 * the script resumes automatically once the CAPTCHA clears.
 *
 * @param {string} url - The URL to fetch
 * @param {object} [options]
 * @param {'auto'|'fast'|'spa'|'slow'} [options.strategy='auto'] - Fetch strategy
 * @param {number} [options.timeout=45000] - Per-navigation timeout in ms
 * @param {number} [options.captchaTimeout=120000] - How long to wait for user to solve CAPTCHA
 * @param {number} [options.maxChars=0] - Truncate to N chars (0 = no limit)
 * @returns {Promise<string>} Page text content
 */
async function fetchPage(url, { strategy = 'auto', timeout = 45000, captchaTimeout = 120000, maxChars = 0 } = {}) {
  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',          // Use real Chrome binary — real GPU fingerprint, real TLS/JA3
    args: [
      '--no-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-infobars',
      '--disable-dev-shm-usage',
    ],
  });

  try {
    const context = await browser.newContext({
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
        '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      locale: 'en-US',
      timezoneId: 'America/Chicago',
      viewport: { width: 1280, height: 800 },
      extraHTTPHeaders: {
        'Accept-Language': 'en-US,en;q=0.9',  // Must match navigator.languages patch
      },
    });

    // Inject all 8 stealth patches before any page JS runs
    await context.addInitScript(STEALTH_INIT_SCRIPT);

    const page = await context.newPage();

    // Auto mode: try fast → slow → spa in sequence
    const strategies = strategy === 'auto' ? ['fast', 'slow', 'spa'] : [strategy];
    const strategyTimeout = strategy === 'auto' ? Math.min(timeout, 25000) : timeout;

    for (const s of strategies) {
      try {
        process.stderr.write(`[stealth-fetch] trying strategy: ${s}\n`);
        let text = await _runStrategy(page, url, s, strategyTimeout);

        if (await _detectCaptcha(page, text)) {
          text = await _waitForCaptchaSolve(page, captchaTimeout);
          return maxChars > 0 ? text.substring(0, maxChars) : text;
        }

        process.stderr.write(`[stealth-fetch] ${s} → ${text.trim().length} chars\n`);
        if (text && text.trim().length > 200) {
          return maxChars > 0 ? text.substring(0, maxChars) : text;
        }
        if (strategy !== 'auto') {
          return maxChars > 0 ? text.substring(0, maxChars) : text;
        }
      } catch (e) {
        process.stderr.write(`[stealth-fetch] ${s} failed: ${e.message}\n`);
        if (strategy !== 'auto') throw e;
      }
    }

    const fallback = await page.evaluate(() => document.body.innerText).catch(() => '');
    return maxChars > 0 ? fallback.substring(0, maxChars) : fallback;
  } finally {
    await browser.close();
  }
}

// ─── Strategy runners ─────────────────────────────────────────────────────────

async function _runStrategy(page, url, strategy, timeout) {
  switch (strategy) {
    case 'fast': {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout });
      await _dismissCookieBanners(page);
      await _simulateMouseMovement(page);
      await _wait(page, 4000);
      return page.evaluate(() => document.body.innerText);
    }

    case 'slow': {
      // Proven Viator/Cloudflare approach: load + wait. No networkidle (hangs on 403).
      await page.goto(url, { waitUntil: 'load', timeout });
      await _dismissCookieBanners(page);
      await _simulateMouseMovement(page);
      await _wait(page, 8000);
      return page.evaluate(() => document.body.innerText);
    }

    case 'spa': {
      await page.goto(url, { waitUntil: 'load', timeout });
      await _dismissCookieBanners(page);
      await _simulateMouseMovement(page);
      await _scrollAndWait(page, 5000);
      return page.evaluate(() => document.body.innerText);
    }

    default:
      throw new Error(`Unknown strategy: ${strategy}`);
  }
}

// ─── CAPTCHA helpers ──────────────────────────────────────────────────────────

async function _detectCaptcha(page, pageText) {
  const lower = (pageText || '').toLowerCase();
  if (CAPTCHA_TEXT_SIGNALS.some((sig) => lower.includes(sig))) return true;
  for (const sel of CAPTCHA_SELECTORS) {
    try {
      if (await page.locator(sel).first().isVisible({ timeout: 500 })) return true;
    } catch { /* not present */ }
  }
  return false;
}

async function _waitForCaptchaSolve(page, captchaTimeout) {
  const deadline = Date.now() + captchaTimeout;

  process.stderr.write(
    '\n┌─────────────────────────────────────────────────────────┐\n' +
    '│  ⚠  CAPTCHA detected — browser window is open           │\n' +
    '│                                                         │\n' +
    '│  Please complete the CAPTCHA in the browser window.     │\n' +
    '│  This script will continue automatically once it clears.│\n' +
    `│  Waiting up to ${Math.round(captchaTimeout / 1000)}s...` +
    '                                      │\n' +
    '└─────────────────────────────────────────────────────────┘\n\n'
  );

  while (Date.now() < deadline) {
    await _wait(page, 2000);
    try {
      const text = await page.evaluate(() => document.body.innerText);
      if (!(await _detectCaptcha(page, text)) && text.trim().length > 200) {
        process.stderr.write('[stealth-fetch] CAPTCHA solved — capturing content\n');
        await _wait(page, 1500);
        return page.evaluate(() => document.body.innerText);
      }
    } catch { /* mid-navigation */ }
  }
  throw new Error(`CAPTCHA not solved within ${Math.round(captchaTimeout / 1000)}s.`);
}

// ─── Utility helpers ──────────────────────────────────────────────────────────

/** Simulate natural mouse movement (helps avoid Cloudflare Turnstile behavioral detection) */
async function _simulateMouseMovement(page, moves = 5 + Math.floor(Math.random() * 5)) {
  for (let i = 0; i < moves; i++) {
    try {
      await page.mouse.move(
        100 + Math.random() * 600,
        100 + Math.random() * 400,
        { steps: 10 }
      );
      await _wait(page, 50 + Math.random() * 150);
    } catch { break; }
  }
}

/** Scroll to bottom and back up to trigger lazy-loaded content */
async function _scrollAndWait(page, totalMs) {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)).catch(() => {});
  await _wait(page, Math.floor(totalMs / 2));
  await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
  await _wait(page, Math.floor(totalMs / 2));
}

/** Try to dismiss common cookie/consent banners */
async function _dismissCookieBanners(page) {
  const selectors = [
    '#onetrust-accept-btn-handler',
    'button[id*="accept"]', 'button[class*="accept"]',
    'button[id*="consent"]', 'button[class*="consent"]',
    'button[id*="agree"]', 'button[class*="agree"]',
    '[aria-label*="Accept"]', '[aria-label*="agree"]',
  ];
  for (const sel of selectors) {
    try {
      const btn = page.locator(sel).first();
      if (await btn.isVisible({ timeout: 400 })) {
        await btn.click();
        await _wait(page, 500);
        break;
      }
    } catch { /* banner not present */ }
  }
}

function _wait(page, ms) {
  return page.waitForTimeout(ms);
}

// ─── CLI ──────────────────────────────────────────────────────────────────────

if (require.main === module) {
  const url      = process.argv[2];
  const maxChars = parseInt(process.argv[3] || '0', 10);
  const strategy = process.argv[4] || 'auto';

  if (!url) {
    console.error('Usage: node fetch-page.js "<url>" [maxChars] [strategy: auto|fast|spa|slow]');
    process.exit(1);
  }

  fetchPage(url, { maxChars, strategy })
    .then((text) => process.stdout.write(text + '\n'))
    .catch((err) => { console.error('Error:', err.message); process.exit(1); });
}

module.exports = { fetchPage };
