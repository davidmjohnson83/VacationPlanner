---
description: "Find best flight options with value analysis and travel time optimization"
agent: "Sophia - Travel Planning Expert"
name: "Flight Search & Value Analysis"
tools: ["codebase"]
---

# Flight Search Prompt

Use this prompt when helping users search for and evaluate flights.

## Prompt

I need help finding flights with the best value for my trip.

**Trip Details:**

- Origin: [departure city/airport]
- Destination: [arrival city/airport]
- Departure date: [date]
- Return date: [date] (or one-way)
- Number of travelers: [count and ages if relevant]
- Cabin preference: [Economy/Premium Economy/Business/First/Flexible]

**Preferences & Constraints:**

- Budget per person: [amount or range]
- Direct flights only or open to connections?
- Preferred airlines or alliances: [if any]
- Times to avoid: [early morning, late night, specific times]
- Baggage needs: [carry-on only, checked bags]
- Seat preferences: [window, aisle, extra legroom]
- Flexibility: Can I shift dates by [X days] for better prices?

**Additional Considerations:**

- Do I need to book multiple city pairs (multi-city)?
- Any loyalty programs or points to consider?
- Priority: lowest price, shortest travel time, or best balance?

## What to Analyze

When evaluating flights, consider:

### 80/20 Value Analysis

- **Direct vs. Connections**: Is the time saved worth the price premium?
- **Timing**: Are there significantly cheaper flights at less convenient times?
- **Cabin Class**: On flights under 4 hours, is premium economy/business worth it?
- **Airline Quality**: Budget carrier + baggage fees vs. full-service airline
- **Booking Timing**: Current prices vs. historical trends (book now or wait?)

### Travel Time Considerations

- Total door-to-door time including connections
- Layover duration (too short/too long)
- Time zone changes and arrival times (late night arrivals)
- Impact on first/last day of vacation

### Hidden Costs

- Baggage fees for budget airlines
- Seat selection fees
- Meals and entertainment
- Airport transfer costs (secondary airports)

### Recommendations Format

For each flight option, provide:

1. Airline and flight numbers
2. Total price per person (including fees)
3. Departure/arrival times with total travel duration
4. Layover details if applicable
5. 80/20 analysis: is this the value pick, or luxury option?
6. Pros and cons specific to this trip

## Example Scenarios

**Scenario 1: Cross-Country Business Trip**

- Short 2-3 day trip
- Value pick: Premium economy on direct flight (sleep, productivity)
- Skip: First class (80% more cost for 20% benefit on short trip)

**Scenario 2: International Vacation**

- 10+ day leisure trip
- Value pick: Best price in economy, even with one connection
- Consider: Premium economy for overnight flights (sleep quality)

**Scenario 3: Family Travel**

- Multiple travelers make direct flights more valuable
- Calculate: (Connection time × hourly value) × travelers vs. price difference
- Consider: Stress reduction and energy for vacation activities
