# Question format catalogue

Ideas for challenges, grouped by the skill they train. Each entry says how it works, gives a football example, and says how to build it:

- **Built in**: the app has this format. The `type` tells you what to put in the hunt file. Try it in the *Format showcase* hunt (Teachers page → Try every question format).
- **Content idea**: no new code needed. Write it with one of the built-in types.
- **New feature**: needs some programming. Rough size: small (a day or less), medium (a few days), large (needs a server or a lot of work).

A good hunt mixes skills. For 60–90 minutes, aim for 8–10 challenges, with at least two team huddles or debates, one creative task, and one challenge that gets people moving.

---

## 1. Look closely (observation)

**Find the answer at the exhibit**. Built in: `text`
Students find a number, word or year that is only visible on the object or its label.
*Example:* "How many black panels does the 1970 ball have?" (You can only see half of it, so it needs reasoning, not just counting.)

**Spot the difference: picture vs picture**. Built in: `spot`
Two pictures, with changes to find in the second one. Students tap each difference.
*Example:* "The plan vs the display that was built: find 5 mistakes."

**Spot the difference: picture vs the real object**. Built in: `spot` with one `image`
Show a photo of an object you have edited with 3–5 changes. Students compare it with the real object in the case and tap what's wrong. This keeps them looking at the exhibit, not the screen.

**Detail detective**. Built in: `media` with `zoom` + `photo` with `reveal`
An extreme close-up of an object (stitching, a badge, a signature). Students find the whole object and photograph it, then compare their photo with the answer.

**Tap the right place**. Built in: `spot` with `need: 1`
Show a floor plan, a pitch diagram or a team photo. Students tap one correct spot: "Tap the position the player in this photo played", "Where in the museum is the oldest object?".

**Odd one out**. Content idea: `choice`
Four objects in a case. One doesn't belong (a different material, era or purpose). The wrong-answer feedback pushes students to name the rule they used.

**Fill the missing label**. Content idea: `choice` or `text`
"The label for this object fell off." Students work out its date, material or use from evidence on the object itself.

## 2. Reason and deduce

**Put in order**. Built in: `order`
A timeline, a process (the steps when an object arrives), or cause and effect. Leave the years off the cards so students have to reason from clues on the objects.

**Code cracker**. Content idea: `text`
The answer is a code made from clues at three exhibits: "The year the ball was made + the number of panels + the shirt number of the captain". Good for teams that split up and report back.

**Riddle trail**. Content idea: `text` or `scan`
A rhyming riddle describes an object without naming it. The answer is a word on its label, or students scan its QR code.

**Two truths and a lie**. Content idea: `choice`
Three statements about an object. Students find the false one using evidence in the exhibition.

**Mystery object**. Content idea: `choice`
"What was this used for?" Show an unusual object (a lace awl, a ball pump needle, a rattle) with convincing wrong answers. Feedback for each wrong answer points to a clue on the object.

**Match the pairs**. New feature, medium: `match`
Connect items on the left with items on the right: balls to tournaments, kits to clubs, inventions to the problem they solved.

**Sort into groups**. New feature, medium: `sort`
Drag objects into categories: "made by hand / made by machine", "protects the player / helps the referee / helps the fan".

## 3. Numbers and estimation

**Estimate**. Built in: `estimate`
A slider with "too high / too low" feedback and an accepted range. Set the range per age group with `variants`.
*Example:* "How heavy is a match ball?" (410–450 g.)

**Date it**. Content idea: `estimate`
Students estimate the year an object or photo is from, using clues: clothing, materials, advertising, picture quality.

**Measure with your body**. Content idea: `estimate` or `text`
"How long is this banner? Use your stride to measure it." Students decide how to measure without a ruler, a classic problem-solving task.

**Then and now**. Content idea: `estimate`
"A ticket for this 1954 match cost 3 francs. What does a ticket for a top match cost today?" Leads to a discussion about why.

**Big number reasoning**. Content idea: `estimate`
"How many people could stand in this museum?" or "How many times per second does the ball's sensor send data?" There's no way to look it up, so students have to reason it out.

## 4. Decide and debate

**Write**. Built in: `write`
A plain written answer with a minimum length and an optional checklist. Good for short personal missions and reflections.

**Decisions in a story**. Built in: `story`
A branching story where the team makes the decisions. Wrong paths lead to a dead end with an explanation, and the team rewinds and tries again.
*Examples:* "You are the referee with VAR", "Flood in the storeroom: you are the conservator".

**Team huddle**. Built in: `huddle`
A discussion with a minimum time and prompts, ending with an agreed written answer. The submit button stays locked until the time is up.

**Debate: swap sides**. Content idea: `huddle`
Each team member argues the side they disagree with for one minute, then the team decides.
*Example:* "Does technology make football fairer, or less fun?"

**Save one object**. Content idea: `huddle`
"Only one object in this room can be kept for 500 years." Each person pitches one, then the team decides together.

**Curator for a day**. Content idea: `photo` + `label`
Students photograph an object and write a new museum label for it, maximum 40 words, aimed at children.

**Diamond ranking**. New feature, small: an `order` option with no single right answer
Rank 9 innovations by importance in a diamond shape. The value is in the discussion, so any order is accepted and saved for the presentation.

## 5. Create and design

**Design studio: kit**. Built in: `design` with `template: "kit"`
Students design a kit with patterns, colours, a number and a name. Live meters show whether the number can be read and whether the kit stands out on grass, linking design to evidence.

**More design templates**. New feature, medium: new `template` values
The same studio for a match ball (panel shapes and colours), a club badge, a match poster, a trophy, or an exhibition case layout.

**Free sketch**. Built in: `draw`
A drawing canvas with colours, plus a team checklist and a caption.
*Examples:* "Invent a gadget", "Design a display case".

**Recreate a famous photo**. Content idea: `photo`
The team recreates a famous football photo or celebration from the exhibition and photographs it. Very popular with younger groups, and good for presentations.

**Record your own commentary**. New feature, small: an audio recording answer
Students watch a famous goal (video) and record 20 seconds of their own commentary, in the museum's languages or their own.

**Explain it in 30 seconds**. New feature, small: a video or audio recording answer
One team member explains an object to camera. The clip goes into the presentation.

## 6. Move and play: mini games that fit the theme

**The rule:** a mini game should act out the theme, so that playing it *is* the learning. Ask: "What would a designer, engineer or curator physically do here?" Then turn that into a short game with a prediction, a test and a result. Keepy-uppies are fun, but they teach nothing about design.

Built-in tools: `physical` (a team counter, a timer, results to fill in, an optional staff check) and `reaction` (an in-app reaction game).

**Design in Football**
- **The distance test**. Built in: `physical` with `record`
  Walk backwards from two kits until the number becomes unreadable, and count the steps. The team predicts the winner, tests it fairly and explains the result with a design rule.
- **Squint test**. Content idea: `physical` + `checklist`
  Squint at a wall of kits or posters. Which ones still stand out? Rank them by contrast.
- **Grip test**. Content idea, if you have a hands-on station: `physical` with `staffCheck`
  Compare an old leather ball with a modern one (or boots, or gloves). Which is easier to control, and which design feature explains why?

**Technology in Football**
- **Human goal-line cameras**. Built in: `physical` with `counter`
  A ball on a floor line, with players as "cameras" from different angles who call goal or no goal. Count the rounds where the cameras disagreed. This shows why real systems use several cameras.
- **Faster than a referee?** Built in: `reaction`
  Tap when the screen turns green, and pass the phone around. Compare human reaction time (about 250 ms) with a ball sensor that measures every 2 ms.
- **Human VAR**. Content idea: `physical` + `huddle`
  One player re-enacts a tackle in slow motion while the others "review" it from three angles before deciding.

**Collections and Preservation**
- **Human timeline**. Built in: `physical` with `record`
  Each player stands in front of a different object, and the team lines up from oldest to newest using only clues on the objects. Then they check the labels.
- **White-glove relay**. Content idea, with props at a hands-on station: `physical` with `staffCheck`
  Pass a fragile replica object around the team following conservators' handling rules (two hands, no rings, support from below). Staff confirm.
- **Light detective**. Content idea: `physical` with `counter`
  In 3 minutes, count every protective feature you can find in one gallery: low light, UV film, sensors, mounts, barriers.

**Freeze frame** works for any theme. Content idea: `photo`
Copy the pose of a statue, poster or famous photo exactly. The photo is the answer.

## 7. Listen and watch

**Listen, then answer**. Built in: `media` type `audio` + any task
A recording (or text the phone reads aloud) followed by a question. A transcript is always available.
*Examples:* a designer explains a problem, a VAR radio call, a conservator's report.

**Audio guide riddle: find and scan**. Built in: `scan`
The audio describes an object without naming it. Students find it and scan the QR code on its label (or type the code). They then get the object's information card.

**Watch the replay**. Built in: `media` type `video` with `builtin: "goalline"`, or your own video file
Watch a clip, then decide. The built-in goal-line replay has slow motion and zoom.

**Sound match**. Content idea: `audio` + `choice`
Play crowd chants, a famous commentary or a stadium sound. Students match it to the object, match or country in the exhibition.

## 8. Photos as evidence

**Photo as the answer**. Built in: `photo` with `reveal`
Students photograph what they think is the answer. Then they see the correct object and decide honestly whether they found it. If not, they keep looking and lose a few points.

**Photo bingo**. Built in: `photohunt`
A grid of descriptions ("older than your grandparents", "repaired", "made by fans"). Teams photograph objects that fit, for example 4 of 6.

**Photograph an object that fits a description**. Built in: `photo`
"An object where looks mattered more than use", "Something that protects an object". The team defends its choice in the caption.

## 9. Personal missions (one named student, matched to their role)

Built in: `missions` in the hunt, with `missionEvery`. After every few challenges, the app shows a mission card with one student's name in big letters ("Mission for Ben · Scout"). Missions are shared out so different students get them. The results appear on their own slide in the presentation, so every student has something personal to present.

Make the mission fit **both** the role and the theme. Here is a bank of ideas:

| Role | What the role does | Design | Technology | Collections |
|---|---|---|---|---|
| **Scout** | Searches, chooses, gets photographed next to it | The object that says the most about design | The oldest technology in the museum | The object most at risk of damage |
| **Analyst** | Checks evidence, compares, measures | A label that explains a design decision | A number on a label, compared with everyday life | A 3-point condition report on one object |
| **Captain** | Asks everyone, then decides and explains | The best design so far | Should VAR be used in school football? | Which object from our lives should the museum collect? |
| **Reporter** | Interviews, records, retells | Interview a teammate as a famous designer | "Which invention would you take back to 1930?" | Write a label a 7-year-old understands |

More ideas:
- **Scout:** find two objects that look alike but are from different decades. Find the object with the best story behind it.
- **Analyst:** check one fact from an earlier challenge on a second source in the museum. Measure an object with your hand span.
- **Captain:** set the strategy for the next challenge before anyone starts. Give each teammate a job for the next 5 minutes.
- **Reporter:** a 20-second "live report" (written) from the current gallery. Photograph the team at work and caption it.

Missions can use any format. Photo and write (`type: "write"`) work best, because they take 2–4 minutes.

## 10. Teamwork mechanics (work across many formats)

**Rotating roles**. Built in
Captain, Scout, Analyst and Reporter rotate at every challenge, so every student leads at some point.

**Minimum discussion time**. Built in: `huddle`, `physical` with `seconds`
A locked submit button forces real discussion.

**Team checklist before submitting**. Built in: `checklist` on open tasks
For example, "Everyone added something", "We can point to evidence".

**Split information**. New feature, small
Each role sees a different part of the clue ("Scout, read this to yourself"). The team can only solve it by talking.

**Class-wide code**. New feature, small
Two groups on different routes each hold half of a code and must meet in the museum to swap. This builds collaboration across the whole class.

## 11. Whole-hunt mechanics

**Different routes per group**. Built in: `routes`, `follows`, `pin`
Each group starts at a different station so teams don't crowd one exhibit. Linked challenges stay together.

**Age levels**. Built in: `levels`, `variants`, `only`
The same hunt, adapted per age group: easier wording, fewer items, more time, or some challenges switched off.

**Languages**. Built in: `lang/` and `hunts/<language>/`
Students pick the language, and translators only touch the texts (see README).

**Content editor**. Built in: `#editor`
Staff change any of the above without editing files by hand, and test the changes before publishing.

**Object information cards**. Built in: `objects.json` + QR labels (`#obj-CODE`)
Any visitor can scan a label for more information. During a hunt, the scan also solves the matching challenge.

**PDF report**. Built in
A team report with answers, photos, designs and reflection. It can be shared, downloaded or emailed (email needs a small server, see README).

**Hidden bonus QR codes**. New feature, small
Extra QR labels hidden around the museum give bonus points when scanned.

**Choose your path**. New feature, small
After the first challenges, teams choose between two branches ("Follow the players" or "Follow the fans").

**Live class leaderboard and teacher dashboard**. New feature, large (needs a server)
The teacher sees each team's progress live and collects every team's report in one place.

**Collectible object cards**. New feature, medium
Each scanned object goes into a "sticker album" on the phone, and the album appears in the presentation.

**Jigsaw, memory and word puzzles**. New feature, medium each
A jigsaw of an object photo, memory (flip and match pairs), a word search or a crossword. Good warm-ups for younger groups, but they train problem solving less than the formats above.
