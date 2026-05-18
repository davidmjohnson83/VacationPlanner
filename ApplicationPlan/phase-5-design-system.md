# Phase 5 — Design System Foundations

**Last Updated**: March 17, 2026  
**Status**: ✅ Complete

**Design Direction**: Wanderlog-inspired — clean, airy, maps-forward — with Navy as the primary accent replacing Wanderlog's orange. White backgrounds, light grey surfaces, generous white space, travel photography.

---

## Color Palette

### Core Colors

| Token | Name | Hex | Usage |
|---|---|---|---|
| `--color-primary` | Navy | `#1B3A6B` | Primary actions, active states, links, key UI elements |
| `--color-primary-hover` | Navy Dark | `#122A52` | Hover state for navy elements |
| `--color-primary-light` | Navy Tint | `#EBF0F9` | Selected backgrounds, soft highlights, chip selected state |
| `--color-primary-mid` | Navy Mid | `#4A6FA5` | Secondary text links, icons on white |
| `--color-bg` | White | `#FFFFFF` | Page backgrounds, card backgrounds |
| `--color-surface` | Light Grey | `#F5F7FA` | Section backgrounds, input backgrounds, sidebar bg |
| `--color-surface-2` | Grey 100 | `#EAECF0` | Dividers, borders, skeleton loaders |
| `--color-text-primary` | Ink | `#111827` | Body text, headings |
| `--color-text-secondary` | Grey | `#6B7280` | Secondary labels, metadata, placeholders |
| `--color-text-muted` | Muted | `#9CA3AF` | Disabled text, hints |

### Status / Functional Colors

| Token | Name | Hex | Usage |
|---|---|---|---|
| `--color-suggested` | Slate Blue | `#64748B` | 💡 Suggested badge |
| `--color-selected` | Teal | `#0D9488` | ✅ Selected badge |
| `--color-booked` | Emerald | `#059669` | 🔖 Booked badge |
| `--color-alert` | Amber | `#D97706` | ⚠️ Alerts, flight warnings |
| `--color-error` | Red | `#DC2626` | Form errors, cancellations |
| `--color-success` | Green | `#16A34A` | Confirmations, success toasts |

### Accent / Decorative

| Token | Name | Hex | Usage |
|---|---|---|---|
| `--color-regional` | Warm Gold | `#B45309` | 🌟 Regional Specialty badge/ribbon |
| `--color-map-pin-booked` | Navy | `#1B3A6B` | Booked location pins on map |
| `--color-map-pin-selected` | Teal | `#0D9488` | Selected location pins |
| `--color-map-pin-suggested` | Grey | `#9CA3AF` | Suggested/unselected pins |

### Color Application Examples

```
Landing page hero CTA button:     bg #1B3A6B  text #FFFFFF
Active left nav item:             bg #EBF0F9  text #1B3A6B  left-border #1B3A6B (3px)
Primary tab (Overview active):    border-bottom #1B3A6B  text #1B3A6B
Inactive tab:                     text #6B7280
Card hover state:                 border #4A6FA5 (1px)  shadow elevated
Selected interest chip:           bg #1B3A6B  text #FFFFFF
Unselected interest chip:         bg #F5F7FA  text #374151  border #EAECF0
AI panel header:                  bg #1B3A6B  text #FFFFFF
AI suggestion prompt chip:        bg #EBF0F9  text #1B3A6B
```

---

## Typography

**Font Stack**: Inter (primary) — clean, modern, highly legible at all sizes. Matches Wanderlog's feel.  
**Fallback**: `system-ui, -apple-system, sans-serif`

### Type Scale

| Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `--text-xs` | 11px | 400 | 1.4 | Fine print, metadata, confirmation numbers |
| `--text-sm` | 13px | 400 | 1.5 | Secondary labels, card metadata, filter chips |
| `--text-base` | 15px | 400 | 1.6 | Body text, descriptions, drawer content |
| `--text-md` | 17px | 500 | 1.5 | Card titles, section headers, nav items |
| `--text-lg` | 20px | 600 | 1.4 | Page section headings, drawer titles |
| `--text-xl` | 24px | 700 | 1.3 | Page titles (trip name), modal headers |
| `--text-2xl` | 32px | 700 | 1.2 | Dashboard headings |
| `--text-hero` | 48–64px | 800 | 1.1 | Landing page hero headline |

### Type Styles in Context

```
Trip name (top of trip detail page):
  "Texas Road Trip 2026"
  → font-size: 24px  weight: 700  color: #111827

Day tab header:
  "Wednesday, April 1"
  → font-size: 17px  weight: 600  color: #111827

Card title:
  "Franklin BBQ"
  → font-size: 15px  weight: 600  color: #111827

Card metadata:
  "BBQ · Downtown · $$"
  → font-size: 13px  weight: 400  color: #6B7280

Confirmation number:
  "Conf: #ABC123"
  → font-size: 11px  weight: 500  color: #6B7280  font-family: monospace

Left nav item (inactive):
  "🍽 Food & Drinks"
  → font-size: 14px  weight: 400  color: #374151

Left nav item (active):
  "✈️ Flights"
  → font-size: 14px  weight: 600  color: #1B3A6B

AI panel message:
  → font-size: 14px  weight: 400  color: #111827  line-height: 1.6
```

---

## Spacing & Layout

### Spacing Scale (4px base grid)

| Token | Value | Usage |
|---|---|---|
| `--space-1` | 4px | Icon padding, tight inline gaps |
| `--space-2` | 8px | Chip internal padding, small gaps |
| `--space-3` | 12px | Card internal padding (compact) |
| `--space-4` | 16px | Standard card padding, list item gap |
| `--space-5` | 20px | Section gaps, drawer padding |
| `--space-6` | 24px | Page section vertical gap |
| `--space-8` | 32px | Major section breaks |
| `--space-12` | 48px | Page-level padding |

### Layout Dimensions

| Element | Width |
|---|---|
| Global left sidebar (expanded) | 220px |
| Global left sidebar (collapsed/icon-only) | 56px |
| Overview section left nav | 220px |
| AI side panel | 360px |
| Trip detail content area | fluid (fills remaining space) |
| Max content width (centered) | 1280px |
| Mobile breakpoint | 768px |
| Card photo thumbnail | 80×80px (list) / 100% width (hero) |

### Border Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | 6px | Chips, small badges, input fields |
| `--radius-md` | 10px | Cards, drawers, modals |
| `--radius-lg` | 16px | Large cards, image containers |
| `--radius-full` | 9999px | Pill badges, avatar circles, tags |

### Shadows

| Token | Value | Usage |
|---|---|---|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.06)` | Cards (default) |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.10)` | Cards (hover), dropdowns |
| `--shadow-lg` | `0 8px 30px rgba(0,0,0,0.14)` | Drawers, modals, map popovers |
| `--shadow-panel` | `2px 0 12px rgba(0,0,0,0.08)` | Side panels, sticky sidebars |

---

## Component Inventory

---

### 1. Status Badge

Three states. Used on every item card across the app.

```
💡 Suggested   → bg #F1F5F9  text #64748B  border #CBD5E1  (light slate)
✅ Selected    → bg #F0FDFA  text #0D9488  border #99F6E4  (light teal)
🔖 Booked      → bg #ECFDF5  text #059669  border #6EE7B7  (light emerald)
```

Size: `--text-xs`, `--radius-full`, padding: 2px 8px  
Always shows icon + label. Never just color alone (accessibility).

---

### 2. Recommendation Card (Standard)

Used in: Food & Drinks, Things To Do, Stays, AI panel results.

```
┌─────────────────────────────────────────────────┐
│ [■ 80px photo]  Card Title                      │
│                 Category · Price · Duration      │
│                 ⭐ 4.8                           │
│                                        [badge]  │
│                 [+ Add to Plan]  [Details →]    │
└─────────────────────────────────────────────────┘

Border: 1px solid #EAECF0
Border-radius: 10px
Background: #FFFFFF
Hover: border-color #4A6FA5, shadow-md
Photo: 80×80px, border-radius 8px, object-fit cover
```

**Variants:**
- `compact` — no photo, single line, used in itinerary add-item search results
- `hero` — full-width photo (200px height), used in activity detail drawer header
- `ai-result` — same as standard but inside AI panel (max-width 100% of panel)

---

### 3. Regional Specialty Ribbon

Appears on cards and detail drawers for destination-defining experiences.

```
┌──────────────────────────┐
│  🌟 Regional Specialty   │
└──────────────────────────┘
bg: #FEF3C7  text: #B45309  border-left: 3px solid #B45309
font-size: 11px  font-weight: 600  padding: 3px 8px
border-radius: 0 4px 4px 0  (left edge flush, right rounded)
```

---

### 4. Best Value Badge (Value Mode only)

Only shown when Value Mode is ON in budget settings.

```
[ ✦ Best Value ]
bg: #EBF0F9  text: #1B3A6B  border: 1px solid #4A6FA5
font-size: 11px  font-weight: 600  border-radius: 9999px
padding: 2px 8px
```

---

### 5. Tab Bar (3-tab trip navigation, Wanderlog-style)

```
[ Overview ]  [ Itinerary ]  [ Explore ]

Active tab:
  border-bottom: 2px solid #1B3A6B
  color: #1B3A6B
  font-weight: 600

Inactive tab:
  color: #6B7280
  font-weight: 400
  hover: color #374151

Tab bar:
  bg: #FFFFFF
  border-bottom: 1px solid #EAECF0
  height: 48px
  sticky (stays at top when scrolling)
```

---

### 6. Left Nav Item (Overview section navigation)

```
Inactive:
  ┌─────────────────────┐
  │  🍽  Food & Drinks  │
  └─────────────────────┘
  bg: transparent  color: #374151  font-weight: 400
  padding: 10px 16px  border-radius: 8px (right side)
  hover: bg #F5F7FA

Active:
  ┌─────────────────────┐
  │▐ ✈️  Flights        │  ← 3px left border
  └─────────────────────┘
  bg: #EBF0F9  color: #1B3A6B  font-weight: 600
  border-left: 3px solid #1B3A6B
```

---

### 7. Primary Button

```
[ Start Planning Free → ]
bg: #1B3A6B  text: #FFFFFF
font-size: 15px  font-weight: 600
padding: 10px 20px  border-radius: 8px
hover: bg #122A52
active: bg #0D2040  transform: scale(0.98)
disabled: bg #9CA3AF  cursor: not-allowed
```

---

### 8. Secondary Button / Ghost Button

```
[ + Add to Plan ]
bg: transparent  text: #1B3A6B  border: 1px solid #1B3A6B
font-size: 14px  font-weight: 500
padding: 8px 16px  border-radius: 8px
hover: bg #EBF0F9
```

---

### 9. Input Field

```
┌────────────────────────────────────────┐
│  Placeholder text                      │
└────────────────────────────────────────┘
bg: #FFFFFF  border: 1px solid #EAECF0
border-radius: 8px  padding: 10px 14px
font-size: 15px  color: #111827
focus: border-color #1B3A6B  outline: none
         box-shadow: 0 0 0 3px #EBF0F9
error: border-color #DC2626
       box-shadow: 0 0 0 3px #FEE2E2
```

---

### 10. Interest Tag Chip (onboarding + profile)

```
Unselected:
  [ 🍖 BBQ ]
  bg: #F5F7FA  text: #374151  border: 1px solid #EAECF0
  border-radius: 9999px  padding: 6px 14px  font-size: 14px
  hover: border-color #4A6FA5  bg: #EBF0F9

Selected:
  [ 🍖 BBQ ]
  bg: #1B3A6B  text: #FFFFFF  border: 1px solid #1B3A6B
  font-weight: 500
```

---

### 11. Map Embed

Google Maps embedded iframe, styled with snazzy maps or standard Maps embed.

```
Pin colors:
  Booked:    Navy   #1B3A6B  (filled circle, white icon)
  Selected:  Teal   #0D9488  (filled circle, white icon)
  Suggested: Grey   #9CA3AF  (outline circle)
  Active:    Navy   #1B3A6B  (larger, raised shadow)

Map popover card:
  bg: #FFFFFF  border-radius: 10px  shadow: shadow-lg
  padding: 12px  min-width: 200px
  Shows: name, status badge, [View] [+ Add to Plan]
```

---

### 12. AI Chat Panel

```
Panel header:
  bg: #1B3A6B  text: #FFFFFF
  "✨ AI — Food & Drinks in Austin"
  height: 52px  padding: 0 16px

Suggestion prompt chips:
  bg: #EBF0F9  text: #1B3A6B  border: 1px solid #C7D7EF
  border-radius: 9999px  font-size: 13px  padding: 6px 12px
  hover: bg #D6E4F7

User message bubble:
  bg: #1B3A6B  text: #FFFFFF  border-radius: 16px 16px 4px 16px
  padding: 10px 14px  max-width: 80%  align: right

AI message bubble:
  bg: #F5F7FA  text: #111827  border-radius: 16px 16px 16px 4px
  padding: 10px 14px  max-width: 90%  align: left

Input area:
  bg: #FFFFFF  border-top: 1px solid #EAECF0
  padding: 12px  border-radius: 0 0 0 0
  input field uses standard Input Field component above
```

---

### 13. Weather Widget (per-day on itinerary)

```
☀️ 74°F  Sunny     → icon + temp + condition, inline, color: #374151
🌧️ 58°F  Rainy     → same, rain icon
⛅ 66°F  Partly Cloudy

Full forecast card (trip overview):
  ┌──────────────────────────────────────────────────────────┐
  │  Mon 3/31  Tue 4/1   Wed 4/2  Thu 4/3  Fri 4/4  Sat 4/5 │
  │  ☀️ 72°    ☀️ 74°    ⛅ 68°   🌧️ 55°   ☀️ 70°   ☀️ 73° │
  └──────────────────────────────────────────────────────────┘
  bg: #F5F7FA  border-radius: 10px  padding: 12px 16px
  font-size: 13px  text: #374151
```

---

### 14. In-App Notification Toast

```
┌──────────────────────────────────────────────────┐
│  ✈️  Flight check-in now open                    │
│     United 1234 · MSP → DFW · Mar 31             │
│     [ Check In → ]                      [✕]      │
└──────────────────────────────────────────────────┘
bg: #FFFFFF  border-left: 4px solid #1B3A6B
border-radius: 10px  shadow: shadow-md
padding: 14px 16px
Appears: top-right corner, slides in, auto-dismiss after 8s
Alert/warning variant: border-left: 4px solid #D97706
```

---

### 15. Itinerary Time Block Item

```
┌──────────────────────────────────────────────────┐
│ ⠿  9:00am   Franklin BBQ               🔖 Booked │
│             900 E 11th St, Austin                │
│             Conf: #RES123                        │
│             [🗺 Directions]  [✏️ Edit]           │
└──────────────────────────────────────────────────┘
⠿  = drag handle, color: #D1D5DB, visible on hover
bg: #FFFFFF  border: 1px solid #EAECF0
border-radius: 10px  padding: 12px 16px
hover: border-color #4A6FA5  shadow-sm
Drive/transit row:
  bg: #F5F7FA  border: 1px dashed #EAECF0
  color: #6B7280  (de-emphasized)
```

---

## Interaction Patterns

### "Add to Plan" Interaction
1. User clicks `[+ Add to Plan]` on a recommendation card
2. Button immediately changes to `[✓ Added]` (teal, check icon) — optimistic UI
3. Card status badge animates from `💡 Suggested` → `✅ Selected`
4. Corresponding map pin (if visible) transitions from grey → teal
5. No page reload or navigation — user stays in context
6. Undo toast appears bottom-left: "Franklin BBQ added  [Undo]" — dismisses after 4s

### Overview Section Switching
1. User clicks a section in the left nav (e.g., "Stays")
2. Active nav item: immediate highlight (bg + left border)
3. Content area fades out (80ms) and fades in with new section (120ms)
4. No page navigation — SPA panel swap
5. Scroll position resets to top of the new section

### AI Panel Open/Close
- **Open**: Click `✨ AI Chat` in left nav OR `✨ Ask AI` button in any section header
  → Panel slides in from right (280ms ease-out)
  → Main content area narrows by 360px (smooth width transition)
  → Panel header names the current section context
- **Close**: Click `✕` in panel header OR press `Escape`
  → Panel slides out right (200ms ease-in)
  → Content area expands back to full width

### Reservation Entry Flow
1. Click `[Enter Reservation]` or `[✏️]` on any item
2. Contextual drawer slides up from bottom (mobile) or in from right (desktop)
3. Fields are pre-filled with any known data (name, address, dates)
4. On `[Save]`: status badge transitions to `🔖 Booked`, confirmation # appears
5. A subtle green success toast confirms: "Booked! Confirmation saved."

### Day Tab Navigation (Itinerary)
1. Tabs are sticky below the 3 main tabs
2. Clicking a day tab: instant panel swap, scroll resets to top
3. Mini-map on the right automatically recalculates and shows only that day's route
4. Active tab: navy underline + bold text

### Drag to Reorder (Itinerary)
1. Hover a time block item → drag handle `⠿` appears
2. Click + drag → item lifts (shadow-lg, slight scale 1.02)
3. Drop zone highlighted with a navy dashed line as user drags over valid positions
4. On drop: item snaps into place, times recalculate automatically
5. Works on touch (mobile) via long-press to activate drag

### Mobile — AI Bottom Sheet
1. Tap `✨` floating button
2. Bottom sheet slides up to 60% screen height (spring animation)
3. Drag handle at top — user can drag up to full screen or down to dismiss
4. Chat interface same as desktop panel
5. Dismisses on swipe down or tapping backdrop

---

## Icon System

Use **Lucide Icons** (open source, consistent stroke width, matches Inter's clean aesthetic).

| Context | Icon |
|---|---|
| Flights | `plane` |
| Stays | `bed` |
| Food & Drinks | `utensils` |
| Things To Do | `compass` |
| Car Rental | `car` |
| Events | `calendar` |
| Todos | `check-square` |
| AI / Suggestions | `sparkles` |
| Map / Directions | `map-pin`, `navigation` |
| Share | `user-plus` |
| Alerts | `bell` |
| Settings | `settings` |
| Drag handle | `grip-vertical` |
| Close | `x` |
| Add | `plus` |
| Edit | `pencil` |
| Booked/confirmed | `badge-check` |

Icon sizes: `16px` (inline), `20px` (nav items), `24px` (section headers), `32px` (empty states)  
Stroke width: `1.5px` throughout (Lucide default)  
Color: inherits from parent text color unless explicitly set

---

## Key Design Decisions Captured in This Phase

| Decision | Choice |
|---|---|
| Primary accent color | Navy `#1B3A6B` (replaces Wanderlog's orange) |
| Background system | White `#FFFFFF` + Light Grey `#F5F7FA` surfaces |
| Typography | Inter — clean, modern, highly legible |
| Icon library | Lucide Icons (open source, consistent, clean) |
| Active nav indicator | Left border (3px navy) + light navy bg tint |
| Map pin colors | Navy = Booked, Teal = Selected, Grey = Suggested |
| AI panel header | Navy background — distinct, clearly AI context |
| Interaction model | Optimistic UI — instant feedback, undo toasts |
| Drag-to-reorder trigger | Hover shows handle; long-press on mobile |
| Regional Specialty | Warm gold ribbon — distinct from navy system |
