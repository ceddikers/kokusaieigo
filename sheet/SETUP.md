# Setting up the Google Sheet (about 5 minutes)

1. Go to **sheets.new** and name the Sheet, for example "Eigo Tango".
2. Menu: **Extensions → Apps Script**. Delete what is there, paste in everything from `Code.gs`, and save.
3. At the top, choose **setup** in the list of functions and press **Run**. Google asks for permission to edit
   your spreadsheets. Because the script is your own, it may say "Google hasn't verified this app": choose
   **Advanced**, then go to the project. The Sheet now has a `Daily`, a `Summary` and a `Progress` tab.
4. Press **Deploy → New deployment**, click the gear and choose **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone** (not "Anyone with a Google account")
5. Press **Deploy** and copy the **Web app URL**, which ends in `/exec`. Send me that link.

A school account may not offer "Anyone". If so, use a personal Google account for the Sheet.

If `Code.gs` changes later: paste the new one in, then **Deploy → Manage deployments → pencil → New version**.
That keeps the same link.

Check it worked: open the web app link in a browser. It shows `"version":27`.

Colours and the Dashboard: running **setup** (again) colours the tabs and makes the Dashboard. It never touches results, and it is
safe to run any time, also after sorting a tab. To redo only the colours and the Dashboard, run **decorate**.
- Summary: 12–15 right in greens (15 darkest), 11–0 in reds that grow darker as the score drops, grey for a missed day, purple for
  started but not finished, yellow for a make-up (green writing for a pass, red for a fail), today's date in blue. Row 1 is each day's average; after the days, each student's Done, Average,
  Passed (12+) and Missed.
- Daily: the same score colours, right answers in green, wrong ones in red, second tries in orange, make-ups in yellow.
- Progress tabs: words mastered in greens, stage in blues.
- Dashboard (the first tab): today at a glance, each day class by class with the pass rate, a chart of each class's average,
  a chart of the pass rate, and the top ten of each year by words mastered. Under it, Practice: today's practice, the
  questions answered each day class by class with a chart, the most practice in the last 7 days in each year, and the
  first-years' average quiz score for the half who practise more and the half who practise less.
- Practice: a calendar of practice, one row per student and one column per day, each cell the practice questions answered
  that day (darker green = more). Also the last 7 days, today's quests (of 3), accuracy and practice days (15+ right answers).
  It makes itself at the first sync after version 20 and counts from that day: earlier days were never recorded. Safe to sort.

Student tabs (version 23): **Students**, **Classes** and **Hard words** sit beside the Dashboard. They update each time the Sheet is opened
on a computer, and from the menu **Eigo Tango → Update the student tabs**. The Google Sheets phone app does not update them. They are for
reading: anything typed into them is written over. They only read the other tabs, and nothing in them runs while students play.
- Students: one row per student. What to know says it in words (red: look first, yellow: keep an eye on, green: doing well, grey: not
  signed up). Then quizzes, practice, words and the game, with New Winters. Rest the mouse on a heading to read what it means; the
  arrows in the headings show one class or sort. The next update puts the rows back in number order.
- Classes: the six classes side by side, who to check on, who has not signed up, who did well, and what time of day the quiz is taken.
- Hard words: the 30 words most often wrong, in the quizzes (with the usual wrong answers) and in practice for each year. A word needs
  5 answers in the quizzes, or 5 students in practice, before it is listed.
What counts as a low average (9) or a long time away (5 days) is set at the top of that part of `Code.gs`: `LOW_SCORE`, `AWAY_DAYS`.

Teachers: 0001 Bill, 0002 Ando, 0003 Ikemoto, 0004 Fong, 0005 Iwasaki, 0006 Jonathan, 0007 Fukui. 0008 is kept for a teacher still
to come and can't sign in. To open one, write the name in `TEACHER_NAMES` here and in `TEACHERS` in `js/quiz-core.js`.

The square (Firebase): first- and second-years have separate rooms. If `firebase-rules.json` changes, paste it into Firebase →
Realtime Database → Rules → Publish, or the second-years' rooms won't open.
The Class Boss Raid uses it too, to show who is fighting: its rooms (raid-11 to raid-23) are in the rules since 2026-12-23. Without
them the raid works and damage counts, but students don't see each other and nobody gets the +3% for each student fighting together.

Version 24 (2026-12-23): the **Class boss** tab counts bosses without end (20 columns) and shows how many each class has defeated. A tab
made by version 23 gets the new columns by itself.

Messages: teachers' messages are kept in the Messages tab (made the first time one is sent). To hide one, type anything in its Removed column, or remove it from the game.

Resetting a quiz: in the game, a teacher opens Teacher tools → Students → the student, taps the quiz day and presses Reset. The student
can then take that quiz again (the same words). The old answers stay in Daily with the Status `reset` and count for nothing;
Summary says `reset` until the student starts again. A reset day that is already past is taken as a make-up.

PINs: column K of the Progress tab (PIN) has the PIN each student chose when they registered. A student who forgets theirs can ask you. To let a number register again (for example if someone else took it), clear that cell; the progress stays.

Before 12/22, clear test results: in `Daily` delete the rows under the headings, in `Summary` clear the scores (not the
student numbers), and delete the whole `Progress` tab, which makes itself again. Devices used for testing keep their own copy.

`Progress` has each student's words mastered, stage, level, questions answered and last time played. Sorting is fine.
Leave the Look, Rev and Save columns alone: they are the student's saved game.

`2年生 Progress` is the same for second-years (2101–2340), with their PINs in column K. Second-years play practice only,
so they never appear in `Daily` or `Summary`. Running **setup** makes the tab; it also makes itself the first time a
second-year signs in.

In `Summary`, red means a missed day, purple means started but not finished, yellow means a make-up.
