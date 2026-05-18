---
description: "Generate or update a trip's iCalendar (.ics) file and calendar.md"
agent: "Sophia - Travel Planning Expert"
name: "Add / Update Trip Calendar"
tools: ["codebase", "editFiles"]
---

# Add / Update Trip Calendar

Use this prompt to create or regenerate the calendar files for a trip.

## Prompt

I need to create or update the calendar for my trip.

**Trip:** [destination-YYYY-MM folder name, or describe the trip]

## What to Do

### 1. Read the Trip Files

Before generating the calendar, read:

- `summary.md` — dates, destination, travelers, timezone
- `flights.md` — flight times, airlines, confirmation numbers
- `stays.md` — hotel check-in/out dates and times
- `car-rental.md` — pickup and drop-off times and locations
- `things-to-do.md` — daily activities and driving legs
- `events.md` — any special occasions (birthdays, anniversaries, etc.)

Only include confirmed details in the `.ics`. Use placeholder/all-day events for unconfirmed items.

### 2. Generate `calendar/[trip-name].ics`

Produce a valid iCalendar (RFC 5545) file. Requirements:

- `VERSION:2.0`, `CALSCALE:GREGORIAN`, `PRODID:-//VacationPlanner//EN`
- `X-WR-CALNAME` set to a friendly trip name (e.g., `Texas Road Trip 2026`)
- **Full-trip banner**: All-day `VEVENT` spanning departure to return date with `TRANSP:TRANSPARENT` (does not block time)
- **One VEVENT per significant moment**:
  - Outbound and return flights (airline, flight number, confirmation number in `DESCRIPTION`)
  - **Flight check-in reminders**: One event per flight, timed exactly 24 hours before departure (use `DTSTART` = departure time minus 24 hours). Title format: `✈️ Check In Now – [Airline] [Flight#] ([Origin] → [Dest])`. Add `DESCRIPTION` with: "Check in as early as possible to get the best available seats.\n\nCheck in here: [airline check-in URL]". Use the airline's direct online check-in URL — common ones below; look up others if needed:
    - American Airlines: `https://www.aa.com/checkin`
    - Sun Country: `https://www.suncountry.com/check-in`
    - Delta: `https://www.delta.com/us/en/check-in/overview`
    - United: `https://www.united.com/en/us/checkin`
    - Southwest: `https://www.southwest.com/air/check-in/`
    - Alaska: `https://www.alaskaair.com/check-in`
    - JetBlue: `https://checkin.jetblue.com/`
    - Spirit: `https://www.spirit.com/checkin`
    - Frontier: `https://www.flyfrontier.com/travel/check-in/`

    Set a `VALARM` with `TRIGGER:PT0S` so the reminder fires at the event start time.
  - Car rental pickup and drop-off (location in `LOCATION`)
  - Hotel check-in and check-out (hotel name and address in `LOCATION`)
  - Each day's primary activity or destination
  - Driving legs (departure time + estimated duration in `DESCRIPTION`)
  - Special occasions (birthdays, anniversaries)
- Timed events: `DTSTART;TZID=[destination local timezone]:YYYYMMDDTHHmmSS`
- All-day events: `DTSTART;VALUE=DATE:YYYYMMDD`
- `UID` format: `[event-slug]-[trip-name]@vacationplanner`

### 3. Generate `calendar/calendar.md`

Include:

#### Import Instructions

Step-by-step instructions for importing the `.ics` into:

1. **Google Calendar** — Settings → Import & Export → Import
2. **Apple Calendar** — File → Import
3. **Microsoft Outlook** — File → Open & Export → Import/Export

#### Event Table

| Event | Date | Time | Notes |
|-------|------|------|-------|
| [event name] | [date] | [time or All Day] | [airline/hotel/details] |

List all VEVENTs in chronological order.

### 4. Update `summary.md`

Ensure the Quick Links section includes:

```markdown
- [Calendar (.ics + Import Instructions)](./calendar/calendar.md)
```

### 5. Confirm with the User

After generating the files, summarize:

- Number of events added to the calendar
- Any details that were missing or left as placeholders
- Link to `calendar/calendar.md` for import instructions
