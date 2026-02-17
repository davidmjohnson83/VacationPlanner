---
description: 'Vacation planning with personalized recommendations and regional specialties'
---

# VacationPlanner Copilot Instructions

This is a vacation planning application designed to help users plan comprehensive trips with optimal value.

## Project Context

- Focus on providing practical, value-oriented travel recommendations
- Consider the 80/20 rule: 80% quality at 20% cost vs. 100% quality at 100% cost
- Always factor in travel time, logistics, and user preferences
- Prioritize user experience and comprehensive planning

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

## Development Guidelines

- Write clean, maintainable code with clear documentation
- Consider scalability for multiple destinations and travelers
- Implement robust error handling for API integrations
- Focus on responsive design for mobile and desktop users

## Key Features to Support

- Flight search and comparison
- Hotel recommendations with cost/quality analysis
- Car rental options
- Restaurant and dining suggestions
- Bar and nightlife recommendations
- Activities and attractions planning
- Itinerary building with time optimization

## Code Style

- Use descriptive variable and function names
- Add comments for complex logic
- Follow consistent formatting conventions
- Prioritize readability over clever solutions
