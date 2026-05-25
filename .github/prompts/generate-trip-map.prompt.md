# Generate Trip KML for Google My Maps

Generate (or regenerate) a complete KML file for the specified trip so it can be imported into [Google My Maps](https://mymaps.google.com).

## How to Use This Prompt

Invoke this prompt and specify a trip folder:

> "Regenerate the KML for the Texas trip"  
> "Generate the KML for trips/italy-2026-06"

---

## Instructions for Copilot

### Step 1 – Read Source Files

Read ALL of the following files from the target trip folder before writing any KML:

- `summary.md` — trip dates, traveler names, special occasions, route overview
- `stays.md` — all accommodations (booked + options), addresses, booking status
- `things-to-do.md` — day-by-day itinerary, activities, venues with addresses
- `food-drinks.md` — all restaurants, bars, wineries, distilleries with addresses
- `flights.md` — airport codes and flight times (for airport waypoints)
- `car-rental.md` — pickup/dropoff locations if applicable

### Step 2 – Extract Every Physical Location

For every venue, accommodation, activity, or waypoint found in the files above, extract:

- **Name** — as it appears in the file, including any emoji or rating stars
- **Address** — full street address if available; fall back to city/neighborhood
- **Coordinates** — **use the Google Maps MCP server to geocode every address** (see Step 2a below); do not guess or invent coordinates
- **Category** — assign to one of the layers below
- **Notes** — booking status, cost, tip, allergy notes, reservation requirement, etc.

#### Step 2a – Geocode All Pins via Google Maps MCP

Before writing any KML, verify every pin's coordinates using the `maps_geocode` tool from the Google Maps MCP server:

1. **Call `maps_geocode`** for every physical location with its full address (name + street + city + state/country)
2. **Use the returned `lat`/`lng`** values as the authoritative coordinates in the KML — never use coordinates from the `?q=` URL parameter alone
3. **If geocoding fails or returns an unexpected location** (e.g., wrong city), try `maps_search_places` with the venue name and city as a fallback
4. **Log any pins that could not be confidently geocoded** and note them in the trip log entry so the user can verify manually
5. Do not fabricate coordinates — if a location cannot be verified, omit it from the KML and flag it to the user

### Step 3 – Organize Into Layers

Use exactly these six layers (Folders in KML), in this order. Include ALL locations; do not skip any:

| Layer | Icon Style | Contents |
|-------|------------|----------|
| ✈️ Airports | Plane (gold) | All departure and arrival airports with flight numbers, times, and confirmation numbers |
| 🚗 Car Rental | Car (purple) | Pickup and drop-off locations with times and confirmation numbers |
| 🍷 Drinks | Bar (green) | Bars, wineries, distilleries, breweries, speakeasies |
| 🍖 Food | Dining (orange) | All restaurants, food trucks, bakeries, donut shops, ice cream — mark birthday dinner with ⭐ star pin and allergy notes |
| 🏨 Hotels | Lodging (red) | All hotels and Airbnbs — mark BOOKED ones clearly with ✅ |
| 🎯 Things To Do | Flag (blue) | Activities, attractions, museums, shopping, spas, kayaking, parks — everything that is not food/drink/lodging/transit |
| 🚗 Route Waypoints | Circle (grey) | Drive legs, Buc-ee's stops, mandatory road stops — in strict chronological order (airports are their own layer) |

### Step 4 – KML Rules

- Use valid **KML 2.2** (`xmlns="http://www.opengis.net/kml/2.2"`)
- Every `<Placemark>` must have:
  - `<name>` — include emoji prefix and ⭐ rating if applicable
  - `<description>` — wrapped in `<![CDATA[...]]>`, including address, website link, Google Maps link, and any key notes (cost, booking status, allergy warnings, reservation required, etc.)
  - `<styleUrl>` — referencing the correct layer style
  - `<Point><coordinates>longitude,latitude,0</coordinates></Point>`
- Define all `<Style>` elements at the top of the `<Document>` using Google Maps KML icon URLs:
  - Lodging: `http://maps.google.com/mapfiles/kml/shapes/lodging.png`
  - Dining: `http://maps.google.com/mapfiles/kml/shapes/dining.png`
  - Bar/Drinks: `http://maps.google.com/mapfiles/kml/shapes/bars.png`
  - Activity/Flag: `http://maps.google.com/mapfiles/kml/shapes/flag.png`
  - Waypoint: `http://maps.google.com/mapfiles/kml/shapes/placemark_circle.png`
  - Star: `http://maps.google.com/mapfiles/kml/shapes/star.png`
  - Airport/Plane: `http://maps.google.com/mapfiles/kml/shapes/airports.png`
  - Car: `http://maps.google.com/mapfiles/kml/shapes/cabs.png`
- BOOKED accommodations must have "✅ BOOKED" in the `<name>`
- The birthday/special event dinner must use the star style (`#birthday`) at scale 1.4+ and include allergy warnings in the description — it still lives in the 🍖 Food layer
- Shellfish allergy or other dietary notes must appear in the description of affected venues

### Step 5 – Output File

Save the KML as:

```
Trips/[trip-folder]/[trip-name].kml
```

Example: `Trips/texas-2026-03/texas-trip.kml`

Then:
1. Update `summary.md` Quick Links section to include a link to the KML file (if not already present)
2. Add a trip log entry in `summary.md` noting the KML was generated/regenerated and how many pins/layers it contains

### Step 6 – Import Instructions (remind the user)

After saving, tell the user:

> **To import into Google My Maps:**
> 1. Go to [mymaps.google.com](https://mymaps.google.com) → **Create a new map**
> 2. Click **Import** → upload `[trip-name].kml`
> 3. All pins and layers load automatically

---

## Quality Checklist

Before finishing, verify:

- [ ] All departure and arrival airports are in the ✈️ Airports layer with flight numbers, confirmation codes, and departure/arrival times
- [ ] Every restaurant/bakery/food stop from food-drinks.md and things-to-do.md is in the 🍖 Food layer
- [ ] Every bar/winery/distillery/brewery is in the 🍷 Drinks layer
- [ ] All accommodations (booked + top options) are in the 🏨 Hotels layer
- [ ] All activities, attractions, spas, shops, and parks are in the 🎯 Things To Do layer
- [ ] Car rental pickup and drop-off are in the 🚗 Car Rental layer
- [ ] Airports and drive waypoints are in the 🚗 Route Waypoints layer in chronological order
- [ ] BOOKED accommodations have ✅ in the name
- [ ] Birthday/special dinner has ⭐ star pin and shellfish/allergy note in description
- [ ] All descriptions include website link + Google Maps link
- [ ] **Every pin's coordinates were verified via the Google Maps MCP `maps_geocode` or `maps_search_places` tool** — no guessed or invented coordinates
- [ ] Any pins that could not be geocoded are flagged to the user
- [ ] KML is valid (no unclosed tags, every CDATA block uses `<![CDATA[` not `<![CTML[` or any other typo)
- [ ] summary.md Quick Links updated
- [ ] summary.md trip log entry added
