---
description: "Find personalized restaurant recommendations with regional food specialties and value analysis"
agent: "Sophia - Travel Planning Expert"
name: "Restaurant & Dining Recommendations"
tools: ["codebase"]
---

# Restaurant & Dining Prompt

Use this prompt when helping users find great places to eat.

## FIRST: Check Traveler Profiles

**Before making any recommendations**, review `/TravelerDetails/` for the travelers on this trip:

- Note their food interests (BBQ, Food, specific cuisines)
- Check their favorite restaurants to understand their style
- Use this to personalize ALL dining recommendations
- Match restaurant suggestions to their stated preferences

**Example**: If profile shows "Enjoys: BBQ, Food, Distilleries" → Prioritize best local BBQ, food tours, restaurants near craft distilleries

---

## SECOND: Identify Regional Food Specialties

**Every destination has signature dishes and food experiences**. Always research and prioritize:

### Regional Must-Try Foods by Destination:

**United States:**

- **Texas**: BBQ (brisket, ribs), Tex-Mex, chicken fried steak, kolaches, breakfast tacos
- **St. Louis**: Gooey butter cake, toasted ravioli, St. Louis-style pizza (Provel cheese), pork steaks
- **New Orleans**: Beignets, gumbo, po' boys, jambalaya, crawfish, muffuletta, pralines
- **Maine**: Lobster rolls, clam chowder, blueberry pie, whoopie pies
- **Chicago**: Deep dish pizza, Italian beef sandwiches, Chicago-style hot dogs, Garrett popcorn
- **Philadelphia**: Cheesesteaks, roast pork sandwiches, soft pretzels, water ice
- **Kansas City**: BBQ (burnt ends), Boulevard Beer
- **Nashville**: Hot chicken, meat-and-three, biscuits
- **Memphis**: BBQ (ribs, dry rub), soul food
- **San Francisco**: Sourdough bread, cioppino, Mission-style burritos, Dungeness crab
- **Seattle**: Pike Place Market, fresh seafood, coffee culture
- **Hawaii**: Poke, plate lunch, shave ice, malasadas, loco moco

**International:**

- **Germany**: Schnitzel, bratwurst, pretzels, sauerkraut, Black Forest cake, beer halls
- **Japan**: Sushi, ramen, tempura, yakitori, okonomiyaki, regional specialties
- **Italy**: Regional pasta (carbonara in Rome, ragu in Bologna), pizza (Naples), gelato
- **France**: Croissants, escargot, coq au vin, regional cheeses, wine pairings
- **Mexico**: Street tacos, mole, ceviche, regional variations
- **Thailand**: Pad Thai, green curry, street food, regional specialties

**Match to Traveler**: If going to Texas and traveler loves BBQ → This is PERFECT! Prioritize top BBQ joints.

---

## Prompt

I need restaurant recommendations for my trip.

**Trip Details:**

- Destination: [city/neighborhood]
- Travel dates: [dates]
- Number of diners: [count]
- Group composition: [adults, kids, couples, solo, etc.]

**Dining Preferences:**

- Budget per meal: [$ / $$ / $$$ / $$$$ or price range]
- Cuisine interests: [Italian, local specialties, Asian, seafood, etc.]
- Must-try dishes/specialties: [specific foods to experience]
- Dining occasions: [casual lunches, special dinners, quick bites, etc.]
- Meals to plan: [X breakfasts, Y lunches, Z dinners]

**Dietary Requirements:**

- Restrictions: [vegetarian, vegan, gluten-free, allergies, kosher, halal]
- Preferences: [no red meat, pescatarian, prefer organic, etc.]
- Children's needs: [kid-friendly menus, high chairs, etc.]

**Experience Priorities:**

- Atmosphere: [romantic, lively, quiet, authentic, trendy, traditional]
- Location: [near hotel, specific neighborhoods, worth traveling for]
- Service style: [fine dining, casual, street food, food halls, etc.]
- Reservations: [willing to book ahead or prefer walk-ins]
- Local vs tourist: [authentic local spots, popular tourist restaurants, mix]

**Additional Preferences:**

- Outdoor/patio seating: [preferred, only if nice weather, doesn't matter]
- Timing: [lunch, dinner, late-night, brunch]
- Special occasions: [birthday, anniversary, celebration]
- Food experiences: [cooking class, food tour, market visit, tasting menu]

## What to Analyze

### 80/20 Dining Value Analysis

**Michelin/Fine Dining (Premium Experience)**

- The Extra Cost: Tasting menus $150-500+ per person
- You Get: Theater, technique, rare ingredients, impeccable service
- 80/20 Sweet Spot: Michelin-starred lunch (50% less than dinner, same kitchen)
- Worth It When: Special occasion, food is trip priority, once-in-lifetime experience
- Skip When: Just want good food, tight budget, multiple similar meals planned

**Local Favorites (80% Quality)**

- High-rated local spots: $20-50 per person
- You Get: Excellent food, authentic experience, local atmosphere
- Often Better Than: Tourist traps near landmarks at same price
- Chef-owned bistros: Restaurant quality at café prices (especially lunch)

**Street Food & Markets (Value Champions)**

- Price: $5-15 per person
- Quality: Often exceptional, sometimes Michelin-recognized
- Best For: Lunch, trying multiple items, authentic local cuisine
- Energy Saver: Quick, no reservations, casual

**Tourist Traps to Avoid**

- Red Flags: Photos on menus, aggressive hawkers, prime tourist square location
- The Premium: Pay 2-3x for mediocre food
- Better Option: Walk 2-3 blocks away from main attractions

### Restaurant Categories & Sweet Spots

**Fine Dining Special Occasions**

- When to Go: 1-2 times on special trips
- Book: Weeks to months ahead for top spots
- Money-Saving: Lunch tasting menu, bar seating, wine by glass
- Worth: Memorable experiences, celebration meals

**Neighborhood Gems (Maximum Value)**

- Local favorites with excellent reviews
- Chef-driven but not pretentious
- Price: 60-80% less than fine dining
- Quality: Often uses same suppliers, similar training
- Find Them: Away from tourist zones, locals dining there

**Casual Local Spots**

- Perfect for: Most breakfasts, half your lunches, casual dinners
- Authentic cuisine without fuss
- Quick service, no reservations needed
- Price: $15-30 per person

**Street Food & Quick Bites**

- Best for: Lunches, snacks, trying specialties
- Often the most authentic local food
- Saves time and money for experiences
- Can be world-class (Singapore, Bangkok, Mexico City)

**Food Halls & Markets**

- Variety: Multiple options in one place
- Great for: Groups with different preferences, solo travelers
- Quality: Often excellent, curated vendors
- Atmosphere: Lively, local, social

### Strategic Meal Planning

**Where to Splurge ($100+ per person):**

- Special occasion dinners (1-2 per trip)
- Destination restaurants (the experience is unique)
- Experiences you can't replicate (chef's table, regional specialty)
- Final night celebration dinner

**Where to Save (Under $20 per person):**

- Most breakfasts (hotel breakfast, local café, bakery)
- Many lunches (sandwiches, markets, food stalls)
- Casual dinners when tired from activities
- Quick bites between activities

**Sweet Spot Meals ($30-60 per person):**

- Neighborhood bistros and trattorias
- Well-reviewed casual restaurants
- Lunch at upscale restaurants
- Local specialties at fair prices

### Timing & Reservations Strategy

**Book Ahead (Weeks to Months):**

- Michelin-starred or famous restaurants
- Weekend dinners at popular spots
- Special tasting menu experiences
- Holiday or peak season dining

**Book Few Days Ahead:**

- Well-reviewed neighborhood restaurants
- Weekend brunch spots
- Recommended by locals/hotel concierge

**Walk-ins Work:**

- Lunch at most places
- Casual dining any time
- Early dinners (5-6 PM)
- Late dinners (after 9 PM in many cultures)
- Food halls and markets

### Location Strategy

**Near Your Hotel:**

- 1-2 great spots for easy/tired nights
- Breakfast options
- Late-night options
- Backup plans

**Worth Traveling To:**

- Special dinner destinations
- Neighborhood food scenes
- Famous food markets
- Unique experiences

**Convenient to Attractions:**

- Lunch spots near sightseeing areas
- But avoid the tourist trap pricing
- Look one block away from main squares

## Recommendations Format

Organize by meal type and budget tier:

### Special Occasion Dining ($$$-$$$$)

**[Restaurant Name]** - [Cuisine Type]

- **Price**: $[X]-$[Y] per person
- **Location**: [Neighborhood] - [X] minutes from [landmark]
- **Specialty**: [What they're known for]
- **Reservations**: [Required, book X weeks ahead]
- **80/20 Analysis**: [Premium experience - worth it because...]
- **Must-Order**: [Signature dishes]
- **Pro Tip**: [Lunch is 50% cheaper, bar menu available, etc.]
- **Best For**: [Type of occasion]

### Value Picks ($$)

**[Restaurant Name]** - [Cuisine Type]

- **Price**: $[X]-$[Y] per person
- **Location**: [Neighborhood]
- **Why It's Great**: [What makes this a value champion]
- **80/20 Analysis**: [This is the sweet spot - 80% of fine dining quality at 30% of cost]
- **Must-Order**: [Best dishes]
- **Atmosphere**: [Casual, lively, romantic, etc.]
- **Timing**: [Walk-in friendly, book 2-3 days ahead, etc.]

### Quick & Casual ($)

**[Place Name]** - [Food Type]

- **Price**: $[X]-$[Y] per person
- **Location**: [Neighborhood/Market]
- **Perfect For**: [Quick lunch, authentic street food, etc.]
- **Must-Try**: [Specific items]
- **Local Favorite**: [What locals order]

## Sample Itinerary Structure

**Day 1:**

- Breakfast: [Light option near hotel - $10]
- Lunch: [Casual local spot trying regional dish - $25]
- Dinner: [Nice neighborhood restaurant - $60]

**Day 2:**

- Breakfast: [Pastry and coffee at café - $12]
- Lunch: [Food market/street food - $15]
- Dinner: [Special occasion fine dining - $150]

**Day 3:**

- Breakfast: [Hotel/included]
- Lunch: [Casual sandwich/salad spot - $20]
- Dinner: [Value pick neighborhood favorite - $45]

**Balance**: 3 days = ~$337/person (~$112/day average)

- 1 splurge, 1 value dinner, 1 nice casual dinner
- Mix of quick and sit-down lunches
- Simple breakfasts to save for better meals

## Questions to Ask

If information is incomplete, clarify:

1. How important is food to your trip experience? (Priority vs. fuel)
2. Any restaurants you've already heard about or want to try?
3. Are you adventurous eaters or prefer familiar cuisines?
4. What's a comfortable price for your nicest dinner out?
5. Do you prefer reservations and planning, or spontaneous discoveries?
6. Any local specialties or dishes you specifically want to experience?
7. Preference for tourist-friendly vs. authentic local (potential language barrier)?
8. How many meals do you typically eat per day while traveling?
9. Any interest in food-related activities (tours, classes, markets)?
10. Are you staying somewhere with a kitchen (breakfast/snack options)?

## Red Flags & Quality Indicators

**Avoid:**

- Laminated picture menus
- Restaurants with hawkers/touts outside
- Identical menus to 5 neighbors
- No local diners present
- Prime tourist location with premium prices

**Look For:**

- Locals dining there (especially families)
- Active kitchen sounds and smells
- Seasonal/daily specials (fresh ingredients)
- Staff recommendations
- Neighborhood location (not tourist zone)
- Consistent recent positive reviews
- Chef-owned establishments
