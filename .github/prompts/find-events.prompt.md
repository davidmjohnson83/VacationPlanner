---
description: "Find local events, concerts, festivals, and special experiences during a trip"
agent: "Sophia - Travel Planning Expert"
name: "Find Local Events"
tools: ["codebase"]
---

# Find Local Events Prompt

Use this prompt when searching for events, performances, and special happenings during a trip.

## FIRST: Check Traveler Profiles

**Before searching for any events**, review `/TravelerDetails/` for all travelers on this trip:

- Note their interests and hobbies (music genres, sports, performing arts, etc.)
- Check their **dislikes or things they don't enjoy** — do NOT recommend events tied to interests they have not listed or that conflict with their profile
- Use favorite places and past experiences to gauge event style preferences (dive bar concert vs. symphony hall, rodeo vs. art gallery opening, etc.)
- Note any physical considerations that may affect event suitability

**Examples:**
- Profile shows "Enjoys: Live music, distilleries, BBQ" → Search for: live music venues, distillery events, food festivals. Skip: art gallery openings, ballet, classical concerts
- Profile shows "Enjoys: Wineries, hiking, history" → Search for: winery events, outdoor festivals, historical reenactments. Skip: loud nightlife, sports events, rodeos

---

## SECOND: Understand the Trip Context

Read the trip files before searching:

1. **`summary.md`** — destination cities, travel dates, overall itinerary
2. **`things-to-do.md`** — activities already planned (avoid duplicating)
3. **`food-drinks.md`** — restaurants and bars already noted (look for special events at these venues)

Key details to extract:
- **Each city** the travelers will be in and the **exact dates** in that city
- **Already-planned activities** so events don't conflict
- **Special occasions** (birthdays, anniversaries) where a special event could enhance the celebration

---

## THIRD: Search for Events

For **each city and its date window**, search the following sources:

### Primary Sources

- **Ticketmaster** — `https://www.ticketmaster.com/search?q=[city]&dateStart=[YYYY-MM-DD]&dateEnd=[YYYY-MM-DD]`
- **Google Search** — `[city] events [month] [year]`, `things happening in [city] [dates]`
- **Google Maps** — search `events near [city]` or specific venue names for upcoming shows

### Additional Sources to Check

- **Eventbrite** — `https://www.eventbrite.com/d/[state]--[city]/events/`
- **local city event calendars** (e.g., `visittexas.com`, `austintexas.gov/calendar`, `do512.com` for Austin)
- **venue websites** for restaurants, bars, distilleries, and wineries already in the trip's `food-drinks.md`
- **Google Search for venue-specific events** — `[venue name] events [month] [year]`

### Event Categories to Search (filter by traveler interests)

| Category | Search When Profile Includes |
|----------|------------------------------|
| Concerts & live music | Music, live music, bars, nightlife |
| Music festivals | Music, outdoor activities, festivals |
| Food & drink festivals | Food, BBQ, Tex-Mex, culinary, foodie |
| Winery events / wine festivals | Wineries, wine, wine country |
| Distillery events / release parties | Distilleries, whiskey, bourbon, spirits |
| Craft beer festivals | Beer, breweries, craft beer |
| Rodeos & western events | Cowboy culture, Texas, western, rodeos |
| Outdoor & nature festivals | Hiking, kayaking, nature, outdoors |
| Comedy shows | Comedy, nightlife, bars |
| Theater & live performances | Theater, performing arts *(only if in profile)* |
| Art shows & gallery events | Art *(only if in profile)* |
| Sports events | Sports, teams *(only if in profile)* |
| Cultural & heritage festivals | History, culture, local heritage |
| Holiday & seasonal events | Always check — major seasonal events (e.g., SXSW, Mardi Gras, state fairs) |
| Farmer's markets & artisan fairs | Food, local culture, outdoors |

> ⚠️ **Do NOT recommend events in categories that are not relevant to the traveler profiles.** If nobody in the group has listed interest in art, theater, or classical music, skip those event types entirely — even if they are high-profile.

---

## FOURTH: Evaluate & Filter Events

For each event found, evaluate it before recommending:

### Include if:
- ✅ Matches at least one traveler's stated interests
- ✅ Falls within the dates the travelers will be in that city
- ✅ Is logistically feasible (timing doesn't conflict with flights, long drives, or existing key plans)
- ✅ Venue/location is reachable from their accommodation

### Exclude or flag if:
- ❌ Interests not represented in any traveler profile
- ❌ Dates fall outside the window for that city
- ❌ Conflicts with a major existing plan (e.g., birthday dinner, long driving day)
- ❌ Overly expensive relative to trip budget with marginal relevance
- ❌ Sold out or requires advance booking that may no longer be possible

### Special Occasion Boost
If a **birthday, anniversary, or milestone** is happening during the trip, actively look for:
- Special performances or events on that specific date
- VIP or unique experiences that would make the occasion memorable
- Dinners with live entertainment on the celebration date

---

## FIFTH: Present Recommendations

### Format for Each Event

```
#### [Event Name]

**Date & Time:** [Day, Month DD, YYYY at H:MM PM]
**Venue:** [Venue Name]
**City:** [City, State]
**Category:** [Concert / Festival / Winery Event / etc.]
**Link:** [Official event page or Ticketmaster listing]
**Google Maps:** https://www.google.com/maps?q=[Venue+Name+Address+City+State]
**Price:** $[range] per person (or Free)
**Tickets:** [Available / Limited / Sold Out / Free entry]
**Booking Required:** [Yes — book at [URL] / No / Recommended]

**Why It's a Match:**
[1-2 sentences connecting this event to the traveler profiles and interests. Be specific — "David enjoys distilleries, and Garrison Brothers is hosting a rare barrel release with a guided tasting" is better than "This might be fun."]

**Conflict Check:** [No conflicts / Note: same evening as birthday dinner — consider adjusting time]
```

### Additional Fields for Live Performance Events

For any event featuring a named live performer (concert, singer-songwriter, band, comedian, etc.), add the following fields after **Conflict Check**:

```
**Performer:** [Performer / Band Name]
**Bio:** [2-3 sentence biography drawn from a Google search — genre, origin, notable albums or achievements, current touring status]
**Performer Website:** [Official homepage URL, or Google search link if no official site: https://www.google.com/search?q=[Performer+Name]+official+site]
**YouTube:** [Direct link to a representative performance video: https://www.youtube.com/results?search_query=[Performer+Name]+live — prefer an official music video or live performance clip if one is identifiable]
```

> **How to find these:** Run a Google search for `[Performer Name] biography` and `[Performer Name] official website` to locate the homepage. For YouTube, search `[Performer Name] live` or `[Performer Name] music video` and link to the results page if a specific video cannot be confirmed.

---

## Output Structure

Organize recommendations by **city**, then by **date**:

```
## Events in [City 1] ([Date Range])

### [Date]
- [Event 1]
- [Event 2]

### [Date]
- [Event 3]

---

## Events in [City 2] ([Date Range])
...
```

At the end, include:

### Booking Priority
List events that require advance tickets or reservations in priority order, with direct booking links.

### What Was Skipped & Why
Briefly note 2-3 categories or event types that were excluded because they didn't match the traveler profiles (e.g., "Skipped art gallery opening and symphony performance — not aligned with traveler interests").

---

## Update `things-to-do.md`

After presenting findings, offer to add confirmed or highly relevant events to the trip's `things-to-do.md` file under an **"## Events & Live Performances"** section, including all links and booking details.

---

## Command Format

This prompt can be invoked as:

```
/find-events [trip-folder-name]
```

Example: `/find-events texas-2026-03`

The agent will:
1. Read the trip folder to determine cities and dates
2. Read traveler profiles to filter by interests
3. Search Ticketmaster, Google, and venue sites for each city window
4. Return a ranked, filtered list of events with booking links

## Output to `events.md`

After completing the event search, **always write results directly to `Trips/[trip-folder-name]/events.md`**. Do not just present findings in chat — save them to the file.

### File Creation Rules

1. **If `events.md` does not exist** in the trip folder: create it using the structure from `Trips/_template/events.md`
2. **If `events.md` already exists**: update it — add new events, update prices/ticket status, and refresh the `Last Searched` date at the top
3. **Never overwrite confirmed/booked events** — preserve any items marked `✅ BOOKED`

### Required File Header

```markdown
# Events & Live Performances — [Trip Name]

[← Back to Summary](summary.md)

**Trip Window:** [Start Date] – [End Date]
**Cities:** [City 1] → [City 2] → ...
**Last Searched:** [YYYY-MM-DD]
```
