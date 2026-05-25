---
name: stealth-fetch
description: >
  Fetch web page content from bot-protected or Cloudflare-guarded URLs using a stealth browser.
  USE FOR: reading Viator agent trip suggestions, scraping travel sites that return 403 errors,
  fetching any page that blocks headless browsers or returns "Verification failed".
  Triggered by phrases like: "fetch the page", "read this URL", "the page is blocked", "403 error",
  "bot protection", "Cloudflare blocked", "can't access the page", "use playwright to read".
argument-hint: 'URL to fetch (e.g. https://www.viator.com/...)'
---

# Stealth Fetch Skill

Fetches bot-protected and standard pages using a real Chromium browser with auto-escalating strategies.

## Why This Is Needed

Many travel and retail sites block automated access:
- Standard `fetch()` / `axios` → 403 Forbidden on Cloudflare sites
- VS Code's `fetch_webpage` tool → 403 or blank content
- Headless Playwright → 403 + empty body (rendering pipeline fingerprinted)
- `playwright-extra` + stealth plugin → **worse** on Cloudflare (empty body confirmed on viator.com)
- **What works**: `rebrowser-playwright` + `channel:'chrome'` + `headless:false` + 8 fingerprint patches

## Stack

| Package | Role |
|---|---|
| `rebrowser-playwright` | Drop-in Playwright replacement that fixes the CDP `Runtime.Enable` leak — Cloudflare's #1 detection signal. [github.com/rebrowser/rebrowser-playwright](https://github.com/rebrowser/rebrowser-playwright) |
| `channel: 'chrome'` | Uses real installed Chrome binary → real GPU fingerprint, real TLS/JA3. Required — Chromium's fingerprint differs. |
| `headless: false` | Opens a real visible browser window — rendering pipeline detection bypass |
| `STEALTH_INIT_SCRIPT` | 8 fingerprint patches injected before any page JS runs (see below) |

### 8 Stealth Patches (from [greekr4/playwright-bot-bypass](https://github.com/greekr4/playwright-bot-bypass))

| # | Property patched | Why it matters |
|---|---|---|
| 1 | `navigator.webdriver` | Deleted from prototype (stronger than `Object.defineProperty`) |
| 2 | `chrome.runtime` object | Cloudflare & sannysoft.com check for its presence |
| 3 | `navigator.plugins` (3 plugins) | Cloudflare Bot Management checks plugin list |
| 4 | `navigator.languages` | Must match `Accept-Language` header — Akamai cross-checks |
| 5 | Permissions API normalization | PerimeterX checks |
| 6 | `hardwareConcurrency` / `deviceMemory` | Advanced fingerprinters |
| 7 | `outerWidth` / `outerHeight` offset | Headless has `outer === inner` — dead giveaway |
| 8 | Canvas fingerprint noise | Cloudflare Turnstile |

> **Why not `playwright-extra` + stealth plugin?**
> Confirmed harmful: `puppeteer-extra-plugin-stealth`'s injections trigger *additional* detection
> on Cloudflare-protected pages (viator.com returns empty body with stealth plugin enabled).

## Strategies

The script uses an **`auto` cascade** — tries each strategy in order, stops when content is found:

| Strategy | `waitUntil` | Wait | Scroll | Mouse sim | Best for |
|---|---|---|---|---|---|
| `fast` | `domcontentloaded` | 4s | No | ✅ | Standard sites (Total Wine, retail) |
| `slow` | `load` | 8s | No | ✅ | Cloudflare-protected (Viator, TripAdvisor) |
| `spa` | `load` | 5s | ✅ | ✅ | React/Next.js SPAs with deferred content |

`auto` mode (default) tries `fast` → `slow` → `spa` in order, stopping when >200 chars are captured.

## Known Working Sites

| Site | Strategy used | Notes |
|---|---|---|
| viator.com | `slow` | HTTP 403 but page JS renders content in real browser |
| totalwine.com | `fast` | 200 OK, renders immediately |
| Most retail/travel sites | `fast` or `spa` | Standard rendering |

## Procedure

1. Ensure packages are installed (run once per workspace):
   ```bash
   npm install rebrowser-playwright
   npx playwright install chrome   # downloads Chrome binary if not already present
   ```
   > Requires Google Chrome to be installed on the machine (`channel: 'chrome'` uses the real binary).

2. Run the fetch script:
   ```bash
   node .github/skills/stealth-fetch/scripts/fetch-page.js "https://target-url.com"
   node .github/skills/stealth-fetch/scripts/fetch-page.js "https://target-url.com" 5000        # limit chars
   node .github/skills/stealth-fetch/scripts/fetch-page.js "https://target-url.com" 0 slow      # force strategy
   ```

3. Or call programmatically — see [fetch-page.js](./scripts/fetch-page.js).

## Usage from Copilot Agent

When a user needs content from a bot-protected URL:

1. Check if rebrowser-playwright is installed: `node -e "require('rebrowser-playwright')"`
2. Run: `node .github/skills/stealth-fetch/scripts/fetch-page.js "<URL>"`
3. Parse stdout for the page content

## Known Limitations

- Opens a visible browser window (~10–20 sec per fetch)
- Sites with interactive CAPTCHA challenges cannot be automated
- No headless on CI/server without Xvfb (Linux virtual display)
