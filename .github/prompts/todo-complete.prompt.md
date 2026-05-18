---
description: "Mark a todo as complete and update trip itinerary with details"
agent: "Sophia - Travel Planning Expert"
name: "Complete Trip Todo"
tools: ["codebase"]
---

# Complete Trip Todo Prompt

Use this prompt to mark a todo item as complete and update the trip's itinerary with the booking details.

## Prompt

I completed a todo item for my trip.

**Trip:** [Trip name/folder, e.g., "texas-2026-03"]

**Completed Task:** [What was completed, e.g., "Booked dinner reservations"]

**Details:** [All the booking/completion details like confirmation numbers, addresses, times, names, etc.]

**Example:**

- Trip: texas-2026-03
- Task: Booked dinner reservations for Lynsie's birthday
- Details: Reserved Uchi Austin for 2 people on April 3, 2026 at 7:30 PM. Confirmation #ABC123. Address: 801 South Lamar Blvd, Austin, TX 78704. Contemporary Japanese restaurant, highly rated.

## What to Do

This prompt performs TWO actions:

### 1. Mark Todo as Complete

In `Trips/[trip-name]/todos.md`:

- **Check the checkbox** (change `- [ ]` to `- [x]`)
- **Keep the todo in its original location** (do NOT move it)
- **Add completion details** as sub-bullets under the todo:
  ```markdown
  - [x] Book dinner reservations for Lynsie's birthday
    - Due: March 10, 2026
    - Priority: High
    - Notes: Austin, upscale restaurant, 7:00-8:00 PM, make it special!
    - ✅ **Completed:** [YYYY-MM-DD] - Reserved Uchi Austin for 2 people on April 3, 2026 at 7:30 PM. Confirmation #ABC123. Address: 801 South Lamar Blvd, Austin, TX 78704.
  ```
- Include today's date in the completion note
- Add all relevant details the user provided (confirmation numbers, addresses, times, prices, etc.)

### 2. Update Trip Itinerary Records

Based on the type of task completed, update the appropriate trip file:

**Flight Bookings** → Update `flights.md`:

- Add confirmation number, flight times, airline, seat assignments
- Update budget in `summary.md`

**Hotel/Accommodation Bookings** → Update `stays.md`:

- Add hotel name, address, check-in/check-out dates, confirmation number, nightly rate
- Update budget in `summary.md`

**Car Rental Bookings** → Update `car-rental.md`:

- Add rental company, pickup/dropoff locations, dates, vehicle type, confirmation number
- Update budget in `summary.md`

**Restaurant Reservations** → Update `food-drinks.md`:

- Add restaurant name, address, reservation time, party size, confirmation number
- Add to the appropriate city section
- Note if it's for a special occasion

**Activity Bookings** → Update `things-to-do.md`:

- Add activity name, date/time, location, confirmation number, cost
- Add to the appropriate day/city section

**Other Tasks** → Update `summary.md` notes section or create appropriate notes

### 3. Update Trip Log

In `summary.md`, add an entry to the "Trip Updates" section:

```markdown
- **[YYYY-MM-DD]** - Completed: [brief description of what was booked/completed]
```

## Format Examples

### Example 1: Restaurant Reservation

**In todos.md - Mark as complete in place:**

```markdown
- [x] Book birthday dinner for Lynsie (April 3)
  - Due: March 10, 2026
  - Priority: High
  - Notes: Austin, upscale restaurant, 7:00-8:00 PM, make it special!
  - ✅ **Completed:** 2026-02-17 - Reserved Uchi Austin for 2 people on April 3, 2026 at 7:30 PM. Confirmation #ABC123. Contact: (512) 916-4808. Address: 801 South Lamar Blvd, Austin, TX 78704. Contemporary Japanese cuisine, highly rated for sushi and creative dishes. Requested birthday dessert.
```

**In food-drinks.md - Add to Austin section:**

```markdown
#### 🎂 Uchi Austin (Birthday Dinner - RESERVED)

- **Reservation:** April 3, 2026 at 7:30 PM for 2 people
- **Confirmation:** ABC123 | Phone: (512) 916-4808
- **Address:** 801 South Lamar Blvd, Austin, TX 78704
- **Cuisine:** Contemporary Japanese (Sushi, Creative Dishes)
- **Why:** Special birthday dinner for Lynsie - upscale, highly acclaimed
- **Price Range:** $$$$ (Splurge-worthy for birthday)
- **Notes:** Requested birthday dessert presentation
```

**In summary.md - Trip Updates:**

```markdown
- **2026-02-17** - Completed: Booked Uchi Austin for Lynsie's birthday dinner (April 3 at 7:30 PM)
```

### Example 2: Hotel Booking

**In todos.md - Mark as complete in place:**

```markdown
- [x] Book Austin hotel
  - Due: March 1, 2026
  - Priority: High
  - Notes: 2 nights (April 2-3), walkable to restaurants/music venues
  - ✅ **Completed:** 2026-02-18 - Booked Hotel Van Zandt for 2 nights (April 2-4, 2026). King room, $189/night + taxes. Total: $423.46. Confirmation #HVZ789. Address: 605 Davis St, Austin, TX 78701. Kimpton property in Rainey Street District. Free WiFi, complimentary wine hour, pet-friendly.
```

**In stays.md - Add to Austin section:**

```markdown
### Austin - Hotel Van Zandt ✅ BOOKED

- **Dates:** Check-in April 2, Check-out April 4 (2 nights)
- **Confirmation:** HVZ789
- **Address:** 605 Davis St, Austin, TX 78701 (Rainey Street District)
- **Room Type:** King Room
- **Rate:** $189/night + taxes = $423.46 total
- **Amenities:** Free WiFi, complimentary wine hour 5-6pm, fitness center, pet-friendly
- **Why:** Kimpton property in walkable Rainey Street area, near live music and restaurants
- **Parking:** Valet $42/night or self-park nearby
```

**In summary.md - Budget & Updates:**

```markdown
## Budget

- Accommodations: $423.46 (Austin: 2 nights booked)

## Trip Updates

- **2026-02-18** - Completed: Booked Hotel Van Zandt in Austin (April 2-4)
```

### Example 3: Activity Booking

**In todos.md - Mark as complete in place:**

```markdown
- [x] Book Hill Country winery tour
  - Due: March 15, 2026
  - Priority: High
  - Notes: April 2 or 3, Lynsie loves wineries
  - ✅ **Completed:** 2026-02-20 - Booked full-day winery tour with Hill Country Wine Tours for April 4, 2026, 10 AM - 5 PM. Visits 4 wineries, lunch included. $165/person (2 people = $330 total). Confirmation #WINE456. Pickup from hotel. Driver/guide provided.
```

**In things-to-do.md - Add to Day 4 section:**

```markdown
### Day 4 - April 4 (Fri) ✅ BOOKED

#### Hill Country Winery Tour - Texas Hill Country

- **Time:** 10:00 AM - 5:00 PM
- **Confirmation:** WINE456 | Hill Country Wine Tours
- **Cost:** $165/person × 2 = $330 total
- **Included:** Transportation, guide, visits to 4 wineries, tastings, lunch
- **Pickup:** Hotel lobby at 9:45 AM
- **Wineries:** TBD by tour company based on availability
- **Why:** Lynsie loves wineries, perfect day activity before San Antonio
- **Notes:** Designated driver included, no need to worry about driving
```

## Guidelines

### Be Thorough with Details

Capture everything useful:

- Confirmation numbers (for reference and cancellations)
- Full addresses (for navigation)
- Phone numbers (for questions or changes)
- Prices and totals (for budget tracking)
- Special requests or notes (dietary restrictions, birthday mention, etc.)
- Cancellation policies (if important)

### Update the Right Files

Make sure details go in the appropriate trip file:

- flights.md: All flight bookings
- stays.md: Hotels, Airbnbs, accommodations
- car-rental.md: Rental car details
- food-drinks.md: Restaurants, bars, food experiences
- things-to-do.md: Activities, tours, attractions
- summary.md: Budget updates and trip log

### Keep Format Consistent

- Use the existing structure in each file
- Match the style and formatting already present
- For restaurants, indicate if it's reserved: "Restaurant Name (RESERVED)"
- For activities, mark booked items: "✅ BOOKED"
- Use appropriate emoji for special occasions: 🎂 for birthdays

### Update Budget

If the booking has a cost:

- Update the relevant line in summary.md budget breakdown
- Keep running totals where appropriate
- Note if it's "estimated" vs "actual/booked"

### Preserve Information

- Don't delete or move the todo from its original category
- Mark it complete with [x] and add details as sub-bullets
- This keeps completed items organized by category
- Creates a record of when things were done
- Helps with trip planning for future trips
