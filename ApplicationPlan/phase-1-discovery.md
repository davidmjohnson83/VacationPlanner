# Phase 1 — Discovery & Definition

**Last Updated**: March 17, 2026  
**Status**: ✅ Complete

---

## User Personas

### Persona 1 — "The Trip Leader" (Primary)
**Archetype**: One half of a couple or small group who owns the planning

> *"I spend 10 hours researching a trip that a good travel agent could plan in 30 minutes. I just want great recommendations I can trust, fast."*

- **Age**: 30–45
- **Situation**: Plans 3–5 trips/year with a partner or small group of friends
- **Tech comfort**: High — comfortable with apps, expects things to just work
- **Goals**: Find authentic local experiences, not tourist traps. Stay on budget. Have everything in one place so nothing falls through the cracks.
- **Frustrations**: Scattered bookmarks, screenshots of restaurants, and notes in three different apps. Partner doesn't see the latest version of the plan. Forgot to check in to the flight.
- **Device use**: Desktop for planning, phone for executing while traveling

---

### Persona 2 — "The Family Organizer"
**Archetype**: Parent coordinating a trip for multiple people with wildly different preferences

> *"I need a plan that works for a 9-year-old AND my husband who just wants to relax AND my mother-in-law who wants to see history."*

- **Age**: 35–50
- **Situation**: 1–2 big family trips/year, 3–5 travelers with different ages and needs
- **Tech comfort**: Moderate — needs clear UI, not overwhelming
- **Goals**: Keep everyone happy, stay organized, not miss reservations, have a backup plan
- **Frustrations**: Coordinating logistics across multiple people. Losing reservation confirmations. Budget tracking is chaos.
- **Device use**: Mix of desktop and phone, shares plans with spouse via phone
- **Key needs**: Todo checklists, flight alerts, easy sharing, budget tracking

---

### Persona 3 — "The Group Coordinator"
**Archetype**: The friend who always organizes the group trip

> *"Everyone has opinions but I end up doing all the work. I want people to contribute without creating chaos."*

- **Age**: 25–40
- **Situation**: Annual group trips — birthday trips, bachelorette, friendsgiving, guys trips. 4–10 people, often flying from different cities.
- **Tech comfort**: High
- **Goals**: Collect everyone's availability and preferences, collaboratively build the plan, make sure nothing is forgotten
- **Frustrations**: Group chats exploding with suggestions nobody records. Conflicting flight schedules. People don't read the shared Google Doc.
- **Device use**: Mobile-heavy
- **Key needs**: Real-time collaboration, commenting on activities, alerts, shareable links

---

## Jobs To Be Done (JTBD)

| # | When I… | I want to… | So I can… |
|---|---|---|---|
| 1 | Start thinking about a new trip | Describe my trip in plain language and get an instant plan | Skip hours of research and start from a smart baseline |
| 2 | Choose restaurants and activities | See curated recommendations matched to my interests | Experience the destination like a local, not a tourist |
| 3 | Compare stays | See hotels AND Airbnbs side-by-side with real pricing | Make a confident decision without switching apps |
| 4 | Book something | Log the confirmation # in one place | Know exactly what's confirmed vs. still just an idea |
| 5 | Travel with a partner | Both have access to the live, up-to-date plan | Never be out of sync while traveling |
| 6 | Stand at the airport | Get a check-in reminder and real-time flight alerts | Never miss a gate change or feel blindsided by a delay |
| 7 | Walk out the hotel door | See what's next on my itinerary on my phone in seconds | Not dig through notes or emails to figure out the day |
| 8 | Plan with a group | Let everyone add ideas and comment | Spread the planning work and get buy-in from the group |
| 9 | Build a day-by-day schedule | Drag activities into time blocks with weather visible | See if the day makes logical sense geographically and time-wise |
| 10 | Finish planning | Export the itinerary to my calendar | Have the trip automatically block my schedule |

---

## Key User Stories

### Authentication & Profile
- As a new user, I want to sign up with email or Google so I can get started quickly without friction.
- As a user, I want to build a traveler profile with my interests, favorite places, and travel preferences so AI recommendations feel personal from day one.
- As a user, I want to add family members or friends as co-travelers with their own profiles so recommendations account for everyone in the group.

### Trip Creation & AI Kickoff
- As a planner, I want to type a natural language prompt ("Plan a 5-day BBQ road trip through Texas for 2") so the AI generates a starting itinerary I can refine.
- As a planner, I want to set a destination, date range, and traveler list so the trip structure is auto-scaffolded with all sections ready.
- As a planner, I want an AI side panel per section ("Find me wineries near Austin") so I can get targeted suggestions without leaving the page.

### Recommendations & Discovery
- As a planner, I want to browse AI-curated restaurants, activities, and stays filtered to my interests so I don't sift through irrelevant results.
- As a planner, I want regional specialty callouts ("Don't miss: Franklin BBQ — Austin's most iconic brisket") so I never miss a destination's defining experiences.
- As a planner, I want to see everything pinned on a live map so I understand geography and proximity.

### Reservations & Logistics
- As a planner, I want to enter flight details and confirmation numbers so they appear in my itinerary with correct times.
- As a planner, I want to enter hotel/Airbnb confirmation numbers so stays are marked "Booked" and displayed with check-in info.
- As a traveler, I want flight alerts — check-in reminders, delays, gate changes — pushed to me so I'm never caught off guard.
- As a traveler, I want booking reminders (e.g., "Restaurant reservation at 7pm tonight") so nothing slips.

### Itinerary & Calendar
- As a planner, I want to build a day-by-day itinerary with time blocks and drag-and-drop ordering so the daily schedule is clear and logical.
- As a planner, I want a weather forecast per day on the itinerary so I can plan indoor/outdoor activities appropriately.
- As a traveler, I want a simplified mobile view of today's itinerary so I can reference what's next without any friction.
- As a planner, I want to export the trip to a `.ics` file so it syncs with Google Calendar or Apple Calendar.

### Collaboration & Sharing
- As a planner, I want to invite collaborators via email or link so we can plan the trip together in real time.
- As a planner, I want to share a read-only version of the trip so family or friends can view the plan without editing it.
- As a collaborator, I want to comment on individual activities so I can share opinions without derailing the whole plan.

---

## MoSCoW Feature Prioritization — v1 (Public Launch)

### Must Have ✅
- Email + OAuth (Google) signup/login
- Traveler profile: interests, preferences, dietary needs, don't-likes, travel pace, budget comfort
- Add co-traveler profiles
- Trip creation: destination, date range, traveler selection
- **AI natural language trip kickoff** (Claude Sonnet 4.6) — "I want to plan a 5-day trip to..."
- AI clarifies gaps intelligently (flying or driving? departing from where? how many travelers?)
- All trip sections: Summary, Flights, Stays, Food & Drinks, Things To Do, Car Rental, Events, Todos, Itinerary
- Status system on all items: **Suggested → Selected → Booked** (with confirmation #)
- Reservation entry: flights, stays, car rental with confirmation number storage
- AI recommendations per section, personalized to traveler profiles
- Regional specialty callouts (AI-generated, destination-aware)
- Google Maps embed — locations pinned per section and on itinerary
- Weather forecast integration — trip-level and per-day on itinerary
- Day-by-day itinerary builder with time blocks
- Browse + select Things To Do UI
- Share trip — read-only shareable link
- Trip dashboard — Airbnb-style cards (photo, trip name, dates, travelers, status)
- Mobile-responsive design (phone-optimized trip reference view)
- `.ics` calendar export
- In-app notifications (flight alerts, booking reminders, collaborator activity)

### Should Have 🟡
- Real-time multi-user collaboration (live co-editing)
- Flight status alerts — check-in reminders, delay/cancellation/gate change push notifications
- Booking reminders (restaurant reservations, activity check-ins)
- **AI side panel** per section — conversational assistant with example prompts
- Airbnb listings alongside hotel results (OpenBnB integration)
- Google Places integration — stays, restaurants, activities with pricing
- Comment/annotation on individual itinerary items
- Trip planning todos checklist
- **Best Value badge** — optional, surfaced only when user enables Value Mode in budget settings
- Gentle profile completion nudge on first trip creation

### Could Have 🔵
- Email + SMS notifications (future)
- Push notifications (PWA / mobile browser)
- Group activity voting (thumbs up/down on suggestions)
- Multi-currency budget tracking with running total
- Packing list generator (AI-generated based on destination, season, activities)
- Trip templates ("Texas BBQ Road Trip", "NYC Weekend", etc.)
- KML/GPX route import and map display
- Public trip sharing / community discovery
- "Similar to places you love" recommendation engine (based on favorite places in profile)

### Won't Have (v1) ❌
- Native iOS/Android app — web-responsive and PWA first
- In-app booking / payment processing — link out to booking sites
- Loyalty points / miles tracking
- Visa and passport requirement integration
- Ground transportation booking (Uber/Lyft API)
- Social feed / follower model
