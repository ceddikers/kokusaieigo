# How to write the quiz sentences

Read `0401-0450.txt` first: the teacher approved its level and style. Match it. Readers are Japanese high school students.

One line per word: `number word | English with ____ | Japanese | wrong, wrong, wrong`
(the word exactly as in `js/words.js`; four underscores for the blank; lines starting with # are ignored)

**The sentence**
- Short and natural, about 7 to 14 words, everyday situations. The other words are easier than the tested word.
- The word goes in **unchanged** (plain dictionary form): no -s, -ed, -ing. So use "will / can / must / to / plural subject"
  for verbs, and singular or uncountable uses for nouns.
- Use the word's first or most useful listed meaning. The word must not appear elsewhere in the sentence, in any form.
- Vary openings, people and topics. Avoid real people, brands, religion as right or wrong, politics, romance, suicide,
  alcohol, graphic violence. Hard words (murder, weapon, slave) get calm, factual or historical sentences.

**The Japanese**
- Natural Japanese that says the same thing, ending in 。 with 、 for commas. The answer's Japanese should match a meaning
  listed for the word, so a student can find the answer from it.

**The 3 wrong choices**
- All from `js/words.js` (any number), the same part of speech, and they fit the grammar of the blank where possible.
- Believable but clearly wrong **once the Japanese is read**. Never a synonym or anything that could translate the same Japanese.
- Avoid "a ____ / an ____" unless all 4 choices take the same article.
- Spread them around: don't keep reusing the same few wrong words.

**Check:** `node tools/build-sentences.js --check data/sentences/XXXX-XXXX.txt` must say every sentence passes with none missing.
Then reread every line once as a strict teacher and fix anything stiff, ambiguous or odd.
