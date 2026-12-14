// node tools/test-reversi.js : the rules of reversi, and how hard the scarf thief is to beat.
const A=require('assert');Object.assign(globalThis,require('../js/hero-art.js'),require('../js/square-art.js'));Object.assign(globalThis,require('../js/square.js'));
const{ReversiCore:C}=require('../js/reversi.js'),ok=(n,f)=>{f();console.log('ok  '+n)};
let seed=7;const r=()=>(seed=seed*16807%2147483647)/2147483647,any=l=>l[Math.floor(r()*l.length)];
function game(dark,light){const m=[];let s=C.replay(m);while(s.turn){m.push((s.turn===C.DARK?dark:light)(s.board,s.turn));const n=C.replay(m);A(n,'a move that is not allowed');s=n}return{m,s}}
const chance=(b,c)=>any(C.legal(b,c)),thief=(b,c)=>C.think(b,c,r);

ok('the start: four pieces, four places to play',()=>{const s=C.replay([]);A.equal(s.turn,C.DARK);A.equal(C.legal(s.board,C.DARK).length,4);A.equal(C.legal(s.board,C.LIGHT).length,4)});
ok('3,000 games: every one ends, and only when nobody can move',()=>{let passes=0;for(let i=0;i<3000;i++){const{m,s}=game(chance,chance);A(!C.legal(s.board,1).length&&!C.legal(s.board,2).length);A.equal(s.board.filter(Boolean).length,m.length+4);for(let k=1;k<m.length;k++)if(C.replay(m.slice(0,k)).passed)passes++}A(passes>50,'passing was tried')});
ok('a wrong list of moves is refused',()=>{for(const m of[[0],[14],[-1],[36],[1.5],['9'],null,'x',Array(40).fill(1)])A.equal(C.replay(m),null);const{m}=game(chance,chance);A.equal(C.replay(m.concat(m[0])),null)});
ok('the scarf thief is a fair opponent: beats guessing, can be beaten',()=>{
  const careful=(b,c)=>C.think(b,c,()=>.5),rate=(you)=>{let w=0;for(let i=0;i<600;i++){const{s}=game(you,thief);if(C.count(s.board,1)>C.count(s.board,2))w++}return Math.round(w/6)};const a=rate(chance),b=rate(careful);console.log('    guessing wins '+a+'%, playing carefully wins '+b+'%');A(a>8&&a<40);A(b>65&&b<97)});
