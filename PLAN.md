# Eigo Tango review game: build plan

Winter vacation homework for words 401–1400. Goes live **2026-12-22**. Written 2026-12-14, updated the same day
with your answers.

**Progress (12/14):** word data cleaned; daily quiz page working in English and Japanese, on phones, tablets and
computers; real Sheet connected, receiving results, and refusing a second try the same day; character, moves and
options approved; character creator built; all
1,000 sentences written and checked blind (1,000 of 1,000 solved); review page at `tools/review.html`. three monsters, abilities and earned gear drawn;
practice mode with five bosses and passives; leaderboard and saving across devices (the real Sheet runs version 3
of the script since 12/14); sounds made in code (`js/sound.js`, all of them at `tools/sounds.html`) with an on/off button.
The daily quiz makes no right or wrong sounds. No music. Timer helpers and all six ordinary monsters built. Left before 12/25: someone
reads the Japanese, a try on real phones, test results cleared from the Sheet.
Checks: `node tools/test.js`, `node tools/test-send.js`, `node tools/test-practice.js`.

## 1. What it is

One web page, opened from a link, made for phones first (also works on tablets and computers).

1. **Sign in** with a student number only (1101–1140, 1201–1240, 1301–1340). No names, no PIN.
2. **Make a character** the first time: hair, clothes and so on.
3. **Daily quiz:** 10 questions, once a day. The result goes to your Google Sheet.
4. **Practice:** opens after that day's quiz is done. An idle-clicker where right answers are the attacks.
5. **Leaderboard:** practice progress by student number, read back from the same Sheet.

The page is in English, with a button that switches every instruction to Japanese. The choice is remembered.

## 2. What is already checked

- The word list is pulled from the site and saved in `data/words-raw.json`: exactly 1,000 entries, numbers
  401–1400, no repeats. 401 is "debate"; 1400 is "on behalf of ～".
- Each entry has the word, its part of speech and its Japanese meanings. **There are no example sentences**, so
  the sentences for the fill-in-the-blank half have to be written (section 4).
- Six entries are not a single plain word and need care when typed: `brand-new`, `vending machine`,
  `according to`, `Muslim`, `afterward(s)`, `on behalf of ～`.

## 3. The daily quiz

**Quiz days (changed 2026-12-17):** every day from Tuesday 12/22 to Sunday 1/10, weekends included. That is 20 days,
one for each part of the book's word plan. 1/1 is a normal day.
Practice never closes, during the vacation or after it.

- **15 questions a day:** 8 typed, 7 fill-in-the-blank.
- **Typed half:** the Japanese meaning is shown and they type the English word.
  - Capital letters, extra spaces and full-width letters are forgiven. Spelling is not.
  - The first letter and the number of letters are shown. Without this, many meanings fit two words
    (討論 could be "debate" or "discussion") and a right answer would be marked wrong.
  - Phone autocorrect and word suggestions are switched off for the box.
- **Blank half:** an English sentence with a blank, the Japanese translation beside it, and 4 words from the list
  to choose from. The 3 wrong choices are the same part of speech and close in meaning where possible.
- **Which words (set 2026-12-17):** all 1,000 words, 401-1400, in the book's twenty parts, one part a day:
  12/22 401-443, 12/23 444-490, 12/24 491-537, 12/25 538-583, 12/26 584-626, 12/27 627-670, 12/28 671-710,
  12/29 711-755, 12/30 756-799, 12/31 800-842, 1/1 843-881, 1/2 882-923, 1/3 924-966, 1/4 967-1000,
  1/5 1001-1061, 1/6 1062-1130, 1/7 1131-1197, 1/8 1198-1257, 1/9 1258-1330, 1/10 1331-1400.
  The quiz is 15 of that day's words (8 typed, 7 fill-in), a different pick for each student. Each day's words are
  new, so no word comes up twice. Practice is on the next quiz's words: before 12/22 the 12/22 words, and finishing
  a quiz opens the next day's. Teachers (0001 Bill, 0002 Ando, 0003 Ikemoto) take the quiz from their teacher page at any time.
- **Once a day:**
  - The day changes at midnight on the student's own device clock.
  - The quiz is locked the moment it is **started**, so closing the page halfway does not give a fresh try.
  - The lock is kept on the device and in the Sheet, so a second phone does not give a second try.
  - Every attempt is logged with a time, so anything odd shows up in the Sheet.
- **After the quiz:** score, the right answers for anything missed, then the door to practice opens.
- After 1/10 there is no quiz, and practice is open straight away (on all 1,000 words).

## 4. The sentences (the biggest job)

1,000 sentences, each with a Japanese translation and 3 wrong choices.

- I write them in batches by word number, at the level of the book, with the word in its plain dictionary form.
- **Checked by a second pass that has not seen the answer:** it tries to solve each blank from the 4 choices.
  Any sentence where two choices fit, or where it picks wrong, is rewritten.
- A script checks the mechanical side: one blank, 4 different choices, all from the list, same part of speech.
- **You get a review page:** every sentence in a table you can scroll, search and flag. I can't promise 1,000
  machine-written sentences are all natural, and the Japanese needs your eye more than the English does.
- Fallback if time runs short: the daily quiz draws only from sentences you have looked over.

## 5. Practice (the clicker)

Modelled on Clicker Heroes: the character fights on its own, and the student's answers are what make it strong.
Practice never ends and never affects the daily quiz.

**The screen**
- Top half is the fight. The student's character stands on the left and attacks by itself, about once a second.
  Monsters come one at a time from the right.
- Bottom half is the question. There is always one waiting.

**Layout rule (yours, 12/14): on a phone nothing scrolls, on any screen.** The question card never changes size: the
right answer and Next take the place of the choices. Buttons use small icons and few words. Long meanings are shortened
on the choice buttons. Missed words and gear are shown a page at a time. With the keyboard open, the upgrades hide.

**Answers**
- A right answer is the "click": a big word strike worth about ten normal hits.
- Question kinds are mixed, the same kinds as the quiz and more: type the word from the Japanese, fill the blank
  in a sentence from 4 choices, and quick meaning picks (English to Japanese, Japanese to English).
- **Each word has a mastery level** (0 to 3 stars). Since 12/18 it comes from right answers alone: 2 for the 1st star,
  4 for the 2nd, 6 for the 3rd (it was time waits: 10 minutes, then a day, which first-years rarely reached because the
  day's words change). Stars are never lost; a miss only counts as a miss. Weak words show up more often.

**The streak**
- Every right answer in a row adds to the streak. A higher streak means **more damage and more gold**.
- A wrong answer ends the streak and shows the right answer. That word comes back soon.
- **The timer:** the first question waits as long as they like. Once they answer it, every question after has
  about 15 seconds (typed ones a little longer, about 20). Running out of time ends the streak.
- After a time-out the next question waits again, so putting the phone down costs the streak once and no more.

**Idle**
- The character keeps fighting ordinary monsters while the student is not answering, slowly.
- A stage only moves on if at least one word was answered right in it, so a phone left on the table stays put.
  Bosses can't be beaten idle either.
- Nothing is earned while the page is closed.

**Areas, stages and bosses**
- An area is 50 stages. Then the place, the monsters and the music change.
- Each stage is a handful of ordinary monsters. Every 10th stage is a boss, so 5 bosses an area.
- **Bosses fight back with 1 or 2 signature moves each, on set timers.** Each move has a wind-up you can see, a
  big animation and a hit on the character's health. Later bosses get bigger, flashier moves.
- Beat the boss before health runs out. **Losing sends the student to the stage before it, to train there as long as they like;
  a "Fight the boss" button takes them back (in the game 12/14).** Training can't push them further back, and everything is kept.
  A boss strikes every 11 seconds, and at once after a wrong answer. It rests while a missed answer or the passives list is open.
  Health and damage are fitted with `tools/boss-balance.js`: about a minute a fight, weaker students need one or two extra tries.
- **The five bosses (drawn and animated 12/14; the king is approved, clips of the rest sent).** Clips: `art/boss-*.gif`, made
  with `tools/boss-film.js`. Code: `js/boss-art.js` (king), `js/bosses.js` (the rest).
  1. Stage 10, **Grumpy Ice King** (your idea): the throne stomps and runs ice spikes, a blizzard bellow; flees without his crown.
  2. Stage 20, **Sleepless yeti**: pillow slam, rolls up and bowls you over; falls asleep and slides away on the pillow.
  3. Stage 30, **General Nutcracker**: his head shoots out on a spring to bite, walnut volley; loses his wind-up key and chases it.
  4. Stage 40, **Professor Owl**: feather darts, letters fly out of her book and drop on you; flies off with the book.
  5. Stage 50, **Aurora dragon**: northern-lights breath, dives under the snow and bursts out beside you; bows and flies away.
- Bosses are tuned so the student must level up, upgrade and use skills to win.
- After the last area that has been built, the areas come round again with stronger monsters, so it never ends.

**Getting stronger**
- Right answers give experience. Levels raise attack and health.
- Gold goes into three upgrade buttons (Attack, Health, Gold found) that cost more each time.
- **Skills unlock at set levels,** one at a time: Frost breaker (level 3), Hot cocoa (heal, level 5), Golden bell
  (double gold for 5 monsters, level 8).
  Each is charged by right answers, not by a clock, and the student taps it when it is full.
- **Ten passives, bought and upgraded with gold (in the game 12/14):** they go off by themselves when a hit lands, so there
  is nothing to tap. Six small ones go off by luck (the fireworks on every 5th right answer in a row). Four big moves
  have a small chance on every hit, and each right answer raises it until the move goes off; then it starts again. The chance
  shows under the student's health. On average one comes every 20 right answers with Flash cut alone, every 7 with all four.
  The question's clock waits during a big move and while the list is open. The art and prices are in `js/passives.js`, the rules
  in `js/practice-core.js`. Try them in `art/passives.html`; `tools/passives/balance.js` plays 14 pretend days.
- A few milestone pieces of gear (a new weapon or armour every 10 stages or so) that show on the character.

**Expensive helpers for the timer** (practice only, never in the quiz)
- **Freeze:** stops the timer for one question.
- **Longer timer:** more seconds per question for a while.
- **Second chance:** one wrong answer or time-out does not end the streak.
- Built 12/14: these three are bought once and work by themselves, so there is nothing extra to press in a fight. They are under
  "Helpers" in the passives list: 1 to 10 extra seconds; no timer on every 8th question (down to every 4th); a saved streak,
  ready again after 20 right answers (down to 8).
- These cost a lot of gold, so they are a treat to save for, not a way round the words.

**Saving:** on the device and in the Sheet, so a new phone picks up where they left off. (Built 12/14.)

**Pace** (pretend students, 12/14): 20 minutes a day at 80% right reaches about stage 29 on day 1 and 85 on day 14;
10 minutes at 60% right reaches about 8 and 65.

## 6. The student's character

- **At the start they choose:** skin tone, hair style, hair colour, eyes, and a first outfit. A few options each
  (about 6 hair styles, 8 hair colours, 4 skin tones, 3 outfits). They can change it any time.
- **Gear shows on the character:** the weapon and armour they buy are what they see in the fight.
- **Outfits and hairstyles to unlock**, purely for looks, earned by:
  - beating each boss;
  - words mastered (25, 75, 150, 300; lowered because 3 stars takes at least a day per word);
  - daily quizzes done (a reward for the 3rd, 7th, 10th and 14th), so the quiz feeds the fun part.
- The leaderboard shows each student's character next to their number.
- How it is drawn: one side-on pose set, built from layers (body, face, hair, outfit, weapon), each a hand-typed
  pixel map sharing the same animation. This keeps every combination crisp and keeps the art count sane.

## 7. Monsters and bosses

- The spirit of Dragon Quest and Final Fantasy field monsters: small, charming, easy to read, each with one
  clear idea. New designs, not copies of those games' monsters.
- Each area has its own set: about 6 ordinary monsters and 5 bosses. Bosses are bigger than the character but
  nothing huge.
- Ordinary monsters get an arrival, an idle wobble of their own, a hit reaction and an escape, dropping gold.
- **Boss moves are the showpieces.** Each is filmed as a GIF and shown to you before it goes in: wind-up, the
  move itself with its own effects, the hit on the character, the settle. No two bosses share a move.
- **For 12/25: area 1 complete** (6 monsters, 5 bosses, about 8 boss moves). Area 2 is added during the vacation;
  the page updates for everyone when it is ready. Building more than one area of really good boss animation
  before 12/25, on top of everything else, is not realistic.

**Drawn 12/14** (try them at `tools/moves.html`; clips `art/monsters.gif`, `art/abilities.gif`):
- Monsters: grumpy snowball, ice fox, scarf thief, and from stage 11 also kotatsu cat, paper lantern, sneaky pine
  (`js/more-monsters.js`, film with `node tools/fight-film.js OUTDIR more`). All approved 12/14. Nobody dies: every monster has its own entrance, escapes when
  beaten, and drops gold that flies to the student.
- Abilities: word strike (every right answer), frost breaker (heavy strike), hot cocoa (heal), golden bell (double gold).
- Gear: the first 13 pieces plus 26 wardrobe pieces (outfits, hats, faces, backs, approved 12/14), listed with how to earn them in `js/unlocks.js`.
- Code: `js/monster-art.js`, `js/fight-art.js`. Remake clips with `node tools/fight-film.js OUTDIR`.

## 8. Leaderboard

- Shows **student numbers**, with their character beside them.
- Ranked by **words mastered out of 1,000**, not time played. Also shown: highest stage, level, quizzes done.
- A **class total** board (11xx against 12xx against 13xx) next to it.
- Daily quiz scores are **not** on the board. Those are only in your Sheet.

**Built 12/14:** `js/board.js` (the screen), `js/sync.js` (saving), `sheet/Code.gs` version 3.
- The top three stand on blocks; everyone else is in pages. Ties on words go by stage, then level. A student's own
  place is always in view. Tabs for everyone, Class 1 (11xx), Class 2 (12xx) and Class 3 (13xx) show each group's total words.
- 3 stars on a word took about a day (before 12/18), so on 12/25 nearly everyone had 0 words and the order came from stages.
- Practice and looks save to the `Progress` tab: on opening the page, going home, leaving the page, and every 4
  minutes in practice. Typing the same number on another device brings them back. If two devices both played, the one
  with more questions answered leads, and every word keeps the most stars and right answers of the two.
- Quizzes done on another device show a star without the score.
- Try it with made-up students: `node tools/serve.js`, then http://localhost:5190/?sheet=test

## 9. Where the data goes

A Google Sheet in your account with a small script attached. A Google Form can't send data back to the page,
which the leaderboard and the once-a-day lock both need.

- **Tabs:** `Daily` (one row per quiz: number, date, hour, score, each word and whether it was right),
  `Progress` (one row per student, with their character's look), `Summary` (a grid of number × date so missing
  days stand out).
- **Your part, about 5 minutes:** make the Sheet, paste in the script I write, press Deploy, send me the link.
- If the Sheet can't be reached, the result is kept on the device and sent again later.

## 10. The link

GitHub works. The game goes in a public GitHub repository with GitHub Pages turned on, which gives a link like
`yourname.github.io/eigo-tango` that anyone can open, free, with no sign-in.

## 11. The look

- **Simple and friendly, for students who don't play games** (your note, 12/14): light background, big plain
  buttons, ordinary readable text, one thing per screen, no game jargon. Not Fallember's dark, detailed look.
- The character and monsters are pixel art, but simple, bright and cute rather than dark and intricate.
- **Order:**
  1. One base character with one look, shown as a still. You approve the proportions.
  2. His or her idle, attack, hurt and victory, shown as GIFs.
  3. The hair, outfit and gear options on one sheet. You cut or change any.
  4. Three monsters on a sheet, then the rest once those are right.
- Animations that carry the game: the attack on a right answer, a flinch on a wrong one, monster deaths, a
  level-up, a boss arriving and striking, a streak building up, new gear being put on.

## 12. Honest limits

- **Everything runs on the student's device.** A student who knows how can read the answers in the page's code or
  fake a score. For homework this is normal, but the leaderboard should not carry prizes that make it worth it.
- **No PIN means anyone can type someone else's number,** do their quiz for them, or use up their try. The Sheet
  logs the time of every attempt, but it can't tell who was holding the phone.
- **Each student has their own words each day,** so classmates can't share answers.
- The word list would be readable by anyone with the link. It is already public on the site it came from.
- Twenty quiz days ask 300 of the 1,000 words (15 from each day's part). Practice is what covers the rest.
- **The character creator and boss animations are a lot of art for an 11-day build.** If time gets tight, the
  cut order is: fewer unlockable outfits first, then fewer ordinary monsters, then second moves on early bosses.
  The quiz, the Sheet and the sentences are never cut.

## 13. Schedule

| Days | Work | You |
|---|---|---|
| 12/14–15 | Word data cleaned. Sheet script. Daily quiz working with plain looks. Base character still. | Make the Sheet and deploy the script. Approve the character |
| 12/15–18 | Sentences written and checked. Character animations and creator options. | Pick options. Start reading sentences |
| 12/18–21 | Practice mode: streak and timer, upgrades, skills, area 1 monsters and bosses with their moves. | Play it, say what feels off |
| 12/22 | Leaderboard, summary tab, saving across devices, Japanese text. | Check the Japanese |
| 12/23 | Tests on real phones with test numbers. Boss difficulty tuned. Fixes. | Try it on your phone |
| 12/21 | Put it on GitHub Pages. Clear test data. Final link. | Share the link on 12/22 |

## 14. Decided

- Quiz every day, 12/22 to 1/10, weekends included. Practice never ends.
- One body type for the character.
- Number only, no PIN.
- Leaderboard shows student numbers.
- Quiz words are different for each student and each day.
- English, with a switch to Japanese.
- Students design their own character and unlock outfits.
- Dragon Quest and Final Fantasy style monsters, nothing huge.
- Practice plays like Clicker Heroes: the character attacks on its own and keeps going while idle, but earns
  nothing while the page is closed.
- Areas of 50 stages, a boss every 10. Bosses have 1 or 2 signature moves on set timers.
- Streaks give more damage and gold. A wrong answer or a 15-second time-out ends the streak.
- Expensive items can freeze or stretch the timer or save a streak. Practice only, never the quiz.

- The look is simple and friendly, not as detailed as Fallember, because non-gamers will use it too.
- It should still look like a game, not a form. The look (12/14): a **winter night in Fallember's Persona style**
  (see `../hyuugame/docs/ui-kit.md`), with midnight blue, ice and scarf red in place of coal and ember.
  - Ease of use comes first. Anything you read is level, dark on white, in a normal font. Menus and titles may tilt.
  - Red always means "go". Other choices are midnight slabs with a red tick; the chosen answer turns ice blue.
  - The character stands large against a leaning band of ice with a huge dim word behind.
  - **The home menu:** one band of ice leans from the top of the window to the bottom with the character large on it,
    one big red button, navy slabs for the rest, and the quiz days on a dark ribbon across the window. Keep it to one
    big thing per screen. Snow has its own smooth layer (`Scene`), and slow devices get less of it.
  - **Each screen plays into the next** (`js/flow.js`): the pressed button grows into the next panel, the character
    travels along (onto the quiz path, back for the results), and the old screen flies off. A slash marks the start and
    end of the quiz. About half a second, never blocks a tap. New screens must join in the same way: give the character
    `data-hero` and use `.card` or `.menu`. Clip: `art/flow.gif`. Add `?slow=8` on this computer to watch it slowly.
  - Buttons are at least 44px tall. People who turn off motion on their device get none.

## 15. Still open

- Nothing is waiting on you right now.

## 16. Later ideas (yours, 12/14)

- **Dress-up in the spirit of Gaia Online:** many small pieces that layer freely, so no two students look alike. More
  hair and clothes, then accessories as new tabs: hats, glasses, things worn on the back, things held in the hand.
  Pieces are earned by studying (section 6), never bought with real money and never random draws.
- **Showing characters off:** Gaia puts your character next to everything you post. Here: beside your number on the
  leaderboard, and perhaps a class picture with everyone in it.
- **Fighting together (raids):** one big boss for a class or the whole year, with a health bar everyone shares.
  Each student's right answers do damage whenever they play, so nobody has to be online at the same time. The Sheet can
  hold the shared health bar. Everyone who helped gets the same reward, so weaker students are not left out.
  Not before 12/25.
- **The village square, started 12/14 (you asked for it):** the place, walking, nicknames, waving, cheering and snowballs work in a
  try-out page with made-up students, `tools/square.html`. Not in the game yet and not connected to anything. Code: `js/square-art.js`
  (the place), `js/square.js` (people), `css/square.css`; check with `node tools/test-square.js`. Others stroll by the clock, so all
  screens agree without messages. Still open: how students really see each other, and the board games.
- **Like Club Penguin (your wish, 12/14):** students see each other live and do activities together. Walk up to something, others join,
  play a short game. Built in the try-out: live players between two windows on one computer (`js/live.js`), and the **sled race** for 1 to 4
  (`js/sled.js`, check with `node tools/test-sled.js`): right answers push the sled, monsters fill empty sleds. Needs an online service
  before students on different devices can meet. Online service: later (Firebase suggested; your choice on 12/14 was to build more of the square first).
- **Rooms (12/14):** Snow, Star, Moon and Sunrise, up to 20 students in each (80 in all, under the 100 connections of the free plan); the picker shows who is inside (`ROOMS` in `js/square.js`).
- **Reversi (12/14):** `js/reversi.js`, 6 by 6 at the table; a right word puts the piece down; the scarf thief plays when nobody else does
  (check with `node tools/test-reversi.js`).
- **Ice fishing (12/14):** `js/fishing.js`, tap the fish with the right meaning; everyone fills one bucket, and every 10 bring up a giant fish.
- **Snowball fight (12/14):** `js/snowfight.js`, three against three for a minute; right answers make snowballs, tap a rival to throw.
- **Tug of war (12/14):** `js/tug.js`, the word duel: both see the same word, first right answer pulls the rope, three steps ahead wins.
- **Your own room (12/14):** `js/home.js`, the house with the heart; 32 things in 8 places, bought with gold (pretend gold in the try-out, to be
  joined to practice gold when the square goes into the game). Friends can visit and say "Nice room!".
- A yellow Play button lists everything. Rules are checked with `node tools/test-games.js`.
- **Smoother (12/15):** the four grounds are ready pictures (`node tools/make-ground.js` after changing the ground, sky or places), things are
  drawn a little at a time, and a slanted curtain covers each change of screen. Rule: the picture above never changes size or moves unless the
  student walks. The bar below has one fixed height, and tapping a person only chooses them.
- **Polish (12/15):** tappable names over the places, footprints, a puff of snow when people come and go, name tags that make room for each other,
  a colour and an air for each room, the square itself behind the name and room screens, a wooden reversi board, paper snow for a win.
- **Gold for playing (12/15):** 2 for each right answer and 10 for a win (`SquareTools.earned`); pretend gold until the square is in the game,
  and to be weighed against practice gold then.
- **Online (12/15):** the free Firebase project eigo-tango-2de69 (Realtime Database in Singapore, anonymous sign-in, no Analytics). Settings in
  `js/config.js`, rules in `sheet/firebase-rules.json` (pasted into Firebase: only the four square rooms, each phone writes only its own record).
  `Live.online()` / `Live.cloud()` in `js/live.js`; the try-out square uses it (`?local=1` for the old same-computer mode). Two players met, walked
  and lined up for one sled race through it.
- **Open in the game (12/15, your choice):** a yellow Square button on the home picture. The square files load only when it is first
  opened. The student brings their own look; the nickname and room are kept in the practice save (`sq`), so they carry to other
  devices; the room is bought with practice gold and games pay into it. The games ask the words of today's quiz, the same for
  everybody. No pretend people in the game. Only nickname, look, mastered words and stage go to Firebase, never the student number.
- **The village square:** a snowy place where everyone's characters stand around together. Refreshed when opened and
  about once a minute from the Sheet, so it looks busy even when few are online. Tap a character to see their look and
  stars. Ready-made reactions only (wave, cheer, snowball); no typed chat. Never shows missed quizzes or low scores.
  It must never slow down or block quiz results.
  - **Nickname before entering:** pick one adjective and one animal from lists ("Brave Penguin"). Only kind adjectives,
    so no pair can be used to tease; no two students get the same name. The Sheet keeps the real number beside it.
  - **Mini games for two:** board games where players take turns, such as chess or checkers. A game is saved after every
    move, so friends can play at once or make a move whenever they next open the site.
    Suggested, not decided: start with one game with simple rules (checkers or reversi), chess after; answer a word
    question to make your move, so playing is still studying.
  - Not before 12/25. Decided: the leaderboard keeps student numbers, so nicknames are for fun, not for hiding who is who.

## 12/15 evening: quiz first, hints, keyboard, test students
- **Quiz first (your wish):** on quiz days (12/22–1/10), until today's quiz is done, Practice, the Square, Ranking, Words and My look are
  greyed and locked with a padlock; a line says "Take today's quiz first." Messages still open. Teachers are never locked.
- **Hint:** after two misses in a row, a small Hint button shows (practice and the square games). Choices: two wrong ones are crossed out.
  Typed words: two more letters show. Its place is kept when hidden, so nothing moves.
- **The game's keyboard (js/keys.js):** on touch screens, typed answers use a keyboard drawn by the game (letters, space, delete); the
  phone's own keyboard stays closed, so nothing covers the question or moves. In practice it sits where the skills and shop are. Computers
  keep their real keyboard (`?keys=1` shows it there too).
- **Square words:** each student's games ask their next quiz's words, as in practice.
- **Leave:** every square game has the same Leave button in its top-left corner, even mid-question.
- **Reversi on wide screens:** big board on the left, the word and answers in a column on the right.
- **Quiz counter:** said "/ 10" though the quiz has 15; now shows the real total.
- **Test students 1141, 1241, 1341:** for checking the game. They play like students (locks, one quiz a day, class messages), but
  their quizzes go to the Teachers tab marked "test student", never to Daily, Summary or the leaderboard. Needs Sheet version 10.
- **Quiz check (12/15):** Teacher tools → Quiz check. One quiz day at a time (arrows for earlier days), a tab per class with how many
  finished, and the class's 40 numbers: green finished, yellow started, blue signed up but not yet, dark not signed up. From Summary
  through the Sheet's `today` (teachers only, kept 30 seconds). Needs Sheet version 11.
- **Transferred (12/15):** 1225, 1331 and 1337 moved away. Their numbers are refused in the game and the Sheet, crossed out in the
  quiz check (class 2 counts to 39, class 3 to 38). Their Summary rows stay, so nothing shifts; leave them.
- **One nickname each (12/15):** Firebase keeps names/<adjective>-<animal>, claimed with a fingerprint of the student's own key (in the
  practice save, so their devices share it). Someone else's name: "Taken! Try another name." Changing frees the old one. Needs the
  rules in sheet/firebase-rules.json pasted into Firebase; until then every name is allowed, as before.

## 12/15 night: area 2, quiz rewards, hardest words
- **Area 2, the shrine of the first sunrise (stages 51–100):** a dawn sky, a red gate with the sun rising behind it, stone lanterns
  (`shrine()` in `js/fight-art.js`). Six monsters: wobbly mochi, grumpy daruma, dizzy top, runaway kite, bath monkey, kadomatsu trio.
  Five bosses: mochi-pounding rabbit (60), great temple bell (70), lion dancer (80), mountain tengu (90), first-sunrise phoenix (100).
  One file each in `js/area2/`. Film any of them with `node tools/film.js OUTDIR KEY [AREA] [gif]` (strips of every move, and art/KEY.gif).
  The areas and their monsters are listed in `AREAS` in `js/practice-core.js`; after the last area they come round again, stronger.
  An area whose files are missing is skipped. Reaching stage 51 says "A new place". Ordinary monsters' idle effects now play too.
- **The quiz pays into practice (`quizReward` in `js/practice-core.js`):** 8 monsters' worth of gold at the student's stage for finishing,
  8 more for 12 or more right (and double gold for the next 10 monsters), 8 more for 15 (double for 20). Days in a row multiply it:
  ×1.25 for 2, up to ×2 from 5. Paid once per quiz day, kept in the save (`paid`), shown on the results page.
- **Hardest words (Teacher tools):** the words missed most, for one quiz day or all of them, everyone or one class, with the wrong
  answers given most. Read from Daily (second tries left out). **Needs Sheet version 12: paste sheet/Code.gs again and deploy.**
- Results (12/15 quiz): 3 stars and "Excellent!" from 12 right (the same as the high-score bonus), 2 stars, "Good work!" and the victory pose from 9.

## 12/16: area 3, the drift-ice coast (stages 101–150)
- A bright midday sea with ice floes, a white sun and a red-and-white lighthouse (`coast()` in `js/fight-art.js`).
- Six monsters: sea angel, snow crab, seal pup, pufferfish, dried squid, grumpy puffin. Five bosses: walrus chief (110), giant octopus (120),
  Captain Polar Bear (130), narwhal knight (140), great white whale (150). One file each in `js/area3/`; film with `node tools/film.js OUT KEY 3`.
- After stage 150 the three areas come round again from area 1, stronger each time.

## 12/16: the shop, and gold for each right answer
- **Shop (pink button above Square on the home screen; locked until today's quiz is done, like the others):** clothes, hats, glasses,
  back pieces and weapons. Tap to try on; only the big button spends gold, and a bought piece is worn at once. Prices are locked
  since 12/22 (`shopPrice` in `js/practice-core.js`; see "12/22: locked shop prices").
  Gold is the same purse as practice upgrades. Bought pieces are kept in the practice save as `own` (`hat:santa`, ...) and follow the student.
- **What is where:** "My look" shows what the student has (the free start pieces, earned pieces, bought pieces) and, locked, the pieces
  studying earns (quizzes, mastered words, ice foxes) with how to get them. The shop sells everything else, and a shop piece shows in
  "My look" only once bought. Pieces once given for a stage are now sold (prices in `UNLOCKS`, `by:['gold',worth]`);
  anything already given before this change is kept.
- **New pieces (`js/wear/`):** hats — Santa hat, study headband, tiara, captain's cap, wizard hat, kagami mochi, penguin hat;
  glasses and stickers — monocle, ski goggles, blush stickers, cheek plaster; back — jetpack, electric guitar, dragon wings, snowman buddy,
  phoenix wings; clothes — Santa suit, ninja, idol costume, knight armour, penguin pyjamas, hanten.
- **The quiz pays per right answer:** 1 monster's worth for each right answer, +4 for 12 or more, +5 more for 15, then the streak multiplier
  (a 15/15 day is the same as before; lower scores now get gold for every word they knew). The results page shows "15 right × 86 gold".
- **Pets (`js/pets.js`, drawn in `js/pets/a.js` and `b.js`):** mochi blob, little snowman, penguin chick, seal pup, kotatsu kitten,
  mini daruma, ice fox kit, sea angel, baby dragon, baby phoenix: 60 to 150 monsters' worth, the shop's dearest things (its first tab).
  A pet stands beside the character on every screen (and jumps when it cheers), waits behind it in practice and hops at each attack,
  and trots behind it in the village square, where others see it. Chosen in My look (Pets tab); kept in the look as `pet`.
  Pictures are 28×24, facing right; check them with `node tools/test-pets.js`.
- **Gold spent in shops stays spent across devices:** the save counts it (`spent`), and joining two saves takes it off again.
- **Rooms, more to buy:** every place in the room now has 8 choices, shown 4 at a time (the arrows go through the pages).
  New: walls brick, cherry blossoms, wave pattern, aurora; floors parquet, checkerboard, lawn, galaxy; rugs heart, moon, flower,
  rainbow; corner beanbag, sofa, hammock, castle bed; lights paper lantern, mushroom lamp, lava lamp, neon star; decorations
  Christmas tree, aquarium, piano, arcade game; on the wall hanging scroll, monster poster, mirror, world map; friends mochi, seal pup,
  daruma, puffin. Drawn in `js/room/` (see `js/room-more.js`); prices are locked, like the clothes shop's.
- **Try-out page:** `tools/square.html?local=1` now has everything (pets, new clothes, areas 2–3). `node tools/room-shot.js OUT.png
  "wall:brick,decor:piano"` takes a picture of a room with those things; `node tools/room-shot.js OUT.png "" seal` the square with a pet.
- **Design your own room:** wall, floor and rug are chosen as before; everything else (beds, lights, decorations, wall pictures,
  friends) is placed freely, up to 14 things, each once. Tap a thing to place it, then drag it anywhere, or use the arrows; Flip
  turns floor things round (wall pictures never turn, some have writing); Put away takes it out. Saved as
  `{wall,floor,rug,put:[[key,x,depth,facing],…]}`; old rooms turn into this with their things where they stood (`HomeCore.tidy`).
  Visitors see the room but cannot move anything.
- **More to buy (12/15):** 18 outfits (`js/wear/outfits2.js`, `outfits3.js`, `outfits-rare.js`), 8 hats and 4 face pieces
  (`hats2.js`), 7 back pieces (`backs2.js`), 6 weapons (`weapons.js`, through the `HERO_ARMS` hook in `js/hero-art.js`) and
  9 pets (`js/pets/c.js`, `d.js`). **Super rare** pieces (`rare:1` in `js/unlocks.js`) cost 4–10 times more and shimmer:
  galaxy suit, aurora gown, ice crystal armour, sakura hakama, neon streetwear, golden emperor, ice diadem, aurora wings,
  rainbow blade, unicorn and nine-tailed fox. The shop marks them with a gold star and a shine.
- **Connection check (12/16):** `check.html` (…/kokusaieigo/check.html) tests, on the student's own device and network: saving on
  the device, whether the browser is new enough, every game file on github.io, the Google Sheet (a request that changes
  nothing), and the square's Firebase addresses. It gives a plain verdict and text to copy for IT, with the addresses to allow.
  Written in old-style JavaScript so it runs even where the game cannot.
- **Free starter looks (12/16):** My look now has 6 more hair styles (twin tails, bun, side braid, hime cut, buzz cut, wavy),
  4 hair colours, 3 eye colours, 2 more skin tones (shown lightest first), 6 free outfits (`js/wear/basics-outfits.js`: T-shirt
  and jeans, cardigan, blazer, overalls, sweater, dress) and a **Colour** tab that recolours an outfit's main cloth
  (`WARDROBE.tints`, the look's `tint` key; outfits with a `tint` field take it). 15 free accessories (`js/wear/basics.js`): cap,
  bucket hat, headband, star hairpins, bandana; freckles, round glasses, face mask, pink star sticker; school bag, long scarf,
  tote bag, skateboard; giant pencil, umbrella. All `by:['stage',1]` in `js/unlocks.js`, so the shop is unchanged.
- **Guided tours (12/16, `js/tour.js`):** Mochi points at each part of a screen with a dimmed spotlight and a speech bubble,
  in English or Japanese. Tours: making the character, the home screen, practice, and the village square (the first visit).
  Each shows once per student (`eigo.tour.N`); students who had already played before this are only shown new screens.
  The **?** button in the header replays the tour of the screen you are on. Parts that open later say so. Escape or Skip
  closes it; arrow keys move between steps. Before the first tour Mochi asks "日本語 or English?" for the guide (kept as
  `lang` in `eigo.tour.N`, separate from the game's language); a small button on the bubble switches it any time.
  The first quiz question has its own tour (no clock, no going back, "I don't know", stars and gold). The practice tour
  explains question kinds, word stars, level and streaks, stages and bosses, special moves, upgrades, and then opens the
  Passives list itself (small passives, big moves, helpers) and shuts it at the end. Practice's clock waits while a tour is open.
  On phones under 440px practice's Home button shows only its arrow, so Passives and the ? fit beside each other. Checked on phones (360–390 wide, both ways round), iPhone SE, iPad Mini, laptop.
- **Ease of use (12/16, `js/prefs.js`):** the header's sound button is now **⚙ Settings**: sound, text size (normal, large,
  extra large: reading text grows by `zoom`, less on screens under 700px tall; answer buttons get a bigger font, since their
  words shrink to fit), the practice clock (normal, slower = twice the time, none) and reading the word aloud after each answer.
  Kept on the device as `eigo.prefs`. An easier clock quietly pays less gold per monster (`CLOCK_PAY`: 85% slower, 70% none);
  the game does not say so, and stars and the leaderboard are not affected.
  **🔊** reads a word with the device's own voice (`Say`, no downloads): on practice's meaning questions, on the answer after a
  miss, in the quiz review and in the word book — never during the quiz, where it would give the answer away.
  **Practise my mistakes:** "Practise them" in the quiz review and "Practise these N words" in the word book's Missed tab open
  practice with only those words; a gold label in the fight says so, and tapping it goes back to all the words.
  Right and wrong answers are marked ✓ and ✗ as well as by colour.
- **Second leaderboard (12/16):** the leaderboard switches between **3-star words** and **Right answers** (all right answers in
  practice, then words). The Sheet sends right answers from **version 13** of `Code.gs` (`board()` adds the Progress tab's
  Right column); with an older Sheet the switch stays hidden and the board is as before.

## 12/17: second-years, practice only

- **Numbers:** 2101–2140, 2201–2240, 2301–2340 (`QuizCore.isSecond`). Same game and link as the first-years.
- **No daily quiz:** the quiz button, the quiz days and the "quiz first" lock are not there for them; practice is the big
  button and everything is open. The Sheet refuses a quiz from a second-year number.
- **Words:** `QuizCore.SECOND_WORDS`, the same book, 627–1000 (your list, 12/17).
- **Their own leaderboard:** a student sees only their own year. Teachers switch between Year 1 and Year 2.
- **Their own tab:** saves and PINs are in `2年生 Progress` (Sheet script version 15), not in `Progress`.
- **Messages:** "Year 1" and classes 1-1 to 1-3 reach first-years only; "Year 2" reaches every second-year; one number
  works for either year. The "playing" count a student sees is their own year's.
- **Quiz gear for second-years (12/18):** they earn the 8 quiz pieces with practice days instead: a day with 15 right answers
  in practice counts once (`pdays` in the save, `PracticeCore.DAY_RIGHT`). My look says "3 practice days" and explains a practice day.

## 12/17: the years apart, student view, more teachers

- **First- and second-years never see each other:** the Sheet sends each student only their own year's leaderboard (asked with their
  number and PIN; Sheet script version 16). The square has separate rooms for each year (`square-snow`… and `square2-snow`…), which needs
  the new `sheet/firebase-rules.json` pasted into Firebase. Messages and the "playing" count were already per year. Teachers see both:
  the leaderboard switches Year 1 / Year 2, and the square's room screen has the same switch.
- **Student view (Teacher tools):** "Student view: Year 1" or "Year 2" shows the game exactly as that year's student sees it, with the
  teacher's own save: the quiz and its lock (Year 1), the tours, that year's leaderboard, messages and rooms. The badge says "Year 1 view"
  and its button goes back to the teacher's view. Each view's tours show once, like a new student's; ? shows them again. Kept on the
  device as `as.<number>`. A quiz taken in student view still goes to the Teachers tab.
- **Teachers:** 0004 Fong, 0005 Iwasaki, 0006 Jonathan, 0007 Fukui (12/18). 0008 is kept for a teacher still to come and is refused until named
  (`TEACHERS` in `js/quiz-core.js` and `TEACHER_NAMES` in `sheet/Code.gs`).
- **The tutorial after registering:** a student who registers as new always gets Mochi's tours from the start (making the hero, then
  home and practice), even on a device where that number was used before or if the Sheet had an old save for it.
- **Second-years' own tours (`home2`, `practice2` in `js/tour.js`):** no quiz; practice is their game, on words 627–1000, any time; the word
  book and practising missed words; a leaderboard and square of second-years only.

## 12/17: make-ups, quiz dates checked by the Sheet (Sheet script version 18)

- **Make-up quiz:** once today's quiz is done (or after 1/10), a yellow button on the home page offers the oldest missed quiz day:
  "Make-up quiz: 12/23", with how many days were missed under it. A quiz started on its day and never finished is offered the same way
  ("Finish the quiz from 12/23"). It is that day's own quiz, once only, and pays gold without the days-in-a-row bonus. The Sheet writes
  "make-up" in Daily's Note, and shows it in yellow in Daily and Summary (writing green for a pass, red for a fail). "Started" is purple now.
  A make-up for a day already done on another phone is turned away like any second try.
- **No quiz before its day:** the Sheet compares the quiz's date with Japan's date and refuses one from a day that has not come yet, so
  setting a phone's clock ahead does not open the next quiz. Five hours of leeway are for students on holiday ahead of Japan. The game
  says the phone's date looks wrong, and the quiz is not used up. Teachers and test students may take any day.
- **Every quiz is different:** checked for every pair of the 126 quiz-takers on all 20 days (`tools/test.js`): never the same 15 words,
  never more than 12 in common (5 on average, 11 at most), and every word of the day is asked to someone, typed by some and a
  fill-in-the-blank for others.
- **Stress test (`tools/stress.js`):** the whole vacation for every student at once, then 20,000 broken messages. It found that each quiz
  start and finish read the whole Daily tab; now only three columns are read.


## 12/17: passives that belong to the fight

- **A visible cause:** a small passive no longer just appears. The student raises the sword, a comet in the passive's colour flies from
  the blade to where it starts (the sky for icicles and thunder, the snow for the lucky cat, the monster for cherry blossom), and the
  passive begins where it lands. Its hits come that much later (`delay` in `js/passives.js`).
- **Its name on screen:** as any passive goes off, its name shows in its own colour, small at the bottom left; a big move's name shows
  large in the middle.
- **Cherry blossom heals where you can see it:** the petals wrap the student from feet to head, and a big heart rises over them.
- **The Passives list explains itself:** one line on how they work (a right answer makes them 2.5 times as likely), the chance for
  every passive (not only big moves), the power as a share ("Damage 70% → 80% of your hit"), Learn or Level up on the button, and a
  play button on each picture that shows it in the fight above, for show only.

## 12/17: harder fights, a skills menu, two new skills and seven new passives

- **No more one-hit monsters:** a right answer hits for 2× the attack (it was 10×), times the streak bonus. A new fourth upgrade,
  **Answer**, adds ×0.25 a level. Monsters have 1.5× the health, so a new one takes about three right answers. Big moves were
  rescaled (×5) so they hit as hard as before. In the 14-day simulation (tools/test-practice.js, tools/boss-balance.js) the first day
  is slower (stage 13–18 instead of 28–33), the first boss takes 2–3 tries, and by day 14 students are about where they were.
- **Skills menu:** one Skills button with a small icon and charge bar for each skill; it opens a list (in the question's place, the
  clock waits) that says what each does. Using one closes it.
- **New skills:** Blizzard (level 12, 10 right answers: a storm of five hits, 9 answers' worth) and Snow fort (level 16, 10 right
  answers: a wall that blocks the next 3 attacks, cracks with each, then crumbles). Frost breaker is now 6 answers' worth.
- **New passives:** Paper cranes, Mochi rabbit (heals) and Snowman buddy (small); Daruma drop, Lion dance, Avalanche and First sunrise
  (big). Their art is in js/passives-more.js, js/big-more.js, js/big-more2.js; the skills' in js/skills-more.js. The passives list
  is sorted by price.
- **Paced for the whole vacation (12/18):** monsters and bosses now get 19% tougher a stage (was 17%), so progress lasts the 20 days
  from 12/22 to 1/10. In the simulation, 20 minutes a day at 80% right reaches stage 11 on day 1, 54 on day 7, 79 on day 14 and about
  95 by 1/10 (area 3 starts at 101); 10 minutes a day at 60% right finishes area 1 (stage 56). A student who never buys upgrades is
  stuck at the stage 10 boss, so gold has to be spent. The balance tools now play 20 days.
- **Speed instead of Health, and tougher bosses (12/18):** the Health upgrade is now **Speed**: free hits come faster, from every
  1.4 s down to every 0.5 s at the top level (20). Health no longer needs upgrading: a monster's hit takes 8% of your health and a
  boss's 20%, whatever your level. Old saves get the gold they spent on Health back. A boss has the health of 8 of its stage's
  monsters at stage 10, 12 at stage 50 and 16 at stage 90, so every boss is a real fight: about 2 tries for a student who plays
  20 minutes a day, 3–6 tries with some training for one who plays 10. By 1/10 they reach about stage 98 and 58. A student who never
  buys upgrades stays stuck at stage 9–19.
- **Steeper upgrade prices (12/18):** each level of an upgrade now costs 34–42% more than the last (it was 24–32%), so students buy
  fewer upgrades and each one counts: about 4 a day by day 14 instead of 6. To keep the vacation pace, monsters now get 16% tougher
  a stage (not 19%). The simulation still ends the vacation at about stage 99 (20 min a day, 80% right) and 53–58 (10 min, 60%).
  Prices are in one table, PRICE, in js/practice-core.js.

## 12/18: daily quests

- **3 quests a day** for every student, different for each (picked from their number and the date). Each pays gold (8 monsters'
  worth at their stage), and all 3 done opens a chest (20 monsters' worth). On a quiz day a first-year's first quest is always
  "Finish today's quiz" (5 monsters' worth; a quiz finished on another device counts). Second-years get 3 practice quests.
- The others: answer 40 words, get 25 right, 7 right in a row, beat 15 monsters, earn 6 word stars, use a skill twice (only once
  they have one), buy 2 upgrades or passives. Gold is paid the moment a quest is done, with a message on the fight picture.
- A "Quests 1/3" chip on the home picture (bottom left) opens the list. Kept in the practice save (`quest`), so it syncs with it.
  Rules in js/practice-core.js (QUESTS, questDay, questAdd), checked in tools/test-practice.js.

## 12/22: polish (on the website since 12/22)
- A quiz result shown for the first time celebrates (`celebrate` in js/app.js): the stars land one by one with sparks, the score
  and gold count up, paper falls from 9 right, and 15 out of 15 says "Perfect!". Buttons work all the while. js/cheer.js draws
  sparks and paper on one sheet over the page that can't be touched; nothing moves the layout, and it is off with reduced motion.
- Quiz answers play one soft note each, the same for right and wrong. The stone just passed on the path hops.
- Practice: sparks on a right answer, a hop on the streak, a message for a mastered word and for 10, 25, 50 and 100 in a row.
- Fixed: the Freeze helper never froze the clock (its line had become part of a comment on 12/16, so those who bought it got
  nothing); your own name tag in the square had a ✗; the right answer's Japanese was too pale to read; long meanings spilled out
  of their buttons; the shop's Back button was under the gold; prices, upgrade buttons and the make-up button were cut off.
- On localhost the square joins only windows on that computer, never the students' rooms (`?online=1` for the real ones).
- tools/audit.js: `PORT=5191` picks the server; `PART=0/3` runs a third of the screens, so parts can run side by side.
- After a wrong answer the right meaning has a line of its own (it was squeezed and cut off). Words with very many meanings (last,
  charge, strike, rest) were cut off on small phones and upright tablets; they now run together (`.dense`) so all of them show.

## 12/22: locked shop prices
- Clothes, pets and room things used to cost "monsters' worth" at the student's stage. Later monsters take far longer to beat (about
  100 on day 1, 15 a day by day 14 for 20 minutes a day), so the shop slipped out of reach. Now each price is fixed for everyone:
  60 gold for the smallest, 1,100 for the idol costume, 3,800 for the sea angel, 20,000 to 69,000 for super rare.
- In the simulation with half the gold saved, the dearest piece (69,000) comes on about day 5 (20 min a day, 80% right), day 11
  (10 min, 60%) or day 17 (5 min, 60%). The keenest students can own the whole shop after about a week.
- At low stages the bigger pieces cost more than they did: the idol costume is cheaper from stage 12, the dearest piece from stage 28. Upgrades, passives and helpers are unchanged.

## 12/22: all 15 answers, and past quizzes
- The result page lists all 15 words with ✗ or ✓, missed ones first (`answers` in js/app.js). A tap opens a word: the student's answer,
  its meanings and its sentence. Computers show the list and the word side by side; phones show one, with "All words" to go back.
- On the home screen a finished quiz day is a button that opens that day's answers. Until today's quiz is done the days stay locked like
  everything else. A line above the days says "Tap for answers" until the first time one is opened (`sawdays.<number>`).
- Answers are kept only on the device that took the quiz: the Sheet sends back which days are finished, never scores (they are for the
  teacher). A day taken on another device says so when tapped.
- On short phones the page right after a quiz shows only the gold line, not the lines explaining it, so all 15 words fit.
- A NEW! tag flashes over the quiz days, and Mochi points at them once (TOURS.answers), until the student has opened a day.

## 12/22: the second collection (60 new pieces) and bigger rooms

- **Shop:** 10 new pieces in each of the 6 parts (`fresh:1` in js/unlocks.js), from 3,100 to 330,000 gold, all at locked prices. The dearest are for the last days: 10 minutes a day at 80% right reaches 330,000 gold around day 11, at 60% right around day 18. Nothing here makes a fight easier.
- Drawings: js/wear/outfits4, hats3, faces2, backs3, weapons2 and js/pets/e, f. A hat or face may move now (`pose` in js/hero-art.js). Big wings, tails and horns get a wider picture so nothing is cut off (`heroWide` in js/hero-view.js).
- **Rooms:** 10 new things in each of the 8 kinds (`HOME_FRESH` in js/home.js). Drawings: js/room/patterns2, rugs2, furniture2, lights2, decor2, wallart2; the 10 new friends are monsters from the fights. furniture2 must load before lights2.
- Things can move (`frames`, `pace`), glow (`glow`), show the time of day (`sky`) and answer a tap (`toy`). Up to 24 things stand in a room (`MAX_PUT`; it was 14).
- The room menu has a row of picture tabs, one for each kind. On a computer or a tablet on its side it stands beside the room and shows 12 things at a time.
- NEW! tags mark new things until they have been looked at, on this device only (`eigo.sawshop.<number>`, `eigo.sawroom.<number>`).
- Looks and rooms are saved by name as before, so the Sheet script did not change (version 21).
- Checks: `node tools/shop-sheet.js` and `node tools/room-sheet.js` draw every piece on a sheet; `node tools/wardrobe/check.js 1/8` to `8/8`, run side by side, wears every piece in every pose.

## 12/22: the ten worlds (60 more pieces, 114 more things for rooms)

- **Ten worlds** (`WORLDS` in js/unlocks.js, `HOME_WORLDS` in js/home.js): Sweets café, Spooky mansion, Dinosaur jungle, Retro game, New Year shrine, Ice palace, Music stage, Fairy forest, Sky railway, Sun palace. Each has six pieces to wear (one for every part) and nine things for the room (one of every kind but friends). Locked prices; the café is cheap, the Sun palace is the dearest thing in the game.
- **Shop:** the yellow Worlds button shows whole costumes. A tap puts the whole costume on to look at; then each piece is bought by itself.
- **Rooms:** a Worlds button shows the nine things of one world together. Five or more things from one world change the air of the room (`HOME_MORE.air` in js/room/air.js: snow, petals, notes, fireflies…).
- **New kinds of things:** Ceiling (`hang`) and Small things (`small`), which can stand on the furniture and move along with it. Up to 36 things in a room (`MAX_PUT`).
- **Colour:** every thing but friends can be shown in 7 more colours, free (`HOME_MORE.dye`). Saved as a fifth number behind the thing's place.
- **Friends:** pets bought in the shop can live in the room (`p-` and the pet's name) and stroll about. The 14 great monsters from the fights can be bought as friends, at full size.
- The menu keeps its height whatever it shows, so the room never moves.
- Saved in the same place and way as before: the Sheet script did not change (version 21), nor did the Firebase rules (a full room is well under the 3,000 letters they allow).
- Drawings: js/wear/outfits5, hats4, faces3, backs4, weapons3; js/pets/g, h; js/room/patterns3, rugs3, furniture3, lights3, decor3, wallart3, hang, small.
- The NEW! tag stays on a piece in the shop and on a thing for the room until it has been tried or bought, and on a world in the shop until it has been opened (kept on the student's own device, `sawshop` and `sawroom`).
- When more things come: give them `fresh:1` (shop) or put them in `HOME_FRESH` (rooms), and change `NEWEST` in js/app.js so the NEW! tags on the home screen show again.

## 12/22: more to do after everything is mastered (not on the website yet)
For students who have mastered everything. Ideas came from idle games (prestige, visitors, raids), kept to: words never reset, nothing here touches the daily quiz.
- **Older words (yours).** Practice still gives only the next quiz's words. When all of them are mastered, Mochi explains (TOURS.older) and offers to turn
  older words on, warning that they will not be on the daily quizzes. A button in the fight turns them on or off. When a new quiz set opens, older
  words pause until the new ones are mastered. After the last quiz, and for second-years, it is offered when every word they have is mastered.
- **Golden words, while locked** (12/24): they open only when every word practice asks now (the next quiz's words) is mastered. The user wants it so: practice is for the current words first.
  A daily check of 5 words before that was built and turned down. Their button shows the way there ("Golden words: 12/44"), and Mochi explains it once, or when it is tapped (`TOURS.golden`).
- **Golden words.** With older words on, mastered words come back for a check after 1, 2 and 4 days: typed, no hint. Three checks make a word golden:
  +1% attack for good. A miss only means it is asked again the next day; stars are never lost. Rules: `GOLD_DAYS` in js/practice-core.js.
- **New Winter (yours).** From the stage 30 boss on, a student can start again from stage 1. Stage, level, gold, upgrades, passives and helpers start over;
  words, stars, golden words, clothes, pets, room and medals stay. The highest stage pays snow crystals (`iceFor`), spent in the crystal shop
  (js/winter.js; `winter.got` in the save keeps where each crystal came from, so a student's two devices never lose one or count it twice) on powers that last: attack, gold, boss power, EXP, luck, fewer monsters a stage, all skills +1. The leaderboard shows the highest stage ever.
  In the simulation, climbs of an hour end at stage 39, 47, 50, 55, 59, 61; two hours: 53, 60, 70, 78.
- **40 new monsters and 20 new bosses**, four new areas: 4 the school at night, 5 the hot spring town, 6 the toy workshop, 7 the starry summit. The road goes
  1, 4, 5, 6, 7, 2, 3 (`ROAD`), 50 stages each. So that everybody meets them, two visit each day among the usual monsters, and one new boss
  visits after 15 right answers (once a day, no stage lost, +1 crystal): 20 days show all of them (`visitors`).
- **Class Boss Raid (Friday 2026-12-25 at 0:00 to the end of Monday 12-28, Japan time).** `RAID_OPENS` and `RAID_ENDS` in js/config.js. Before it the home screen has a locked button that counts down; when it reaches zero the button opens without a reload. On localhost with the pretend Sheet `?boss=1` opens it now, `?opens=20` in 20 seconds, and `?ends=20` ends it in 20.
  - **The end.** A fight that has begun may be finished and counts; no other can begin. The raid then opens on the class's result, chests can still be opened, and the home button says how many bosses fell. A boss still standing pays nothing. **The class with the most damage wins**: the tab "Whole raid" names the class in first place (from Sheet version 24 on), and the winner five minutes after the end. The texts promise the winning class and the students with the most damage a special reward; the game itself gives only the prize for the most damage to each boss. Test: `node tools/raid-end.js`.
  - **Together: +3% damage for everybody in the class for each student who is in a fight at that moment**, up to +120% with 40 (`raidCrew`). It is counted from the class's room in Firebase, so without the rules there it stays at 3%. The chip under the boss shows it, and the tutorial says to invite classmates.
  - **The prizes** (2026-12-23, the user: the first three of each class get the fox tails; for the whole class Claude chose the crane wings, because a class folds a thousand cranes together, and the user agreed). The Prizes tab in the camp shows them on the student's own character. They are given once, from the camp, when the raid is over and counted (five minutes after the end): `raidFinal` in js/practice-core.js, `finals` in js/raid.js. Everyone in the winning class gets the wings, also who never fought. Both are drawn live on the big character (js/wear/legends.js, with a special animation at a win) and small everywhere else. Test: tools/raid-prizes.js.
  - **Only who is fighting stands there, live.** Each class has a room in Firebase (`raid-11` to `raid-23`, js/live.js, the same service as the square). While a student fights, their screen sends their look, what they do, and a code that stands for their student number (never the number itself; classmates' screens match the code to the chart) (js/raid.js, `tell`); everybody who has the raid open sees them and all their moves. Damage still counts only through the Sheet. Without a connection a student fights alone in the picture and their damage counts all the same. **The rules in sheet/firebase-rules.json must be pasted in Firebase first**, or nobody sees anybody. Test: `node tools/raid-live.js`.
  - **The show** (js/raid-show.js): light and dark, a camera, a pause when something great lands, and effects as big as the picture, 60 times a second over the bosses' own drawings. Every boss has its own entrance with its name, two attacks, a rage below half its health, and an end in slow motion. Whole-picture flashes are soft and at least half a second apart; "reduce motion" turns the show off; a slow phone gets a simpler one by itself (slowed 4 times: 54 to 71 pictures a second, 8 times: 55 with the simpler one). `node tools/raid-show.js OUTDIR KEY MOVE gif` films it.
  - **Tutorial**: one on the raid's first screen (`TOURS.raid`), one in the first fight, while its clock waits (`TOURS.raidFight`; the boss shows its attacks and nobody is hurt), and a step in the home tours.
  **It needs Sheet script version 23 (24 adds columns for bosses 11 to 20 and how many each class has defeated).** On an older script its button does not appear. Its tab starts empty, so nothing has to be reset on opening day.
  - Every class has the same boss: 10 million health. When it falls the next comes with twice as much, without end (five drawings in turn). The question is how many a class beats by Monday. By tools/dps.js one fight does 230,000 (stage 10) to 660,000 (stage 50) alone: about 50 million for a class with 20 students fighting 6 times (2 bosses), 150 million when all 40 fight every time, some of it together (4 bosses).
  - Each student has 2 fights a day of 3 minutes (js/raid.js). Free hits, right answers, skills and passives do damage; the words are practice's. A fight left halfway goes on later the same day. The camp says "Fights left today: 1/2" over its button (not on the Prizes tab, which needs the room), and after both the button counts down to midnight, when there are two new ones (the user asked for this, 2026-12-25).
  - Strong characters count for more, but softened (`raidPower`): ten times as strong does about twice the damage, so everybody's fights matter. Big moves are softened too (`raidBig`).
  - It hits back, after a 2-second warning: a slam (a quarter of your health; a snow fort blocks it), ice (stuck until one right answer), a lock on skills and passives (10 s). At 0 health a student
    is out for 10 s, 3 s less for each right answer. Below half its health it attacks faster. In the simulation (tools/dps.js, `raid`) this costs 5 to 30% of the damage.
  - **Rewards.** Gold is shared by how often each student fought it (a fight counts from 5 right answers), at each student's own stage's worth. The student with the most damage to a boss also wins
    its prize, which nobody can buy: `PRIZE` in js/practice-core.js, drawn in js/wear/raid-prizes.js. Someone who wins the same prize again gets extra gold.
  - **Records.** The Sheet's `Class boss` tab has every student's damage: in all, for each boss, number of fights and last fight; each class's total and how many bosses it has defeated on top; the best of each class on gold. The game shows
    the same as a chart under the boss (every earlier boss too; the tab "Whole raid" has everybody's total and how many bosses fell), and the first three and yourself during a fight. Teachers can look at every class, and try a fight that is not counted.
- The new art loads after the page has opened (js/later.js). A worker draws poses ahead (js/draw-worker.js, js/draw-help.js), so weak phones stay smooth: with
  the processor slowed 6 times, the piano boss went from 9 to 72 pictures a second and the serpent from 11 to 90. Without workers the page draws as before.
- Tools: tools/NEW-MONSTERS.md (how to draw one), check-art.js, check-fx.js, raid-film.js, endgame-shot.js (pictures of these screens for a made-up student).
- **New Winter's guide.** Once, on the home screen, Mochi tells every student past the boss of stage 30 about it (also those who were past it before it came), then shows its screen step by step (`TOURS.winterNew`, `TOURS.winter`, `winterTour` in js/app.js). First-years are told that the daily quizzes are not part of it; second-years have no quiz, so those steps are left out. Before the day's quiz New Winter can't be opened, and if a new day begins while it is open, Start goes to the home screen and changes nothing.
- **How strong is a character?** `node tools/dps.js SAVE.txt [right, e.g. 0.8] [seconds per answer]` gives damage a second, where it comes from and which boss will stop them. SAVE.txt: the student's cell in the Save column (J) of the Sheet's Progress tab. `tools/dps-check.js` compares it with the real fight: within 3% for three characters (2026-12-22). Its boss chances are not compared with real boss fights yet.
- **Menus keep still.** Tapping an option never moves the menu: every tab of a screen has the same height, the picture, name and price of a piece have fixed places, an open quiz word gets
  smaller letters instead of a bigger panel, and the enemy's bar and name stay between two monsters and for bosses. Check after changing a screen: `node tools/check-still.js phone` (taps
  every option) and `node tools/check-still-fight.js phone` (watches the fight). Centred words may shift a little when the words themselves change.

## Gold sinks: six more worlds, evolving, the class castle (published 2026-12-23)

Why: the top first-years had 160,000 to 700,000 gold saved and little left to buy.

- **Six worlds** (dream, circus, cyber, ryugu, moon, guard): 6 costume pieces with a pet and 9 room things each, in js/wear/set-KEY.js, js/pets/set-KEY.js and js/room/set-KEY.js. Whole costumes cost 448K, 690K, 1.245M, 2.46M, 3.92M and 7.96M. How to make another: tools/NEW-SET.md.
- **Evolve** (the aura was redrawn small on 12/23: the user found flames and a wide halo distracting) (js/wear/evolve.js, rules in practice-core.js, screen `evolve` in js/app.js): gold trim, glow, aura, for clothes, hats, back pieces and weapons a student has. 0.5, 1 and 2 times the piece's price, at least 5,000 / 20,000 / 60,000. Only looks. Kept through a New Winter. Not for ordinary pets and faces, nor for the great prizes (LEGENDS), which are drawn live. Mythic pieces all evolve, in a way of their own: see 12/27.
- **Class castle** (js/castle-art.js, js/castle.js, `GIFT` in practice-core.js): classes give gold and their castle grows in 10 steps, 10,000 to 50,000,000,000 in all (steps 8 to 10, islands, northern lights and a flying castle, were added on 12/23 because the user wanted more to save for). Steps 5 to 10 became much dearer the same day (20 million, 200 million, 1, 5, 20 and 50 billion in all), because two students already had 7 million gold each. No class had reached step 5 then. A dearer step can make a castle shrink, so do not raise them again without asking. The four amounts to give follow the purse (`giftAmounts`). It stands behind the tree in the square. A finished castle takes no more gold. A student sees the classes of their own year only: the Sheet sends no others, `maySee` in js/castle.js makes sure once more, and a teacher in student view or in one year's village sees that year's three. **Who gave** (asked for by the user on 12/23; needs Code.gs version 26, and the button stays hidden until then) lists the students of one's own class with what each has given, the most first; a teacher can open every class's list.
- **Class bonuses** (12/24, the user's idea: small at first, never overbearing): each step makes everybody in the class stronger in practice, also who gave nothing.
  `CASTLE_DO` in js/practice-core.js; totals after step 4: gold 6%, EXP 5%, attack 3%; after step 10: attack 15%, gold 15%, EXP 5%, boss damage 10%, luck 10%. In
  tools/dps.js (`run(save,{castle:10})`) all ten are worth 15 to 19% more damage, about 1.5 stages. Not in the class boss raid, so a rich castle never decides who wins.
  `s.castle` is set when practice opens (js/app.js, `practise`) from what the Sheet says about the class, and is never saved. Needs nothing new in the Sheet.
  The castle's screen shows the five bonuses and, on a tap, all ten steps; a new step is announced once in practice (`castleTold.` on the device).
- **The castle's own screen from step 5 on** is drawn by js/castle-grand.js (far, back, body, front layers; 24 pictures a turn): 5 crystal, 6 gold, 7 the dragon, 8 islands, 9 the star gate, 10 wings, moon and flight. The village keeps the small ones of js/castle-art.js. The user asked for art that makes a class want to see the next step.
- **Gold after stage 100:** `monsterGold` grows 12.5% a stage up to stage 100, then the growth
  slides down to 5% by stage 120 and stays there. In the simulation (20 days, a fifth of the gold given away)
  20- and 40-minute players reach the same stages as with 12.5% for ever, 80 minutes a day stays within 7 stages and 150 minutes within 10.
- **Their tours** (`TOURS.evolve`, `TOURS.castle` in js/tour.js): once, the first time a student opens each. The ? in the header shows Evolve's again; the castle has its own ? (`castleTour` in js/app.js).
- sheet/Code.gs version 26 is in the Sheet since 12/23 (checked: it answers 26), so the list of givers is live. Version 27 lets one student's gifts count up to 50 billion, the price of the whole castle (it was 20 million); until it is pasted in, the Sheet counts only the first 20 million of each student and nothing is lost.
- Checks: tools/test.js and test-practice.js test the rules; audit.js and check-still.js open the new screens; `ONLY=name node tools/wardrobe/check.js` checks single pieces.

### New Winter locks and long words (12/23)
- The six new worlds open after New Winters: Dreamland and Midnight circus 1, Cyber Tokyo and Dragon palace 5, Moon palace and Four guardians 10
  (`winter` in WORLDS, js/unlocks.js; `needWinter`). It covers the costume, the pet and the room things. Locked ones can be looked at and tried on.
  Owned things stay owned. Teachers have no locks. A New Winter that opens worlds says so in practice.
- Gold starts again at 0 with each New Winter, so the gold for a world has to be earned after the winter that opens it.
- Long words on iPads: the keyboard's `.key` style also stretched the number squares on answer buttons, and after a miss two long words did not fit
  side by side. Both fixed; `tools/check-words.js` checks the longest words at 15 screen sizes and three text sizes.

### Pets help in fights (12/23)
- The pet a student has out helps (`PETS_DO` in js/practice-core.js, words in `PET_TEXT` in js/i18n.js). One at a time. Cheaper pets give a plain
  bonus to attack, gold, EXP, luck or boss damage: 5% up to 3,800 gold, 10% up to 13,000, 15% up to 57,000. The nine from 110,000 each do something of their own.
- `s.pet` comes from the look (`wearPet`) and is never saved with the practice, so a save, the Sheet and a merge do not change.
- Class boss: made even like attack (`raidWord`, `raidSkill`, `RAID_BOLT`, `RAID_STAR`), so no pet is worth more than about 7% there. Boss damage does nothing there.
- Balance: `run(save,{pet})` in tools/dps.js. In practice the dear ones give about 14 to 25% more damage, or 5 to 25 points more boss wins.
- A new pet needs a line in `PETS_DO`; tools/test-practice.js says so if it is missing.
- Also fixed: in the class boss the Snow fort's "Blocked!" threw an error and never showed (`banner` had no colours).

## Areas 8 to 12 and five more shop worlds (published 2026-12-23)
The user asked for the next five areas with all-new enemies, bosses and shop items. Who everybody is: tools/AREAS-8-12.md.
- **Areas** (js/area8 to js/area12, 10 enemies and 5 bosses each): the glass garden, the winter night festival, the giant's kitchen, the ember mine,
  the world of paper and ink. Stages 351 to 600, then area 1 again. `AREAS` and `ROAD` in js/practice-core.js: each New Winter starts one area further on
  (1, 4, 5 ... 12, 2, 3). An area that is not fully loaded is skipped (`have` in practice.js).
- **Visitors**: few students climb to stage 351, so the new monsters also come by themselves: three more each day (all 50 in 25 days, counted from
  2026-12-24), and a second visiting boss after 40 right answers that day, worth one more ice crystal. `visitDue` gives the date, or the date and "b"
  for the second one; `save.visit` keeps the last one met.
- **Shop worlds** (`WORLDS`, `HOME_WORLDS`; art in js/wear, js/pets and js/room, set-KEY.js): glass garden (New Winter 2), festival night (3), giant's
  kitchen (4), ember mine (7), paper and ink (8). Six pieces to wear and nine room things each.
- **Pets**: bumblebee gold and EXP 15%, sky goldfish attack and luck 15%, chef mouse takes 20% less damage, gem mole four times the gold from every
  tenth monster, paper crane attack and boss damage 20%.
- **Tall screens**: scenery with a roof goes on above the scene with `LANDS_UP[N]` in its land.js; see it with `node tools/tall.js OUT.png N KEY`.
- Needs nothing in the Sheet.
- **Loading**: the area a student is in loads first (js/later.js), and `areaOf` uses it as soon as it is there, even while the others still load.
- js/draw-help.js finds the files of areas with two digits too; before, the first monster of area 10 would have switched the drawing helper off.
- Speed next to the monsters already live (best of 4 rounds, 12/23): enemies 1.6 ms against 1.4, bosses 3.6 against 4.0. check-art.js reports "slow to draw"
  wrongly when the computer is busy.
- Nothing in the kitchen looks like a real army: the rice cooker is band blue with a rice ball on his cap and a smile on his flag.
- Not run, because Playwright is not installed here: audit.js, check-still.js, check-still-fight.js, check-home.js, check-words.js.
- Effects on clothes stay small: the magma and ink wings glow quietly and let only a drop or two fall.

## 12/23: a new coat of paint
The user: "overall, make visuals look better". The characters, monsters and later areas were already good, so only what every student sees most was redrawn:
- **One winter country** (js/winter-land.js): mountains lit by the moon, snowy pines, gassho farmhouses with lamps, a shrine gate, lanterns. The night behind
  every page (js/scene.js), the first fight area (`LANDS[1]`, `LANDS_UP[1]` in js/fight-art.js) and the castle's screen (`landOf` in js/castle.js) all use it.
  Behind fighters and the castle the colours are darker, so they stand out. Light comes from the upper right, except on the castle's screen (turned round).
- **The backdrop's dots are finer than the hero's** (2 on phones, 3 on wide screens), so it looks farther away. It takes 45 to 70 ms to draw once, then half a
  millisecond for each picture of the northern lights.
- **Icons are 16 by 16** and every button has its own: answers, book, evolve, castle and calendar are new. A few rare ones are still 12 by 12.
- **The slash** has snowflakes and a thin second line on each edge, and the big hero stands on a slab of ice (`Scene.dais`, the same place and height as `.big-hero`).
- **Windows** go from lighter to darker and have a stud in each corner (tools/make-frames.js; a colour can be a list there).

## 12/26: mythic pieces

- **72 pieces** in a part of the shop of their own, behind the **Mythic** button (`MYTHIC` in js/unlocks.js): 12 outfits, 11 hats, 9 faces, 12 back pieces, 12 weapons, 16 pets. From 4 million gold to a billion, sold one by one; the same colour of light means they go well together.
- **Drawn live** with a special move each (hats and faces have four pictures instead). Tools and how to add one: js/wear/myth.js; one group in each js/wear/myth-KEY.js, pets in js/pets/myth-KEY.js (the eight cute ones in myth-cute.js). Each piece is one drawing in two sizes, full and small.
- **All our own designs.** The four heroes (tiger-fist master, shadow ninja, comet hero, paper-charm master) are in the manner of anime, but copy nobody.
- **Light** (second pass): with a mythic piece on, `S.rich` in js/wear/legends.js lets glowing dots light the solid ones beside them, puts a rim of light on the wearer and throws a shadow on what is behind. Older prizes keep their look. Each outfit has its own mark on the ground (`M.ground`), and each group its own shape for the ring of its special move (`M.shape`).
- **Pets** each have their own mix of powers (`PETS_DO`, `PET_TEXT`).
- Look at them: `node tools/myth/show.js OUT.png set:voidarmor` (or OUT.mp4 for a film, or any pieces with commas between). Checks: tools/shop-sheet.js, tools/test-pets.js, tools/wardrobe/check.js, and `ONLY=mythic node tools/check-labels.js phone,wide`.

## 12/27: mythic pieces evolve, and show everywhere

- **All 72 evolve**, pets and faces too (`EVO.mythic` in js/practice-core.js). Same prices as other pieces: half, once and twice what the piece costs. Step 1 is a gold edge with a running glint; step 2 (Awakened) changes the piece's colours and gives it an edge of light; step 3 (Final form) adds small companions. Colours, light and companions of each set: `SETS` and `MOTE` in js/wear/myth-awake.js. Evolved mythic pets are coloured by `petSmall` there. In the save, faces and pets are kept as `hat:pet:owl` (`evoKey`), because a page from before 12/27 throws away names it does not know. The Sheet refuses a save over 48,000 characters: 1,000 words, 222 pieces and all mythic pieces evolved is about 47,000.
- **A new attack at step 3** for each of the 12 weapons: `BLOW` in js/wear/myth-blows.js, a quick one for `attack` and a great one for `word`. Other pieces at step 3 send their companions along (`volley`). Damage stays the same. In the class boss the weapon throws its companion (`finalOf` in js/raid.js). The Evolve screen has a "See the attack" button.
- **Ranking**: the top three are drawn live when they wear mythic pieces (`live-hero`, slower on purpose); in every list the picture is wider and the line has the colour of the dearest piece (`heroBust`, `glowRow` in js/hero-view.js).
- **Square**: mythic weapons are carried (`carry` in heroPixels), with a light on the snow. A worker draws mythic students and pets there (`DrawHelp.small`), because twelve of them at once made a slow phone stutter.
- **Home, shop and My look** show someone in big mythic pieces a little smaller, so wings and blade are not cut off (`.big-hero.wide`).
- Look at them: `node tools/myth/show.js OUT.png set:voidarmor,evo=3`, and `node tools/myth/fight.js OUT.mp4 horizonblade,evo=3` for the attacks.
