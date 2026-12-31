# Museum Scavenger Hunt

A browser-based scavenger hunt for school groups. Students scan a QR code, and the hunt opens on their phone. There is nothing to install.

- **FORMATS.md** is the catalogue of question formats, mini games and personal missions.
- This file explains how to change the content, translate it, and put it online.

## Current test round (December 2026)

- 3 hunts with 10 tasks each (8 challenges + 2 personal missions), every task a different format.
- Each task has a separate version for ages 8–11, 12–15 and 16+ (see `variants` in the hunt files).
- Short texts and a "What to do" line on every task.
- English only for this round: the German and French app texts are still in `lang/`, but the hunt content isn't translated yet. To switch languages back on, add them to `languages` in `hunts/index.json`.
- Colours and shapes follow the museum's presentation template. The official logo isn't used on the public test site.

## Changing the content: use the content editor

Open the teachers' page (link at the bottom of the start screen) → **Open the content editor**, or go straight to `…/#editor`. It works best on a computer.

1. **Choose the file**: a hunt, the museum objects (QR labels), or **+ New hunt**.
2. **Edit**: hunt settings, challenges and personal missions are listed on the left. Each challenge has the same fields: title, place in the museum, challenge text, format, answers, hints, "Did you know?" text and an optional picture, audio or video. You can upload pictures directly.
3. **Check**: the editor marks problems, for example a multiple-choice question with no correct answer or a story with no winning ending.
4. **Test on this device**: plays the hunt with your changes, with every challenge unlocked. Nobody else sees them. Use "Back to the editor" to keep working.
5. **Publish**: **Download file** (or **Copy file**) and put it on the web server at the path the editor shows, for example `hunts/design.json`. Everyone sees the new version from then on.

Changes stay on the device until you download them, so you can close the browser and continue later. "Discard my changes" goes back to the published version.

You never need to touch `app.js` or `editor.js` to change content.

## Languages and translation

The app has two layers of text:

| What | Where | Included |
|---|---|---|
| App texts (buttons, instructions, roles, the report) | `lang/<code>.json` | English (built in), German (Swiss spelling), French |
| Hunt content | `hunts/<code>/<hunt>.json` | The Design hunt and the objects in German and French. The other hunts are English only so far |

Students choose the language on the start screen or in the top bar, and can switch during the hunt without losing progress. The teachers' page prints QR codes that open the hunt in the selected language (for example `#design-g2-fr`).

**To translate a hunt**: open the content editor, choose the hunt, then choose the language. You'll see every text field with the main-language text underneath it. Answers, numbers, pictures and the order of the challenges always come from the main file, so translators can't break the hunt. Download the file and save it at `hunts/<code>/<hunt>.json`. If a translation is missing, students see the main language and a short notice.

**To add a language**: copy `lang/de.json` to, for example, `lang/it.json`, translate the values (keep everything in `{curly brackets}` unchanged), and add `{ "code": "it", "label": "Italiano" }` to `languages` in `hunts/index.json`. Right-to-left languages (Arabic, Hebrew, Persian, Urdu) switch the layout direction automatically. One known limit: the PDF report only supports Latin-script languages for now.

**Writing for international groups:**
- Use plain sentences and avoid idioms. Many students are reading in their second or third language.
- Avoid local references (TV shows, school terms) that only one country knows.
- Use metric units, and write numbers without thousands separators in typed answers.
- In `accept`, add answers in all the forms students might type, for example `"12", "twelve", "zwölf", "douze"`.
- Give each audio clip a voice language (`de-CH`, `fr-CH`, `en-GB`…), and keep the transcript.

## Personal missions

Every few challenges, one student gets a personal mission that fits their role:

| Role | Mission style | Example (Design hunt) |
|---|---|---|
| Scout | Searches and finds something | Find the object that says the most about design, and get photographed next to it |
| Analyst | Checks evidence | Photograph a label that explains a design decision, and explain it to the team |
| Captain | Asks everyone, then decides | Ask everyone for the best design so far, then make the call |
| Reporter | Records and tells | Interview a teammate as if they were a famous designer |

The app shows the student's name in big letters ("Mission for Ben"). Missions are shared out so that different people get them. In a team of four, with a mission after every second challenge, everyone gets one. Missions appear on their own slide in the final presentation and in the PDF report.

Settings: `missionEvery` in the hunt (`2` = after every second challenge, `0` = no missions) and the `missions` list. Each mission is a challenge with a `role`. Write the text in the second person ("You're the Scout…"); you can also use `{name}`.

## Putting it online

Copy the folder to any static web host (the museum website, GitHub Pages, Netlify and so on). It must be served over `https://`: phones only allow the camera on secure pages.

| Link | Opens |
|---|---|
| `…/#design` | the Design hunt (the team picks its group) |
| `…/#design-g2` | group 2 already selected. Put this in group 2's QR code |
| `…/#design-g2-fr` | the same, in French |
| `…/#obj-B70` | the information card for object B70. Put this in the QR label next to the object |
| `…/#teacher` | printable QR codes for every group and object, the lesson plan, the content editor, and the format showcase |

## Reference: the files behind the editor

The editor writes these files for you. This section is for people who prefer to edit them by hand.

### Settings (`hunts/index.json`)

```json
{
  "settings": {
    "museum": "Football Museum",
    "reportEmailEndpoint": "",
    "defaultLanguage": "en",
    "languages": [ { "code": "en", "label": "English" }, { "code": "de", "label": "Deutsch" }, { "code": "fr", "label": "Français" } ],
    "levels": [ { "id": "younger", "label": "Ages 8–11" }, { "id": "middle", "label": "Ages 12–15" }, { "id": "older", "label": "Ages 16+" } ]
  },
  "hunts": ["design", "technology", "collections", "showcase"]
}
```

Age-group labels are translated in the language files (`level_younger` and so on).

### Hunt fields

| Field | Meaning |
|---|---|
| `routes` | Number of groups. Each group starts at a different challenge and goes round in the same order |
| `missionEvery`, `missions` | Personal missions (see above) |
| `sequential` | `false` unlocks every challenge at once (used by the format showcase) |
| `staff` | `true` hides the hunt from students |
| `bigQuestion`, `intro` | Text, or one text per age group: `{ "younger": "…", "default": "…" }` |

### Challenge fields

`id`, `title`, `zone`, `challenge`, `think`, `media`, `task`, `hints`, `explain`, `note`, plus:
- `follows`: keep this challenge directly after another one in every group's route.
- `pin`: `"first"` or `"last"`.
- `only`: a list of age groups that see this challenge.
- `variants`: per age group, fields that replace the normal ones.
- `_staffNote`: a note for staff, not shown to students.

### Task types

| `type` | Unlocks when… | Fields |
|---|---|---|
| `choice` | the right option is picked | `options: [{ "text", "correct": true }, { "text", "feedback" }]` |
| `text` | the typed answer matches | `accept`, `label`, `inputmode` |
| `order` | the items are in order | `items` in the correct order, `label` |
| `estimate` | the estimate is within the margin | `answer`, `tolerance`, `min`, `max`, `step`, `start`, `unit`, `label` |
| `story` | a winning ending is reached | `start`, `nodes: { id: { "text", "choices": [{ "text", "next" }] } or { "text", "end": "win"/"retry" } }` |
| `spot` | enough differences are tapped | `images` (or `image`), `spots: [{ "x", "y", "r", "label" }]` in %, `need`, `labels` |
| `scan` | the object's QR code or code matches | `object` (a code from `objects.json`) |
| `photo` | photo, checklist and caption are done | `checklist`, `label`, `minWords`, optional `reveal: { "image", "text", "retry" }` |
| `photohunt` | enough bingo squares have a photo | `items`, `need`, + checklist/label |
| `physical` | the mini game is done | `counter` (name) and/or `target`, `seconds`, `record` (results to fill in), `staffCheck`, + checklist/label |
| `reaction` | all rounds of the in-app reaction game are played | `rounds` |
| `design` | the kit design, checklist and caption are done | `template: "kit"`, + checklist/label |
| `draw` | there's a sketch, checklist and caption | checklist/label |
| `huddle` | the discussion timer has run out and the answer is written | `minSeconds`, `prompts`, + label |
| `write` | the written answer is long enough | `label`, `minWords`, `checklist` |

### Media

```json
{ "type": "audio", "src": "media/curator.mp3", "transcript": "…" }
{ "type": "audio", "tts": "Text the phone reads aloud", "lang": "de-CH" }
{ "type": "video", "src": "media/clip.mp4" }   or   { "type": "video", "builtin": "goalline" }
{ "type": "image", "src": "media/photo.jpg", "alt": "…", "caption": "…", "zoom": { "x": 51, "y": 26, "scale": 4 } }
```

### Objects (`hunts/objects.json`)

```json
"T22": { "title": "…", "date": "2022", "text": "…", "image": "media/t22.jpg", "tts": "Optional text read aloud" }
```

## End-of-visit report

On the final screen, teams can **save or share a PDF report** with their answers, photos, designs, missions, reflection, and what they learned at each challenge. On phones this opens the share menu (Mail, AirDrop, Teams…).

**Sending it straight to an email address** needs a small server, because a web page can't send email by itself. Set `reportEmailEndpoint` and an email field appears. The app sends a `POST` with this JSON:

```json
{ "to": "teacher@school.ch", "team": "…", "hunt": "…", "language": "fr", "filename": "….pdf", "pdf": "<base64>" }
```

The server emails the attachment and replies with status 200. Two recommendations:
- Ask for the **teacher's** email address rather than students' addresses.
- Don't keep the PDFs on the server after sending them.

## Scoring and fairness

- 100 points per challenge, minus 20 per hint and 10 per wrong answer (minimum 20).
- **Staff unlock**: staff enter the `staffCode` to unlock a challenge for a stuck team (no points awarded). Change the code from `WHISTLE` before going live.

## Privacy

Everything stays on the student's phone. There are no accounts, and nothing is sent anywhere unless the team uses the email option. **Reset progress** on the teachers' page clears a shared device.
