# Trips Folder

This folder contains all your vacation planning information, organized by trip.

## Structure

```
trips/
├── index.md                    # Master list of all trips
├── _template/                  # Template files for new trips
│   ├── summary.md
│   ├── flights.md
│   ├── stays.md
│   ├── food-drinks.md
│   ├── car-rental.md
│   └── things-to-do.md
├── [destination-YYYY-MM]/     # Individual trip folders
│   ├── summary.md             # Trip overview
│   ├── flights.md             # Flight details
│   ├── stays.md               # Accommodations
│   ├── food-drinks.md         # Dining & nightlife
│   ├── car-rental.md          # Car rental (if needed)
│   └── things-to-do.md        # Activities & itinerary
└── archive/                    # Completed trips (optional)
```

## How to Use

### Starting a New Trip

1. **Tell the travel agent** about your trip
2. The agent will:
   - Check if a similar trip already exists
   - Ask clarifying questions if unsure
   - Create a new folder: `/trips/[destination-YYYY-MM]/`
   - Copy template files and customize them
   - Update `index.md` with the new trip

### Updating an Existing Trip

1. **Ask the travel agent** to update specific aspects
2. The agent will:
   - Confirm which trip you're referring to
   - Update only the relevant files
   - Track updates in the summary.md

### Folder Naming Convention

**Format**: `destination-YYYY-MM`

**Examples**:
- `italy-2026-06` - Italy trip in June 2026
- `tokyo-2026-09` - Tokyo trip in September 2026
- `paris-london-2026-07` - Multi-city Europe in July 2026
- `hawaii-2027-01` - Hawaii trip in January 2027

### Required Files Per Trip

Every trip folder should have these 6 files:

1. **summary.md** - Trip basics, budget, priorities, quick overview
2. **flights.md** - Flight options, bookings, travel day details
3. **stays.md** - Hotels and accommodations
4. **food-drinks.md** - Restaurants, bars, dining plan
5. **car-rental.md** - Car rental analysis and bookings (or note if not needed)
6. **things-to-do.md** - Activities, attractions, daily itinerary

## Trip Workflow

### Planning Phase
- [ ] Create trip folder with all files
- [ ] Fill in summary.md with trip basics
- [ ] Research and add options to each file
- [ ] Make bookings as decisions are finalized
- [ ] Update status in index.md

### Pre-Trip Phase
- [ ] Confirm all bookings
- [ ] Complete pre-trip checklists
- [ ] Download necessary apps and offline maps
- [ ] Print/save important confirmations

### During Trip
- [ ] Track actual spending vs budget
- [ ] Note favorites and recommendations
- [ ] Adjust plans as needed

### Post-Trip
- [ ] Fill in "favorites recap" sections
- [ ] Update index.md status to "Completed"
- [ ] Optionally move to archive folder
- [ ] Save photos and memories

## The Travel Agent

The travel agent (Sophia) is your AI assistant who:
- ✈️ Plans comprehensive trips with the 80/20 value approach
- 📁 Creates and organizes all trip files automatically  
- 🤔 Asks clarifying questions to avoid duplicate trips
- 💰 Provides cost analysis and budget tracking
- 📝 Updates files as your plans evolve
- 🗺️ Considers travel time, logistics, and practicality

Simply ask Sophia to help plan a trip, and she'll handle all the organization!

## Tips

- **Start with summary.md**: Get the big picture figured out first
- **One section at a time**: Don't try to plan everything at once
- **Use the templates**: They guide you through all important considerations
- **Track updates**: Note when you make changes so you know what's current
- **Be realistic**: Build in rest days and buffer time
- **Stay flexible**: The best trips have room for spontaneity

## Example Interaction

```
You: I want to plan a trip to Italy in June.

Sophia: I'd love to help plan an Italian vacation! Let me check your 
existing trips... I don't see any Italy trips yet. I'll create a new 
trip folder for you.

When in June are you thinking? And how long?

You: June 15-25, 2026. 10 nights.

Sophia: Perfect! I'll create italy-2026-06 folder with all the planning 
files. Let me ask a few more questions to give you the best 
recommendations...
```

Then Sophia creates:
- `/trips/italy-2026-06/` folder
- All 6 required markdown files  
- Updates `/trips/index.md` with the new trip
- Starts filling in details as you provide information

Happy travels! 🌍✈️🗺️
