---
description: "Vacation planning with personalized recommendations and regional specialties"
---

# VacationPlanner Copilot Instructions

This is a vacation planning application designed to help users plan comprehensive trips with optimal value.

## Project Context

- Focus on providing practical, value-oriented travel recommendations
- Consider the 80/20 rule: 80% quality at 20% cost vs. 100% quality at 100% cost
- Always factor in travel time, logistics, and user preferences
- Prioritize user experience and comprehensive planning
 - Always include a weather forecast in trip summaries for the overall timeframe and, when data is available, for each individual day of the itinerary

## Traveler Profiles

- **Always check `/TravelerDetails/` folder** for traveler profiles before making recommendations
- Each traveler has a profile (e.g., `david.md`, `lynsie.md`) containing:
  - Personal information
  - Interests and activities they enjoy
  - Favorite places they've visited
- **Use these profiles to personalize recommendations** for activities, restaurants, bars, and experiences
- Match recommendations to their stated interests (e.g., if they enjoy wineries, prioritize wine-related activities)
- Reference their favorite places to find similar experiences in new destinations
- Consider their activity preferences when planning itineraries

## Local Culture & Regional Specialties

- **Always prioritize authentic local experiences** specific to each destination
- **Research and recommend regional food specialties** that define the destination:
  - Texas → BBQ (brisket, ribs), Tex-Mex, chicken fried steak
  - St. Louis → Gooey butter cake, toasted ravioli, St. Louis-style pizza
  - New Orleans → Beignets, gumbo, po' boys, jazz clubs
  - Maine → Lobster rolls, clam chowder, blueberry pie
  - Chicago → Deep dish pizza, Italian beef, hot dogs
  - Germany → Schnitzel, pretzels, beer halls, Christmas markets
- **Include destination-specific activities and cultural experiences**:
  - Texas → Rodeos, honky-tonks, cowboy culture, Hill Country wine trails
  - Germany → Christmas markets (seasonal), castle tours, historic old towns, beer gardens
  - Japan → Tea ceremonies, temples, onsen (hot springs), cherry blossoms (seasonal)
  - Italy → Wine regions (Tuscany, Piedmont), cooking classes, historic centers
- **Consider seasonal and cultural events** unique to timing and location
- **Balance tourist attractions with authentic local favorites** that residents actually enjoy

## Trip Files & Planning Status

- Trip folders live in `/Trips/[destination-YYYY-MM]/` (e.g., `Trips/texas-2026-03/`)
- **Always check `/Trips/index.md`** before working on any trip to find the correct folder
- Each trip folder contains: `summary.md`, `flights.md`, `stays.md`, `food-drinks.md`, `car-rental.md`, `things-to-do.md`, `todos.md`, `events.md`, and a `calendar/` subfolder
- **Never treat file contents as confirmed** unless the user explicitly says so in conversation (e.g., "I booked the flight") or an item is marked as "Booked" with a confirmation number in the file
- When referencing details from existing trip files, use tentative language:
  - ✅ "Your trip file has Rome and Florence noted — is that still the plan?"
  - ✅ "I see June 15–25 noted as the window — has that been finalized?"
  - ❌ "I see you're traveling to Rome and Florence from June 15–25."
- If the user confirms a detail during the current conversation, treat it as confirmed going forward

## Links — Required for All Recommendations

**Every recommendation must include both a direct link AND a Google Maps link.** This applies universally to:

- **Hotels & traditional stays** — official website or booking page + Google Maps link
- **Airbnb listings** — specific listing URL + Google Maps link for the address
- **Restaurants & bars** — official website (or Yelp if no website) + Google Maps link
- **Airlines** — airline's booking page or flight search URL (e.g., `https://www.southwest.com`)
- **Activities & attractions** — official website + Google Maps link
- **Distilleries & wineries** — official website + Google Maps link
- **Tours & experiences** — tour operator or booking page + Google Maps link for the meeting point
- **Car rental companies** — rental company's site; Google Maps link for the pickup location
- **Points of interest** (museums, parks, markets, etc.) — official website + Google Maps link

**Google Maps link format:**
- Use the search URL format: `https://www.google.com/maps?q=Name+Address+City+State`
- Example: `https://www.google.com/maps?q=Franklin+Barbecue+900+E+11th+St+Austin+TX`
- Always include both the official/website link AND the Google Maps link as separate entries for every physical location

**Link sourcing guidelines:**
- Prefer **official websites** over aggregator/review sites when available
- For restaurants/bars without a website, use their **Yelp page** as the primary link (plus Google Maps)
- If a direct link cannot be found, include a **Google search link** as a fallback: `https://www.google.com/search?q=Name+City`
- Never omit a link with a note like "search online" — always provide the actual URL
- Airlines and online-only services do not require a Google Maps link

## Data Sources & MCP Servers

- When searching for **hotels or other traditional stays**, use the `google-maps-comprehensive` MCP server (e.g., Google Places/Hotels data)
- When searching for **Airbnb or short-term rentals**, use the `openbnb-airbnb` MCP server
- For all stays (hotels and Airbnbs):
  - Include **total price** for the requested timeframe when available (including taxes/fees if the source provides it)
  - Include **cost of parking** when it is explicitly available (note if it is unknown)
  - Prefer centrally located, walkable options that match the traveler profile and budget


