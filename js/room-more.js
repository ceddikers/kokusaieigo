'use strict';
// More things for the rooms in the square (js/home.js lists them and their prices). Each file in js/room/ adds its pieces here:
//   art[key]=[w,h,(S,X,G,room,K)=>...]  a thing standing on (X,G) of a w×h pxSheet; K={box,framed,C,A,WHITE,PAPER,BOOKS}
//                                       a ceiling piece hangs down from (X,G): G is its top line, so draw at G and below
//   fill[key]=(x,y,d)=>colour           a wall or floor pattern (floors get d, the depth row, for perspective)
//   rug[key]=(u,v,r,a)=>colour          a round rug, u and v from -1 to 1 (r, a: polar), only called inside the circle
//   frames[key]=n   a moving thing: it is drawn n times, K.f = 0 to n-1, 5 pictures a second, round and round
//   glow[key]={c,y,r}  light round it: a colour (or a list to change through), its height above the ground and its radius
//   sky[key]=1      it shows the room's own sky (K.A.sky(room,w,h)), so it is drawn again for each room
//   toy[key]='tune'  what it does when it is tapped (js/home.js, TUNES)
//   view[key]=1     a wall that is one big scene: its small picture in the menu is taken from further away
const HOME_MORE={airs:{},art:{},fill:{},rug:{},frames:{},glow:{},sky:{},view:{},
  pace:{neonsign:14}, // ticks (1/20 s) for each picture of a moving thing, if not 4
  toy:{globe:'sparkle',fairy:'sparkle',lava:'pop',neon:'zap',clock:'bell',trophy:'coin',aquarium:'splash',piano:'music',arcade:'coin',xtree:'bell',castle:'bell'}};
