'use strict';
// How a mythic piece evolves (js/wear/evolve.js has the three steps of all other pieces). 1: a royal gold trim that a light runs along.
// 2: it awakens: the whole piece turns into a second set of colours, and its edge glows. 3: its final form: the set's own small companions (black holes, souls,
// swords, lilies, …) gather round it and fly along when the student attacks. A weapon also gets a new attack of its own: js/wear/myth-blows.js.
// Pets and faces can evolve only when they are mythic. The big picture is finished in js/wear/legends.js (finish), the small one in js/hero-art.js.
const MythAwake=(()=>{
  const{PI,clamp,mix,noise,rgb,hex}=LegendArt,{sin,cos,abs,hypot:hyp,floor,round,ceil,max,min,atan2,sqrt,pow}=Math,cyc=(n,m=1)=>(n%m+m)%m,W='#ffffff';

  // ---- the awakened colours. swap: [colours before, colours after]; a pair without the second stays as it is. The first pair that fits best wins,
  // so the light comes first and keeps its white. Colours in between are found on the way from one tone to the next
  const at=(r,q)=>{const p=clamp(q)*(r.length-1),i=min(r.length-2,floor(p)),a=rgb(r[i]),b=rgb(r[i+1]);return a.map((v,k)=>mix(v,b[k],p-i))};
  function swapper(swap){const seg=[],known=new Map();for(const[a,b=a]of swap)for(let i=0,n=a.length-1;i<n;i++)seg.push([rgb(a[i]),rgb(a[i+1]),at(b,i/n),at(b,(i+1)/n)]);
    return c=>{let o=known.get(c);if(o)return o;const v=rgb(c);let best=1e9;o=c;
      for(const[a,b,A,B]of seg){const d=b.map((q,i)=>q-a[i]),l=d.reduce((s,q)=>s+q*q,0)||1,k=clamp(d.reduce((s,q,i)=>s+q*(v[i]-a[i]),0)/l),far=hyp(...v.map((q,i)=>q-a[i]-d[i]*k));if(far<best-.01){best=far;o=far>80?c:hex(A.map((q,i)=>mix(q,B[i],k)))}}
      known.set(c,o);return o}}

  // ---- the companions. Each gives pixels [x,y,colour,light] round its own middle. t: time, i: which one, a: where it is heading (radians), z: how big
  const spin=(R,a,z,f)=>{const c=cos(a),s=sin(a),n=ceil(R*z),o=[];for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){const q=f((x*c+y*s)/z,(-x*s+y*c)/z,x/z,y/z);if(q)o.push(Array.isArray(q)?[x,y,...q]:[x,y,q])}return o};
  const rows=(m,c,z=1)=>{const h=m.length,w=m[0].length,o=[],H=round(h*z),V=round(w*z);for(let y=0;y<H;y++)for(let x=0;x<V;x++){const q=c[m[min(h-1,floor((y+.5)/z))][min(w-1,floor((x+.5)/z))]];if(q)o.push(Array.isArray(q)?[x-(V>>1),y-(H>>1),...q]:[x-(V>>1),y-(H>>1),q])}return o};
  const MG=['#240836','#7a18a8','#e03ce0','#ff92ea','#ffdcf9',W],OB=['#0a0f1c','#1f2c40','#44607c','#b4d4e8'],JD=['#052a26','#0a6a4e','#1fcf86','#8affc0',W],SI=['#1c2042','#454f82','#8c9ad0','#dce6ff'],SU=['#5a1e08','#c0601a','#ffae34','#ffe9a4',W],
    BS=['#0b0e1c','#232b46','#4a5a86','#b4ccf4'],EL=['#041c66','#0f56e0','#34a6ff','#b4eaff',W],AB=['#1e0648','#5c1cc4','#a450ff','#dcb8ff',W],GD=['#8a5a20','#d0963a','#ffd466','#fff4c4',W],
    BR=[['#86123e','#e03a6e','#ff88a8','#ffdce6'],['#8e3c10','#ee7c2c','#ffb06a','#ffe6cc'],['#8a6208','#f0bc28','#ffe26e','#fff6cc'],['#0e6038','#30c072','#80eea4','#dcffe6'],['#0c5a7e','#28aee0','#7cdcff','#dcf6ff'],['#22308e','#4a68ee','#90a8ff','#e0e6ff'],['#4c1c8a','#9450ea','#c69aff','#f0e2ff']],
    HO=['#5a1604','#c8460a','#ff8c1a','#ffdc7a',W],LG=['#6a3208','#c47a12','#ffc030','#ffe890','#fffdf0'],TJ=['#06402a','#0fa05a','#46ec98','#c0ffdc',W],BM=['#1c3aa8','#4484f0','#8cc4ff','#e0f2ff',W],SB=['#0c3c9c','#2a80ee','#74c2ff','#d0ecff',W],FF=['#9c2c06','#ff7416','#ffb440','#ffe8a8',W],GO=['#8a5418','#d8982c','#ffd25a','#fff4c0'];
  const SKULL=['.www.','wwwww','wkwkw','wwkww','.w.w.'],HEART=['.h.h.','hWhhh','hhhhh','.hhd.','..d..'],BONE=['w....w.','ww..www','.wwwww.','www..ww','.w....w'],CHERRY=['...g..','..g.g.','.g..g.','rr..rr','rW..rW','rr..rr'],CROWN=['y.y.y','yYyYy','yyryy','ddddd'],CANDY=['p.....p','ppwwwpp','.wPwPw.','ppwwwpp','p.....p'],SPARK=['...w...','...c...','..cwc..','wcwWwcw','..cwc..','...c...','...w...'];
  // a small tail of fire behind something that flies towards a
  const trail=(a,c,t,n,w,i=0)=>{const o=[];for(let k=1;k<=n;k++){const u=k/n,g=w*(1-u)+.3,s=sin(t*13+k*.9+i*2)*u*1.6;for(let d=-g;d<=g;d+=.7){const q=u+abs(d)/g*.3;o.push([round(-cos(a)*(k+1.5)-sin(a)*(d+s)),round(-sin(a)*(k+1.5)+cos(a)*(d+s)),c[q<.3?3:q<.65?2:1],.8])}}return o};
  const MOTE={
    void:(t,i,a,z)=>spin(5.6,-.35,z,(u,v)=>{const d=hyp(u,v),e=hyp(u,v*2.6);if(e>3.2&&e<5.4&&(v>0||d>2.7)){const q=noise(cos(atan2(v*2.6,u)-t*5)*2+9,e+i*7);return[MG[e<4?5:q>.5?4:3],1]}return d<2.7?['#07020f',0]:d<3.5?[MG[3],.7]:null}),
    reaper:(t,i,a,z)=>{const o=[];for(let k=1;k<8*z;k++){const g=(2.4-k*.3/z)*z,s=sin(t*9+k*.8+i*2)*k*.17;for(let d=-g;d<=g;d++)o.push([round(d+s-cos(a)*k*.35),round(-k-1),JD[abs(d)<g*.35?3:k<4?2:1],.8])}return[...o,...rows(SKULL,{w:[JD[3],.5],k:'#04211c'},z)]},
    eon:(t,i,a,z)=>spin(4.8,0,z,(u,v)=>{const d=hyp(u,v),q=atan2(v,u);if(d>(cyc(q*8/(2*PI)+t*.4*(i%2?-1:1))<.5?4.7:3.7))return null;if(d>2.7)return SI[-u*.5-v*.8>1.2?3:-u*.5-v*.8>-1.4?2:1];const h=t*(1.6+i*.3),l=u*cos(h)+v*sin(h),p=abs(-u*sin(h)+v*cos(h));return l>-.4&&p<.65?[SU[3],1]:['#141830']}),
    blade:(t,i,a,z)=>spin(7,a,z,(u,v)=>{if(u>-1.2){const w=u>4?(6.9-u)*.55:1.25;return abs(v)>w?null:abs(v)>w-.75?[EL[3],1]:BS[v<0?2:1]}if(u>-2.4)return abs(v)<2.7?GO[v<0?3:2]:null;return u>-5.4&&abs(v)<.8?(u<-4.5?GO[2]:BS[2]):null}),
    dusk:(t,i,a,z)=>spin(6,a,z,(u,v)=>{v+=.05*u*u-.6;const w=2.1*sqrt(max(0,1-pow(u/5.8,2)))*(u>1?1-(u-1)*.1:1);if(abs(v)>w)return null;if(abs(v)<.45)return i%2?AB[3]:'#c4c0de';return i%2?[AB[v<0?2:1],.4]:[u>2.4?GD[2]:v<0?W:'#eeecf8',u>2.4?.6:0]}),
    prism:(t,i,a,z)=>spin(6,a,z,(u,v)=>{const w=2.5*(1-abs(u)/6)*(1+.05*sin(t*3));if(abs(v)>w)return null;const r=BR[cyc(i*3+floor(t*1.5),7)];return[r[v<-w*.3?3:v<w*.4?2:1],v<-w*.3?.7:.3]}),
    mecha:(t,i,a,z)=>spin(5,PI/6+t*.5*(i%2?-1:1),z,(u,v)=>{const h=max(abs(u)*.866+abs(v)*.5,abs(v));return h>4.5?null:h>3.3?[HO[h>4?2:3],1]:h<1.1?[HO[4],1]:h<2?[HO[2],.8]:(round(u*z)+round(v*z))&1?[HO[1],.3]:'#10131b'}),
    lily:(t,i,a,z)=>{const m=new Map(),dot=(x,y,c,l)=>m.set(round(x)*99+round(y),[round(x),round(y),c,l]),s=t*.7*(i%2?-1:1);for(let p=0;p<6;p++){const q=p*PI/3+s;for(let r=1;r<=5.4*z;r+=.5){const e=q+pow(r/(5.4*z),2)*1.1;dot(cos(e)*r,sin(e)*r,LG[r>4*z?3:r>2*z?2:1],.6)}const e=q+.5;dot(cos(e)*6*z,sin(e)*6*z,LG[4],1)}dot(0,0,LG[4],1);return[...m.values()]},
    ki:(t,i,a,z)=>[...trail(a,TJ,t,round(8*z),2.6*z,i),...spin(4.4,0,z,(u,v)=>{const d=hyp(u,v)+noise(u*.8+t*7,v*.8+i*5)*1.1-.5;return d<1.8?[W,1]:d<2.9?[TJ[3],1]:d<3.8?[TJ[2],.9]:null})],
    shadow:(t,i,a,z)=>spin(5.4,t*11*(i%2?-1:1)+i,z,(u,v)=>{const d=hyp(u,v),q=atan2(v,u),R=1.7+3.7*pow(abs(cos(2*q)),2.6);if(d>R)return null;if(d<.9)return[BM[4],1];if(d<1.8)return'#a81430';return d>R-1?[BM[3],.7]:sin(2*q)>0?'#6f7a9c':'#292b50'}),
    comet:(t,i,a,z)=>[...trail(a,i%2?['#8c2464','#ec5a9c','#ffa0c8','#ffe4f0']:SB,t,round(8*z),2*z,i),...spin(5.2,sin(t*2+i)*.25,z,(u,v)=>{const d=hyp(u,v),q=abs(cyc(atan2(v,u)*5/(2*PI)+1.25)-.5)*2;return d>2.1+3*q*q?null:[d<1.4?W:-u*.5-v*.8>.3?GD[3]:GD[2],.6]})],
    charm:(t,i,a,z)=>[...spin(5.5,sin(t*2.2+i*1.7)*.22,z,(u,v)=>{if(abs(u)>2.6||abs(v)>4.6)return null;if(abs(u)>1.7||abs(v)>3.8)return GO[v<0?3:2];return abs(u)<.6&&abs(v)<3||abs(abs(v)-1.6)<.55&&abs(u)<1.4?[FF[2],.9]:'#171021'}),...trail(-PI/2,FF,t,round(3*z),1.4*z,i).map(([x,y,c,l])=>[x,y+round(4*z),c,l])],
    teabear:(t,i,a,z)=>rows(HEART,i%2?{h:GO[2],W,d:GO[1]}:{h:['#ff5c84',.4],W,d:'#c8244c'},z),
    skycorgi:(t,i,a,z)=>spin(4,sin(t*2.4+i)*.5,z,(u,v)=>{const e=abs(abs(u)-2.6),k=abs(u)<2.6&&abs(v)<.9||hyp(e,abs(v)-1.1)<1.35;return k?v<-.2?W:'#ffe0b0':null}),
    parfaitcat:(t,i,a,z)=>rows(CHERRY,i%2?{g:'#4a9c4c',r:'#3c58c8',W:'#d0dcff'}:{g:'#4a9c4c',r:'#e23450',W:'#ffc4cc'},z),
    penguinprince:(t,i,a,z)=>rows(CROWN,{y:GO[2],Y:GO[3],r:'#9a64f0',d:GO[1]},z),
    ufohamster:(t,i,a,z)=>{const p=['#ff7ac0','#ffd25a','#7ae0c8'][i%3],q=['#b03c88','#c8881c','#2c9c90'][i%3];return spin(5.4,-.4,z,(u,v)=>{const d=hyp(u,v),e=hyp(u,v*3);return e>4&&e<5.6&&(v>0||d>2.9)?['#fff4c0',.7]:d<2.9?-u*.5-v>0?p:q:null})},
    cottonpaca:(t,i,a,z)=>rows(CANDY,{p:['#ff9ee0','#8ad0ff','#c4a4ff'][i%3],w:W,P:['#e0489c','#3c8ce0','#8450e0'][i%3]},z),
    mermeow:(t,i,a,z)=>spin(3.8,0,z,(u,v)=>{const d=hyp(u,v);return d>3.6?null:d>2.6?[['#ffb4d8','#a8ecff','#fff08a'][cyc(floor(atan2(v,u)*1.5+t*2),3)],.6]:hyp(u+1,v+1.1)<.9?[W,1]:null}),
    wishstar:(t,i,a,z)=>rows(SPARK,{w:['#4cb4ff',.8],c:['#a4e4ff',1],W:[W,1]},z*(sin(t*4+i*2)>-.4?1:.7)),
  };

  // ---- the sets: which pieces, their awakened colours, and the light round them from deep to white
  const IC=['#0a1440','#1c3c9c','#3f8cf0','#96d4ff','#e6f8ff',W];
  const SETS={
    void:{keys:'voidarmor voidcrown voideyes blackhole horizonblade voidcat',light:MG.slice(1,5),swap:[[['#2e0a10','#8a2410','#e4641a','#ffab3c','#ffe2a0',W],MG],[IC],[['#05040c','#12101f','#262338','#4a4666']],[['#05030d','#0b0720','#1a0f44','#33206e','#5a3aa8']]]},
    reaper:{keys:'reaperarmor reapercrown reapermask bonewings soulscythe bonepup',light:JD.slice(1),swap:[[JD],[['#5a4a48','#98846c','#d6c49c','#fbf3d4'],OB],[['#0b0814','#1a1428','#30244a','#4c3c70']]]},
    eon:{keys:'eonarmor eoncrown eoneye skyclock hourhand clockowl',light:SU.slice(1),swap:[[['#0a3a44','#127c80','#2fd6c4','#a8fff0',W],SU],[['#4a2814','#8e5a20','#d99a34','#ffe07a'],SI],[['#24140e','#4a2c16','#8a5a24','#c48a34'],['#141830','#2a3258','#56649a','#8e9cd0']],[['#6b5a52','#a8957c','#e2d3b0','#fffbe6'],['#3c4270','#7680b4','#bcc8ec','#f4f8ff']],[['#0d1230','#1b2552','#2f4080','#4f69b4']]]},
    blade:{keys:'bladearmor bladehelm bladescar bladering bladeking gryphcub',light:EL.slice(1),swap:[[['#280c56','#6420d0','#a262ff','#dcc2ff',W],EL],[['#6e4614','#bc8226','#f4c04c','#fff0ac']],[['#3a4260','#7e8aac','#c6d0e4','#f4f6fc'],BS],[['#0f0c1e','#1f1838','#362a5c','#58488c'],['#060a1c','#0e1a40','#1c3474','#3a64b4']],[['#101018','#24242e','#40404e','#686878']],[['#8c8cb0','#c4c6e0','#eceefa']],[['#5c3e64','#9a72a0','#d0aed0','#f4e2f4'],['#0b0e1c','#1c2a50','#36508c','#7ca4e0']]]},
    dusk:{keys:'duskarmor duskhalo duskeyes duskwings duskblade twinpuffs',light:AB.slice(1),swap:[[['#4c0818','#a81430','#ff3c58','#ffa8b0',W],AB],[GD],[['#0e0812','#241226','#40203c','#6c3a58'],['#0a0618','#1a1034','#30205c','#5c4898']],[['#8d86b4','#c4c0de','#eeecf8']]]},
    prism:{keys:'prismarmor prismcrown prismgems prismwheel prismblade prismfoal',light:['#9450ea','#ff88d0','#ffe8ff',W],swap:[...BR.map(r=>[r]),[['#8a86b8','#c6c4ea','#ebe8fb','#fbfaff'],['#0d0b24','#1f1a4a','#3c348a','#9c90f0']],[['#45456a','#8488b0','#c4cbe6','#f4f6ff'],['#141430','#2c2e5a','#565ca0','#b8c0ff']]]},
    mecha:{keys:'mechaarmor mechahelm mechavisor mechawings railblade mechawolf',light:HO.slice(1),swap:[[['#163c0e','#3f9c14','#8cf02c','#d8ff86',W],HO],[['#8a2c10','#e8581c','#ffa04a'],['#164a5c','#1cb0e8','#8ae8ff']],[['#5a6478','#9aa6bc','#dfe6f0','#fbfcff'],['#0b0e16','#1f2633','#3c4860','#94a8c8']],[['#14171f','#262b38','#414959','#6a7488'],['#05060a','#10131b','#1f2532','#3a4358']]]},
    lily:{keys:'lilyarmor lilycrown lilymask lilybloom lilyblade lilyoni',light:LG.slice(1),swap:[[['#5a0614','#ae0e26','#f22e40','#ff9288','#fff0e6'],LG],[['#7a4a14','#c88a2c','#ffd060','#fff2b8'],['#7a4a14','#c88a2c','#ffd060','#fff2b8']],[['#0c0709','#1e1116','#38222b','#6e4854'],['#1c0408','#480a16','#8e1a28','#e05a50']],[['#a83c34','#de6a50','#ff9a74','#ffc49c']],[['#12241a','#24482e','#4a7a44','#8cb060']],[['#9a8ea8','#cfc6dc','#f2eef8',W]]]},
    ki:{keys:'fightergi spirithair tigerspirit spiritorb',light:TJ.slice(1),swap:[[['#0c3aa0','#1f7ef4','#62caff','#c4f2ff',W],TJ],[['#a01c1c','#f0501c','#ffa232','#ffec98'],['#3c4a6a','#8c9ec4','#dce8f8',W]],[['#8a8db4','#c4c8e2','#eff1fb']],[['#12143a','#232866','#3d48a4','#6e80de'],['#08261e','#0e4a34','#1c7a52','#58c890']],[['#0c0a14','#1e1c2c','#38364e','#626080']],[['#8a5a18','#d89a30','#ffd566','#fff4c4']]]},
    shadow:{keys:'shadowgarb shadowmask crowmoon starshuriken',light:BM.slice(1),swap:[[['#c07a1c','#f4b93c','#ffe07c','#fff6cc',W],BM],[['#5a0a1c','#a81430','#ea3450','#ff9098']],[['#07070f','#14152c','#292b50','#4d5088']],[['#343a58','#6f7a9c','#b4c2dc','#f4f8ff']],[['#241c78','#5a55d8','#9fb0ff','#eaf0ff']]]},
    comet:{keys:'cometcoat cometbow ribbonwings cometwand',light:SB.slice(1),swap:[[['#9c2458','#e2508c','#ff8fb8','#ffd0e2',W],SB],[['#1c7a86','#3cc4be','#96f0dc','#e6fff6'],['#8c2464','#ec5a9c','#ffa0c8','#ffe4f0']],[['#9a5c18','#e2a030','#ffd968','#fff8c8']],[['#b89a9c','#e6d2c8','#fff6ea']]]},
    charm:{keys:'charmrobe charmcap paperguard stormfan',light:FF.slice(1),swap:[[['#6a1c9c','#b444e6','#e493ff','#fbe2ff',W],FF],[['#80521a','#cc922e','#ffd468','#fff4c0']],[['#7a1020','#c4202c','#f24a3c','#ffa088'],['#8a5410','#e0a028','#ffd866','#fff6d0']],[['#8c82b4','#c6bee2','#f2eefb','#fcfaff'],['#07050d','#171021','#2e2340','#66548a']],[['#1c0f3a','#3a2270','#6240ac','#9a78de'],['#3a0a10','#701420','#b42c30','#f07858']]]},
    teabear:{keys:'teabear',light:['#c04a7c','#ff8cb4','#ffd0e0',W],swap:[[['#8a4e2c','#c98650','#f3bd80','#ffe2b4'],['#9a4a6a','#e08cae','#ffc4d8','#ffeaf2']],[['#a593bc','#dad0e8','#faf6fd',W],['#2c2468','#4c3ea8','#7c6ce0','#d4ccff']],[GO],[['#c04a7c','#f27cab','#ffb0cf','#ffe4f0'],['#d8982c','#ffd25a','#ffe48c','#fff4c0']],[['#7a3410','#c0641c','#f0983c','#ffd488']],[['#7a1026','#c8243c','#ff5262','#ffb0a8']]]},
    skycorgi:{keys:'skycorgi',light:['#e0609c','#ff9cc8','#ffdcec',W],swap:[[['#a5521a','#e38c34','#ffb962','#ffe0a4'],['#5a2c1c','#a0583c','#d88c60','#ffd0a4']],[['#93a8dc','#c6d6f6','#eef5ff',W],['#d8709c','#ffaccc','#ffdcea',W]],[['#a69cc4','#d8d2ea','#f6f3fd'],['#c08018','#f4bc3c','#ffe484','#fffbe0']],[['#7a1026','#c8243c','#ff5262','#ffb0a8'],['#1c3c9c','#2f78e0','#6cb4ff','#c4e4ff']],[GO]]},
    parfaitcat:{keys:'parfaitcat',light:['#5a4ac0','#a89cff','#e4e0ff',W],swap:[[['#c9784e','#f2b482','#ffdcb4','#fff6e6'],['#6a4a9c','#a684dc','#d8c0fa','#f8f0ff']],[['#7a1026','#c8243c','#ff5262','#ffb0a8'],['#1c2c7a','#3c58c8','#7c9cff','#d0dcff']],[['#c04a7c','#f27cab','#ffb0cf','#ffe4f0'],['#5a4ac0','#8f80ee','#c0b8ff','#eeecff']],[['#b85a20','#ee9440','#ffbc6c','#ffdca0'],['#8a5418','#d8982c','#ffd25a','#fff4c0']],[['#d6a8c0','#f3d5e2','#fff2f6',W]],[['#7f9fd8','#b8d4f8','#e6f4ff',W]],[GO]]},
    penguinprince:{keys:'penguinprince',light:['#5c28b8','#a070ff','#e0ccff',W],swap:[[['#5c0a24','#a81838','#e23450','#ff8c88'],['#2a0c5c','#5c28b8','#9a64f0','#dcc4ff']],[['#56607a','#8b99b4','#c3cede','#f0f4fa'],['#1c2c6c','#3a58b4','#7ca0ec','#d8e8ff']],[['#a8480c','#ee8420','#ffb84c','#ffe2a0']],[GO],[['#4a8ed8','#8ccaf8','#d0f0ff',W]],[['#a69cc4','#d8d2ea','#f6f3fd',W]],[['#10121e','#242a40','#424c6a','#7683a6'],['#0c1440','#1c2c70','#34509c','#6c90dc']]]},
    ufohamster:{keys:'ufohamster',light:['#a02878','#ff70c4','#ffc8ec',W],swap:[[['#1c8a7c','#3ed8b8','#8affdc','#e4fff6'],['#a02878','#f05cb4','#ffa8dc','#ffe8f8']],[['#46508e','#8b98d4','#cad6fa',W],['#8a5418','#d8982c','#ffd25a','#fff4c0']],[['#94481c','#d88436','#ffb45e','#ffd9a0']],[GO]]},
    cottonpaca:{keys:'cottonpaca',light:['#5a3cd0','#a890ff','#ffd0f8',W],swap:[[['#c868a8','#f49ccc','#ffc8e4','#fff0fa'],['#5a1878','#a03cc8','#e080f8','#fbdcff']],[['#8a70d0','#b8a0f4','#dccdff','#f8f2ff'],['#2a1a6a','#4c38b8','#8474f0','#d0c8ff']],[['#5a94d8','#90c8f8','#c4e8ff','#f2fcff'],['#141a5c','#2c3cb0','#5c7cf4','#c4d4ff']],[['#c89a80','#f0cdb0','#ffe8d4',W]],[['#7a1026','#c8243c','#ff5262','#ffb0a8'],GO]]},
    mermeow:{keys:'mermeow',light:['#d84c8c','#ff9cc4','#ffe0ec',W],swap:[[['#0c5a8a','#1ca0bc','#4ee0d8','#c0fff0'],['#a02860','#f0609c','#ffa4c4','#ffe4ee']],[['#7a4ac8','#b07cf4','#ff9ee0','#ffe0f6'],['#c87a18','#ffb83c','#ffe08c','#fff8dc']],[['#2c7ad8','#5cc0ff','#a8ecff',W],['#7a3cc8','#b47cf8','#e4c0ff',W]],[['#8d90c8','#c6cdf0','#f0f4ff',W]]]},
    wishstar:{keys:'wishstar',light:['#1c6cd8','#60c0ff','#c0ecff',W],swap:[[['#d07c14','#ffb82c','#ffe25c','#fff8c4'],['#1c6cd8','#4cb4ff','#a4e4ff','#f0fcff']],[['#8a8cc8','#c9c4ee','#f3ecd8','#fffdf0'],['#b87818','#f0b83c','#ffe078','#fff8d0']],[['#7c84c8','#aeb8ec','#dce4fc',W]]]},
  };
  const HOME={};for(const k in SETS){const s=SETS[k];s.mote=MOTE[k];s.key=k;for(const q of s.keys.split(' '))HOME[q]=s}
  const of=key=>HOME[key]||null,turn=key=>{const s=HOME[key];return s?s.turn||(s.turn=swapper(s.swap)):null}; // turn(key): from a colour of the piece to its awakened one
  // the mythic pieces of a look that are evolved: {part:[level, set]}, or null
  const PART={o:'outfit',h:'hat',b:'back',w:'weapon',f:'face',p:'pet'};
  const worn=new Map();function levels(look){if(!look.evo)return null;const id=look.evo+[look.outfit,look.hat,look.back,look.weapon,look.face,look.pet];let o=worn.get(id);if(o!==undefined)return o;o=null;for(const[,k,n]of look.evo.matchAll(/([ohbwfp])([1-3])/g)){const p=PART[k],s=HOME[look[p]];if(s)(o=o||{})[p]=[+n,s]}if(worn.size>300)worn.clear();worn.set(id,o);return o}

  // ---- the companions round the big picture, once everything else is drawn. lv: from levels(). on: the live pieces ({part:{T}}), H: the hand, pet: where the pet is, top: the highest row of the hat
  function gather(S,lv,on,P,H,pet,top){
    const t=S.t,bx=S.bx,by=S.by,put=(q,x,y,o)=>S.part(q.map(([a,b,c,l])=>[round(x)+a,round(y)+b,c,l]),o),of3=p=>lv[p]&&lv[p][0]>2?lv[p][1]:null,burst=p=>on[p]&&on[p].T>=0?sin(PI*clamp(on[p].T/2.6)):0;let s;
    if(s=of3('back')){const w=burst('back');for(let i=0;i<5;i++){const a=(-90+(i-2)*(35+w*4)+sin(t*.9)*4)*PI/180,R=43+w*7+sin(t*1.7+i*1.3)*1.6;put(s.mote(t,i,a,1.3),11+bx*.5+cos(a)*R,5+by*.5+sin(a)*R*.94,{under:1})}}
    if(s=of3('outfit')){const w=burst('outfit');for(let i=0;i<2;i++){const a=t*(1.5+w*2)+i*PI,z=sin(a);put(s.mote(t,i+1,a+PI/2,.95+z*.15),14+bx+cos(a)*(25+w*8),25+by+z*6-cos(a)*3,z<0?{under:1}:{})}}
    if(s=of3('hat')){const x=16+bx+P.head[0],y=top-7+sin(t*2)*1.2,l=[];for(let i=0;i<34;i++){const a=i*2*PI/34;l.push([x+cos(a)*8.5,top-1.5+sin(a)*1.8,s.light[cyc(i-floor(t*16),17)<4?3:2],.8])}S.part(l,{sep:0,bare:1,under:1});put(s.mote(t,0,-PI/2,1),x,y,{under:1})}
    if(s=of3('face')){const x=16+bx+P.head[0],y=13.5+by+P.head[1],l=[];for(let k=0;k<17;k++){const u=k/17,q=sin(t*5-k*.45)*u*2.2;for(let d=-1;d<=1;d++){if(abs(d)>1.4-u*1.6||u>.6&&(k+round(t*12))%3===0)continue;l.push([round(x-k),round(y-k*.34+q+d-u*u*3),s.light[u<.25&&!d?3:u<.6?2:1],.9])}}S.part(l,{sep:0,bare:1})}
    if(H&&(s=of3('weapon'))){const w=burst('weapon');for(let i=0;i<2;i++){const u=cyc(t*(.32+w*.3)+i/2),a=t*3.2+i*2.6,l=12+u*32,d=sin(a)*(7+w*4),X=H.hand[0]+H.ux*l-H.uy*d,Y=H.hand[1]+H.uy*l+H.ux*d;if(Y<36)put(s.mote(t,i,atan2(H.uy,H.ux),.45+.55*sin(PI*u)),X,Y,cos(a)<0?{under:1}:{})}}
    if(pet&&(s=of3('pet'))){const w=burst('pet');{const i=0,a=t*(1.7+w*2)+2,z=sin(a);put(s.mote(t,i,a+PI/2,.85+z*.12),pet.x+cos(a)*(20+w*4),pet.y-13+z*5+cos(a)*4,z<0?{under:1}:{})}}
  }
  // ---- the same in the small pictures of the lists, the square and the class boss: three or four companions in the empty places round the student
  // each piece has a few places it would like, and a companion only goes where all of it fits: a cut one looks like dirt
  const SPOT={back:[[[14,7],[9,12],[6,20],[20,6]],[[59,7],[64,12],[52,6]]],outfit:[[[60,44],[64,42],[58,49]]],weapon:[[[64,26],[66,33],[66,18],[60,52]]],hat:[[[35,6],[45,6],[26,6],[50,9]]]};
  function gatherSmall(o,lv,P){const n=P.fx!=null?P.fx:abs(round((P.cape||0)*3+P.body[1]*2+P.body[0])),H=o.length,V=o[0].length,put=[];
    for(const p in SPOT){if(!lv[p]||lv[p][0]<3)continue;const s=lv[p][1];SPOT[p].forEach((l,i)=>{const m=[...s.mote(7+(n&15)*.25,i+(p==='outfit'?1:0),-PI/3*(i?1:2),.8)],free=(x,y)=>x>1&&y>1&&x<V-2&&y<H-2&&!o[y][x]&&!put.some(q=>q[0]===x&&q[1]===y),at=l.find(([x,y])=>m.every(([a,b])=>free(x+a,y+b)&&free(x+a,y+b+1)));if(at)for(const[a,b,c]of m)put.push([at[0]+a,at[1]+b+((n+i)&1),c])})}
    const mine=new Set();for(const[x,y,c]of put)if(x>0&&y>0&&x<V-1&&y<H-1&&!o[y][x]){o[y][x]=c;mine.add(y*V+x)}
    for(const k of mine)for(const d of[1,-1,V,-V]){const x=(k+d)%V,y=floor((k+d)/V);if(x>0&&y>0&&x<V-1&&y<H-1&&!o[y][x])o[y][x]='#141030'}}
  // a small pet: its awakened colours, and its outline turned to gold or light
  function petSmall(g,key,n,k){const s=HOME[key];if(!s)return g;const H=g.length,V=g[0].length,to=n>1?turn(key):null,o=g.map(r=>r.map(c=>c&&to?to(c):c)),beat=k>>2;
    for(let y=0;y<H;y++)for(let x=0;x<V;x++){if(!g[y][x])continue;let d=-1;[[0,-1],[-1,0],[1,0],[0,1]].forEach(([a,b],i)=>{if(d<0&&!(g[y+b]&&g[y+b][x+a])&&y+b<H)d=i});if(d<0)continue;
      const p=cyc(x-y-beat*3,22);o[y][x]=n<2?(cyc(x+y*2-beat*4,60)<4?W:['#ffe27a','#ffd24a','#eba625','#b06a18'][d]):n>2&&p<4?W:s.light[n>2&&p<9||d===0?3:d===3?1:2]}
    return o}
  // the light of what somebody wears, for the lists: the colour of the dearest mythic piece, or '' without one
  const PRICE={};function glowOf(look){let best=0,c='';if(!look||typeof UNLOCKS==='undefined')return c;if(!PRICE.n){PRICE.n=1;for(const u of UNLOCKS)if(u.myth)PRICE[u.key]=[u.by[1],u.myth]}const lv=levels(look)||{};
    for(const p of['outfit','hat','back','weapon','face','pet']){const q=PRICE[look[p]];if(q&&q[0]>best){best=q[0];c=lv[p]&&lv[p][0]>1?lv[p][1].light[1]:q[1]}}return c}
  return{of,turn,levels,gather,gatherSmall,petSmall,glowOf,SETS,MOTE,PART,spin,rows,trail};
})();
if(typeof module!=='undefined')globalThis.MythAwake=MythAwake;
