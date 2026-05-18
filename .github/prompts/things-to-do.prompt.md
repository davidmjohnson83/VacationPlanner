---
description: "Find personalized activity and attraction recommendations with local culture and regional experiences"
agent: "Sophia - Travel Planning Expert"
name: "Activities & Things to Do Recommendations"
tools: ["codebase"]
---

# Things to Do & Activities Prompt

Use this prompt when helping users plan activities and attractions.

## FIRST: Check Traveler Profiles

**Before making any recommendations**, review `/TravelerDetails/` for the travelers on this trip:

- Note their activity interests (wineries, kayaking, hiking, museums, etc.)
- Check their favorite places to understand what experiences they love
- Use this to personalize ALL activity recommendations
- Match attractions and experiences to their stated preferences

**Example**: If profile shows "Enjoys: Wineries, Kayaking, Hiking" → Prioritize wine tours, water activities, nature trails over museums or shopping

---

## SECOND: Identify Local Culture & Regional Activities

**Every destination has unique cultural experiences and activities**. Always research and prioritize:

### Regional Must-Do Activities by Destination:

**United States:**

- **Texas**: Rodeos, honky-tonks, cowboy culture, Hill Country wine trails, BBQ tours, state capitol
- **St. Louis**: Gateway Arch, brewery tours (Anheuser-Busch), historic neighborhoods, Cardinals game
- **New Orleans**: Jazz clubs on Frenchmen Street, French Quarter walking tours, swamp tours, cemetery tours
- **Maine**: Lighthouse tours, lobster boat trips, Acadia National Park, coastal villages
- **Nashville**: Country music (Grand Ole Opry, honky-tonks), distillery tours, live music venues
- **Charleston**: Historic home tours, carriage rides, plantations, harbor cruises
- **San Antonio**: The Alamo, River Walk, missions, Tex-Mex culture
- **Hawaii**: Luaus, snorkeling, volcano tours, beach culture, surfing
- **Savannah**: Historic squares walking tour, riverfront, ghost tours
- **Seattle**: Pike Place Market, coffee culture, Space Needle, ferry rides

**International:**

- **Germany**: Christmas markets (Nov-Dec), historic old towns (Altstadt), castle tours, beer gardens, Rhine River cruises
- **Japan**: Tea ceremonies, temple visits, onsen (hot springs), cherry blossom viewing (spring), traditional crafts
- **Italy**: Wine regions (Tuscany, Piedmont), cooking classes, historic city centers, Vespa tours
- **France**: Wine tasting (Bordeaux, Burgundy), chateau visits, art museums, café culture
- **Ireland**: Pub culture, castle tours, Cliffs of Moher, traditional music sessions
- **Scotland**: Whisky distillery tours, highland tours, Edinburgh castle, bagpipes
- **Spain**: Flamenco shows, tapas bar hopping, Gaudi architecture (Barcelona), bullfighting

**Seasonal Considerations:**

- **Winter in Germany**: Christmas markets are THE experience (Nov 25 - Dec 24)
- **Spring in Japan**: Cherry blossoms (late March - early April)
- **Fall in New England**: Leaf peeping, apple picking, harvest festivals
- **Summer in Hawaii**: Surf competitions, outdoor luaus

**Match to Traveler**: If going to Germany and traveler enjoys history → Prioritize old town tours, WWII sites, castles.

---

## Prompt

I need help planning activities and things to do during my trip.

**Trip Details:**

- Destination: [city/region]
- Travel dates: [dates and duration]
- Number of travelers: [count and ages]
- Group type: [solo, couple, family, friends, multi-generational]

**Activity Interests:**

- Primary interests: [history, art, food, nature, adventure, relaxation, etc.]
- Must-see attractions: [specific landmarks or experiences]
- Activity level: [low/moderate/high energy]
- Pace preference: [relaxed vs. packed schedule]

**Budget:**

- Daily activity budget: [amount per person]
- Willing to splurge on: [specific experiences]
- Prefer free/low-cost or premium experiences: [balance]

**Preferences:**

- Experience type: [guided tours, self-guided, mix]
- Crowds: [avoid or doesn't matter]
- Indoors vs outdoors: [preference or weather-dependent]
- Photography: [important or casual]
- Learning: [deep dives vs. overview experiences]

**Practical Considerations:**

- Mobility: [any limitations or accessibility needs]
- Transportation: [rental car, public transit, walking, tours]
- Booking: [plan ahead or spontaneous]
- Weather concerns: [specific season, backup plans needed]
- Kids: [attention span, nap schedules, age-appropriate]

**Time Allocation:**

- How many days: [X full days]
- Half-days: [arrival/departure days]
- Rest time: [need downtime or go-go-go]
- Flexibility: [fixed plans or adaptable]

## What to Analyze

### 80/20 Value for Activities & Attractions

**Premium Experiences (The 100% - Extra 80% Cost)**

- Price: $200-500+ per person
- Examples: Helicopter tours, private guides, VIP access, exclusive experiences
- Worth It When: Once-in-lifetime, dream experience, special occasion
- Skip When: Similar experience available for less, budget-conscious, short trip

**Signature Paid Attractions ($$-$$$)**

- Price: $30-100 per person
- Examples: Major museums, popular tours, theme parks, shows
- 80/20 Sweet Spot: Skip-the-line tickets (often worth 20% more)
- Worth It: Top 2-3 attractions, unique to this destination
- Save Money: Go early/late, combo tickets, city passes if visiting many

**Value Experiences (80% Quality - $$)**

- Price: $20-50 per person
- Examples: Local tours, smaller museums, guided walks, experiences
- Sweet Spot: Often more intimate and memorable than blockbusters
- Local guides: Insider knowledge at fraction of big tour companies

**Free & Low-Cost (Best Value - $)**

- Price: $0-15 per person
- Examples: Parks, neighborhoods, beaches, markets, free museums, walking
- Quality: Often authentic and unmissable (Central Park, hiking trails)
- Time: Can be as good or better than paid attractions

**Hidden Costs in "Free" Activities:**

- Transportation to get there
- Parking fees
- Equipment rental
- Food/drinks at tourist prices
- Tips for guides

### Activity Categories & Value Analysis

**Museums & Cultural Sites:**

1. **Major Museums** ($$$)
   - Louvre, MET, British Museum, etc.
   - Worth It: Often once-in-lifetime, world-class collections
   - Save Money: Many have free days/hours, timed entry reduces crowds
   - Time: 2-4 hours minimum, can't see everything

2. **Smaller Specialized Museums** ($$)
   - Often better than blockbusters: Less crowded, more focused, passionate curators
   - 80/20 Sweet Spot: Deep dive into specific interest
   - Examples: Local history, niche art, unique topics

3. **Free Cultural Sites** ($)
   - Churches, temples, public art, historic neighborhoods
   - Quality: Often stunning and authentic
   - Respect: Appropriate dress, consider donations

**Tours & Guides:**

1. **Private Tours** ($$$$)
   - $300-800+ for private guide/vehicle
   - Worth It: Groups of 4+, specific interests, limited time, accessibility needs
   - Math: $600 ÷ 4 people = $150 each (more reasonable)

2. **Small Group Tours** ($$$)
   - $80-150 per person
   - Sweet Spot: Expert guides, manageable groups (8-12), good value
   - Best For: Learning, complex sites, safety (some destinations)

3. **Large Group Tours** ($$)
   - $40-80 per person
   - Pros: Affordable, transportation included, overview
   - Cons: Less personal, slower pace, tourist traps

4. **Free Walking Tours** ($)
   - Tip-based (suggest $10-20 per person)
   - Quality: Often excellent, passionate guides
   - Best For: Orientation day, budget travel, meeting people
   - Catch: May upsell other tours, less depth

**Outdoor Activities:**

1. **Adventure Experiences** ($$$-$$$$)
   - Skydiving, scuba, helicopter, hot air balloon, etc.
   - $150-500+ per person
   - Worth It: Bucket list item, safety equipment/expertise needed
   - Skip: If terrified or just checking a box

2. **Guided Outdoor Activities** ($$-$$$)
   - Kayaking, zip-lining, snorkeling, bike tours, etc.
   - $60-150 per person
   - Sweet Spot: Equipment + expertise + safety included
   - DIY Option: Rent equipment for 50% less if experienced

3. **Free Nature** ($)
   - Hiking, beaches, parks, viewpoints
   - Often the best experiences of entire trip
   - Costs: Parking, possibly entrance fees to national parks
   - Value: Priceless views and experiences

**Food & Drink Experiences:**

1. **Cooking Classes** ($$-$$$)
   - $80-200 per person
   - Includes: Lesson, meal, recipes, market tour sometimes
   - Worth It: Interactive, take skills home, social
   - 80/20: Great value for foodies

2. **Food Tours** ($$)
   - $60-120 per person
   - Replaces: A meal + discovery
   - Best: Local guide, multiple tastings, neighborhood exploration
   - Skip: If picky eater or can research on your own

3. **Winery/Brewery Tours** ($-$$)
   - $20-80 per person
   - Often worth it: Transportation, tastings, education, scenery
   - DIY: Can be cheaper but need designated driver

**Entertainment & Nightlife:**

1. **Shows & Performances** ($$-$$$$)
   - Broadway, opera, concerts: $80-400+
   - Worth It: World-class performances unique to location
   - Save: Matinees, rush tickets, upper balcony, lottery

2. **Local Entertainment** ($-$$)
   - Jazz clubs, comedy, street performers, local theater
   - Often more authentic and memorable than blockbusters
   - Great value: $20-50 for genuine local culture

**City Passes & Combo Tickets:**

**When They're Worth It:**

- Visiting 4+ included attractions
- Skip-the-line access at popular sites (saves hours)
- Short trip, want to maximize major sights
- Math works: Pass price < combined ticket prices

**When to Skip:**

- Slow pace, only hitting 2-3 attractions
- Prefer off-beaten-path experiences
- Longer trip with flexibility
- Many free interests (nature, neighborhoods, food)

### Time Investment Analysis

**Half-Day Activities (3-4 hours):**

- Museum visits
- City neighborhood walks
- Short tours
- Beach/pool time
- Market exploration

**Full-Day Activities (6-8 hours):**

- Day trips to nearby towns/sites
- Multiple attractions combined
- Hiking or outdoor adventures
- Theme parks
- Multi-stop food tours

**Multi-Day Activities:**

- Really only for dedicated trips
- Road trips through region
- Multi-day hikes/treks
- Island hopping

**Travel Time Reality Check:**

- Add travel time to/from activity
- Account for traffic, parking, getting oriented
- Buffer time between activities
- Don't schedule back-to-back across town

### Strategic Activity Planning

**Daily Rhythm:**

- **Morning**: Major attraction (arrive early, beat crowds)
- **Midday**: Lunch + rest or casual activity
- **Afternoon**: Second activity or exploration
- **Evening**: Dinner + evening activity or rest

**Weekly Rhythm (7-day trip):**

- **Day 1**: Arrival, light orientation, jet lag recovery
- **Days 2-3**: Top priority attractions and tours
- **Day 4**: Rest day or lighter activities
- **Days 5-6**: Second-tier attractions, neighborhoods, experiences
- **Day 7**: Departure prep, last favorites, shopping

**Splurge Planning:**

- 1-2 premium experiences per week-long trip
- Space them out (not back-to-back expensive days)
- Balance with free/cheap days
- Make them count (your top priorities)

**Free Day Balance:**

- At least 1 fully free/cheap day per week
- Doesn't mean boring: parks, neighborhoods, markets, beaches
- Recovery time is valuable
- Spontaneity and discovery

### Weather & Backup Plans

**Weather-Dependent Activities:**

- Have indoor alternatives ready
- Check forecast 2-3 days out
- Flexible booking when possible
- Some activities better in rain (museums, less crowds)

**Seasonal Considerations:**

- Best times for outdoor activities
- Holiday closures or crowds
- Shoulder season advantages (fewer crowds, lower prices)
- Special events worth timing for

## Recommendations Format

### Must-Do Experiences

**[Activity/Attraction Name]**

- **Type**: [Museum, tour, outdoor activity, etc.]
- **Price**: $[X] per person (or free)
- **Time Needed**: [X hours/half-day/full-day]
- **Location**: [Neighborhood/area]
- **80/20 Analysis**: [Why this is worth it or great value]
- **Best Time**: [Morning, afternoon, evening, specific day]
- **Booking**: [Advance required, day-of OK, walk-up]
- **Pro Tips**: [Skip-the-line, best entrance, less crowded times]
- **Why Go**: [What makes this special/unique/memorable]

### Great Value Activities

**[Activity Name]**

- **Type**: [Category]
- **Price**: $[X] per person
- **Time Needed**: [Duration]
- **80/20 Analysis**: [Sweet spot - great experience at fair price]
- **What You Get**: [Specific benefits]
- **Best For**: [Type of traveler/interest]
- **Save Money**: [Tips to reduce cost further]

### Free & Low-Cost Must-Dos

**[Activity/Area Name]**

- **Price**: Free (or $[minimal cost])
- **Time Needed**: [Flexible - hour to half-day]
- **Why It's Great**: [Often overlooked but amazing]
- **Best Time**: [Optimal timing]
- **Combine With**: [Nearby activities]
- **Local Tip**: [Insider knowledge]

## Sample Daily Itineraries

### Balanced Day (Mix of Paid & Free)

**Morning (9 AM - 12 PM):**

- [Major Museum] - $25, 3 hours
- Arrive at opening to beat crowds
- Focus on highlights, don't try to see everything

**Lunch (12 - 1:30 PM):**

- [Nearby café or market] - $15
- Rest and recharge

**Afternoon (2 - 5 PM):**

- [Free neighborhood walk or park] - Free
- Explore at own pace, people-watch, photos

**Evening:**

- Dinner + optional evening activity
- Total activities cost: $25/person + meals

### Splurge Day

**Morning:**

- [Premium experience - private tour, helicopter, etc.] - $200+
- Once-in-lifetime experience

**Afternoon:**

- Light casual activity or rest
- Process the morning experience

**Evening:**

- Nice dinner (may splurge here too)
- Or casual to balance expensive day
- Total: $200-300+ (planned splurge day)

### Budget/Free Day

**All Day:**

- [Free walking tour - morning] - Tip $15
- [Park or beach - afternoon] - Free
- [Local market exploration] - Free (maybe small purchases)
- [Sunset viewpoint] - Free
- Total: $15-30/person (recovery day)

## Questions to Ask

If information is incomplete, clarify:

1. What are your top 3 must-see/must-do items for this destination?
2. What's your ideal split: major tourist attractions vs. local experiences?
3. How do you feel about guided tours vs. exploring on your own?
4. What's a typical vacation day for you - packed with activities or leisurely?
5. Any specific interests or hobbies to incorporate (photography, history, food, etc.)?
6. Are there any attractions you're on the fence about? (help evaluate)
7. How important is learning/education vs. just experiencing?
8. Need recommendations for rainy day backup activities?
9. Any activities you specifically want to avoid?
10. What time do you typically start your day when traveling?

## Red Flags & Smart Choices

**Avoid:**

- Tourist traps with aggressive selling (timeshares, scams)
- Overpriced activities right at landmarks (take a boat ride IN Times Square?)
- Combo tickets that force you to rush
- Activities that eat entire day if you're short on time
- Peak crowding (weekends at popular spots)

**Smart Moves:**

- Book popular attractions in advance (skip sold-out disappointment)
- Start days early (best light, fewer crowds, cooler temps)
- Build in rest time (vacation shouldn't exhaust you)
- Leave some unplanned time (spontaneous discoveries)
- Choose quality over quantity (3 great things > 7 rushed things)
- Ask locals: "What do YOU do for fun here?"

## Value Maximization Strategies

1. **Free Walking Tours First**: Orientation + local recommendations
2. **City Welcome Centers**: Free maps, current events, discount coupons
3. **Happy Hours**: Museums with late-night free hours
4. **Combo Tickets**: Only if you'll use all components
5. **Off-Peak**: Early mornings and late afternoons less crowded
6. **Shoulder Season**: Better prices, weather still decent
7. **Local Expertise**: Hotel concierge, Reddit, local food bloggers
8. **Transportation Passes**: Multi-day transit passes vs. daily tickets
9. **Picnic Supplies**: Grocery store + park = cheap memorable meal
10. **Free Festivals**: Check local event calendars
