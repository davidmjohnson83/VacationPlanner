# VacationPlanner

AI-powered vacation planner that creates personalized trips with the 80/20 value approach. Get comprehensive trip planning including flights, accommodations, dining, activities, and task tracking - all tailored to your interests and destination specialties.

## 🌟 Key Features

### Personalized Travel Planning
- **Traveler Profiles**: Store your interests, favorite places, and preferences once - use them for every trip
- **Smart Recommendations**: Every suggestion matches your stated interests (wineries, kayaking, BBQ, etc.)
- **80/20 Value Analysis**: Get 80% of the experience at 20% of the cost with expert guidance

### Regional Culture & Specialties
- **Local Food Focus**: Automatically recommends regional must-try dishes
  - Texas → BBQ, Tex-Mex, chicken fried steak
  - St. Louis → Gooey butter cake, toasted ravioli
  - New Orleans → Beignets, gumbo, po' boys
- **Cultural Experiences**: Destination-specific activities
  - Texas → Rodeos, honky-tonks, Hill Country wine trails
  - Germany → Christmas markets, beer halls, historic old towns
  - Japan → Tea ceremonies, temples, cherry blossoms
- **Regional Drinks**: Local specialties and drink culture
  - Kentucky → Bourbon Trail distilleries
  - Germany → Beer halls and gardens
  - California → Wine country tours

### Comprehensive Trip Management
- **Organized Trip Folders**: Each trip gets a dedicated folder with all planning files
- **7 Essential Files Per Trip**:
  - `summary.md` - Trip overview, budget, and quick links
  - `flights.md` - Flight options and bookings
  - `stays.md` - Accommodation recommendations
  - `food-drinks.md` - Restaurants and bars
  - `car-rental.md` - Car rental analysis
  - `things-to-do.md` - Activities and daily itinerary
  - `todos.md` - Task tracking with automatic itinerary updates
- **Smart Todo System**: Track bookings and automatically update trip details when completed
- **Trip Index**: Master list tracking all your trips (planning, booked, completed)

## 📁 Project Structure

```
VacationPlanner/
├── TravelerDetails/          # Your traveler profiles
│   ├── david.md             # Individual preferences & interests
│   ├── lynsie.md
│   ├── _template.md         # Template for new profiles
│   └── README.md
├── Trips/                    # All your trip planning
│   ├── index.md             # Master trip list
│   ├── _template/           # Templates for new trips
│   │   ├── summary.md
│   │   ├── flights.md
│   │   ├── stays.md
│   │   ├── food-drinks.md
│   │   ├── car-rental.md
│   │   ├── things-to-do.md
│   │   └── todos.md
│   └── [destination-YYYY-MM]/  # Individual trip folders
│       ├── summary.md       # Overview, budget, quick links
│       ├── flights.md       # Flight options & bookings
│       ├── stays.md         # Hotel recommendations
│       ├── food-drinks.md   # Restaurants & bars
│       ├── car-rental.md    # Car rental analysis
│       ├── things-to-do.md  # Activities & itinerary
│       └── todos.md         # Task tracking
└── .github/
    ├── copilot-instructions.md   # Copilot configuration
    └── prompts/                  # Specialized prompts
        ├── flights.prompt.md
        ├── hotels.prompt.md
        ├── car-rentals.prompt.md
        ├── food.prompt.md
        ├── drinks.prompt.md
        ├── things-to-do.prompt.md
        ├── todo-add.prompt.md      # Add new todos
        └── todo-complete.prompt.md # Complete todos & update itinerary
```

## 🚀 Getting Started

### Quick Start (5 Minutes)

1. **Open GitHub Copilot Chat** in VS Code
2. **Type**: `@workspace I want to plan a trip to [destination]`
3. **The travel agent (Sophia) will**:
   - Check your profile (or help create one)
   - Ask clarifying questions
   - Create organized trip files
   - Provide personalized recommendations

That's it! Your trip planning begins immediately.

---

## 📋 Detailed Usage Guide

### 1. Set Up Your Traveler Profile (One-Time Setup)

**Option A**: Let Sophia help you create your profile
```
@workspace Help me create my traveler profile
```

**Option B**: Create it manually in `/TravelerDetails/[your-name].md`:

```markdown
Name: Your Name
Home Town: Your City
Current Address: Current City, State
Date of Birth: Month DD, YYYY
Age: XX
Personalized Recommendations

The agent automatically emphasizes:
- **Your interests** (from profile): If you love BBQ → prioritize best BBQ joints
- **Regional specialties** (automatic): In Texas → BBQ, rodeos, honky-tonks
- **Similar venues**: Loved Buffalo Trace? → Find similar distilleries at destination

**Ask for specific help**:
```
@workspace Find me the best BBQ in Austin
@workspace I need hotel recommendations near downtown
@workspace What are the must-try foods in St. Louis?
@workspace Should I rent a car for this trip?
@workspace Create a 3-day itinerary for New Orleans
```

### 4. Review Your Organized Trip Files

All trip details are automatically saved in `Trips/[destination-YYYY-MM]/`:
- ✈️ **flights.md** - Flight options and bookings with value analysis
- 🏨 **stays.md** - Hotel recommendations with 80/20 analysis
- 🍔 **food-drinks.md** - Restaurants and bars (local specialties!)
- 🍺 **Regional drink culture** - Distilleries, wineries, breweries
- 🎯 **things-to-do.md** - Activities and daily itinerary
- 🚗 **car-rental.md** - Car rental need analysis
- 📊 **summary.md** - Trip overview, budget, and quick reference
- ✅ **todos.md** - Task tracking with completion details

### 5. Track Tasks with Smart Todos

**Add a todo:**
```
/todo-add book dinner reservations for Lynsie's birthday
```

**Complete a todo and update itinerary:**
```
/todo-complete I booked dinner at Uchi Austin for 8PM on April 3rd. 
Confirmation #ABC123. Address: 801 South Lamar Blvd, Austin, TX 78704.
```

The system will:
- ✅ Mark the todo as complete with full details
- 📝 Update the appropriate trip file (food-drinks.md for restaurants)
- 💰 Update budget in summary.md
- 📅 Log the completion in trip updates

### 6. Update and Refine

As your plans evolve, just ask:
```
@workspace Update my Italy trip with new flight times
@workspace Add a day trip to my itinerary
@workspace I need cheaper hotel options
@workspace Change my Texas trip to include San Antonio
```

The agent will update the relevant files while preserving your other plans.Trip

**In Copilot Chat**, use the `@workspace` mention and ask:

```
@workspace I want to plan a trip to Texas in June
@workspace Help me find flights to Italy
@workspace I need restaurant recommendations for my Germany trip
@workspace What should I do in St. Louis?
```

The agent will:
1. ✅ Check your traveler profile
2. ✅ Check for existing trips to that destination
3. ✅ Identify regional specialties (BBQ, rodeos, etc.)
4. ✅ Create trip folder: `trips/texas-2026-06/` (if new)
5. ✅ Ask clarifying questions
6. ✅ Generate personalized recommendations

### 3. Get Recommendations

The agent knows to emphasize:
- **Your interests** (from profile): If you love BBQ → prioritize best BBQ joints
- **Regional specialties** (automatic): In Texas → BBQ, rodeos, honky-tonks
- **Similar venues**: Loved Buffalo Trace? → Find similar distilleries

### 4. Track Everything

All trip details organized in dedicated folders:
- ✈️ Flight options and bookings
- 🏨 Hotel recommendations with 80/20 analysis
- 🍔 Restaurant suggestions (local specialties!)
- 🍺 Bars and nightlife (regional drink culture)
- 🎯 Activities and daily itinerary
- 🚗 Car rental analysis

## 💡 The 80/20 Approach
Example Conversations

### Texas Trip (BBQ Lover)
```
You: @workspace I want to plan a trip to Austin in March

Sophia: Texas in March - excellent! Let me check your profile...

        I see you love BBQ and distilleries - perfect! Texas BBQ is 
        legendary, and Hill Country has great distilleries and wineries.
        
        I'll create your texas-2026-03 folder. Let me ask a few questions:
        1. How many days?
        2. Traveling with anyone?
        3. Budget per person?
        4. Must-do: BBQ pilgrimage, rodeo, or both?

You: 4 days, just me, $1500, both!

Sophia: Perfect! I'll prioritize:
        🍖 Franklin's BBQ, La Barbecue (brisket heaven!)
        🥃 Garrison Bros Distillery tour
        🤠 Rodeo Austin (happens in March!)
        🎵 Honky-tonks on 6th Street
        🚣 Kayaking on Lady Bird Lake
        
   🎨 Customization

### Add New Travelers
1. Copy `/TravelerDetails/_template.md`
2. Create `/TravelerDetails/[name].md`
3. Fill in interests and favorite places
4. Tell Sophia: `@workspace I added a new traveler profile`

### Add More Regional Specialties
Edit the prompt files in `.github/prompts/`:
- `food.md` - Add regional dishes for your destinations
- `things-to-do.md` - Add cultural activities
- `drinks.md` - Add drink specialties

Example: Adding Nashville hot chicken to food.md

### Customize Travel Agent Behavior
Edit `.github/agents/travel-agent.md` to:
- Adjust question patterns
- Change recommendation style
- Add new expertise areas
- Modify communication tone

### Add Custom Prompts
Create specialized prompts in `.github/prompts/` for:
- Specific travel styles (adventure, luxury, budget)
- Niche interests (photography, architecture, festivals)
- Special trip types (honeymoons, family reunions) or romantic Rothenburg?
� Tips for Best Results

### Profile Tips
1. **Keep your profile updated** - Add new interests after every trip
2. **Be specific** - "Love BBQ and brisket" beats "like food"
3. **Add favorite places** - Helps find similar gems elsewhere
4. **Include activity level** - Hiking, kayaking shows you're active

### Planning Tips
5. **Trust the 80/20 guidance** - Save money without sacrificing experience
6. *� Common Questions

**Q: How do I talk to the travel agent?**  
A: Use Copilot Chat with `@workspace` mention. Example: `@workspace plan a trip to Hawaii`

**Q: Where are my trip files stored?**  
A: Each trip gets a folder in `/trips/[destination-YYYY-MM]/` with 6 markdown files

**Q: Can I plan multiple trips to the same place?**  
A: Yes! Each trip is dated (italy-2026-06, italy-2027-09). Agent will ask which one.

**Q: What if I don't have a traveler profile yet?**  
A: Just ask `@workspace help me create my profile` or copy the template

**Q: How does the agent know about regional specialties?**  
A: Built-in knowledge of regional food, drinks, and activities for hundreds of destinations

**Q: Can I modify the recommendations?**  
A: Absolutely! Just ask: "Make it cheaper", "Find luxury options", "Add vegetarian restaurants"

**Q: Does this actually book flights/hotels?**  
A: No, it provides recommendations and analysis. You book through your preferred sites.

**Q: How do I update my profile?**  
A: Edit `/TravelerDetails/[your-name].md` directly or ask Sophia to help

---

## 🌍 Ready to Plan Your Next Adventure?

This system helps you create incredible trips that:
- ✨ Match YOUR specific interests (from your profile)
- 🌮 Highlight regional culture and specialties (automatic)
- 💰 Maximize value with smart spending (80/20 approach)
- 📁 Keep everything organized and trackable (dedicated folders)
- ⏱️ Consider travel time and logistics (realistic planning)

### Get Started Now

1. Open Copilot Chat in VS Code
2. Type: `@workspace I want to plan a trip to [destination]`
3. Answer Sophia's questions
4. Get your personalized trip plan!

**Happy travels!** 🎉✈️🗺️

---

## 📄 License

This is a personal vacation planning system. Feel free to fork and customize for your own use!

## 🙏 Credits

Built with GitHub Copilot and powered by AI trip planning expertise. Italy trip" or "texas-2026-06"

### Money-Saving Tips
13. **Check 80/20 analysis** - Often save 50-80% for 95% experience
14. **Book regional food over chains** - Authentic AND cheaper
15. **Consider shoulder season** - Better prices, fewer crowds
16. **Skip peak times** - Tuesday lunch vs Saturday dinner (same kitchen, half price)
        
        Creating your germany-2026-12 folder...
```

### St. Louis Weekend (Foodie)
```
You: @workspace Quick weekend in St. Louis, what should I eat?

Sophia: St. Louis has unique food! Checking existing trips... 
        no St. Louis trip found, creating stlouis-2026-XX folder.
        
        📌 Must-try foods (regional specialties):
        🧈 Gooey butter cake - Park Avenue Coffee or Missouri Baking
        🥟 Toasted ravioli - Charlie Gitto's or Mama's on the Hill  
        🍕 St. Louis-style pizza - Imo's (Provel cheese!)
        🥩 Pork steaks - Local BBQ tradition
        
        I'll also add:
        - Gateway Arch visit
        - Anheuser-Busch brewery tour (you like distilleries!)
        - The Hill neighborhood (Italian food
### Texas Trip (BBQ Lover)
```
You: Planning a trip to Austin
Agent: I see you love BBQ - perfect! Texas BBQ is legendary.
       I'll prioritize: Franklin's BBQ, Hill Country wine trails,
       honky-tonks on 6th Street, kayaking on Lady Bird Lake
```

### Germany Trip (History Buff + Drinks)
```
You: Going to Germany in December
Agent: Perfect timing for Christmas markets! I'll focus on:
       Historic old town tours, Christmas markets,
       beer halls, castle visits, WWII history sites
```

### St. Louis Trip (Foodie)
```
You: Weekend in St. Louis
Agent: Great food city! Must-tries:
       Gooey butter cake, toasted ravioli,
       St. Louis-style pizza, BBQ (pork steaks)
```

## 🔧 Customization

### Add New Travelers
Use the template in `/TravelerDetails/_template.md`

### Modify Regional Specialties
Edit the prompt files in `.github/prompts/`:
- `food.md` - Add regional dishes
- `things-to-do.md` - Add cultural activities
- `drinks.md` - Add drink specialties

### Update Travel Agent Behavior
Edit `.github/agents/travel-agent.md`

## 🗺️ Supported Features

- ✅ Personalized recommendations based on profiles
- ✅ Regional food and cultural specialties
- ✅ 80/20 value analysis for all recommendations
- ✅ Complete trip organization and tracking
- ✅ Flight search and comparison
- ✅ Hotel recommendations by location
- ✅ Car rental need analysis
- ✅ Restaurant and bar suggestions
- ✅ Activity planning and itineraries
- ✅ Budget tracking per trip
- ✅ Travel time considerations

## 📝 Tips for Best Results

1. **Keep your profile updated** - Add new interests and favorite places
2. **Be specific** - "Love BBQ" helps more than "like food"
3. **Trust the 80/20 guidance** - Save money without sacrificing experience
4. **Book regional specialties** - Try what the destination is famous for
5. **Balance splurges and savings** - 1-2 premium experiences per trip
6. **Include rest days** - Don't over-schedule
7. **Ask questions** - The agent will clarify to give better recommendations

## 🌍 Happy Travels!

This system helps you plan incredible trips that:
- Match YOUR specific interests
- Highlight regional culture and specialties
- Maximize value with smart spending
- Keep everything organized and trackable

Start planning your next adventure! 🎉✈️🗺️
