# Phase 4 — Wireframes & UI Concepts

**Last Updated**: March 17, 2026  
**Status**: ✅ Complete

All wireframes use ASCII layout notation.  
`[ ]` = button · `[ ▾]` = dropdown · `[■]` = image/photo block · `(●)` = selected radio · `(○)` = unselected  
Status badges: `💡 Suggested` · `✅ Selected` · `🔖 Booked`

---

## Screen 1 — Landing / Marketing Page

```
┌─────────────────────────────────────────────────────────────────────┐
│  ✈️ VacationPlanner          [Log In]  [Start Planning Free →]      │  ← top nav
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]   │  ← full-bleed hero
│   [■  full-width destination photo (Austin, TX street scene)   ■]   │
│   [■                                                           ■]   │
│   [■    Your personal travel agent. Powered by AI.            ■]   │  ← headline overlay
│   [■    Plan trips with friends and family — in minutes.      ■]   │
│   [■                                                           ■]   │
│   [■             [ Start Planning Free → ]                    ■]   │  ← primary CTA
│   [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]   │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                  HOW IT WORKS                                        │
│                                                                      │
│   [■ icon]              [■ icon]              [■ icon]              │
│   Describe your trip    AI builds your plan   Share & collaborate   │
│   "5 days in Texas      Flights, stays,       Invite your crew,     │
│    for 2 in March"      food, and things       comment, and         │
│                         to do — instantly      plan together         │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                  PLAN LIKE A LOCAL                                   │
│                                                                      │
│   [■■■■■■■■■■■]   [■■■■■■■■■■■]   [■■■■■■■■■■■]                   │  ← 3 destination cards
│   [■  Austin  ]   [■  Chicago ]   [■  Richmond]                    │
│   [■  photo   ]   [■  photo   ]   [■  photo   ]                    │
│   [■■■■■■■■■■■]   [■■■■■■■■■■■]   [■■■■■■■■■■■]                   │
│    BBQ · Wineries  Deep dish ·      Craft beer ·                    │
│    Hill Country    Architecture     Scott's Addition                │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                  EVERYTHING IN ONE PLACE                             │
│                                                                      │
│  [■■■■■■■■■■■■■■■■■■■■■■■■■■■]    ✈️ Flights & reservations        │
│  [■                           ]    🏨 Hotels & Airbnbs              │
│  [■   App screenshot / demo   ]    🍽  Food & local favorites       │
│  [■   (trip detail view)      ]    🗺️  Live maps & directions       │
│  [■                           ]    🔔 Flight alerts & reminders     │
│  [■■■■■■■■■■■■■■■■■■■■■■■■■■■]    📅 Daily itinerary with weather   │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                  WHAT TRAVELERS SAY                                  │
│                                                                      │
│  "Planning our Texas trip took 20 minutes instead of a weekend."    │
│   — Sarah M., Minneapolis                                           │
│                                                                      │
│  "The AI knew we'd love the Hill Country wineries before we did."   │
│   — James T., Chicago                                               │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│         Plan your next trip in minutes.                             │
│                [ Start Planning Free → ]                            │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│  About · Privacy · Terms · Contact         © 2026 VacationPlanner   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Screen 2 — Sign Up Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│  ✈️ VacationPlanner                                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│              [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]               │  ← left: destination photo
│              [■                                   ■]               │
│  ┌─────────────────────────────────────────┐     [■   Austin,  ■]  │
│  │                                         │     [■   TX photo ■]  │
│  │   Create your account                  │     [■            ■]  │
│  │                                         │     [■■■■■■■■■■■■■]  │
│  │   [ Continue with Google  🔵 ]         │                        │
│  │                                         │                        │
│  │   ─────────── or ───────────           │                        │
│  │                                         │                        │
│  │   Full name                             │                        │
│  │   ┌─────────────────────────────────┐  │                        │
│  │   │                                 │  │                        │
│  │   └─────────────────────────────────┘  │                        │
│  │                                         │                        │
│  │   Email address                         │                        │
│  │   ┌─────────────────────────────────┐  │                        │
│  │   │                                 │  │                        │
│  │   └─────────────────────────────────┘  │                        │
│  │                                         │                        │
│  │   Password                              │                        │
│  │   ┌─────────────────────────────────┐  │                        │
│  │   │ ••••••••••                      │  │                        │
│  │   └─────────────────────────────────┘  │                        │
│  │                                         │                        │
│  │   [ Create Account → ]                 │                        │
│  │                                         │                        │
│  │   Already have an account? [Log in]    │                        │
│  │                                         │                        │
│  │   By signing up you agree to our       │                        │
│  │   Terms of Service and Privacy Policy  │                        │
│  └─────────────────────────────────────────┘                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Screen 3 — Traveler Profile Setup (Onboarding Wizard)

### Step 2 of 4 — Interests (most visually important step)

```
┌─────────────────────────────────────────────────────────────────────┐
│  ✈️ VacationPlanner                                    [Skip all →] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ●────────●────────○────────○                                      │  ← progress dots
│   1        2        3        4                                       │
│                                                                      │
│   What do you love to do when you travel?                           │
│   We'll use this to personalize your recommendations.               │
│                                                                      │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │                                                             │  │
│   │  🍖 BBQ          🍷 Wineries      🥃 Distilleries          │  │
│   │  [■ selected]    [■ selected]     [■ selected]              │  │  ← selected = filled chip
│   │                                                             │  │
│   │  🚵 Hiking       🛶 Kayaking      🚴 Biking                │  │
│   │  [  chip  ]      [■ selected]     [■ selected]              │  │
│   │                                                             │  │
│   │  🍳 Cooking      🎸 Live Music    🏛️ History               │  │
│   │     Classes                                                 │  │
│   │  [■ selected]    [  chip  ]       [  chip  ]                │  │
│   │                                                             │  │
│   │  🏖️ Beach        🛍️ Shopping     🎨 Art Galleries          │  │
│   │  [  chip  ]      [  chip  ]       [  chip  ]                │  │
│   │                                                             │  │
│   │  🌊 White Water  🍜 Food Tours    📸 Photography           │  │
│   │     Rafting                                                 │  │
│   │  [■ selected]    [■ selected]     [  chip  ]                │  │
│   │                                                             │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│   Things I'd rather skip: (optional)                                │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │  🎵 Nightclubs   💃 Dancing       🍣 Sushi                  │  │
│   │  [■ selected]    [■ selected]     [■ selected]              │  │
│   └─────────────────────────────────────────────────────────────┘  │
│                                                                      │
│                          [ Skip step ]  [ Next → ]                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Screen 4 — Trip Dashboard

```
┌──────────────┬──────────────────────────────────────────────────────┐
│  ✈️ VP       │  My Trips                    [ + New Trip ]          │
│              ├──────────────────────────────────────────────────────┤
│  🏠 Dashboard│                                                      │
│  ✈️ My Trips │  UPCOMING TRIPS                                      │
│              │                                                      │
│  UPCOMING    │  ┌──────────────────────────────────────────────┐   │
│   Texas 2026 │  │ [■■■■■■■■] Texas Road Trip 2026              │   │
│   Chicago '26│  │ [■ photo ■] Mar 31 – Apr 5 · 6 days          │   │
│   Richmond   │  │ [■■■■■■■■] 2 travelers · David & Lynsie      │   │
│   Preston    │  │            ✈️ Flights booked                  │   │
│              │  │            🏨 Stays: 2 selected               │   │
│  PAST        │  │            Status: Planning 🟡                │   │
│   (collapsed)│  │                          [ Open Trip → ]      │   │
│              │  └──────────────────────────────────────────────┘   │
│──────────────│                                                      │
│  🔔 Alerts 2 │  ┌──────────────────────────────────────────────┐   │
│              │  │ [■■■■■■■■] Chicago Day Trip 2026              │   │
│  👤 Profile  │  │ [■ photo ■] May 30 · 1 day                   │   │
│  ⚙️ Settings  │  │ [■■■■■■■■] 2 travelers · David & Lynsie      │   │
│              │  │            ✈️ Flights selected                 │   │
│  ───────────-│  │            Status: Planning 🟡                │   │
│  [●] David J.│  │                          [ Open Trip → ]      │   │
└──────────────┴──└──────────────────────────────────────────────┘   │
               │                                                      │
               │  ┌──────────────────────────────────────────────┐   │
               │  │ [■■■■■■■■] Richmond, VA June 2026             │   │
               │  │ [■ photo ■] Jun 12–15 · 4 days               │   │
               │  │ [■■■■■■■■] 2 travelers · David & Lynsie      │   │
               │  │            ✈️ Flights booked · $339.96        │   │
               │  │            Status: Planning 🟡                │   │
               │  │                          [ Open Trip → ]      │   │
               │  └──────────────────────────────────────────────┘   │
               │                                                      │
               │  PAST TRIPS  ▾                                      │
               │  (collapsed — click to expand)                      │
               └──────────────────────────────────────────────────────┘
```

---

## Screen 5 — Trip Detail Page (Overview Tab + Flights Section Open)

```
┌──────────────┬──────────────────────────────────────────────────────┐
│  ✈️ VP       │  Texas Road Trip 2026                                │
│              │  Mar 31 – Apr 5 · 2 travelers  [Share ↗] [··· ]    │
│  🏠 Dashboard├────────────────────────────────────────────────────  │
│  ✈️ My Trips │  [ Overview ]  [ Itinerary ]  [ Explore ]           │  ← 3 tabs
│  › Texas '26 ├──────────────┬─────────────────────────────────────  │
│   Chicago    │              │                                       │
│   Richmond   │  PLANNING    │  ✈️ Flights                  [+ Add]  │
│              │              │  ─────────────────────────────────── │
│──────────────│  📋 Summary  │                                       │
│  🔔 Alerts 2 │  ✈️ Flights  │  Status filter: [All▾][💡][✅][🔖]   │
│  👤 Profile  │   ← active  │                                       │
│  ⚙️ Settings  │  🏨 Stays    │  ┌───────────────────────────────┐   │
│              │  🍽 Food     │  │ [■] United Airlines           │   │
│  ───────────-│  🎯 Things   │  │     MSP → DFW                 │   │
│  [●] David J.│  🚗 Car      │  │     Mar 31 · 8:15am → 11:30am │   │
└──────────────│  📅 Events   │  │     Conf: #ABC123             │   │
               │  ✅ Todos    │  │     🔖 Booked                 │   │
               │              │  │             [✏️ Edit]          │   │
               │  ──────────  │  └───────────────────────────────┘   │
               │  ✨ AI Chat  │                                       │
               │              │  ┌───────────────────────────────┐   │
               │              │  │ [■] Return: DFW → MSP         │   │
               │              │  │     Apr 5 · 3:45pm → 7:20pm   │   │
               │              │  │     Conf: #ABC124             │   │
               │              │  │     🔖 Booked                 │   │
               │              │  │             [✏️ Edit]          │   │
               │              │  └───────────────────────────────┘   │
               │              │                                       │
               │              │  ┌───────────────────────────────┐   │
               │              │  │ 💡 Southwest MSP → DAL        │   │
               │              │  │     Apr 5 · 2:00pm → 4:30pm   │   │
               │              │  │     $189/person · Nonstop     │   │
               │              │  │     💡 Suggested              │   │
               │              │  │  [+ Add to Plan] [View →]     │   │
               │              │  └───────────────────────────────┘   │
               │              │                                       │
               │              │  ✨ Ask AI about flights →           │
               └──────────────┴─────────────────────────────────────  │
```

---

## Screen 6 — AI Chat / Recommendations Panel

*Shown open alongside the Food & Drinks section*

```
┌──────────────┬───────────────────────────┬─────────────────────────┐
│  ✈️ VP       │  🍽 Food & Drinks  [+ Add] │  ✨ AI — Food & Drinks  │
│              │  ─────────────────────────│  ─────────────────────── │
│  PLANNING    │                           │  "Ask me anything about  │
│              │  ┌───────────────────┐    │   food in Austin"        │
│  📋 Summary  │  │[■] Franklin BBQ   │    │                         │
│  ✈️ Flights  │  │    BBQ · Downtown │    │  Suggested prompts:      │
│  🏨 Stays    │  │    $$ · 2-3 hrs   │    │  ┌─────────────────────┐ │
│  🍽 Food     │  │    🔖 Booked      │    │  │Best BBQ near        │ │
│   ← active  │  │    Conf: #XYZ     │    │  │downtown Austin      │ │
│  🎯 Things   │  └───────────────────┘    │  └─────────────────────┘ │
│  🚗 Car      │                           │  ┌─────────────────────┐ │
│  📅 Events   │  ┌───────────────────┐    │  │Drinks after dinner  │ │
│  ✅ Todos    │  │[■] Uchi           │    │  └─────────────────────┘ │
│              │  │    Japanese · SoCo│    │  ┌─────────────────────┐ │
│  ──────────  │  │    $$$ · 2 hrs    │    │  │Iconic Austin        │ │
│  ✨ AI Chat  │  │    ✅ Selected    │    │  │breakfast spots      │ │
│              │  └───────────────────┘    │  └─────────────────────┘ │
│              │                           │                         │
│              │                           │  ─────────────────────── │
│              │                           │                         │
│              │                           │  🤖 Here are the top    │
│              │                           │  BBQ spots near Austin  │
│              │                           │  downtown, matched to   │
│              │                           │  your profile:          │
│              │                           │                         │
│              │                           │  ┌─────────────────────┐ │
│              │                           │  │[■] Franklin BBQ     │ │
│              │                           │  │ BBQ · $$ · 2-3 hrs  │ │
│              │                           │  │ ⭐ 4.9              │ │
│              │                           │  │ Regional Specialty  │ │
│              │                           │  │ "Austin's most      │ │
│              │                           │  │  iconic brisket"    │ │
│              │                           │  │[✓ Added] [Map →]   │ │
│              │                           │  └─────────────────────┘ │
│              │                           │                         │
│              │                           │  ┌─────────────────────┐ │
│              │                           │  │[■] La Barbecue      │ │
│              │                           │  │ BBQ · $$ · 1-2 hrs  │ │
│              │                           │  │ ⭐ 4.8              │ │
│              │                           │  │ [+ Add] [Map →]    │ │
│              │                           │  └─────────────────────┘ │
│              │                           │                         │
│              │                           │  ─────────────────────── │
│              │                           │  ┌─────────────────────┐ │
│              │                           │  │ Ask a follow-up...  │ │
│              │                           │  └──────────────[→]───┘ │
└──────────────┴───────────────────────────┴─────────────────────────┘
```

---

## Screen 7 — Things To Do (Browse + Select)

```
┌──────────────┬──────────────────────────────────────────────────────┐
│  ✈️ VP       │  🎯 Things To Do                            [+ Add]  │
│              │  ──────────────────────────────────────────────────  │
│  PLANNING    │  [🔍 Search activities...]                           │
│              │  [All▾][Outdoor][Food][Culture][Tours][Nightlife]    │  ← category chips
│  📋 Summary  │  Price:[All▾]  Duration:[All▾]  Sort:[Recommended▾] │
│  ✈️ Flights  ├─────────────────────────────┬────────────────────── │
│  🏨 Stays    │                             │                       │
│  🍽 Food     │  ┌──────────────────────┐  │  [■■■■■■■■■■■■■■■■■]  │
│  🎯 Things   │  │[■■■] Barton Springs  │  │  [■                 ■]  │
│   ← active  │  │       Pool           │  │  [■   Google Map    ■]  │
│  🚗 Car      │  │  Outdoor · Free      │  │  [■   pins for all  ■]  │
│  📅 Events   │  │  2-4 hrs            │  │  [■   activities    ■]  │
│  ✅ Todos    │  │  💡 Suggested        │  │  [■                 ■]  │
│              │  │  [+ Add] [→ Details] │  │  [■■■■■■■■■■■■■■■■■]  │  ← map right panel
│  ──────────  │  └──────────────────────┘  │                       │
│  ✨ AI Chat  │                             │  📍 Franklin BBQ      │  ← hovered pin
│              │  ┌──────────────────────┐  │  BBQ · ✅ Selected    │
│              │  │[■■■] Congress Ave    │  │  [View] [Directions]  │
│              │  │       Bats           │  │                       │
│              │  │  Nature · Free       │  │                       │
│              │  │  1-2 hrs            │  │                       │
│              │  │  🌟 Regional Special │  │                       │
│              │  │  💡 Suggested        │  │                       │
│              │  │  [+ Add] [→ Details] │  │                       │
│              │  └──────────────────────┘  │                       │
│              │                             │                       │
│              │  ┌──────────────────────┐  │                       │
│              │  │[■■■] Sixth Street    │  │                       │
│              │  │       Live Music     │  │                       │
│              │  │  Nightlife · $-$$    │  │                       │
│              │  │  3-5 hrs            │  │                       │
│              │  │  ✅ Selected         │  │                       │
│              │  │  [✓ Added] [Details] │  │                       │
│              │  └──────────────────────┘  │                       │
└──────────────┴─────────────────────────────┴───────────────────────┘
```

### Activity Detail Drawer (slides in from right, overlays map)

```
                              ┌──────────────────────────────────────┐
                              │  [✕ Close]                           │
                              │                                      │
                              │  [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]  │
                              │  [■   photo carousel                ■]│
                              │  [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]  │
                              │                                      │
                              │  Barton Springs Pool                 │
                              │  🌟 Regional Specialty               │
                              │  Outdoor · Swimming · Free           │
                              │                                      │
                              │  ⭐ 4.8  ·  Free admission           │
                              │  🕐 2–4 hours  ·  Open daily         │
                              │                                      │
                              │  "Austin's beloved natural           │
                              │   spring-fed pool — a locals'        │
                              │   summertime institution."           │
                              │                                      │
                              │  What to know:                       │
                              │  • $9 adult admission (weekends)     │
                              │  • Free on weekdays before 8am       │
                              │  • Bring towel + sunscreen           │
                              │                                      │
                              │  📍 2101 Barton Springs Rd, Austin   │
                              │  [🗺 View on Google Maps →]          │
                              │                                      │
                              │  Nearby on your plan:                │
                              │  → Franklin BBQ (2.1 mi)             │
                              │  → South Congress Ave (1.8 mi)       │
                              │                                      │
                              │       [ + Add to Plan ]              │
                              └──────────────────────────────────────┘
```

---

## Screen 8 — Stays Search Results (Hotels + Airbnb)

```
┌──────────────┬──────────────────────────────────────────────────────┐
│  ✈️ VP       │  🏨 Stays                                   [+ Add]  │
│              │  ──────────────────────────────────────────────────  │
│  PLANNING    │  Mar 31 – Apr 5 · 2 guests                          │
│              │  [🔍 Search area...]  [Type: All▾]  [Price▾][★▾]    │
│  📋 Summary  │                                                      │
│  ✈️ Flights  │  Showing:  (●) All  (○) Hotels  (○) Airbnb         │  ← toggle
│  🏨 Stays    │  Sort: [Recommended▾]                               │
│   ← active  │  ──────────────────────────────────────────────────  │
│  🍽 Food     │                                                      │
│  🎯 Things   │  ┌────────────────────────────────────────────────┐ │
│  🚗 Car      │  │ [■■■■■] Hotel Van Zandt              HOTEL     │ │
│  📅 Events   │  │ [■photo■] Downtown Austin · 4★                  │ │
│  ✅ Todos    │  │ [■■■■■] $229/night · $1,145 total (5 nights)   │ │
│              │  │         Parking: $35/night                      │ │
│  ──────────  │  │         ⭐ 4.7 · Rooftop pool · Live music      │ │
│  ✨ AI Chat  │  │         💡 Suggested                            │ │
│              │  │                  [+ Add to Plan]  [Details →]  │ │
│              │  └────────────────────────────────────────────────┘ │
│              │                                                      │
│              │  ┌────────────────────────────────────────────────┐ │
│              │  │ [■■■■■] South Congress Airbnb        AIRBNB    │ │
│              │  │ [■photo■] South Congress · Entire home          │ │
│              │  │ [■■■■■] $185/night · $925 total (5 nights)    │ │
│              │  │         Free parking · 2 bed / 1 bath          │ │
│              │  │         ⭐ 4.95 · "Austin local feel"           │ │
│              │  │         💡 Suggested                            │ │
│              │  │                  [+ Add to Plan]  [Details →]  │ │
│              │  └────────────────────────────────────────────────┘ │
│              │                                                      │
│              │  ┌────────────────────────────────────────────────┐ │
│              │  │ [■■■■■] Hyatt Regency Austin         HOTEL     │ │
│              │  │ [■photo■] Downtown · 4★                         │ │
│              │  │ [■■■■■] $195/night · $975 total (5 nights)    │ │
│              │  │         Parking: $42/night · Valet             │ │
│              │  │         ⭐ 4.5 · City views · Restaurant        │ │
│              │  │         💡 Suggested                            │ │
│              │  │                  [+ Add to Plan]  [Details →]  │ │
│              │  └────────────────────────────────────────────────┘ │
└──────────────┴──────────────────────────────────────────────────────┘
```

---

## Screen 9 — Daily Itinerary / Calendar View with Weather

```
┌──────────────┬──────────────────────────────────────────────────────┐
│  ✈️ VP       │  Texas Road Trip 2026                                │
│              │  [Share ↗]                                           │
│  PLANNING    ├────────────────────────────────────────────────────  │
│              │  [ Overview ]  [ Itinerary ]  [ Explore ]           │
│  📋 Summary  ├────────────────────────────────────────────────────  │
│  ✈️ Flights  │                                                      │
│  🏨 Stays    │  [Tue 3/31][Wed 4/1][Thu 4/2][Fri 4/3][Sat 4/4]    │  ← day tabs
│  🍽 Food     │                  ↑ active                            │
│  🎯 Things   ├────────────────────────────────┬───────────────────  │
│  🚗 Car      │                                │                    │
│  📅 Events   │  ☀️ Wednesday, April 1          │  [■■■■■■■■■■■■]   │
│  ✅ Todos    │  Austin, TX · 74°F · Sunny     │  [■             ■]  │
│              │  ─────────────────────────     │  [■  Day route  ■]  │
│  ──────────  │                                │  [■  mini-map   ■]  │
│  ✨ AI Chat  │  9:00am                        │  [■  with stops ■]  │
│              │  ⠿ Franklin BBQ           🔖  │  [■             ■]  │
│              │    900 E 11th St · 2-3 hrs     │  [■■■■■■■■■■■■]   │
│              │    Conf: #RES123               │                    │
│              │    [🗺 Directions]  [✏️]       │  Driving today:    │
│              │                                │  ~45 min total     │
│              │  11:30am                       │                    │
│              │  ⠿ 🚗 Drive to Waco       ──  │  Est. cost today:  │
│              │    I-35 N · 1hr 45min          │  ~$85/person       │
│              │                                │                    │
│              │  1:30pm                        │                    │
│              │  ⠿ Magnolia Market        ✅  │                    │
│              │    601 Webster Ave, Waco       │                    │
│              │    2-3 hrs · Free              │                    │
│              │    [🗺 Directions]  [✏️]       │                    │
│              │                                │                    │
│              │  4:30pm                        │                    │
│              │  ⠿ 🚗 Drive to Austin    ──   │                    │
│              │    I-35 S · 1hr 45min          │                    │
│              │                                │                    │
│              │  7:00pm                        │                    │
│              │  ⠿ Uchi Restaurant        🔖  │                    │
│              │    801 S Lamar · $$$           │                    │
│              │    🔔 Reservation 7:00pm       │                    │
│              │    Conf: #UCH456               │                    │
│              │    [🗺 Directions]  [✏️]       │                    │
│              │                                │                    │
│              │  ─────────────────────────     │                    │
│              │  [+ Add item ▾]                │                    │
│              │   Search saved · Custom · AI   │                    │
└──────────────┴────────────────────────────────┴───────────────────  │
```

---

## Screen 10 — Share Trip Modal

```
               ┌──────────────────────────────────────────────────┐
               │  Share "Texas Road Trip 2026"          [✕ Close] │
               │  ──────────────────────────────────────────────  │
               │                                                  │
               │  Invite people                                   │
               │  ┌──────────────────────────────┐ [Can Edit ▾]  │
               │  │  name or email address...    │ [ Send ]      │
               │  └──────────────────────────────┘               │
               │                                                  │
               │  Role options:                                   │
               │  (●) Can Edit  — add/remove items, enter res.   │
               │  (○) Can View  — read only, no edits            │
               │                                                  │
               │  ──────────────────────────────────────────────  │
               │  People with access                              │
               │                                                  │
               │  👤 David Johnson (you)          Owner          │
               │  👤 Lynsie Johnson               Can Edit  [▾][✕]│
               │                                                  │
               │  ──────────────────────────────────────────────  │
               │  Share a link                                    │
               │                                                  │
               │  [🔗 Copy read-only link ]                       │
               │     Anyone with this link can view — no login   │
               │     required                                     │
               │                                                  │
               │  [🔗 Copy edit link ]  (owner only)             │
               │     Recipient must have an account              │
               │                                                  │
               └──────────────────────────────────────────────────┘
```

---

## Screen 11 — Mobile View (Travel Mode / Today)

```
┌─────────────────────────────────┐
│  ☰   VacationPlanner      🔔 2  │  ← top bar
├─────────────────────────────────┤
│                                 │
│  Texas Road Trip                │
│  Day 3 of 6  ·  Austin, TX     │
│                                 │
├─────────────────────────────────┤
│                                 │
│  ☀️ Wednesday, April 1          │
│  74°F · Sunny                   │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  9:00am                         │
│  Franklin BBQ              🔖  │
│  900 E 11th St, Austin         │
│  [🗺 Map]  [↗ Directions]      │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  11:30am                        │
│  🚗 Drive to Waco          ──  │
│  I-35 N  ·  1hr 45min          │
│  [↗ Directions]                │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  1:30pm                         │
│  Magnolia Market           ✅  │
│  601 Webster Ave, Waco         │
│  [🗺 Map]  [↗ Directions]      │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  7:00pm                         │
│  Uchi Restaurant           🔖  │
│  801 S Lamar, Austin           │
│  🔔 Reservation · 7:00pm       │
│  Conf #: UCH456                │
│  [🗺 Map]  [↗ Directions]      │
│                                 │
│  ─────────────────────────────  │
│                                 │
│  [← Yesterday]   [Tomorrow →]  │
│                                 │
├─────────────────────────────────┤
│  🗺️ Map  📋 Today  🔔  📄 Trip  │  ← bottom nav
└─────────────────────────────────┘
```

---

## Key Design Decisions Captured in This Phase

| Decision | Choice |
|---|---|
| Overview section click behavior | Full panel replacement (option A) — content fills the full right area |
| AI panel position (desktop) | Third column — opens alongside section content |
| AI panel position (mobile) | Bottom sheet |
| Map panel in Things To Do | Right column, always visible on desktop |
| Activity detail | Slide-in drawer from right (overlays the map) |
| Stays cards | Hotel and Airbnb in same list, labeled with type badge |
| Itinerary map | Sticky right panel, syncs to scrolled day items |
| Mobile bottom nav | 4 items: Map · Today · Alerts · Trip |
| Share modal | Inline modal with email invite + link copying |
| Drag handles on itinerary | Visible ⠿ handle on all time-block items |
