# Google Maps Comprehensive — MCP Server Documentation

The `google-maps-comprehensive` MCP server provides access to the Google Maps/Places APIs directly inside Copilot chat. Use it to search for hotels, restaurants, and any physical location when researching trip recommendations.

---

## Available Tools

| Tool | Purpose |
|------|---------|
| `maps_search_places` | Search for places by name/type + city (hotels, restaurants, museums, etc.) |
| `maps_place_details` | Get full details for a known `place_id` (hours, address, phone, website, rating) |
| `maps_geocode` | Convert a street address → latitude/longitude coordinates |
| `maps_reverse_geocode` | Convert lat/lng → street address |
| `maps_directions` | Get turn-by-turn directions between two addresses |
| `maps_distance_matrix` | Calculate drive times and distances between multiple origins and destinations |
| `maps_elevation` | Get elevation data for one or more coordinates |
| `maps_ping` | Health check — verify the server is reachable |

---

## Common Use Cases

### 🏨 Finding Hotels

```
maps_search_places: "boutique hotels near Pearl District San Antonio TX"
maps_search_places: "hotels Fort Worth Stockyards"
```

- Use search results to get `place_id` values
- Follow up with `maps_place_details` to get website, rating, exact address, and hours
- Combine with the [openbnb-airbnb](./openbnb-airbnb.md) tool for Airbnb comparisons

### 🍽️ Finding Restaurants & Bars

```
maps_search_places: "best BBQ restaurants Austin TX"
maps_search_places: "craft distillery Waco Texas"
maps_search_places: "wineries Hill Country Texas"
```

### 📍 Getting Coordinates for KML Files

When building a [KML map file](./kml-import.md), use `maps_geocode` to get precise coordinates for any venue address:

```
maps_geocode: "1011 S Congress Ave Suite 180 Austin TX 78704"
→ returns: latitude: 30.2530, longitude: -97.7481
```

### 🚗 Drive Time Planning

Use `maps_distance_matrix` to calculate realistic drive times between cities:

```
maps_distance_matrix:
  origins: ["Fort Worth TX", "Waco TX", "Austin TX"]
  destinations: ["Waco TX", "Austin TX", "San Antonio TX"]
  mode: "driving"
```

Use `maps_directions` for a single point-to-point route with step-by-step breakdown.

---

## Searching for Hotels (Preferred Method)

Per project convention, **always use this server for traditional hotel searches** (not Airbnb). The workflow:

1. `maps_search_places` → get a list of results with `place_id`
2. `maps_place_details` → get full info for top candidates
3. Include **official website link** + **Google Maps link** in all recommendations

**Google Maps link format:**
```
https://www.google.com/maps?q=Hotel+Emma+112+W+Cesar+Chavez+Blvd+San+Antonio+TX
```

---

## Link Requirements

Every hotel or venue found via this server must be documented with both:
- ✅ **Official website** (from `maps_place_details` → `website` field)
- ✅ **Google Maps link** (`https://www.google.com/maps?q=Name+Address+City+State`)

If no official website exists, use the venue's Yelp page as the primary link.

---

## Limitations

- Does not return real-time pricing or availability for hotels — use links to direct users to booking pages
- `maps_search_places` returns up to ~20 results; refine queries if results are too broad
- Coordinates from `maps_geocode` are accurate but always verify against the Google Maps link before inserting into a KML file

---

## Docker MCP Toolkit Setup

This server runs as a containerized MCP server via the [Docker MCP Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/toolkit/). The Docker image is published by Docker Inc. as `mcp/google-maps`.

**Docker Hub:** https://hub.docker.com/r/mcp/google-maps

### Prerequisites

1. **Docker Desktop** installed and running
2. A **Google Maps API key** — get one at https://console.cloud.google.com/
   - Enable the following APIs: Maps JavaScript API, Places API, Geocoding API, Directions API, Distance Matrix API, Elevation API
3. **Docker MCP Toolkit** enabled in Docker Desktop (MCP Toolkit tab)

### Step 1 — Add via Docker Desktop MCP Toolkit (Recommended)

1. Open **Docker Desktop** → **MCP Toolkit** → **Catalog** tab
2. Search for **Google Maps** and click **Add**
3. Go to the server's **Configuration** tab and set your `GOOGLE_MAPS_API_KEY`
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

This connects VS Code to the Docker MCP gateway, which exposes **all** installed MCP Toolkit servers (including Google Maps) — no per-server config needed in VS Code.

### Alternative — Run Directly with Docker

If you prefer to run the container directly without the MCP Toolkit gateway:

```json
{
  "mcpServers": {
    "google-maps": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "GOOGLE_MAPS_API_KEY",
        "mcp/google-maps"
      ],
      "env": {
        "GOOGLE_MAPS_API_KEY": "<YOUR_API_KEY>"
      }
    }
  }
}
```

### Verify the Image

```bash
docker pull mcp/google-maps
# Verify signature (optional)
COSIGN_REPOSITORY=mcp/signatures cosign verify mcp/google-maps \
  --key https://raw.githubusercontent.com/docker/keyring/refs/heads/main/public/mcp/latest.pub
```
