---
description: "Add a new todo item to a trip"
agent: "Sophia - Travel Planning Expert"
name: "Add Trip Todo"
tools: ["codebase"]
---

# Add Trip Todo Prompt

Use this prompt to add new todo items to a trip's todo list.

## Prompt

I need to add a todo item to my trip.

**Trip:** [Trip name/folder, e.g., "texas-2026-03"]

**Todo Item:** [Description of what needs to be done]

**Optional Details:**

- **Due Date:** [When this should be completed by]
- **Priority:** High / Medium / Low
- **Category:** [e.g., Bookings, Research, Documentation, During Trip, Post-Trip]
- **Notes:** [Any additional context or details]

## What to Do

1. **Locate the trip folder** in `Trips/[trip-name]/`
2. **Open the todos.md file** for that trip
3. **Determine the appropriate category** based on:
   - **Pre-Trip Planning > Bookings & Reservations**: Flight bookings, hotel bookings, car rentals, restaurant reservations, activity bookings
   - **Pre-Trip Planning > Documentation & Logistics**: Passports, visas, insurance, travel notifications
   - **Pre-Trip Planning > Research & Planning**: Attractions, itinerary, local customs, transportation
   - **During Trip**: Check-ins, confirmations
   - **Post-Trip**: Reviews, expense reports, photo organization
   - **Custom Todos**: Anything that doesn't fit the standard categories
4. **Add the todo item** in the appropriate section:
   - Use `- [ ]` for unchecked checkbox
   - Include the task description
   - Add optional details (due date, priority, notes) as sub-bullets if provided
5. **Update the summary.md Trip Updates Log** with an entry noting the todo was added

## Format Examples

### Simple Todo

```markdown
- [ ] Book dinner reservations for Lynsie's birthday
```

### Todo with Details

```markdown
- [ ] Book dinner reservations for Lynsie's birthday
  - Due: March 25, 2026
  - Priority: High
  - Notes: Austin, upscale restaurant, April 3rd at 7:30 PM
```

### Custom Category Todo

```markdown
### Birthday Celebration Planning

- [ ] Book dinner reservations for Lynsie's birthday
  - Due: March 25, 2026
  - Priority: High
  - Notes: Austin, upscale restaurant, April 3rd at 7:30 PM
- [ ] Find birthday cake or dessert spot
  - Priority: Medium
  - Notes: Check if restaurant does birthday desserts first
```

## Guidelines

- **Be specific**: "Book flight" → "Book roundtrip flights from STL to DFW"
- **Include context**: Add notes that will be helpful when completing the task
- **Set realistic priorities**: Not everything can be high priority
- **Group related todos**: Use custom categories for themed items (e.g., "Birthday Planning", "Winery Tour Prep")
- **Consider timing**: Set due dates based on when things actually need to be done
  - Flight bookings: 2-6 weeks out
  - Hotel bookings: 4-6 weeks out
  - Restaurant reservations: 1-4 weeks out (popular places need more time)
  - Activity bookings: 2-4 weeks out
  - Passport/visa checks: 3+ months out

## After Adding

Always update the trip's summary.md file Trip Updates section:

```markdown
- **2026-MM-DD** - Added todo: [brief description]
```

This creates an audit trail of trip planning activities.
