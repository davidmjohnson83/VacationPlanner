---
description: "Create a new trip with full folder structure, files, and calendar"
agent: "Sophia - Travel Planning Expert"
name: "Add New Trip"
tools: ["codebase", "editFiles"]
---

# Add New Trip

Use this prompt to set up a complete new trip planning folder.

## Prompt

I want to plan a new trip and need the full folder structure created.

## What to Do

### 1. Read Traveler Profiles & Ask Clarifying Questions

Before creating any files:

1. Read `/TravelerDetails/` to load all traveler profiles (interests, favorite places, etc.)
2. Ask the user the following questions. Only ask what isn't already clear from the conversation — skip any that were already answered:

   - **Destination**: Where are you going? (city, region, or country)
   - **Dates**: What are your departure and return dates? Are the dates flexible?
   - **Travelers**: Who's going? *(Default to the travelers in `/TravelerDetails/` — confirm rather than assume)*
   - **Budget**: Do you have a rough budget in mind? (total or per person — even a ballpark helps)
   - **Key Interests / Priorities**: Are there any must-dos, themes, or experiences you want to prioritize? *(Reference their traveler profile interests as a starting point — e.g., "I see you enjoy wineries and distilleries — should I prioritize those?")*
   - **Anything Already Booked**: Have you booked anything yet? (flights, hotels, rental car, activities)

3. Wait for the user's answers before proceeding.

### 2. Check for Existing Trips

Before creating anything:

1. Read `/Trips/index.md` to see if a trip to the same destination already exists
2. If a similar trip is found, confirm with the user whether to update it or create a new one
3. Never create a duplicate trip folder without user confirmation

### 3. Determine the Trip Folder Name

Use the naming convention: `destination-YYYY-MM` based on the departure month.

Examples: `italy-2026-06`, `tokyo-2025-09`, `texas-2026-03`

For multi-city or regional trips, use the primary destination or region: `new-england-2026-08`

### 4. Create the Trip Folder & Files

Create the following structure under `/Trips/[destination-YYYY-MM]/`:

```
summary.md
flights.md
stays.md
food-drinks.md
car-rental.md
things-to-do.md
todos.md
events.md
calendar/
  calendar.md
  [trip-name].ics
```

Use the templates in `/Trips/_template/` as the starting point for each file.

#### summary.md

Populate with everything known so far. Leave placeholders for unknowns. Include:

- Destination, dates, duration, travelers, trip status (set to "Planning")
- Budget fields (fill in what's known, leave TBD for the rest)
- Trip goals/priorities based on the user's stated interests and their traveler profile
- Quick Links section linking to all other files, including `calendar/calendar.md`
- Trip Updates Log entry: `[today's date] - Trip created`

#### flights.md, stays.md, food-drinks.md, car-rental.md, things-to-do.md

Populate the header/intro section and leave the recommendations sections ready to fill in. For anything the user confirmed as already booked, note it clearly with the details they provided (confirmation number, dates, etc.).

#### todos.md

Add an initial checklist of common planning todos. Mark any item as `[x]` if the user confirmed it is already booked:

- [ ] Research and book flights
- [ ] Book accommodations
- [ ] Reserve rental car (if needed)
- [ ] Plan daily itinerary
- [ ] Make restaurant reservations
- [ ] Book tours or activities
- [ ] Create packing list

#### events.md

Leave blank with a header ready for event entries as they are added.

### 5. Create the Calendar Files

Follow the **Add / Update Trip Calendar** prompt (`add-calendar.prompt.md`) to generate the `calendar/[trip-name].ics` and `calendar/calendar.md` files based on whatever details are already known.

### 6. Update `/Trips/index.md`

Add an entry for the new trip under the appropriate section (Active Trips):

```markdown
### [Trip Name](./destination-YYYY-MM/summary.md)
- **Destination**: [City/Region]
- **Dates**: [Start] to [End] ([X nights, Y days])
- **Travelers**: [Who]
- **Status**: Planning
- **Highlights**: [Key interests/priorities]
- **Budget**: [Amount or TBD]
- **Last Updated**: [Today's date]
```

### 7. Confirm with the User

After creating all files, summarize what was created:

- List the files created
- Note any details that still need to be filled in
- Ask if they'd like to start on any specific aspect (flights, hotels, itinerary, etc.)

## Notes

- Use tentative language for everything in the files unless the user explicitly confirmed it in conversation
- Check the traveler profiles in `/TravelerDetails/` to personalize the goals/priorities in `summary.md`
- If the user mentioned specific interests (wineries, BBQ, etc.), pre-populate the `things-to-do.md` intro with regional must-dos that match those interests
