'use strict';
// Gear to earn by studying. Never bought with real money, never a random draw.
// by: quizzes = daily quizzes done, words = words mastered, stage = stage reached, beat = monsters of one kind beaten
const UNLOCKS=[
  {part:'hat',key:'beanie',name:['Snow beanie','スノーニット帽'],by:['quizzes',3]},
  {part:'hat',key:'holly',name:['Holiday hat','ホリデーハット'],by:['quizzes',7]},
  {part:'hat',key:'earmuffs',name:['Fluffy earmuffs','ふわふわ耳当て'],by:['words',25]},
  {part:'hat',key:'foxears',name:['Ice fox ears','アイスフォックスの耳'],by:['beat',50,'fox']},
  {part:'hat',key:'crown',name:['Golden crown','黄金の冠'],by:['quizzes',13]},
  {part:'weapon',key:'candy',name:['Candy cane','キャンディケイン'],by:['stage',10]},
  {part:'weapon',key:'ice',name:['Ice blade','氷の剣'],by:['stage',30]},
  {part:'weapon',key:'star',name:['Star wand','星の杖'],by:['words',150]},
  {part:'back',key:'night',name:['Night cape','夜のマント'],by:['stage',20]},
  {part:'back',key:'frost',name:['Frost cape','霜のマント'],by:['words',75]},
  {part:'back',key:'wings',name:['Snow wings','雪の翼'],by:['words',300]},
  {part:'outfit',key:'parka',name:['Winter parka','冬のパーカー'],by:['quizzes',10]},
  {part:'outfit',key:'starrobe',name:['Star robe','星のローブ'],by:['stage',50]},
  // the wardrobe (js/wardrobe.js). Stage 1 = free from the start
  {part:'outfit',key:'sailor',name:['Sailor uniform','セーラー服'],by:['stage',1]},
  {part:'outfit',key:'gakuran',name:['Gakuran','学ラン'],by:['stage',1]},
  {part:'outfit',key:'jersey',name:['Gym jersey','ジャージ'],by:['stage',1]},
  {part:'hat',key:'bow',name:['Big ribbon','大きなリボン'],by:['stage',1]},
  {part:'face',key:'glasses',name:['Glasses','メガネ'],by:['stage',1]},
  {part:'face',key:'stars',name:['Star sticker','星のシール'],by:['stage',3]},
  {part:'hat',key:'catears',name:['Cat ears','ネコ耳'],by:['stage',5]},
  {part:'outfit',key:'hoodie',name:['Big hoodie','ゆったりパーカー'],by:['stage',8]},
  {part:'hat',key:'beret',name:['Beret','ベレー帽'],by:['stage',12]},
  {part:'back',key:'cattail',name:['Cat tail','ネコのしっぽ'],by:['stage',15]},
  {part:'face',key:'shades',name:['Sunglasses','サングラス'],by:['stage',25]},
  {part:'hat',key:'catphones',name:['Cat headphones','ネコ耳ヘッドホン'],by:['stage',35]},
  {part:'hat',key:'horns',name:['Little horns','小さなツノ'],by:['stage',40]},
  {part:'back',key:'devil',name:['Little devil wings','小悪魔の翼'],by:['stage',45]},
  {part:'back',key:'butterfly',name:['Butterfly wings','蝶の羽'],by:['stage',60]},
  {part:'hat',key:'bunny',name:['Bunny ears','ウサギ耳'],by:['quizzes',2]},
  {part:'back',key:'backpack',name:['Backpack and bear','リュックとクマ'],by:['quizzes',5]},
  {part:'outfit',key:'kimono',name:['New Year kimono','お正月の着物'],by:['quizzes',8]},
  {part:'hat',key:'foxmask',name:['Festival fox mask','お祭りのキツネ面'],by:['quizzes',11]},
  {part:'face',key:'hearts',name:['Heart glasses','ハートのメガネ'],by:['words',10]},
  {part:'hat',key:'flowers',name:['Flower crown','花かんむり'],by:['words',40]},
  {part:'outfit',key:'shiba',name:['Shiba pyjamas','柴犬パジャマ'],by:['words',60]},
  {part:'hat',key:'halo',name:['Angel halo','天使の輪'],by:['words',100]},
  {part:'back',key:'angel',name:['Angel wings','天使の翼'],by:['words',200]},
  {part:'outfit',key:'dino',name:['Dinosaur pyjamas','恐竜パジャマ'],by:['words',125]},
  {part:'back',key:'foxtail',name:['Ice fox tail','アイスフォックスのしっぽ'],by:['beat',100,'fox']},
];
const UNLOCK_TEXT={quizzes:['{n} quizzes','小テスト{n}回'],words:['Master {n} words','{n}語をマスター'],stage:['Stage {n}','ステージ{n}'],beat:['{n} ice foxes','アイスフォックス{n}匹']};
// p: {quizzes,words,stage,beat:{fox:..}}
const isUnlocked=(u,p={})=>{const[k,n,who]=u.by;return((k==='beat'?(p.beat||{})[who]:p[k])||0)>=n};
// the rule still to be met before this choice can be worn, or null
const lockOn=(part,key,p)=>{const u=UNLOCKS.find(x=>x.part===part&&x.key===key);return u&&!isUnlocked(u,p)&&!(p.told||[]).includes(key)?u:null};
if(typeof module!=='undefined')module.exports={UNLOCKS,UNLOCK_TEXT,isUnlocked};
