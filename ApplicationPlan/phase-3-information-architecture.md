# Phase 3 — Information Architecture

**Last Updated**: March 17, 2026  
**Status**: ✅ Complete

---

## Navigation Pattern Summary

| Context | Pattern | Behavior |
|---|---|---|
| App-level (global) | Persistent left sidebar | Always visible on desktop; collapses to hamburger on mobile |
| Trip-level | 3 top tabs (Wanderlog-style) | Overview / Itinerary / Explore |
| Overview sections | Left nav → drawer panels | Clicking a section (Flights, Stays, etc.) slides in its content panel |
| Itinerary | Day tabs across top | Each tab = one day; timeline view with mini-map on right |
| Explore | Full-bleed map | Category filters + AI panel overlay |

---

## Site Map

```
VacationPlanner
│
├── / (Landing Page — public)
│     ├── Hero + value prop
│     ├── Feature showcase
│     ├── Sample itinerary demo
│     ├── Social proof / testimonials
│     └── CTA: "Start Planning Free"
│
├── /signup (Sign Up)
│     ├── Google OAuth
│     └── Email + Password
│
├── /login (Log In)
│
├── /onboarding (Profile Wizard — post signup)
│     ├── Step 1: Name + hometown + places visited
│     ├── Step 2: Interests + don't-likes
│     ├── Step 3: Travel style + budget + Value Mode
│     └── Step 4: Favorite places
│
├── /dashboard (Trip Dashboard — authenticated home)
│     ├── Upcoming trips (Airbnb-style cards)
│     ├── Past trips (compact card list)
│     └── [+ New Trip] → Blank canvas
│
├── /trips/new (Blank Canvas — AI Kickoff)
│     ├── Natural language prompt input
│     ├── Example prompt chips
│     └── Quick-set fields: destination, dates, travelers
│
├── /trips/:id (Trip Detail)
│     ├── [Tab 1] Overview
│     │     Left nav sections (drawer panels):
│     │     ├── Summary
│     │     ├── Flights
│     │     ├── Stays
│     │     ├── Food & Drinks
│     │     ├── Things To Do
│     │     ├── Car Rental
│     │     ├── Events
│     │     └── Todos
│     │
│     ├── [Tab 2] Itinerary
│     │     ├── Day tabs: Day 1, Day 2, … Day N
│     │     ├── Time-blocked timeline per day
│     │     ├── Weather per day
│     │     └── Mini-map (right panel) with daily route
│     │
│     └── [Tab 3] Explore
│           ├── Full-bleed map
│           ├── Category filter bar
│           ├── Search overlay
│           ├── Place cards (pins → cards)
│           └── AI side panel (sparkle button)
│
├── /trips/:id/share (Share view — no auth required for view)
│
├── /profile (Traveler Profile)
│     ├── Personal info + interests
│     ├── Travel style + preferences
│     ├── Favorite places
│     └── Places visited (map/tag view)
│
├── /travelers (Co-Traveler Profiles)
│     ├── List of saved co-travelers
│     └── Add / edit co-traveler profile
│
├── /settings (Account Settings)
│     ├── Account (email, password, connected accounts)
│     ├── Budget & Value Mode
│     ├── Notifications (in-app preferences)
│     └── Danger zone (delete account)
│
└── /notifications (Notification center)
      ├── Flight alerts
      ├── Booking reminders
      └── Collaborator activity
```

---

## Global Sidebar (Persistent — Desktop)

```
┌──────────────────────┐
│  ✈️ VacationPlanner  │
├──────────────────────┤
│  🏠 Dashboard        │
│  ✈️ My Trips         │  ← expands to show trip list
│                      │
│  UPCOMING            │
│    Texas 2026        │
│    Chicago 2026      │
│    Richmond 2026     │
│                      │
│  PAST                │
│    (collapsed)       │
├──────────────────────┤
│  🔔 Notifications  3 │
├──────────────────────┤
│  👤 Profile          │
│  ⚙️  Settings        │
│                      │
│  [Avatar] David J.   │
└──────────────────────┘
```

**Mobile behavior:**
- Sidebar collapses entirely
- Top bar shows: [☰ Hamburger] [Logo] [🔔 Bell] [👤 Avatar]
- Hamburger opens sidebar as an overlay drawer

---

## Trip Detail Page — Navigation Architecture

### Top-level: 3 Tabs (Wanderlog-style)

```
┌────────────────────────────────────────────────────────────┐
│  Texas Road Trip 2026  ·  Mar 31 – Apr 5  ·  2 travelers  │
│  [Share ↗]  [···  More]                                    │
├──────────────┬─────────────────┬──────────────────────────┤
│  Overview    │   Itinerary     │   Explore                 │
└──────────────┴─────────────────┴──────────────────────────┘
```

---

### Tab 1: Overview

Two-column layout on desktop: left nav (fixed, ~220px) + main content panel (scrollable).

```
┌──────────────┬──────────────────────────────────────────────┐
│  PLANNING    │                                              │
│              │   [Section content renders here]            │
│  📋 Summary  │                                              │
│  ✈️ Flights  │   Active section is highlighted in left nav  │
│  🏨 Stays    │   Content slides in as a panel when a        │
│  🍽 Food     │   section is clicked (Wanderlog drawer UX)   │
│  🎯 Things   │                                              │
│  🚗 Car      │                                              │
│  📅 Events   │                                              │
│  ✅ Todos    │                                              │
│              │                                              │
│  ──────────  │                                              │
│  💡 AI Chat  │                                              │ ← persistent AI entry point
└──────────────┴──────────────────────────────────────────────┘
```

**Left nav behavior:**
- Clicking a section highlights it and slides its panel into the main content area
- AI Chat at the bottom is always present — opens the AI side drawer
- On mobile: left nav becomes a horizontal scroll row of icon+label chips at the top of the section

---

### Tab 2: Itinerary

```
┌──────────────────────────────────┬─────────────────────────┐
│  Day tabs:                       │                         │
│  [Tue 3/31][Wed 4/1][Thu 4/2]... │   Mini-map              │
├──────────────────────────────────│   (daily route,         │
│  ☀️ Wed, April 1 · 72°F Sunny   │    travel times)        │
│  ─────────────────────────────── │                         │
│  9:00am  Franklin BBQ        ⠿  │                         │
│          900 E 11th St, Austin   │   [Map updates as       │
│          ✅ Booked               │    user scrolls         │
│                                  │    through the day]     │
│  11:30am Drive to Waco       ⠿  │                         │
│          ~1hr 45min              │                         │
│                                  │                         │
│  1:30pm  Magnolia Market     ⠿  │                         │
│          ✅ Selected             │                         │
│                                  │                         │
│  [+ Add item]                    │                         │
└──────────────────────────────────┴─────────────────────────┘
```

**Day tab behavior:**
- Tabs scroll horizontally if trip is longer than ~5 days
- Active day tab is highlighted
- ⠿ = drag handle for reordering items
- Right panel map is sticky — updates as items are scrolled into view

---

### Tab 3: Explore

```
┌───────────────────────────────────────────────────────────┐
│  [Category filters: All | Food | Outdoors | Culture | ... │
├───────────────────────────────────────────────────────────┤
│                                                           │
│   Full-bleed Google Map                                   │
│   (pins for all saved + suggested items)                  │
│                                                           │
│   [Search this area] button (top of map)                  │
│                                                           │
│   Clicking a pin → mini card popover                      │
│   → [View Details] [+ Add to Plan]                        │
│                                                           │
│                              [✨ Ask AI] floating button  │
└───────────────────────────────────────────────────────────┘
│  Horizontal scroll strip of place cards at bottom         │
│  [Card 1]  [Card 2]  [Card 3]  [Card 4]  →               │
└───────────────────────────────────────────────────────────┘
```

**Explore behavior:**
- Scrolling the bottom card strip pans/highlights the corresponding pin on the map
- Clicking a pin syncs to its card in the strip (same as Google Maps)
- [✨ Ask AI] opens the AI side panel in Explore context: "Find me wineries within 30 miles"

---

## Overview Section — Information Hierarchy

Each section in the Overview left nav has a consistent internal structure:

```
[Section Header]
  Section name + icon
  [+ Add] button (top right)
  AI prompt suggestion: "Ask AI for [section] recommendations →"

[Status filter chips]
  All | 💡 Suggested | ✅ Selected | ✅ Booked

[Item cards — ordered by status: Booked first, then Selected, then Suggested]
  Each card:
  ├── Thumbnail photo (if available)
  ├── Name + category tag
  ├── Key detail line (price, date, duration — varies by section)
  ├── Status badge
  ├── [→ Details]  [✏️ Edit / Enter Reservation]
  └── Confirmation # (if Booked)

[Load more / Show all suggestions]
```

**Section-specific key detail lines:**

| Section | Key Detail |
|---|---|
| Flights | Airline · Flight # · Departure → Arrival times |
| Stays | Check-in – Check-out · Price/night · Address |
| Food & Drinks | Cuisine type · Price range · Neighborhood |
| Things To Do | Duration · Price/person · Category |
| Car Rental | Pickup date – Return date · Vehicle class · Company |
| Events | Date · Time · Venue |
| Todos | Due date (if set) · Assigned to |
| Summary | Destination · Dates · Travelers · Budget status |

---

## Search, Filter & Sort Patterns

### Global Pattern (applied consistently across Stays, Food, Things To Do, Explore)

```
[🔍 Search bar]  [Filter ▾]  [Sort ▾]
```

**Filter options per section:**

| Section | Filter Dimensions |
|---|---|
| Stays | Type (Hotel/Airbnb/Both) · Price range · Neighborhood · Star rating · Amenities |
| Food & Drinks | Meal (Breakfast/Lunch/Dinner/Drinks) · Cuisine · Price · Distance · Dietary (vegan, GF, etc.) |
| Things To Do | Category · Price · Duration · Distance · Status |
| Explore (map) | Category chips (Food/Outdoors/Culture/Nightlife/Shopping/Tours) |

**Sort options (shared):**

| Label | Description |
|---|---|
| Recommended | AI-ranked, personalized to traveler profiles (default) |
| Price: Low → High | Cheapest first |
| Price: High → Low | Most expensive first |
| Rating | Highest rated first |
| Distance | Closest to hotel/current location |
| Added | Order items were added to the plan |

---

## Mobile Information Architecture

On mobile, the three-tab structure is preserved but layouts adapt:

| Desktop Component | Mobile Equivalent |
|---|---|
| Persistent left sidebar | Hamburger overlay drawer |
| Overview left nav | Horizontal chip scroll row (icons + labels) |
| Two-column Overview layout | Single column, full width |
| Itinerary mini-map (right panel) | Collapsed behind [🗺 View Map] toggle button |
| Explore full-bleed map | Full-screen map (default), card strip at bottom |
| AI side panel (360px drawer) | Bottom sheet (slides up from bottom, 60% screen height) |

**Mobile-specific "Travel Mode" view (during the trip):**
- Active trip auto-surfaces on home screen as a banner
- [View Today] goes directly to today's itinerary day tab
- Persistent bottom nav: 🗺️ Map · 📋 Today · 🔔 Alerts · 📄 Trip
- Confirmation numbers and Maps/Directions links are front and center

---

## Key Design Decisions Captured in This Phase

| Decision | Choice |
|---|---|
| Global navigation | Persistent left sidebar (desktop) / hamburger overlay (mobile) |
| Trip navigation | 3 top tabs: Overview, Itinerary, Explore (Wanderlog pattern) |
| Overview section nav | Left nav → drawer/panel content (Wanderlog pattern) |
| Itinerary | Day tabs across top, timeline + mini-map |
| Explore | Full-bleed map, bottom card strip, floating AI button |
| Item ordering in sections | Booked first → Selected → Suggested |
| Default sort | AI-recommended, personalized |
| Mobile AI panel | Bottom sheet (not side drawer) |
