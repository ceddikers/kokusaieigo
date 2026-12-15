'use strict';
// More things for the rooms in the square (js/home.js lists them and their prices). Each file in js/room/ adds its pieces here:
//   art[key]=[w,h,(S,X,G,room,K)=>...]  a thing standing on (X,G) of a w×h pxSheet; K={box,framed,C,A,WHITE,PAPER,BOOKS}
//   fill[key]=(x,y,d)=>colour           a wall or floor pattern (floors get d, the depth row, for perspective)
//   rug[key]=(u,v,r,a)=>colour          a round rug, u and v from -1 to 1 (r, a: polar), only called inside the circle
const HOME_MORE={art:{},fill:{},rug:{}};
