---
description: "Create a trip retrospective summary after returning from a completed trip — documents what worked, what didn't, favorite places, and lessons learned"
name: "Trip Retrospective"
agent: "Sophia - Travel Planning Expert"
tools: ["codebase", "editFiles"]
---

# Trip Retrospective

Use this prompt after returning from a trip to create a lasting memory document and reference for future planning.

## What to Do

### 1. Load Trip Context

1. Read `/Trips/index.md` to identify the correct trip folder
2. Read all files in the trip folder (`summary.md`, `stays.md`, `food-drinks.md`, `things-to-do.md`, `itinerary/`, etc.)
3. Read `/TravelerDetails/` for all traveler profiles — you'll update preferences based on what they discovered

### 2. Ask the Retrospective Questions

Work through the questions below conversationally — don't dump them all at once. Group them into logical batches and let the user answer at their own pace. Skip any questions where the answer is already obvious from prior conversation.

---

#### Overall Trip Impressions
- How would you rate the trip overall? (1–10, and what drove that score)
- Did the destination meet your expectations, exceed them, or fall short?
- Would you return to this destination? Why or why not?
- Is there anything you wish you'd known before going?
- How was the overall pace — too rushed, too slow, or just right?

#### Accommodations
- How did the place(s) you stayed rate overall?
- For each stay: Would you book it again? What did you love? What bothered you?
- Was the location ideal (walkability, proximity to activities)?
- Any issues with check-in, cleanliness, amenities, noise, or parking?
- Would you recommend this property type (Airbnb vs. hotel vs. other) for this destination?

#### Food & Drinks
- What were your top 3 meals or food experiences of the trip?
- Were there any restaurants or bars you'd specifically return to?
- Were there any must-try regional specialties you got to experience?
- Any places that disappointed you or weren't worth the hype?
- Any dishes or drinks you discovered that you loved and want to find at home?
- Were there any places you missed that you wished you'd gotten to?

#### Activities & Attractions
- What were the highlights — the moments you'll remember most?
- Were there any activities or attractions that exceeded expectations?
- Were there any that were overrated, overpriced, or just not worth it?
- Anything you skipped that you now wish you'd done?
- What would you prioritize on a return trip?

#### Transportation & Logistics
- How was getting to and from the destination? Any flight issues, delays, or standout experiences?
- Was the car rental, rideshare, or transit experience good? Any issues?
- How was navigation — easy to get around, or confusing?
- Was parking a problem anywhere?

#### Planning & What You'd Do Differently
- Was the trip well-paced, or would you add/remove days?
- Were there any logistical headaches that could have been avoided?
- Anything you overpacked or wish you'd packed?
- Did the budget hold, or did you over/underspend? Where did money go unexpectedly?
- What would you plan differently if you did this trip again?

#### Hidden Gems & Local Discoveries
- Any spots — restaurants, parks, neighborhoods, viewpoints — that were off the beaten path but fantastic?
- Anything locals recommended that turned out to be amazing?
- Any places you stumbled on accidentally that became a trip highlight?

#### Traveler Preferences Learned
- Did this trip reveal any new interests or activities you'd want to do again? (e.g., tried kayaking for the first time and loved it)
- Anything you discovered you definitely don't enjoy and want to avoid in future trips?
- Any destination types or climates you now want to explore more?

---

### 3. Create the Retrospective File

Once you have the user's answers, create a file at:

```
/Trips/[trip-folder]/retrospective.md
```

Use the structure below. Only include sections where there is meaningful content — omit empty sections rather than leaving placeholders.

---

```markdown
# [Destination] Trip Retrospective
**Dates**: [Start] – [End]  
**Travelers**: [Names]  
**Overall Rating**: [X/10]

## Trip Summary
[2–4 sentence overview of the trip — tone, vibe, what kind of trip it was]

## Would We Return?
[Yes/No/Maybe — and why. What would bring us back, or what would need to change]

## What We Loved
[Bullet list of the standout positives — experiences, places, food, moments]

## What Didn't Work
[Honest list of disappointments, logistics issues, overrated spots, or things to avoid]

## Accommodations

### [Property Name]
- **Rating**: [X/10]
- **Book Again**: Yes / No / Maybe
- **What We Loved**: [...]
- **Issues**: [...]
- **Notes for Next Time**: [...]

*(Repeat for each stay)*

## Food & Drinks

### Must Return
| Place | What We Had | Why We Loved It |
|-------|-------------|-----------------|
| [Name + link] | [dishes/drinks] | [reason] |

### Regional Specialties We Tried
[List of local foods/drinks experienced and whether they were worth it]

### Skip Next Time
[Places or dishes that weren't worth it]

### On the Wishlist (Missed This Trip)
[Places they didn't get to but want to try on a return visit]

## Activities & Attractions

### Highlights
| Activity | Rating | Notes |
|----------|--------|-------|
| [Name + link] | [X/10] | [what made it great] |

### Not Worth It
[Activities or attractions that didn't deliver]

### Do Next Time
[Things they missed or skipped that they'd prioritize on a return trip]

## Logistics & Planning Notes

### What Worked Well
[Transportation, booking timing, itinerary pacing, etc.]

### What to Do Differently
[Packing, budget, routing, timing, number of days, etc.]

### Budget Notes
[Over/under, where money was well spent, where it wasn't]

## Hidden Gems
[Off-the-beaten-path spots, local tips, accidental discoveries]

## Traveler Preference Updates
[New things discovered — activities to add to profiles, things to avoid in future, destination types to explore]

## Tips for Anyone Visiting [Destination]
[Practical advice based on first-hand experience — what to know before you go]
```

---

### 4. Update Traveler Profiles (if applicable)

If the trip revealed new preferences, interests, or dislikes, ask the user if they'd like those reflected in `/TravelerDetails/`. For example:
- A new favorite restaurant or type of cuisine
- A new activity they want to do again (kayaking, cooking class, wine tasting)
- Something they've confirmed they don't enjoy
- A destination type they want to explore more

Update the relevant profile(s) only if the user confirms.

### 5. Update the Trip Index

Update `/Trips/index.md` to mark the trip as **Completed** and note that a retrospective is available.
