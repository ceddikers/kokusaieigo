# Drawing new monsters, bosses and raid bosses

The game is a winter vocabulary game for Japanese junior high students (12 to 15). The fight picture is pixel art, drawn and
animated in code. Read this whole page, then read two finished monsters before drawing:
`js/area2/monkey.js` and `js/area3/clione.js` for enemies; `js/area2/shishi.js`, `js/area3/octopus.js` and `js/bosses.js` for bosses.
Film one of them with `tools/film.js` and look at the strips, because that is the standard to match or beat.

## The look

- Chunky, rounded, shaded 16-bit pixel art with warmth and humour. Short ramps of four tones per material (`[dark, mid, light, highlight]`),
  hue-shifted (shadows to plum or navy, lights to cream or ice), lit from the upper left. The outline is made for you by `S.done()`:
  the neighbour's colour, darkened. Pass `1` as `sep` when a part overlaps another, for a dark separating line.
- **One clear idea per monster, readable as a black silhouette.** A big head or body, one feature nothing else has, a hand-typed face.
  No two monsters in the game may share a body plan: not another round blob with eyes, not another box with legs.
- **Faces are typed pixel maps** (`S.map`), usually 2 to 5 sets of eyes (open, shut, angry, wide, hurt, smug) and mouths. Eyes look left,
  at the student. The face carries the joke.
- **Something breaks the outline**: a hat, a tail, a flag, steam, a loose strap. Asymmetry is good.
- Details that make a material read: wood grain, rivets, stitching, printed labels, scales, a highlight on glass, snow on top.
- Never scary-gory, never romantic or revealing, no weapons that look like guns, no real brands, characters or people, no religious jokes.
  Writing on objects is a few pixels that suggest text, or a real short word drawn with care.
- Not acceptable: flat single-tone shapes, a circle with a face, a mirrored or tinted copy of an existing monster, stick limbs, muddy
  noise, floating parts that do not connect, a body that only slides or bobs.

## Motion: each monster has its own story

Time is in ticks of 1/20 s. The student stands at the left (body about x 25 to 55, feet on row 94) and faces right. The monster stands
right of centre (x = 146) and faces left. Every move must be **unique to that monster**: before you write code, write one line per move
saying what happens, and make sure nothing else in the game does the same thing.

| Move | What it is |
|---|---|
| `arrive` | how it comes in, 25 to 60 ticks: never just walking in. Ends in the idle pose |
| `idle` | a loop, 40 to 80 ticks, with a small story in it (it notices something, fidgets, falls asleep, checks a watch) |
| `attack` | an enemy's one attack, 25 to 45 ticks, landing on the student at tick `land` |
| two or three named attacks | a boss's, 35 to 75 ticks, landing at `hits.NAME`. Two very different ideas, using what the boss is |
| `hurt` | 10 to 13 ticks: a strong recoil to the right in the first 2 ticks, a held second pose, then back |
| `stun` | the hurt pose held for about 18 ticks (enemies: the one-line recipe at the end of `monkey.js`; `boss4` makes it for bosses) |
| `escape` | how it loses, 30 to 75 ticks: a funny or touching ending of its own, leaving the screen completely by the last pose |

- **Snap and hold.** Anticipation (gather, 5 to 10 ticks, a pose that changes the outline), a blow that takes 1 to 3 ticks, a held
  follow-through, then settling. Never move everything at one even speed. Bodies squash, stretch, lean and overlap; loose parts lag behind.
- **The body moves as one**: when it leans or hops, the head, arms and face go with it in the same tick. Only cloth, hair, straps and
  smoke lag. Feet that stay on the ground do not slide.
- **Effects have a visible cause** and are pixel art too: whole pixels, 3 or 4 tones, breaking up into holes instead of fading. Use the
  shared helpers (below) and add at least one effect only this monster has (its own flying things, its own mess on the ground).
- Hits, landings and big steps throw snow (`puff`, `ring`). A thing that flies to the student must be seen the whole way.

## Files

One file per monster, `js/areaN/KEY.js` (raid bosses `js/raid/KEY.js`). Everything inside one block, so no name leaks into the game
(all files are plain scripts that share one global space):

```js
'use strict';
if(typeof require!=='undefined'&&typeof module!=='undefined')Object.assign(globalThis,require('../monster-art.js'),require('../more-monsters.js'),require('../fight-art.js'),require('../bosses.js'));
// ---- Name: one or two sentences on who it is and why it behaves that way
{
  const C={...ramps...};
  function draw(p){const{x=0,y=0,tilt=0,eyes='open'}=p,S=pxSheet(),X=MON_X+x; ... return S.done()}
  const M=MONSTERS.KEY={draw,land:16,gone:36,moves:{arrive:[[{pose},ticks],...],idle:[...],attack:[...],hurt:[...],escape:[...]},
    fx(p,mv,k,T){const{x,G,H,puff,star,bits,ring,glint,FX_C,fxRand}=T; ... }};
  const h=M.moves.hurt;M.moves.stun=[[h[0][0],2],[{...h[1][0],dx:h[1][0].dx-4},18],...h.slice(2)];
}
```

- **Enemies** draw on a sheet of 112x72, standing at `MON_X`=56 with feet on row `MON_G`=66. `dx` in a pose slides the picture, `y` or
  `rise` lifts it (see `Stage.frame` in `js/fight-art.js`); do the lifting inside `draw` if parts must stay on the ground. Aim for 40 to 60
  pixels tall: about the student's height or a little under. `gone` = ticks from the start of `escape` until the next monster may come.
  If it needs more room, give it its own `w,h,x,g`.
- **Bosses** draw on the whole picture (`bossSheet()`, 200x112), standing around `BX`=150 on row `BG_`=94, at most from x 88 to 199 at rest
  and 70 to 92 pixels tall, bigger and more detailed than any enemy. They use `boss4(draw,BASE,moves,{hits:{a:22,b:31},shake:{b:31},gone:64})`:
  a pose key is `[pose or (k,u)=>pose, ticks, ticks to get there, 'in'|'out'|'back']`, blended from the pose before. **Every pose field must be in
  BASE** or it cannot blend. Effects go in `BOSS_FX.KEY=function(p,mv,k,F){}`; a sky of its own can go in `BOSS_BACK.KEY` (used sparingly).
- Drawing helpers on a sheet `S`: `part(points,sep)`, `blob([[x,y,rx,ry,ramp,z]],sep,paint)` (merged round masses, with an optional painter for
  patterns), `limb(a,b,w0,w1,ramp,sep)`, `shard(x,y,len,w,angle,ramp,sep)`, `map(rows,keys,x,y,sep)`, `lay(sheet,angle,px,py,sep,scale)`, `done()`.
  Also `pxPoly(S,points,colour or (x,y)=>colour,sep)`, `clipGround(S)`, `rad`, `tween`, `wob`, `smooth`, `glyph`.
- Effect helpers: `puff(p,k,x,y,r,ramp,seed)`, `bits(p,k,x,y,n,ramp,{sp,up,life,g,seed,dir})`, `star(p,k,x,y,size,ramp)`, `ring(p,k,x,y,r0,r1,ramp,flat,life)`,
  `glint(p,k,x,y,size,ramp)`; bosses also `crack`. `k` is ticks since that effect's own start; they draw nothing before 0.
- No `Math.random`, no clock: use `fxRand(i,seed)` and the tick, so any moment can be drawn again.
- **Do not touch any other file.** Names, texts and lists are added by someone else.

## Scenery (one per area, `js/areaN/land.js`)

`LANDS[N]=function({g,p,rand,W,H,G}){...}` fills all 200x112 pixels. Sky in 5 to 8 dithered bands, two or three layers of depth, one landmark near
x 80 to 100, small details at the edges. The ground is snow from row 93 with a white lip, like the other areas (see `land`, `shrine` and
`coast` in `js/fight-art.js`). Keep the middle band calm and lower in contrast, so the student and monsters stand out. It must not look like the other areas.

## Raid bosses (`js/raid/KEY.js`)

One giant fought by up to 40 students at once. The picture is 320x200. The boss stands on row 150 with its body between x 118 and 318, 120 to 146
pixels tall, on `raidSheet()`. The class stands in rows at the lower left (x 0 to 200, feet on rows 154 to 192, heads up to row 104), **drawn in front of the
boss**, so its face, its glowing weak point and everything that matters must be above row 104 or right of x 200.

```js
{ RAIDS.KEY={draw,weak:[230,80],gone:80,hits:{a:24,b:36},moves:{arrive,idle,a,b,hurt,escape},land({g,p,rand,W,H,G}){...},fx(p,mv,k,T){...}}; }
```

- `draw(pose)` returns the whole picture's rows. Each different pose is drawn once and kept, so it can be expensive (up to 90 ms), but there may be
  **at most 110 different poses in all**. Hold each for 2 to 4 ticks (`idle` 16 to 24 poses). Write moves as plain `[pose, ticks]` lists. You can make them
  with your own small tween that steps every 2 or 3 ticks.
- `weak` = where the class's blows land. It is a glowing spot you can see in the body.
- `land` is its own arena, 320x200, with snow from about row 148 to the bottom (the class stands on it: keep it calm and light).
- Attacks sweep over the class (x 0 to 200, rows 110 to 190). `fx` draws those, live, so keep it cheap.
- **What makes it a raid boss:** a body plan nobody could mistake for a person or an ordinary animal; open gaps through the body; a weak point that glows
  inside it; pieces of its power floating round it; lopsided on purpose, with each side doing its own job; a small head on a huge body, or something else that makes
  the size felt (tiny trees, a shrine, birds, windows with lights). One pose that shows it all, held at the top of its big attack.
- Its `require` line also needs `require('../raid-stage.js')`.
- **Its show** is in `js/raid-show.js`, `BOSS.KEY`: its colours, `heart` (the weak point), `name` (the tick its name comes on) and what happens at which tick
  of `arrive` and the two attacks. Dark first, then light; draw it in before the blow, pause when it lands. The class must stay clear to see:
  what stands behind them goes in the layer `mid`. Film it with `node tools/raid-show.js OUTDIR KEY arrive,a,b,anger,fall gif` and look at every sheet.

## Checking (do all of it, for every monster)

1. `node tools/film.js OUTDIR KEY AREA` (bosses too) or `node tools/raid-film.js OUTDIR KEY 40`: then **look at every strip** with the Read tool, and the
   still. Ask: would a 13-year-old know what it is in half a second? Does it look as good as the shishi and the octopus? Is each part connected and shaded?
   Does the wind-up read? Does anything pop, slide or get cut off? Fix it and look again. Expect two to four rounds each. The first version is never good enough.
2. `node tools/check-art.js KEY` must say `ok` with no problems.
3. Run slow commands side by side, at most three at once. Other people are drawing at the same time on this computer.

**Tall screens.** On a computer or a sideways tablet the picture is up to three times as tall as the scene. With an open sky the game carries the top
colour up and nothing is needed. A scene with a roof, a wall, trees or anything else that touches the top row needs `LANDS_UP[N]=({p,rand,W,H,G,land})=>{}` in
the same land.js: same places as the scene, y=-1 is the row just above it, y=-H the top; every column starts filled with the top row's colour. H is
anything from 1 to 224, so draw from y=-1 upwards. Look at it with `node tools/tall.js OUT.png N KEY`: nothing may look cut where the two meet.
