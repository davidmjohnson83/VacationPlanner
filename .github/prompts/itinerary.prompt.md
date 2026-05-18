---
description: "Generate detailed hour-by-hour itinerary files for one or more days of a trip, saved to the trip's itinerary folder"
agent: "Sophia - Travel Planning Expert"
name: "Add Day Itinerary"
tools: ["codebase", "editFiles", "fetch", "googleMaps"]
---

# Add Day Itinerary

Use this prompt to create detailed, hour-by-hour itinerary files for one or more days of a trip. Each day gets its own file saved in the trip's `itinerary/` folder.

---

## STEP 1: Load All Context Before Writing Anything

Before generating a single line of itinerary, read every relevant source file for the trip:

1. **`/TravelerDetails/`** — Load all traveler profiles (interests, food preferences, dislikes, allergies, favorite places)
2. **`/Trips/index.md`** — Confirm the correct trip folder
3. **`summary.md`** — Destination, dates, travelers, route plan, special occasions
4. **`stays.md`** — Confirmed accommodations: addresses, check-in/check-out times, parking, confirmation numbers
5. **`flights.md`** — Flight times, airports, confirmation numbers (especially relevant for Day 1 and last day)
6. **`car-rental.md`** — Pickup/drop-off times and locations (especially Day 1 and last day)
7. **`things-to-do.md`** — Existing activity notes, must-dos, options already researched
8. **`food-drinks.md`** — Restaurant recommendations already researched for each city/day
9. **`events.md`** — Any booked or planned events on the target day(s)
10. **`todos.md`** — Outstanding planning items that might affect the itinerary

If any of these files are missing, proceed with what's available.

---

## STEP 2: Determine Which Days to Generate

Ask the user (or infer from context):

- **Which day(s)?** Specific day number(s) (e.g., "Day 1", "Days 3 and 4") or date(s) (e.g., "April 2")
- **All days?** If user says "all days" or "the whole trip," generate one file per day

---

## STEP 3: Generate Each Day File

For each requested day, create a file at:

```
/Trips/[trip-folder]/itinerary/YYYY-MM-DD.md
```

Example: `/Trips/texas-2026-03/itinerary/2026-03-31.md`

If the `itinerary/` folder doesn't exist yet, create it automatically — no need to ask.

---

## Output Format — Each Day File

Each file must follow this structure exactly:

```markdown
# [Day N] — [Full Weekday, Month DD, YYYY]
## [City/Location] — [One-Line Theme, e.g., "Arrival & Fort Worth Stockyards"]

[← Back to Trip Summary](../summary.md) | [All Days](../things-to-do.md)

---

## At a Glance

| | |
|---|---|
| **Date** | [Weekday, Month DD, YYYY] |
| **Location** | [City/Cities] |
| **Staying At** | [Property name + address — link to maps] |
| **Check-in / Check-out** | [If applicable] |
| **Driving** | [Yes/No — if yes: From → To, ~X miles, ~X hours] |
| **Special** | [Any special event, occasion, birthday, etc.] |
| **Weather** | ⏳ Check closer to departure: [link to weather.com for destination] |

---

## Schedule

| Time | Activity |
|------|----------|
| **[TIME]** | [Activity description with inline link if applicable] |
| ... | ... |

---

## Morning

### [Time range] — [Activity Title]
[Detailed description. Include:]
- What it is and why it's on the itinerary (tied to traveler interests)  
- Exact address with Google Maps link  
- Cost (if any)  
- Time needed  
- Practical tips (parking, reservation needed, best approach, what to order/see/do)  
- Personalization note if relevant (e.g., "David: this is a Texas whiskey distillery — right up your alley")

---

## Afternoon

### [Time range] — [Activity Title]
[Same structure as morning section]

---

## Evening

### [Time range] — [Dinner Venue]
[Restaurant details:]
- Official website link + Google Maps link
- Why this spot (tied to traveler profile and regional specialties)
- What to order  
- Reservation status (booked / needs booking / walk-in OK)
- Cost range

### [Time range] — [After-Dinner Plans]
[Bar, stroll, show, early night, etc.]

---

## Meals Summary

| Meal | Venue | Notes |
|------|-------|-------|
| **Breakfast** | [Name + link] | [What to get, walk-in/reservation] |
| **Lunch** | [Name + link] | [What to get, reservation status] |
| **Dinner** | [Name + link] | [What to get, reservation status] |
| **Snacks/Coffee** | [Name + link] | [Optional] |

---

## Drive / Transit (if applicable)

| Leg | Route | Distance | Est. Time | Notes |
|-----|-------|----------|-----------|-------|
| [AM Drive] | [From → To] | [X miles] | [~X hrs] | [Traffic notes, I-XX route, waypoints] |

---

## Reservations & Tickets Needed

- [ ] [Item needing booking — include link to book]
- [ ] [Item needing booking]

---

## Packing / Prep for This Day

- [Anything specific to bring, wear, or prepare for this day]

---

## Budget Estimate — This Day

| Category | Estimated Cost (2 people) |
|----------|--------------------------|
| Activities | $[XX] |
| Meals | $[XX] |
| Transport/Parking | $[XX] |
| Shopping/Misc | $[XX] |
| **Day Total** | **$[XX]** |

---

*Part of the [Destination] Trip — [Start Date] to [End Date]*
```

---

## Personalization Rules

Apply these rules for every itinerary generated:

### Traveler Profile Matching

Read **every traveler profile** in `/TravelerDetails/` for the travelers on this trip before writing anything. Use their profiles to drive all personalization:

- **Interests & activities** — prioritize experiences that match what they enjoy
- **Food preferences** — align restaurant and meal choices to their stated tastes and favorite places
- **Dislikes** — actively avoid experiences, venues, or activities they have listed as dislikes
- **Allergies** — call out any food allergies at every relevant meal recommendation
- **Favorite places** — use their listed favorites to identify similar venues at the destination

Do not hardcode any traveler-specific preferences here — always source them live from `/TravelerDetails/`.

### Realism & Logistics
- Account for realistic travel, parking, and transit times — don't over-schedule
- Factor in energy level: Day 1 after an early flight → build in a rest window; last day with a flight → hard cutoff times
- Add drive time warnings with ⚠️ where departure deadlines matter
- Call out logistics that could derail the day (e.g., finding parking, early closures, sold-out attractions)

### 80/20 Value Rule
- Flag clearly when paying a premium is worth it vs. where saving makes sense
- Offer a budget-conscious alternative when the primary pick is expensive

### Regional Culture
- Ensure each day includes at least one authentically local experience — not just tourist traps
- Call out regional specialties on the day they're most relevant (e.g., BBQ on the Fort Worth day, breakfast tacos in Austin)

### Accommodations
- Always reference the confirmed stay from `stays.md` — not placeholders
- Include check-in times on arrival days and check-out times on departure days
- Note parking situation if arriving by car

### Special Occasions
- If the day includes a birthday, anniversary, or special event (from `summary.md` or `events.md`), call it out prominently and suggest any small touches (flowers, note, upgrade, etc.)

---

## After Creating All Requested Files

1. List the files created with their paths
2. Note any reservations or bookings that need to happen for these days (pulled from the "Reservations Needed" sections)
3. Do NOT modify `things-to-do.md` unless the user explicitly asks — the itinerary folder is a separate, more granular layer

---

## Prompt

Generate a detailed day-by-day itinerary for my trip.

**Trip**: [destination or trip folder name, e.g., "texas-2026-03"]

**Days to generate**: [e.g., "Day 1", "Days 1 through 3", "April 2 and April 4", "all days"]
