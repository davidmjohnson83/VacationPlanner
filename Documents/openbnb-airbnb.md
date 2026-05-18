# Airbnb (openbnb-airbnb) — MCP Server Documentation

The `openbnb-airbnb` MCP server provides access to Airbnb search and listing data inside Copilot chat. Use it any time a trip calls for a short-term rental instead of (or in addition to) a traditional hotel.

---

## Available Tools

| Tool | Purpose |
|------|---------|
| `airbnb_search` | Search for available listings by location, dates, guests, and price range |
| `airbnb_listing_details` | Get full details for a specific listing ID (photos, amenities, reviews, pricing breakdown) |

---

## Common Use Cases

### 🔍 Searching for Listings

```
airbnb_search:
  location: "Austin TX"
  checkin: "2026-04-01"
  checkout: "2026-04-04"
  adults: 2
  maxPrice: 250
```

**Key parameters:**

| Parameter | Description | Example |
|-----------|-------------|---------|
| `location` | City, neighborhood, or area | `"South Congress Austin TX"` |
| `checkin` | Check-in date (YYYY-MM-DD) | `"2026-04-01"` |
| `checkout` | Check-out date (YYYY-MM-DD) | `"2026-04-04"` |
| `adults` | Number of adult guests | `2` |
| `children` | Number of children | `1` |
| `infants` | Number of infants | `0` |
| `pets` | Number of pets | `1` |
| `minPrice` | Minimum nightly price filter | `100` |
| `maxPrice` | Maximum nightly price filter | `300` |
| `placeId` | Google Maps Place ID (overrides `location`) | `"ChIJ..."` |
| `cursor` | Pagination token for next page of results | *(from prior search result)* |

### 📋 Getting Listing Details

Once you have a listing ID from search results, use `airbnb_listing_details` to get full pricing (including taxes/fees), amenities, house rules, cancellation policy, and exact address:

```
airbnb_listing_details:
  id: "12345678"
  checkin: "2026-04-01"
  checkout: "2026-04-04"
  adults: 2
```

Always include check-in/checkout dates when calling listing details — this ensures you get **accurate total pricing** with fees for the specific stay length.

---

## What to Include in Recommendations

Per project convention, every Airbnb recommendation must include:

- ✅ **Direct Airbnb listing URL**: `https://www.airbnb.com/rooms/[listing-id]`
- ✅ **Google Maps link** for the neighborhood/address: `https://www.google.com/maps?q=Address+City+State`
- ✅ **Total price** for the full stay (including cleaning fee and taxes, if returned)
- ✅ **Parking cost** if explicitly stated (note "unknown" if not available)
- ✅ **Booking status** — mark BOOKED listings with `✅ BOOKED` in the name

---

## Comparing Airbnb vs. Hotel

Use this server alongside [google-maps-comprehensive](./google-maps-comprehensive.md) to give travelers a full comparison:

| Factor | Airbnb Advantage | Hotel Advantage |
|--------|-----------------|-----------------|
| Space | More room, kitchen, living area | Single room, less to manage |
| Location | Often in residential neighborhoods | Usually near attractions |
| Flexibility | Varies by host | Consistent check-in/check-out |
| Parking | Often included | Usually extra cost |
| Walkability | Depends on listing | Usually in walkable areas |

**80/20 Rule:** A well-located Airbnb in the right neighborhood can deliver 80%+ of the hotel experience at significantly lower cost, especially for multi-night stays where having a kitchen saves money on breakfast and drinks.

---

## 80/20 Value Tips

- Sort by **price** and filter to 4.7+ star ratings — this almost always surfaces the best value properties
- For couples trips, a 1-bedroom Airbnb with a washer/dryer is often better value than a standard hotel room
- Check the **cleaning fee** — a low nightly rate with a $200 cleaning fee is a bad deal for 1-night stays but fine for 4+ nights
- Neighborhoods to prioritize: walkable, near restaurants and activities, not just "close to downtown"

---

## Booking Confirmation — What to Record

Once a stay is booked, update `stays.md` and `summary.md` with:

```markdown
- **Confirmation**: Airbnb reservation code (from email)
- **Check-in**: Date, Time
- **Check-out**: Date, Time
- **Address**: Full street address (for KML/calendar files)
- **Total Paid**: $X,XXX (including all fees)
- **Parking**: Included / $X/night / Unknown
```

Also update the [KML map file](./kml-import.md) to mark the accommodation pin as `✅ BOOKED`.

---

## Docker MCP Toolkit Setup

This server runs as a containerized MCP server via the [Docker MCP Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/toolkit/). The Docker image is published by Docker Inc. as `mcp/openbnb-airbnb`.

**Docker Hub:** https://hub.docker.com/r/mcp/openbnb-airbnb

> **No API key required** — this server scrapes public Airbnb data and needs no credentials.

### Prerequisites

1. **Docker Desktop** installed and running
2. **Docker MCP Toolkit** enabled in Docker Desktop (MCP Toolkit tab)

### Step 1 — Add via Docker Desktop MCP Toolkit (Recommended)

1. Open **Docker Desktop** → **MCP Toolkit** → **Catalog** tab
2. Search for **Airbnb Search** (`openbnb-airbnb`) and click **Add**
3. No API key or configuration needed
4. In the **Clients** tab, connect your MCP client (VS Code, Claude Desktop, etc.)

### Step 2 — Connect VS Code as a Client

Add the following to your VS Code **User `mcp.json`** (or `.vscode/mcp.json` for project-level):

```json
{
  "mcp": {
    "servers": {
      "MCP_DOCKER": {
        "command": "docker",
        "args": ["mcp", "gateway", "run"],
        "type": "stdio"
      }
    }
  }
}
```

This connects VS Code to the Docker MCP gateway, which exposes **all** installed MCP Toolkit servers (including Airbnb Search) — no per-server config needed in VS Code.

### Alternative — Run Directly with Docker

If you prefer to run the container directly without the MCP Toolkit gateway:

```json
{
  "mcpServers": {
    "openbnb-airbnb": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "mcp/openbnb-airbnb"
      ]
    }
  }
}
```

### Verify the Image

```bash
docker pull mcp/openbnb-airbnb
# Verify signature (optional)
COSIGN_REPOSITORY=mcp/signatures cosign verify mcp/openbnb-airbnb \
  --key https://raw.githubusercontent.com/docker/keyring/refs/heads/main/public/mcp/latest.pub
```
