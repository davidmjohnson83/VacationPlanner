# Phase 2 — Customer Journey & Flows

**Last Updated**: March 17, 2026  
**Status**: ✅ Complete

---

## End-to-End Customer Journey Map

| Stage | User Action | System Response | Emotion | Drop-off Risk |
|---|---|---|---|---|
| **1. Aware** | Sees ad, shared trip link, or word of mouth | Marketing/landing page loads | Curious, skeptical | High — must hook in 5 seconds |
| **2. Interested** | Scrolls landing page, watches demo | Feature highlights, social proof, sample itinerary | Intrigued | Moderate — don't overwhelm |
| **3. Sign Up** | Clicks "Start Planning Free" | OAuth / email signup, minimal friction | Hopeful | Low if friction is low |
| **4. Onboard** | Builds traveler profile (or skips) | Step-by-step wizard, skippable at every step | Engaged | Moderate — don't make it feel like paperwork |
| **5. First Trip** | Lands on blank canvas prompt | AI kickoff — "Tell me about your trip..." | Excited, possibly unsure what to type | High — this is the key activation moment |
| **6. AI Generates Plan** | Reviews AI-generated trip skeleton | Trip sections auto-populated with suggestions | Delighted or underwhelmed | High — quality of first response is make-or-break |
| **7. Refine** | Edits, adds/removes activities, enters bookings | Real-time updates, map refreshes, status badges change | Confident, in control | Low once in the flow |
| **8. Invite** | Shares trip with partner/group | Collaborator gets email invite or link | Social, collaborative | Low |
| **9. Collaborate** | Partner comments, adds ideas | Real-time updates, notifications | Engaged, team feeling | Low |
| **10. Pre-Travel** | Receives flight check-in alert | In-app notification with check-in link | Relieved ("glad the app caught that") | — |
| **11. Traveling** | Opens app on phone mid-trip | Simplified daily view — what's next, map, weather | Calm, prepared | — |
| **12. Return** | Trip auto-archives or user marks complete | Trip moves to "Past Trips", memories preserved | Nostalgic, satisfied | — |

---

## Core User Flows

---

### Flow 1 — New User Onboarding + Profile Creation

```
[Landing Page]
        │
        ▼
[Click "Start Planning Free"]
        │
        ▼
[Sign Up Screen]
  ├── Google OAuth  ──────────────────────┐
  └── Email + Password                   │
        │                                │
        ▼                                ▼
[Email Verification]           [Account created instantly]
        │                                │
        └──────────────┬─────────────────┘
                       ▼
        [Profile Wizard — Step 1 of 4]
         "Tell us about yourself"
         • Name, hometown
         • Countries/states visited (tag cloud)
         [Skip for now] available at every step
        │
        ▼
        [Step 2 of 4 — Interests]
         • Multi-select interest tags
           (BBQ, Wineries, Hiking, Live Music,
            Distilleries, Cooking Classes, etc.)
         • Don't-likes (optional — "Less of this")
        │
        ▼
        [Step 3 of 4 — Travel Style]
         • Pace: Relaxed / Balanced / Packed
         • Budget: Budget / Mid-range / Splurge
         • Value Mode: On/Off (surfaces "Best Value"
           badges on recommendations when enabled)
         • Accommodation: Hotel / Airbnb / Either
         • Dietary restrictions (optional)
        │
        ▼
        [Step 4 of 4 — Favorite Places]
         • Type a place name → search autocomplete
         • Add up to 5 favorites (used to tune AI)
         • "Skip for now" available
        │
        ▼
        [All done! → Blank Canvas / Trip Kickoff]
```

**Design notes:**
- Progress indicator (1 of 4) always visible
- Every step has a prominent "Skip for now" — don't gate the app behind profile completion
- If user skips profile, a gentle nudge appears on first trip creation:
  "Complete your profile to get personalized recommendations" with a [Complete Profile] link
- Interests step uses a visual tag-chip grid, not a form
- Favorite places uses Google Places autocomplete

---

### Flow 2 — Creating a New Trip (AI Kickoff / Blank Canvas)

```
[Blank Canvas — "Your next adventure starts here"]
        │
        ▼
[Large centered prompt input]
 "I'd like to plan a 5-day BBQ road trip 
  through Texas for 2 in late March..."
  
  [Example prompts beneath input]
  • "Weekend in Chicago with my partner"
  • "Family road trip — 4 people, kids ages 8 and 11"
  • "Group trip to Nashville — 6 friends, long weekend"
  • "I already have flights booked to Richmond, 
     help me plan the rest"
        │
        ▼
[Optional quick-set fields appear below prompt]
 • Destination (auto-parsed from prompt, editable)
 • Date range (calendar picker)
 • Travelers (select from saved profiles or add new)
        │
        ▼
[Submit → AI clarifies gaps before generating]
 AI asks only what it needs to know:
 • Flying or driving?
 • Departing from which city/airport?
 • How many people are traveling?
 • Any dates already locked in?
 • Any bookings already made?
 (Skips questions already answered in the prompt)
        │
        ▼
[User answers → AI processes]
 Loading state: animated travel-themed skeleton
 "Building your Texas road trip..."
        │
        ▼
[Trip scaffolded — navigate to Trip Detail page]
 All sections pre-populated with:
 • Suggested flights (if not already provided)
 • Top 3 stay options (hotels + Airbnb)
 • 10–15 Things To Do (ranked, interest-matched)
 • Top restaurants per day
 • Day-by-day itinerary draft
 • Regional specialty callouts
 • Weather forecast for the window
```

**Design notes:**
- AI understands partial info — it fills gaps intelligently and flags assumptions
- If user says "I already have flights booked," the AI prompts for confirmation details
  OR lets them fill flights manually while handling all other sections
- Profile completion nudge shown inline if profile is incomplete:
  "We noticed your profile isn't complete — your recommendations may be less personalized. [Fix this →]"

---

### Flow 3 — AI-Assisted Recommendations (Section-Level)

```
[User is on any trip section, e.g., Food & Drinks]
        │
        ▼
[AI Side Panel — collapsed by default]
 Icon: sparkle/wand button on the right edge
 Opens as a slide-in drawer (~360px wide)
        │
        ▼
[Side Panel Header]
 "Ask about Food & Drinks in Austin"
 
 [Suggested example prompts]
 • "Find me the best BBQ spots near downtown"
 • "Where should we go for drinks after dinner?"
 • "Vegetarian-friendly brunch options?"
 • "What's the most iconic local dish here?"
        │
        ▼
[User types or taps an example prompt]
        │
        ▼
[AI responds with recommendation cards in the panel]
 Each card shows:
 • Name + photo
 • Category tag (BBQ / Bar / Brunch)
 • "Regional Specialty" callout (where applicable)
 • "Best Value" badge (only if Value Mode is ON in budget settings)
 • Price range
 • ⭐ Rating + short AI rationale
 • [+ Add to Plan] button
 • [View on Map] link
        │
        ├── [+ Add to Plan] clicked
        │         │
        │         ▼
        │   Item appears in the section list
        │   Status: 💡 Suggested
        │   Side panel stays open for continued browsing
        │
        └── [Continue chatting] in panel
```

**Design notes:**
- The AI panel is persistent within a trip — it remembers conversation context for that trip
- It knows all traveler profiles for this trip — recommendations are group-aware
- Panel overlays with a light backdrop; does not push main content
- The panel is available on every trip section tab

---

### Flow 4 — Browsing and Selecting Things To Do

```
[Things To Do section of a trip]
        │
        ▼
[Two-panel layout]
 LEFT: List of activity cards (scrollable)
 RIGHT: Map with all activities pinned
        │
        ▼
[Filter bar at top]
 • Category: All / Outdoor / Food & Drink / Culture 
             / Tours / Nightlife / Shopping
 • Price: Free / $ / $$ / $$$
 • Duration: < 1hr / Half day / Full day
 • Status: All / Suggested / Selected / Booked
 • Sort: Recommended / Price Low-High / Rating / Distance
        │
        ▼
[Each activity card shows]
 • Photo thumbnail
 • Name + short description
 • Category icon
 • Price per person
 • Time needed
 • "Regional Specialty" ribbon (if applicable)
 • "Best Value" badge (only if Value Mode is ON)
 • Status badge: 💡 Suggested
 • [♡ Save] [+ Add to Plan] [→ Details]
        │
        ├── [→ Details] → Drawer slides in from right
        │    Full detail: photos, hours, booking link,
        │    Google Maps link, AI tip, "What to know",
        │    proximity to other items on the plan
        │
        ├── [+ Add to Plan]
        │    → Status changes to ✅ Selected
        │    → Pin on map highlights
        │    → Prompt: "Add to a specific day?" (optional)
        │
        └── Map pin clicked
             → Mini card popover on map
             → [View Details] or [+ Add to Plan]
```

---

### Flow 5 — Entering a Reservation / Booking Confirmation

```
[Any section — e.g., Flights, Stays, Car Rental]
        │
        ▼
[Item with status: 💡 Suggested or ✅ Selected]
        │
        ▼
[Click "Enter Reservation" or the item's edit (✏️) icon]
        │
        ▼
[Reservation Drawer slides in]
 Contextual fields per category:

 FLIGHTS:
 • Airline + flight number
 • Departure / arrival airports
 • Departure date + time / Arrival date + time
 • Confirmation number
 • Seat numbers (optional)
 • Checked bags (optional)
 • Passenger names

 STAYS:
 • Hotel / Airbnb name (pre-filled if from search)
 • Check-in date + time
 • Check-out date + time
 • Confirmation number
 • Address (pre-filled)
 • Notes (parking info, access code, etc.)

 CAR RENTAL:
 • Company + location
 • Pickup / return date + time
 • Confirmation number
 • Vehicle class
        │
        ▼
[Save] → Status updates to ✅ Booked
          Confirmation # displayed on card
          Item locked from accidental edits
          (edit icon still visible but requires confirm)
```

---

### Flow 6 — Building the Daily Itinerary

```
[Itinerary section — tabs across top: Day 1, Day 2, ...]
        │
        ▼
[Each day tab shows]
 Header: Date + Day of week + Weather forecast
         (icon + high/low + condition)
        │
        ▼
[Time-blocked list for the day]
 Each block:
 • Time (editable)
 • Activity/meal/drive name
 • Location + Google Maps link
 • Duration estimate
 • Notes field (inline editable)
 • Status badge
 • Drag handle (reorder)
        │
        ▼
[Bottom of each day: "+ Add item" button]
 Options:
 ├── Search from Selected/Saved items
 │    (quick-add from Things To Do, Stays, etc.)
 ├── Add custom item (free text)
 └── Ask AI ("What should we do Tuesday afternoon
      near our hotel in Austin?")
        │
        ▼
[Right panel: mini-map for the day]
 Shows route between the day's stops in order
 Travel time estimates between each stop
        │
        ▼
[Day summary footer]
 • Estimated total drive/transit time
 • Estimated cost for the day
 • Weather summary
```

---

### Flow 7 — Sharing a Trip

```
[Trip Detail page — top right area]
[Share button (person+ icon)]
        │
        ▼
[Share Modal]
 ┌─────────────────────────────────────────┐
 │  Share "Texas Road Trip 2026"           │
 │                                         │
 │  [Invite by email]                      │
 │  ┌───────────────────────┐ [Can Edit ▾] │
 │  │ email@example.com     │ [Send]       │
 │  └───────────────────────┘              │
 │                                         │
 │  Role options: Can Edit / Can View      │
 │  (Trip creator controls all permissions)│
 │                                         │
 │  Current collaborators:                 │
 │  👤 Lynsie Johnson   (Can Edit)  [✏️][✕]│
 │                                         │
 │  ─────── Or share a link ────────       │
 │  [🔗 Copy read-only link]               │
 │  [🔗 Copy edit link]  (owner only)      │
 │                                         │
 │  Anyone with the link can view          │
 │  (no account required to view)          │
 └─────────────────────────────────────────┘
        │
        ▼
Invitee receives:
 • In-app notification (if existing user)
 • Email invite with preview of the trip
        │
        ▼
Invitee clicks link →
 If no account: prompted to create one, then
                lands on the trip
 If existing user: lands directly on the trip
```

**Permission rules:**
- Trip creator: full control including delete, share, permission management
- Can Edit: add/remove items, enter reservations, comment, build itinerary
- Can View: read-only, no edits, can still comment

---

### Flow 8 — Using the App While Traveling (Mobile)

```
[User opens app on phone, day of travel]
        │
        ▼
[Home screen shows active trip banner]
 "Texas Road Trip — Day 3 of 6 · Austin"
 [View Today] button
        │
        ▼
[Today View — mobile optimized]
 Simplified single-column layout:

 ┌─────────────────────────────┐
 │ ☀️ Tuesday, April 2          │
 │ Austin, TX · 74°F Sunny     │
 │                             │
 │ 9:00am  Franklin BBQ        │
 │         900 E 11th St       │
 │         [Map] [Directions]  │
 │                             │
 │ 12:30pm Drive to Winery     │
 │         ~45 min             │
 │                             │
 │ 2:00pm  Becker Vineyards    │
 │         [Map] [Directions]  │
 │                             │
 │ 7:00pm  Uchi Restaurant     │
 │         🔔 Reservation 7pm  │
 │         Conf: #XYZ123       │
 │         [Map] [Directions]  │
 └─────────────────────────────┘

 [← Yesterday]        [Tomorrow →]
        │
        ▼
[Persistent bottom bar while traveling]
 🗺️ Map  |  📋 Today  |  🔔 Alerts  |  📄 Trip
```

**Design notes:**
- "Directions" links open native maps app (Google Maps / Apple Maps by device)
- Reservation confirmation numbers are surfaced directly — no digging required
- Alert badge on the bell icon for flight/booking notifications
- "Trip" tab at bottom shows full trip detail in mobile-friendly layout

---

## Key Design Decisions Captured in This Phase

| Decision | Choice |
|---|---|
| Profile skip behavior | Allow skip; show gentle nudge on first trip creation |
| Trip dashboard layout | Airbnb-style cards (photo, trip name, dates, travelers, status) |
| Best Value / 80-20 badge | Optional, off by default — enabled via Value Mode in budget settings |
| Notification delivery (v1) | In-app only |
| Notification delivery (future) | Email + SMS |
| Collaboration permissions | Trip creator controls edit vs. view per collaborator |
| AI kickoff | Blank canvas prompt (Notion-style) — first thing after onboarding |
| AI gap-filling | AI asks only what's missing; skips questions already answered in prompt |
