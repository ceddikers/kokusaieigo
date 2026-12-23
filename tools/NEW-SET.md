# How to draw a set (six pieces to wear, nine things for rooms)

A set is one world in the shop. Its names and prices are already in `js/unlocks.js` (`WORLDS`) and `js/home.js` (`HOME_WORLDS`):
do not change them. Its drawings are in three files of its own, and **you only edit those three** (others are drawing other sets
in this folder at the same time):

- `js/wear/set-KEY.js`: outfit, hat, face, back, weapon
- `js/pets/set-KEY.js`: the pet
- `js/room/set-KEY.js`: wall, floor, rug, bed (a big corner piece), light, decor, art (on the wall), hang (ceiling), small, and the room's air

Commit nothing, switch no branch, start no server. If a shared file seems to need a change, say so in your report instead.
Put test pictures in the scratch folder you were given, never in the project.

## The style (keep it exactly)

The game's own: small 16-bit pixel art for Japanese high-school students. Warm, crisp, rich in detail. Look at the last collection
before you draw anything, since a new set must be **at least as good**, and its price says it should look better:

    node tools/shop-sheet.js SCRATCH/a.png outfit sunroyal,snowroyal,rockstar,shrinerobe 4
    node tools/shop-sheet.js SCRATCH/b.png back skydragon,leafwings,bigflake 4       (also: hat, face, weapon, pet)
    node tools/room-sheet.js SCRATCH/c.png goldcarriage,phoenixlamp,treasurepile,sunclock,chandelier,goldpalace 3

- Ramps of 4 tones, dark to light, picked by hand, with the hue shifting (shadows towards plum or navy, lights towards cream or ice).
  Light from the upper left. No blurry gradients, no anti-aliasing, only `#rrggbb` (six digits, lower case) or null.
- The outline is made by itself, from the colour next to it. Never draw black outlines. `sep` = 1 darkens what a part covers, so parts read apart.
- **Silhouette first.** At game size the outline must say what it is. One big idea for each piece, then two or three small delights
  (a sparrow pecking the croissant). Never a plain recolour of something that exists.
- One clear colour plan for the whole set, one glow colour that comes back in every piece, so the six pieces look like one costume.
- Pieces must also look good alone, on a plain school uniform.
- Things move: a flag, a flame, a blinking eye, a drifting light. Small, never frantic, and the loop closes.
- Boys and girls both wear everything: nothing revealing, no body shapes.
- No text except very short signs. No real brands, no characters from other works, no religious mockery.

## Clothes: `js/wear/set-KEY.js`

Copy the way these files are built, and read them before you start: `js/wear/outfits5.js` (outfits), `hats4.js`, `faces3.js`, `backs4.js`,
`weapons3.js`. Their tools are already there: `WARDROBE.sewing`, `WARDROBE.hat`, `WARDROBE.backTools`, `WARDROBE.armTools`, and the `face`
helper as faces3.js gets it. Wrap everything in `(()=>{ ... })();`.

- **Outfit**: add colour ramps to `WD_C` and a top to `WARDROBE.tops`, then `WARDROBE.outfits.NAME`. For your own collar, tail (cape and
  what is behind the body), sleeve and skirt, wrap the wardrobe's functions as outfits5.js does, but with **your own prefix and key**
  (`kind` looks for `'KEY-'`, the outfit carries `KEYset:'name'`; never `x4`/`x5`), and hand every other kind back to the function you wrapped.
  Prefix your WD_C and tops names with the set's key, too.
- **Hat**: `WARDROBE.hats.NAME=hat({clip:3},(S,n)=>{...},1)`: n is the moving picture 0 to 3. Nothing lower than row 8 in front of the face.
- **Face**: small, the eyes and mouth stay readable (unless the mask covers the eyes on purpose, like `skullpaint` or `vrgoggles`).
- **Back**: plots itself from the pose; loose parts lag with `lag(K.P)`; `tick(K)` moves it.
- **Weapon**: with `sweep` colours for its slash; held up, held low and swung it must stay on the picture and not touch the ground.
- Check each: `node tools/shop-sheet.js SCRATCH/x.png outfit NAME 4`. Every `PROBLEM` line must go. **Open the picture and look at it.**

## The pet: `js/pets/set-KEY.js`

28 by 24, facing right, feet on the bottom row (a floating one has a small shadow there). Read `js/pets/h.js` and `g.js`: idle loop with a tiny
story (at least 40 ticks), hop, cheer. Wrap in `{ ... }`. Check: `node tools/shop-sheet.js SCRATCH/p.png pet NAME 6`.

## The room: `js/room/set-KEY.js`

Read `js/room-more.js` (what each table is), then `patterns3.js` (walls, floors), `rugs3.js`, `furniture3.js`, `lights3.js`, `decor3.js`, `wallart3.js`,
`hang.js`, `small.js`, `air.js`. Wrap in `{ ... }`. Your file loads after all of them, so `HOME_MORE.tools`, `HOME_MORE.deco` and `HOME_MORE.pat` are there.

- The wall is calm below its top 70 rows (furniture stands there). The floor must not fight with what stands on it.
- bed and decor: big, up to 120 by 110 pixels, with 4 to 6 frames. light and anything that shines: `glow`. Give most things a `toy` (a tune that exists in js/home.js).
- small things: about 20 to 36 wide. hang: starts at row G and goes down.
- The air when five things of the set stand in a room: `HOME_MORE.airs.KEY={way:'fall'|'rise'|'float'|'drift',n,t,a,blink?,back?,pics:[...]}`; pics are
  rows of `#rrggbb` or null (in air.js `pic(rows,colours)` makes them; write your own two-line copy).
- Check: `node tools/room-sheet.js SCRATCH/r.png NAME1,NAME2 3`, and the whole furnished room, which must look inviting as one picture:
  `node tools/room-sheet.js SCRATCH/room.png room wall=..,floor=..,rug=..,BED@-60@.2,LIGHT@48@.15,DECOR@80@.1,ART@0@.8,HANG@-20@0,SMALL@20@.5 4`

## How to work

1. Look at the pictures of the last collection. Write down for yourself the set's colour plan, glow colour and the one idea of each piece.
2. Draw a piece, make its picture, **open it with Read, and judge it honestly**: could a student name it at a glance? Is it as rich as
   the reference beside it? Is anything muddy, broken, floating, cut off or in front of the face? Fix it and look again. Expect two to four rounds for each piece.
3. At the end draw the whole costume together in one picture (heroPixels with all five pieces, idle, attack and victory poses, with tools/png.js),
   and the furnished room. Fix what clashes: hat against back piece, weapon against outfit.
4. Run every check once more: no PROBLEM lines for your names.
5. Report in under 200 words: what you made, anything not solved, anything a shared file needs. List the paths of three pictures: `costume.png` (whole costume, 4x),
   `pieces.png` (each piece alone), `room.png`.
