# Design Decisions Log

Running log of all product and design decisions made during the VacationPlanner planning process.

**Project Start**: March 17, 2026

---

## Product Decisions

| # | Decision | Choice | Rationale | Date |
|---|---|---|---|---|
| 1 | Target audience | All traveler types (couples, families, solo, groups) — positioned as a travel agent replacement | Broadest reach; personas cover all archetypes | 2026-03-17 |
| 2 | v1 launch scope | Public product with open signups | Skip invite-only; build for real-world use from the start | 2026-03-17 |
| 3 | Primary visual inspiration | Wanderlog | Map-forward, itinerary tabs, drawer components, left nav | 2026-03-17 |
| 4 | Secondary visual inspiration | Notion | Blank canvas AI prompt for trip kickoff, side panel with example prompts | 2026-03-17 |
| 5 | Style direction | Clean modern, maps-forward, white space, travel photography, icons, fun/explorative | Wander-lust aesthetic | 2026-03-17 |
| 6 | 80/20 Best Value rule | Off by default — surfaced as "Value Mode" in budget settings | Not all users are value-focused; makes it optional and personal | 2026-03-17 |
| 7 | Notification delivery (v1) | In-app notifications only | Keep scope tight; email/SMS is future | 2026-03-17 |
| 8 | Notification delivery (future) | Email + SMS | Planned for a future release | 2026-03-17 |
| 9 | Alert types | Flight check-in reminders, delays, cancellations, gate changes, booking reminders | Real traveler pain points | 2026-03-17 |
| 10 | Collaboration model | Trip creator controls permissions (edit vs. view per person) | Prevents accidental edits; creator owns the plan | 2026-03-17 |
| 11 | AI kickoff UX | Blank canvas prompt (Notion-style) as the first screen after onboarding | Lowers planning barrier; feels like talking to a travel agent | 2026-03-17 |
| 12 | AI gap-filling behavior | AI asks clarifying questions only for what's missing; skips anything already in the prompt | Reduces friction; respects user's existing knowledge | 2026-03-17 |
| 13 | Profile completion behavior | Wizard is skippable at every step; gentle nudge shown on first trip creation | Don't gate the app; personalization improves over time | 2026-03-17 |
| 14 | Trip dashboard layout | Airbnb-style cards with photo, trip name, dates, travelers, status | Visual, scannable, familiar UX pattern | 2026-03-17 |
| 15 | Item status system | 3 states: 💡 Suggested → ✅ Selected → ✅ Booked (with confirmation #) | Clarity — never implies something is confirmed unless it is | 2026-03-17 |
| 16 | Native app (v1) | No native app — web-responsive + PWA first | Faster to ship; covers mobile use case sufficiently | 2026-03-17 |
| 17 | In-app booking/payments | No — link out to booking sites | Avoids payment complexity; keeps scope focused | 2026-03-17 |
| 18 | Global navigation | Persistent left sidebar (desktop) / hamburger overlay (mobile) | Familiar pattern; always accessible | 2026-03-17 |
| 19 | Trip navigation top-level | 3 tabs: Overview / Itinerary / Explore (Wanderlog pattern) | Matches inspiration; clean separation of planning vs. scheduling vs. discovery | 2026-03-17 |
| 20 | Overview section navigation | Left nav → drawer/panel content (Wanderlog pattern) | Keeps context; sections feel like drawers not page navigations | 2026-03-17 |
| 21 | Itinerary layout | Day tabs + timeline + right-panel mini-map | Clear day-by-day structure with geographic context always visible | 2026-03-17 |
| 22 | Explore layout | Full-bleed map + bottom card strip + floating AI button | Maps-forward; mirrors Google Maps UX people already know | 2026-03-17 |
| 23 | Mobile AI panel | Bottom sheet (not side drawer) | Side drawer is too narrow on mobile; bottom sheet gives more space | 2026-03-17 |
| 24 | Item ordering in sections | Booked → Selected → Suggested | Confirmed things surface first; most actionable at a glance | 2026-03-17 |
| 25 | Overview section click behavior | Full panel replacement (option A) | Cleanest; avoids nested drawers and back-button confusion | 2026-03-17 |
| 26 | AI panel position (desktop) | Third column, opens alongside section content | Keeps context visible while chatting | 2026-03-17 |
| 27 | AI panel position (mobile) | Bottom sheet | Side drawer too narrow on mobile | 2026-03-17 |
| 28 | Things To Do map | Right column, always visible on desktop | Geography always in context while browsing | 2026-03-17 |
| 29 | Activity detail UI | Slide-in drawer from right (overlays map) | Progressive disclosure; doesn't navigate away | 2026-03-17 |
| 30 | Stays card list | Hotels + Airbnb in same list with type badge | No separate tabs; unified comparison | 2026-03-17 |
| 31 | Itinerary map panel | Sticky right panel, syncs to scrolled items | Always shows where you are in the day geographically | 2026-03-17 |
| 32 | Mobile bottom nav items | Map · Today · Alerts · Trip (4 items) | Covers all in-trip use cases within 1 tap | 2026-03-17 |
| 33 | Primary accent color | Navy `#1B3A6B` | Wanderlog-inspired but navy replaces orange | 2026-03-17 |
| 34 | Background system | White `#FFFFFF` + Light Grey `#F5F7FA` | Clean, airy, Wanderlog-style | 2026-03-17 |
| 35 | Typography | Inter | Clean modern, highly legible, matches aesthetic | 2026-03-17 |
| 36 | Icon library | Lucide Icons | Open source, consistent 1.5px stroke, pairs with Inter | 2026-03-17 |
| 37 | Map pin color system | Navy=Booked, Teal=Selected, Grey=Suggested | Status always visible on map without text | 2026-03-17 |
| 38 | Active nav indicator | 3px left navy border + light navy bg tint | Clear without being heavy | 2026-03-17 |
| 39 | AI panel header | Navy background | Clearly signals AI context vs. content | 2026-03-17 |
| 40 | Interaction model | Optimistic UI — instant feedback + undo toasts | Feels fast and responsive | 2026-03-17 |
| 41 | Regional Specialty color | Warm Gold `#B45309` | Distinct from navy system; warm/authentic feel | 2026-03-17 |

---

## Technical Integration Decisions

| # | Integration | Decision | Notes | Date |
|---|---|---|---|---|
| 1 | AI | Claude Sonnet 4.6 | Used for trip kickoff, per-section recommendations, itinerary generation, regional specialties | 2026-03-17 |
| 2 | Maps | Google Maps / Google Places API | Hotel search, restaurant discovery, embedded maps, directions | 2026-03-17 |
| 3 | Short-term rentals | OpenBnB (Airbnb) | Displayed alongside hotel results | 2026-03-17 |
| 4 | Weather | Weather API (TBD) | Trip-level forecast + per-day on itinerary | 2026-03-17 |
| 5 | Calendar export | .ics file generation | Syncs with Google Calendar / Apple Calendar | 2026-03-17 |
| 6 | Auth | Email + Google OAuth | Google OAuth for frictionless signup | 2026-03-17 |

---

## Open Questions / TBD

| # | Question | Status |
|---|---|---|
| 1 | Which weather API? (OpenWeather, Weather.gov, Tomorrow.io, etc.) | TBD |
| 2 | Flight status data provider? (FlightAware, AeroDataBox, etc.) | TBD |
| 3 | Tech stack for frontend / backend? | TBD — to be decided in architecture phase |
| 4 | Database / hosting? | TBD |
| 5 | Real-time collaboration mechanism? (WebSockets, Liveblocks, etc.) | TBD |

---

## Design Phase Progress

| Phase | Title | Status |
|---|---|---|
| Phase 1 | Discovery & Definition | ✅ Complete |
| Phase 2 | Customer Journey & Flows | ✅ Complete |
| Phase 3 | Information Architecture | ✅ Complete |
| Phase 4 | Wireframes & UI Concepts | ✅ Complete |
| Phase 5 | Design System Foundations | ✅ Complete |
| Phase 6 | Storyboard | ✅ Complete |
