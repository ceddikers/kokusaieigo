'use strict';
// Everybody has a small room of their own, behind the door in the square. Things for it cost gold from practice, priced like the
// clothes shop: locked prices, the same for everyone (PracticeCore.shopPrice). Others can come in and look. A room is only one choice for each place: {wall:'wood',floor:'boards',...}.
const HOME_SLOTS=[ // [key, name, size, which PracticeCore.shopPrice turns into a price]; the first of each is free. New pieces are drawn in js/room/.
  {key:'wall',name:['Wall','かべ'],items:[['wood',['Wooden wall','木のかべ']],['sky',['Blue stripes','青いしま'],8],['night',['Starry night','星空'],12],['rose',['Red check','赤いチェック'],12],
    ['brick',['Brick wall','レンガのかべ'],15],['sakura',['Cherry blossoms','桜'],20],['waves',['Wave pattern','青海波'],20],['aurora',['Aurora','オーロラ'],30]]},
  {key:'floor',name:['Floor','ゆか'],items:[['boards',['Boards','板']],['tatami',['Tatami','たたみ'],8],['tiles',['Ice tiles','氷のタイル'],12],['plum',['Soft carpet','ふかふかじゅうたん'],12],
    ['parquet',['Parquet','寄せ木の床'],15],['checker',['Checkerboard','チェック柄の床'],15],['lawn',['Lawn','芝生'],20],['galaxy',['Galaxy floor','銀河の床'],30]]},
  {key:'rug',name:['Rug','ラグ'],items:[['round',['Round rug','丸いラグ']],['flake',['Snowflake rug','雪のラグ'],8],['star',['Star rug','星のラグ'],10],['fish',['Fish rug','魚のラグ'],10],
    ['heart',['Heart rug','ハートのラグ'],15],['moon',['Moon rug','月のラグ'],15],['flower',['Flower rug','花のラグ'],15],['rainbow',['Rainbow rug','にじのラグ'],25]]},
  {key:'bed',name:['Corner','くつろぎ'],items:[['futon',['Futon','ふとん']],['bed',['Warm bed','あたたかいベッド'],12],['kotatsu',['Kotatsu','こたつ'],16],['tent',['Little tent','小さなテント'],16],
    ['beanbag',['Beanbag','ビーズクッション'],20],['sofa',['Sofa','ソファ'],25],['hammock',['Hammock','ハンモック'],30],['castle',['Castle bed','お城のベッド'],60]]},
  {key:'light',name:['Light','あかり'],items:[['candle',['Candle','ろうそく']],['paper',['Paper lamp','和紙のランプ'],8],['globe',['Snow globe','スノードーム'],12],['fairy',['Fairy lights','イルミネーション'],16],
    ['chochin',['Paper lantern','ちょうちん'],15],['mushroom',['Mushroom lamp','きのこランプ'],20],['lava',['Lava lamp','ラバランプ'],25],['neon',['Neon star','ネオンの星'],35]]},
  {key:'decor',name:['Decoration','かざり'],items:[['plant',['Plant','植物']],['shelf',['Bookshelf','本だな'],8],['snowman',['Snowman','雪だるま'],12],['trophy',['Golden cup','金のトロフィー'],16],
    ['xtree',['Christmas tree','クリスマスツリー'],30],['aquarium',['Aquarium','水そう'],40],['piano',['Piano','ピアノ'],45],['arcade',['Arcade game','アーケードゲーム'],60]]},
  {key:'art',name:['On the wall','かべかざり'],items:[['picture',['Picture','絵']],['clock',['Clock','時計'],8],['window',['Window','まど'],12],['flag',['Star flag','星の旗'],12],
    ['scroll',['Hanging scroll','かけじく'],15],['poster',['Monster poster','モンスターのポスター'],15],['mirror',['Mirror','かがみ'],20],['worldmap',['World map','世界地図'],25]]},
  {key:'pet',name:['Friend','ともだち'],items:[['none',['Nobody yet','まだいない']],['snowball',['Grumpy snowball','ふきげん雪玉'],15],['fox',['Ice fox','アイスフォックス'],20],['penguin',['Scarf thief','マフラーどろぼう'],20],
    ['mochi',['Wobbly mochi','ぷるぷるおもち'],25],['seal',['Seal pup','アザラシの赤ちゃん'],25],['daruma',['Grumpy daruma','ふきげんだるま'],30],['puffin',['Grumpy puffin','ふきげんツノメドリ'],30]]},
];
// the second collection (12/22; drawn in js/room/*2.js, the friends in js/area2 and js/area3): the menu marks these NEW
const HOME_FRESH={
  wall:[['bamboo',['Bamboo grove','竹林'],16],['candy',['Candy stripes','キャンディ柄'],18],['iceblocks',['Igloo blocks','イグルーのかべ'],22],['library',['Old library','図書館'],35],['stone',['Castle stone','お城の石かべ'],40],['beachside',['Beach sunset','夕やけの海'],45],['citynight',['City at night','夜の街'],60],['undersea',['Under the sea','海の中'],80],['goldfold',['Golden screen','金びょうぶ'],120],['spaceship',['Spaceship','宇宙船'],180]],
  floor:[['sand',['Sandy beach','砂はま'],16],['snowfield',['Fresh snow','新雪'],18],['cobble',['Cobblestones','石だたみ'],22],['cookie',['Cookie floor','クッキーの床'],30],['redcarpet',['Red carpet','レッドカーペット'],40],['marble',['Marble and gold','金と大理石'],60],['lilypond',['Lily pond','はすの池'],80],['clouds',['Above the clouds','雲の上'],100],['dancefloor',['Dance floor','ダンスフロア'],130],['deck',['Spaceship deck','宇宙船の床'],180]],
  rug:[['melon',['Watermelon rug','スイカのラグ'],12],['pizza',['Pizza rug','ピザのラグ'],14],['sunflower',['Sunflower rug','ひまわりのラグ'],18],['shibarug',['Shiba rug','しばいぬのラグ'],22],['pandarug',['Panda rug','パンダのラグ'],24],['donut',['Donut rug','ドーナツのラグ'],28],['mandala',['Festival rug','お祭りのラグ'],40],['koipond',['Koi pond rug','こいのラグ'],60],['magiccircle',['Magic circle','魔法じん'],100],['blackhole',['Black hole rug','ブラックホール'],160]],
  bed:[['swing',['Garden swing','ブランコ'],50],['carbed',['Racing car bed','車のベッド'],60],['ramen',['Ramen stall','ラーメン屋台'],80],['igloo',['Igloo','イグルー'],90],['canopy',['Royal canopy bed','お姫様ベッド'],110],['onsen',['Hot spring bath','温泉'],140],['treehouse',['Little treehouse','ツリーハウス'],170],['pirateship',['Pirate ship bed','海賊船のベッド'],220],['rocket',['Rocket playhouse','ロケット'],300],['dragonthrone',['Dragon throne','竜の玉座'],500]],
  light:[['fireflies',['Jar of fireflies','ホタルのびん'],35],['tikitorch',['Tropical torch','南国のたいまつ'],40],['campfire',['Campfire','たき火'],50],['streetlamp',['Street lamp','街灯'],55],['moonlamp',['Moon lamp','月のランプ'],70],['jellylamp',['Jellyfish lamp','クラゲのランプ'],90],['candelabra',['Golden candles','金のしょく台'],110],['discoball',['Disco ball','ミラーボール'],150],['lighthouse',['Tiny lighthouse','小さな灯台'],200],['starprojector',['Star projector','プラネタリウム'],320]],
  decor:[['gumball',['Gumball machine','ガムボールマシン'],50],['popcorn',['Popcorn cart','ポップコーンワゴン'],60],['bigbear',['Giant teddy bear','大きなクマ'],80],['telescope',['Telescope','望遠鏡'],90],['vending',['Vending machine','自動はんばい機'],100],['drumkit',['Drum kit','ドラムセット'],120],['clawgame',['Claw machine','クレーンゲーム'],150],['jukebox',['Jukebox','ジュークボックス'],180],['fountain',['Marble fountain','大理石の噴水'],260],['goldstatue',['Golden hero statue','黄金のヒーロー像'],600]],
  art:[['wreath',['Winter wreath','冬のリース'],25],['dartboard',['Dartboard','ダーツ'],30],['hangplants',['Hanging plants','つるす植物'],35],['cuckoo',['Cuckoo clock','はと時計'],45],['guitarwall',['Guitar on the wall','かべのギター'],50],['neonsign',['Neon ice cream','ネオンのアイス'],70],['bigtv',['Big TV','大きなテレビ'],90],['stainedglass',['Stained glass','ステンドグラス'],120],['aquawall',['Wall aquarium','かべの水そう'],180],['portal',['Portal to space','宇宙への窓'],400]],
  pet:[['lantern',['Paper lantern ghost','ちょうちんおばけ'],40],['pine',['Walking pine','歩く松'],45],['koma',['Spinning top','こま'],50],['kite',['Grumpy kite','ふきげんなたこ'],55],['monkey',['Snow monkey','雪ザル'],60],['kadomatsu',['Walking kadomatsu','歩く門松'],70],['clione',['Sea angel','クリオネ'],80],['crab',['Snow crab','ズワイガニ'],90],['fugu',['Pufferfish','ふぐ'],100],['squid',['Dried squid','スルメイカ'],120]],
};
// the third collection (12/22): two more places for things, and a room to match each of the ten worlds in js/unlocks.js.
HOME_SLOTS.push({key:'hang',name:['Ceiling','天井'],items:[['paperchain',['Paper chain','輪かざり']],['windchime',['Wind chime','風鈴'],16],['cranes',['Paper cranes','千羽鶴'],24],['starmobile',['Star mobile','星のモビール'],30]]},
  {key:'small',name:['Small things','小もの'],items:[['mikanbowl',['Bowl of mikan','みかん']],['cactus',['Little cactus','サボテン'],8],['bookpile',['Pile of books','本の山'],10],['teaset',['Tea set','お茶セット'],14],['plushpenguin',['Penguin plush','ペンギンのぬいぐるみ'],20],['laptop',['Laptop','ノートパソコン'],40]]});
const HOME_WORLDS={
  cafe:{wall:['cafewall',['Café wall','カフェのかべ'],20],floor:['cafetile',['Café tiles','カフェのタイル'],18],rug:['pancakerug',['Pancake rug','ホットケーキのラグ'],14],bed:['cakecounter',['Cake shop counter','ケーキ屋さん'],40],light:['teapotlamp',['Teapot lamp','ティーポットのランプ'],22],decor:['chocofountain',['Chocolate fountain','チョコファウンテン'],45],art:['menuboard',['Café menu','カフェのメニュー'],20],hang:['candygarland',['Candy garland','お菓子のかざり'],18],small:['parfait',['Fruit parfait','フルーツパフェ'],10]},
  haunt:{wall:['hauntwall',['Mansion wall','おばけ屋敷のかべ'],30],floor:['creaky',['Creaky boards','ギシギシの床'],26],rug:['webrug',['Spider web rug','クモの巣のラグ'],20],bed:['coffinbed',['Coffin bed','かんおけベッド'],60],light:['jackolantern',['Pumpkin lanterns','かぼちゃのランタン'],35],decor:['ghostorgan',['Haunted organ','おばけオルガン'],90],art:['spookyportrait',['Watching portrait','見つめる絵'],40],hang:['batmobile',['Hanging bats','ぶら下がるコウモリ'],25],small:['crystalball',['Crystal ball','水晶玉'],25]},
  dino:{wall:['junglewall',['Dinosaur valley','恐竜の谷'],40],floor:['junglefloor',['Jungle floor','ジャングルの地面'],34],rug:['footrug',['Footprint rug','足あとのラグ'],24],bed:['dinoslide',['Dinosaur slide','恐竜のすべり台'],90],light:['lavastone',['Lava rocks','溶岩のあかり'],45],decor:['trexbones',['T. rex skeleton','ティラノの骨'],110],art:['fossil',['Fossil wall','化石'],50],hang:['pteranodon',['Flying pteranodon','空飛ぶプテラノドン'],45],small:['dinoegg',['Dinosaur egg','恐竜のたまご'],30]},
  game:{wall:['gamewall',['Pixel world','ドットの世界'],50],floor:['blockfloor',['Block floor','ブロックの床'],45],rug:['padrug',['Game pad rug','コントローラーのラグ'],32],bed:['gamedesk',['Gaming desk','ゲーミングデスク'],120],light:['cubelamp',['Cube lamp','キューブランプ'],60],decor:['pinball',['Pinball machine','ピンボール'],140],art:['scoreboard',['High scores','ハイスコア'],60],hang:['pixelhearts',['Pixel hearts','ドットのハート'],30],small:['handheld',['Pocket game','けいたいゲーム'],45]},
  shrine:{wall:['fujiwall',['First sunrise','初日の出'],80],floor:['shrinepath',['Shrine path','参道'],65],rug:['cranerug',['Crane rug','つるのラグ'],50],bed:['treasureship',['Treasure ship','宝船'],180],light:['lanterntower',['Lantern tower','ちょうちんやぐら'],100],decor:['mochiset',['Mochi pounding','もちつき'],160],art:['giantema',['Giant ema','大きな絵馬'],70],hang:['lanternrow',['Row of lanterns','ちょうちんの列'],70],small:['osechi',['New Year feast','おせち'],35]},
  ice:{wall:['icepalace',['Ice palace','氷の宮殿'],70],floor:['frozenlake',['Frozen lake','凍った湖'],60],rug:['polarrug',['Polar bear rug','シロクマのラグ'],40],bed:['sleigh',['Royal sleigh','王様のそり'],150],light:['icelantern',['Ice lanterns','氷のランタン'],80],decor:['iceswan',['Ice swan','氷の白鳥'],130],art:['snowwindow',['Snowy window','雪のまど'],75],hang:['icicles',['Icicles','つらら'],50],small:['hotcocoa',['Hot cocoa','ホットココア'],15]},
  stage:{wall:['stagewall',['Concert stage','ライブ会場'],100],floor:['stagefloor',['Stage floor','ステージの床'],90],rug:['recordrug',['Record rug','レコードのラグ'],60],bed:['djbooth',['DJ booth','DJブース'],200],light:['spotlights',['Stage lights','ステージライト'],130],decor:['speakers',['Giant speakers','巨大スピーカー'],150],art:['goldrecord',['Gold records','ゴールドディスク'],110],hang:['lighttruss',['Light rig','つり照明'],120],small:['boombox',['Boombox','ラジカセ'],50]},
  fairy:{wall:['fairywall',['Fairy forest','妖精の森'],130],floor:['flowerfield',['Flower field','花畑'],110],rug:['cloverrug',['Lucky clover rug','クローバーのラグ'],70],bed:['mushroomhouse',['Mushroom house','きのこの家'],240],light:['bellflower',['Glowing bellflowers','光るスズラン'],140],decor:['wishingwell',['Wishing well','願いの井戸'],170],art:['fairydoor',['Fairy door','妖精のとびら'],140],hang:['wisteria',['Wisteria','藤の花'],90],small:['fairybottle',['Fairy in a bottle','びんの中の妖精'],80]},
  sky:{wall:['trainwindow',['Train windows','車窓'],150],floor:['traincar',['Train carriage','列車の床'],120],rug:['compassrug',['Compass rug','羅針盤のラグ'],80],bed:['steamtrain',['Steam engine','蒸気機関車'],280],light:['railsignal',['Railway signal','信号機'],110],decor:['suitcases',['Tower of suitcases','スーツケースの山'],120],art:['departures',['Departures board','発車案内板'],160],hang:['toyplanes',['Planes and balloons','飛行機と気球'],130],small:['oldcamera',['Old camera','クラシックカメラ'],60]},
  sun:{wall:['goldpalace',['Golden palace','黄金の宮殿'],260],floor:['goldfloor',['Golden mosaic','黄金のモザイク'],240],rug:['sunrug',['Sun rug','太陽のラグ'],160],bed:['goldcarriage',['Golden carriage','黄金の馬車'],650],light:['phoenixlamp',['Phoenix lamp','不死鳥のランプ'],420],decor:['treasurepile',['Mountain of treasure','宝の山'],520],art:['sunclock',['Great sun clock','太陽の大時計'],380],hang:['chandelier',['Crystal chandelier','シャンデリア'],450],small:['crowncushion',['Crown on a cushion','クッションの王冠'],220]},
  dream:{wall:['dreamwall',['Pastel night sky','ゆめ色の夜空'],150],floor:['dreamfloor',['Cotton cloud floor','わたぐもの床'],130],rug:['blanketrug',['Patchwork blanket','パッチワークの毛布'],90],bed:['moonbed',['Crescent moon bed','三日月のベッド'],320],light:['nightlight',['Star jar night light','星のナイトライト'],160],decor:['dreamcarousel',['Tiny carousel','小さなメリーゴーランド'],260],art:['dreamwindow',['Window to dreamland','ゆめの国の窓'],180],hang:['babymobile',['Sheep mobile','羊のモビール'],140],small:['musicboxsmall',['Music box','オルゴール'],90]},
  circus:{wall:['circuswall',['Inside the big top','テントの中'],190],floor:['circusring',['Circus ring','サーカスの舞台'],170],rug:['targetrug',['Star podium rug','星の舞台ラグ'],110],bed:['circuswagon',['Circus wagon','サーカスの馬車'],400],light:['marqueesign',['Marquee lights','電球のかんばん'],220],decor:['cannon',['Human cannon','人間大砲'],340],art:['circusposter',['Circus poster','サーカスのポスター'],170],hang:['trapeze',['Flying trapeze','空中ブランコ'],240],small:['toffeeapples',['Toffee apples','りんごあめ'],110]},
  garden:{wall:['glasswall',['Glasshouse','ガラスの温室'],210],floor:['mossfloor',['Moss and stones','こけと石の床'],185],rug:['lilypadrug',['Lily pad rug','ハスの葉のラグ'],120],bed:['flowerbed',['Giant flower bed','大きなお花のベッド'],430],light:['pitcherlamp',['Pitcher-plant lamps','ウツボカズラのランプ'],240],decor:['gardenfountain',['Garden fountain','庭のふん水'],370],art:['pressedflowers',['Pressed flowers','押し花'],190],hang:['hangingorchids',['Hanging orchids','つるしたラン'],250],small:['sproutpot',['Dancing sprout','おどる芽'],120]},
  matsuri:{wall:['matsuriwall',['Festival street','祭りの通り'],230],floor:['matsuripath',['Lantern-lit stones','ちょうちん明かりの石だたみ'],200],rug:['goldfishrug',['Goldfish pond rug','金魚の池のラグ'],130],bed:['kingyostall',['Goldfish stall','金魚すくいの屋台'],460],light:['nebutalamp',['Painted lantern','ねぶたのランプ'],270],decor:['yagura',['Drum tower','やぐらと太鼓'],420],art:['maskshelf',['Wall of masks','お面のかべ'],220],hang:['hangingfireworks',['Fireworks','打ち上げ花火'],290],small:['rainbowice',['Rainbow shaved ice','にじ色かき氷'],135]},
  kitchen:{wall:['kitchenwall',['Giant\'s shelves','巨人の食器だな'],245],floor:['kitchenfloor',['Kitchen counter','調理台の床'],215],rug:['pizzarug',['Pizza rug','ピザのラグ'],140],bed:['hotdogbed',['Hot dog bed','ホットドッグのベッド'],490],light:['stovelamp',['Stove flame','コンロの火'],285],decor:['stoneoven',['Pizza oven','ピザの石窯'],440],art:['spicerack',['Spice rack','スパイスのたな'],240],hang:['copperpans',['Copper pans','銅のなべ'],300],small:['jumpingtoast',['Jumping toast','とびだすトースト'],150]},
  cyber:{wall:['cyberwall',['Neon skyline','ネオンの街'],260],floor:['cyberfloor',['Light grid floor','光るグリッドの床'],230],rug:['circuitrug',['Circuit rug','回路のラグ'],150],bed:['capsulebed',['Capsule bed','カプセルベッド'],520],light:['holosign',['Hologram sign','ホログラムかんばん'],300],decor:['ramenbot',['Ramen robot','ラーメンロボ'],460],art:['datascreen',['Wall of screens','モニターの壁'],260],hang:['skytraffic',['Flying cars','空飛ぶ車'],320],small:['minidrone',['Tiny drone','ミニドローン'],160]},
  ryugu:{wall:['ryuguwall',['Palace under the sea','海の中の宮殿'],360],floor:['ryugufloor',['Pearl sand floor','真珠の砂の床'],320],rug:['shellrug',['Giant shell rug','大きな貝のラグ'],210],bed:['clambed',['Giant clam bed','大きな貝のベッド'],720],light:['anglerlamp',['Anglerfish lamp','ちょうちんアンコウのランプ'],420],decor:['ryugugate',['Palace gate','竜宮の門'],650],art:['porthole',['Whale window','クジラの窓'],360],hang:['jellychandelier',['Jellyfish chandelier','クラゲのシャンデリア'],480],small:['tamatebako',['Box of time','玉手箱'],260]},
  mine:{wall:['minewall',['Crystal cavern','水晶の洞くつ'],410],floor:['minefloor',['Rails and rock','線路と岩の床'],370],rug:['lavarug',['Lava pool rug','溶岩だまりのラグ'],240],bed:['minecartbed',['Mine cart bed','トロッコのベッド'],800],light:['crystalcluster',['Glowing crystals','光る水晶'],490],decor:['greatforge',['Great forge','大きな炉'],740],art:['gemdisplay',['Gem collection','宝石コレクション'],420],hang:['minelamps',['Miner\'s lamps','鉱山のランプ'],530],small:['gemchest',['Chest of gems','宝石箱'],300]},
  ink:{wall:['inkwall',['Ink landscape','山水画の世界'],440],floor:['inkfloor',['Paper floor','和紙の床'],400],rug:['ensorug',['Ink circle rug','円相のラグ'],260],bed:['origamiboat',['Origami boat bed','折り紙の舟のベッド'],850],light:['andon',['Paper lamp','あんどん'],530],decor:['inkwaterfall',['Painted waterfall','流れる滝のびょうぶ'],800],art:['calligraphy',['Great calligraphy','書道の大作'],450],hang:['origamimobile',['Origami mobile','折り紙のモビール'],570],small:['inkstone',['Ink stone and brush','すずりと筆'],320]},
  moon:{wall:['moonwall',['Moonlit palace','月夜の都'],460],floor:['moonfloor',['Silver lake floor','銀の湖の床'],420],rug:['moonphaserug',['Phases of the moon','月の満ち欠けラグ'],280],bed:['bamboothrone',['Shining bamboo throne','光る竹の玉座'],900],light:['bamboolamp',['Glowing bamboo','かぐやの竹'],560],decor:['mooncarriage',['Flying ox carriage','空飛ぶ牛車'],850],art:['moonscroll',['Moving moon scroll','動く月のびょうぶ'],480],hang:['mooncurtain',['Curtain of stars','星のすだれ'],600],small:['dangostand',['Moon-viewing dumplings','お月見だんご'],340]},
  guard:{wall:['guardwall',['Temple of the guardians','四神の神殿'],620],floor:['guardfloor',['Four winds floor','四方の床'],560],rug:['compassfour',['Seal of the guardians','四神の紋のラグ'],380],bed:['guardthrone',['Guardian throne','守護者の玉座'],1300],light:['fourflames',['Four sacred flames','四色の聖火'],800],decor:['tigerstatue',['White tiger statue','白虎の像'],1150],art:['guardscreen',['Golden guardian screen','四神の金びょうぶ'],700],hang:['birdmobile',['Flying vermilion bird','舞う朱雀'],850],small:['guardorbs',['Four guardian orbs','四神の宝玉'],480]},
};
HOME_FRESH.hang=[];HOME_FRESH.small=[];
// the great monsters of the fights come to stay, too: they are as big here as they are there
HOME_FRESH.pet.push(['nut',['General Nutcracker','くるみ割り将軍'],130],['walrus',['Walrus chief','セイウチの親分'],140],['bell',['Great temple bell','除夜の大がね'],150],['octopus',['Giant octopus','大ダコ'],160],['rabbit',['Mochi-pounding rabbit','もちつきウサギ'],180],['shishi',['Lion dancer','獅子舞'],200],['owl',['Professor Owl','フクロウ教授'],220],['bear',['Captain Polar Bear','シロクマ船長'],250],['narwhal',['Narwhal knight','イッカクの騎士'],280],['yeti',['Sleepless yeti','ねむれないイエティ'],320],['tengu',['Mountain tengu','山のてんぐ'],360],['whale',['Great white whale','伝説の白クジラ'],450],['phoenix',['First-sunrise phoenix','初日の出の鳳凰'],600],['dragon',['Aurora dragon','オーロラドラゴン'],800]);
for(const w in HOME_WORLDS)for(const q in HOME_WORLDS[w])HOME_FRESH[q].push(HOME_WORLDS[w][q]);
for(const s of HOME_SLOTS)s.items.push(...HOME_FRESH[s.key].sort((a,b)=>a[2]-b[2]));
// pieces drawn in other files (js/room/*.js) put themselves here before this file loads
const HOME_ADD=typeof HOME_MORE!=='undefined'?HOME_MORE:{art:{},fill:{},rug:{}};
// A room: {wall,floor,rug, put:[[thing, across (-96..96), depth (floor 0..1, or height on the wall 0..1), facing 1 or -1], ...]}.
// Students put their things anywhere, as many as they like up to MAX_PUT, each thing once. Rooms saved before were one thing
// for each place; they come back with those things where they always stood.
const HomeCore=(()=>{
  const SURF=['wall','floor','rug'],PLACE={bed:'floor',light:'floor',decor:'floor',pet:'floor',art:'wall',hang:'top',small:'floor'},MAX_PUT=36;
  const SPOT={bed:[-46,.28],light:[34,.14],decor:[72,.1],pet:[46,.46],art:[2,.85],hang:[-20,0],small:[8,.5]}; // where each kind of thing stood before
  // a pet from the shop can live in the room, too: 'p-' and its name in js/pets.js
  const PETSLOT=HOME_SLOTS.find(s=>s.key==='pet'),shopPet=k=>typeof k==='string'&&k.startsWith('p-')&&typeof PETS!=='undefined'&&Object.hasOwn(PETS,k.slice(2))?k.slice(2):null;
  const slotOf=k=>shopPet(k)?PETSLOT:HOME_SLOTS.find(s=>s.items.some(i=>i[0]===k)),onWall=k=>{const s=slotOf(k);return!!s&&PLACE[s.key]==='wall'},isHung=k=>{const s=slotOf(k);return!!s&&PLACE[s.key]==='top'};
  const placeable=k=>{const s=slotOf(k);return!!s&&!!PLACE[s.key]&&k!=='none'};
  const SPOT_OLD={bed:1,light:1,decor:1,pet:1,art:1},DYE=7; // the places of the first rooms; how many new colours there are (js/room/air.js)
  // how far back and forward, or up and down, a thing can go: small things also up onto the furniture
  const reach=k=>{const s=slotOf(k);return isHung(k)?[0,0,0]:onWall(k)?[.3,.95,.85]:s&&s.key==='small'?[-.6,.97,.4]:[.04,.97,.4]};
  // the ten worlds: which one a thing belongs to, and the one that has the most of its things in a room, if they are enough to change the air
  const AIR=5,worldOf=k=>{for(const w in HOME_WORLDS)for(const q in HOME_WORLDS[w])if(HOME_WORLDS[w][q][0]===k)return w;return null};
  const airOf=u=>{const n={};let best=null;for(const k of[u.wall,u.floor,u.rug,...u.put.map(p=>p[0])]){const w=worldOf(k);if(w){n[w]=(n[w]||0)+1;if(n[w]>=AIR&&(!best||n[w]>n[best]))best=w}}return best};
  const num=(v,a,b,d)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):d;
  const first=()=>({wall:'wood',floor:'boards',rug:'round',put:['bed','light','decor','art'].map(q=>[HOME_SLOTS.find(s=>s.key===q).items[0][0],...SPOT[q],1])});
  const free=k=>HOME_SLOTS.some(s=>s.items[0][0]===k);
  // whatever arrives, the result is a whole room
  function tidy(u){
    u=u&&typeof u==='object'&&!Array.isArray(u)?u:{};const out={};
    for(const q of SURF){const s=HOME_SLOTS.find(x=>x.key===q);out[q]=s.items.some(i=>i[0]===u[q])?u[q]:s.items[0][0]}
    let put=Array.isArray(u.put)?u.put:null;
    if(!put){put=[];for(const q in SPOT_OLD){const k=q in u?u[q]:q==='pet'?'none':HOME_SLOTS.find(s=>s.key===q).items[0][0];if(slotOf(k)&&slotOf(k).key===q)put.push([k,...SPOT[q],1])}}
    const seen=new Set();out.put=[];
    for(const p of put){if(!Array.isArray(p)||out.put.length>=MAX_PUT)continue;const[k,a,b,f,c]=p;if(!placeable(k)||seen.has(k))continue;seen.add(k);const[lo,hi,mid]=reach(k),pal=slotOf(k).key==='pet';
      out.put.push([k,Math.round(num(a,-96,96,0)),Math.round(num(b,lo,hi,mid)*100)/100,!onWall(k)&&!isHung(k)&&f===-1?-1:1]);if(!pal&&Number.isInteger(c)&&c>0&&c<=DYE)out.put.at(-1).push(c)} // wall pieces never turn round: some carry writing
    return out;
  }
  const worth=k=>{for(const s of HOME_SLOTS)for(const i of s.items)if(i[0]===k)return i[2]||0;return null};
  const price=k=>{const w=worth(k);return!w?0:typeof PracticeCore!=='undefined'?PracticeCore.shopPrice(w):w*6};
  const has=(h,k)=>free(k)||h.own.includes(k)||!!shopPet(k)&&(h.pets?h.pets():[]).includes(shopPet(k)); // h.pets: the pets bought in the shop
  // purse: {gold(), spend(n), earn(n)}. h: {own:[...],use:{...}}
  // how many New Winters its world still asks for, or 0. h.winters: how many the owner has done
  const need=(h,k)=>typeof needWinter==='undefined'||!h.winters||has(h,k)?0:needWinter(worldOf(k),h.winters());
  function buy(h,k,purse){const c=price(k);if(has(h,k)||worth(k)==null||need(h,k)||purse.gold()<c)return false;purse.spend(c);h.own.push(k);return true}
  return{need,reach,shopPet,worldOf,airOf,AIR,DYE,first,free,tidy,price,has,buy,slotOf,onWall,isHung,placeable,SPOT,PLACE,SURF,MAX_PUT,fresh:()=>({own:[],use:first()})};
})();

const HOME_TEXT={winter:['Winter {n}','冬{n}回'],opens:['Opens after {n} New Winters','新しい冬{n}回でひらく'],opens1:['Opens after 1 New Winter','新しい冬1回でひらく'],winters:['New Winters so far: {n}','これまでの新しい冬：{n}回'],fresh:['NEW!','NEW!'],mine:['My room','マイルーム'],of:['{n}’s room','{n}の部屋'],buy:['Get it: {n} gold','{n}ゴールドで買う'],poor:['Earn more gold in practice!','れんしゅうでゴールドを集めよう！'],use:['In use','使用中'],like:['Nice room!','すてき！'],liked:['{n} likes your room!','{n}が「すてき！」と言っています'],sent:['You said: nice room!','「すてき！」を送りました'],came:['{n} came to visit!','{n}が遊びに来ました！'],wave:['Wave','手をふる'],cheer:['Cheer','よろこぶ'],exit:['Square','広場'],got:['It’s yours!','手に入れた！'],flip:['Flip','向き'],away:['Put away','しまう'],done:['Done','OK'],full:['Your room is full! Put something away first.','部屋がいっぱい！何かをしまってね。'],drag:['Drag it anywhere!','ドラッグして好きな場所へ！'],placed:['In your room','部屋にある'],moveL:['Left','左へ'],moveR:['Right','右へ'],moveU:['Back','奥へ'],moveD:['Front','手前へ'],worlds:['Worlds','セット'],dye:['Colour','色'],own:['{n} of {m} yours','{n}/{m} 持っている'],hint:['Put {n} things from one world in your room and the air changes!','同じセットの物を{n}つ置くと、部屋の空気が変わるよ！'],air:['{w}! The air has changed!','{w}！空気が変わった！']};

const Home=(()=>{
  const{el,button,toCanvas}=SquareTools,A=SquareArt,C=A.C;
  const box=(x,y,w,h,r)=>Array.from({length:w*h},(_,i)=>{const a=i%w,b=Math.floor(i/w);return[x+a,y+b,b===0||a===0?r[3]:b===h-1||a===w-1?r[0]:r[2]]});
  const WHITE=['#9aa6c6','#cfd9ea','#f3f7fd','#ffffff'],PAPER=['#d9a050','#ffd98a','#fff0c0','#ffffff'],BOOKS=[C.red,C.blue,C.gold,C.pine,C.plum,WHITE];
  // framed picture of somewhere outside
  const framed=(S,X,Y,w,h,room,r=C.wood)=>{const s=A.sky(room,w,h);S.part(box(X-w/2-3,Y,w+6,h+6,r),1).part(s.flatMap((q,y)=>q.map((c,x)=>[X-w/2+x,Y+3+y,c])));return S};
  // each draws on S, standing on (X,G)
  const ART={
    futon:[78,34,(S,X,G)=>S.part(box(X-35,G-9,70,9,WHITE),1).part(box(X-12,G-14,48,14,C.red),1).part(box(X-12,G-14,48,4,WHITE)).blob([[X-24,G-12,9,5,WHITE]],1)],
    bed:[86,52,(S,X,G)=>{S.part(box(X-40,G-40,7,40,C.wood),1).part(box(X+33,G-24,7,24,C.wood),1).part(box(X-34,G-12,68,8,C.wood),1).part(box(X-33,G-19,66,8,WHITE),1).part(box(X-10,G-24,44,16,C.blue),1).part(box(X-10,G-24,44,4,WHITE)).blob([[X-23,G-22,9,6,WHITE]],1);for(let i=0;i<5;i++)S.part([[X-3+i*8,G-14,'#ffd25e'],[X-2+i*8,G-14,'#ffd25e'],[X-3+i*8,G-13,'#ffd25e']])}],
    kotatsu:[84,46,(S,X,G)=>{const q=MORE_C.quilt,o=[];for(let j=0;j<20;j++){const w=26+Math.round(j*.65);for(let i=-w;i<=w;i++)o.push([X+i,G-20+j,(i+j*2+80)%16<2||(i-j*2+80)%16<2?q[3]:i<-w+3?q[1]:j>16?q[0]:q[i>w-5?1:2]])}S.part(o,1).part(box(X-29,G-25,59,6,C.wood),1).blob([[X-5,G-28,4.5,4,MORE_C.mikan],[X+4,G-28,4.5,4,MORE_C.mikan]],1).blob([[X-.5,G-33,4.5,4,MORE_C.mikan]],1)}],
    tent:[76,58,(S,X,G)=>{const o=[];for(let j=0;j<46;j++){const w=Math.round(3+j*.68);for(let i=-w;i<=w;i++){const s=Math.floor((i/w+1)*3.5)%2,d=j>14&&Math.abs(i)<(j-14)*.42;o.push([X+i,G-46+j,d?(i<-(j-14)*.3?'#4b2740':'#2a1d3c'):s?(i<0?'#fff3dc':'#e6d3c8'):i<0?'#e4604f':'#b93a3f'])}}S.part(o,1).limb([X,G-55],[X,G-45],2,2,C.wood,1).part(box(X+1,G-56,9,5,C.gold),1).blob([[X,G-3,9,4,WHITE]],1)}],
    candle:[30,44,(S,X,G)=>{S.part(box(X-10,G-16,21,4,C.wood),1).limb([X-7,G-12],[X-8,G-1],3,3,C.wood).limb([X+7,G-12],[X+8,G-1],3,3,C.wood).part(box(X-3,G-27,6,11,WHITE),1).blob([[X,G-31,2.6,4.2,['#e0641e','#ffa636','#ffe27a','#ffffff']]],1)}],
    paper:[34,56,(S,X,G)=>{S.part(box(X-11,G-46,22,40,PAPER),1);for(let j=0;j<5;j++)S.part(box(X-11,G-46+j*9,22,2,C.wood));S.part(box(X-1,G-46,2,40,C.wood)).part(box(X-13,G-6,26,5,C.wood),1)}],
    globe:[38,52,(S,X,G)=>{S.part(box(X-12,G-14,25,4,C.wood),1).limb([X-9,G-10],[X-9,G-1],3,3,C.wood).limb([X+9,G-10],[X+9,G-1],3,3,C.wood).blob([[X,G-28,13,13,['#3f79b8','#5f9fd2','#8fd0f0','#e6f8ff']]],1).blob([[X,G-20,10,4,WHITE]]).part(Array.from({length:11},(_,j)=>Array.from({length:1+j%4+(j>>1)},(_,i)=>[X-((j%4+(j>>1))>>1)+i,G-34+j,j%4===0?'#ffffff':i?'#2c7653':'#5cab6c'])).flat()).part([[X-7,G-33,'#ffffff'],[X+6,G-31,'#ffffff'],[X-5,G-27,'#ffffff'],[X+8,G-26,'#ffffff'],[X+3,G-38,'#ffffff']]).part(box(X-9,G-18,19,5,C.red),1)}],
    fairy:[44,26,(S,X,G)=>{for(let i=-19;i<=19;i++){const y=G-20+Math.round((1-(i/19)**2)*10);S.part([[X+i,y,'#26386f']]);if((i+19)%6===2)S.blob([[X+i,y+3,2,2.6,[C.red,C.gold,MON_C.ice,MON_C.leaf][((i+19)/6|0)%4]]],1)}}],
    plant:[36,54,(S,X,G)=>{for(const[a,b]of[[-10,-34],[10,-36],[-5,-44],[6,-46],[0,-38]])S.limb([X,G-14],[X+a,G+b],2,2,C.pine).blob([[X+a,G+b,5,6,MON_C.leaf]],1);S.part(box(X-9,G-15,19,14,MORE_C.paper),1).part(box(X-11,G-18,23,5,MORE_C.paper),1)}],
    shelf:[48,68,(S,X,G)=>{S.part(box(X-20,G-60,41,60,C.wood),1);for(let r=0;r<3;r++){const y=G-56+r*18;S.part(box(X-17,y,35,14,['#2a1a1a','#2a1a1a','#3a2320','#3a2320']));let x=X-16;for(let i=0;x<X+(r===1?6:15);i++){const w=3+Math.floor(A.rand(i,r)*2),h=9+Math.floor(A.rand(i,r,4)*4);S.part(box(x,y+14-h,w,h,BOOKS[(i+r*2)%6]));x+=w}if(r===1)S.blob([[X+12,y+9,4,4.5,MORE_C.mikan]],1)}}],
    snowman:[40,58,(S,X,G)=>S.blob([[X,G-13,15,13,WHITE]],1).blob([[X,G-34,11,10.5,WHITE]],1).part(box(X-10,G-27,20,4,C.red),1).part(box(X+4,G-25,4,9,C.red),1).part([[-4,-37],[-4,-36],[4,-37],[4,-36],[0,-17],[0,-11]].flatMap(([a,b])=>[[X+a,G+b,'#171a2c'],[X+a+1,G+b,'#171a2c']])).part([0,1,2,3,4].map(i=>[X+1+i,G-33,'#f79a3c'])).part(box(X-8,G-47,17,4,C.blue),1).part(box(X-5,G-55,11,9,C.blue),1)],
    trophy:[40,56,(S,X,G)=>{S.part(box(X-13,G-16,27,16,C.plum),1).part(box(X-6,G-19,13,4,C.gold),1).limb([X,G-28],[X,G-19],4,4,C.gold).limb([X-11,G-44],[X-5,G-33],2.4,2.4,C.gold).limb([X+11,G-44],[X+5,G-33],2.4,2.4,C.gold).blob([[X,G-39,9,10,C.gold]],1).part(box(X-10,G-50,21,5,C.gold),1);pineStar(S,X,G-38,0,4)}],
    picture:[50,40,(S,X,G)=>framed(S,X,G-34,34,24,3,C.gold)],
    clock:[34,40,(S,X,G)=>S.blob([[X,G-18,14,14,C.wood]],1).blob([[X,G-18,10.5,10.5,WHITE]]).limb([X,G-18],[X,G-25],2,2,MON_C.coal).limb([X,G-18],[X+5,G-16],2,2,MON_C.coal).part([[X,G-18,'#d8234a'],[X+1,G-18,'#d8234a']])],
    window:[60,48,(S,X,G,room)=>{framed(S,X,G-42,44,32,room,C.wood).part(box(X-1,G-39,2,32,C.wood)).part(box(X-22,G-24,44,2,C.wood)).part(box(X-25,G-5,50,4,C.snow),1)}],
    flag:[48,44,(S,X,G)=>{const o=[];for(let j=0;j<26;j++)for(let i=0;i<38;i++)if(i<38-Math.max(0,8-Math.abs(j-12.5)*.7))o.push([X-19+i,G-36+j,j%26<3||j>22?'#ffd25e':i<3?'#26386f':'#3b5596']);S.part(o,1);pineStar(S,X-2,G-23,0,8)}],
  };
  const KIT={box,framed,C,A,WHITE,PAPER,BOOKS}; // for the pieces in js/room/
  // a moving thing (HOME_MORE.frames) has several pictures; KIT.f says which one is being drawn
  const arts=new Map(),framesOf=k=>HOME_ADD.frames&&HOME_ADD.frames[k]||1,artOf=(k,room=0,f=0,dye=0)=>{const key=(k==='window'||HOME_ADD.sky&&HOME_ADD.sky[k]?k+room:k)+'.'+f+'.'+dye;if(!arts.has(key)){const[w,h,draw]=ART[k]||HOME_ADD.art[k]||ART.plant,S=pxSheet(w,h);KIT.f=f;const y=HomeCore.isHung(k)?1:h-3;draw(S,w>>1,y,room,KIT);arts.set(key,Object.assign(toCanvas(dye?HOME_ADD.dye(S.done(),dye):S.done()),{ax:w>>1,ay:y}))}return arts.get(key)};
  const FILL={
    wood:(x,y)=>y%12===0?'#6d4650':(x+(y/12|0)*17)%46===0?'#7a4f50':A.rand(x>>3,y,2)>.86?'#a9785f':'#9c6c58',
    sky:(x,y)=>x%16<8?(x%16===0?'#8fb0e6':'#5a7cc0'):x%16===8?'#486bb2':'#4a6db3',
    night:(x,y)=>{const a=x%26-13,b=y%22-11,o=(x/26|0)+(y/22|0);return o%2===0&&Math.abs(a)+Math.abs(b)<3?'#ffd25e':A.rand(x,y,4)>.993?'#8fa9dd':'#24305f'},
    rose:(x,y)=>(x%18<3)+(y%18<3)===2?'#ffd0c4':x%18<3||y%18<3?'#d97a74':'#b94e57',
    boards:(x,y,d)=>{const r=Math.floor(Math.sqrt(d)*2.6),n=(x+r*37)%52;return Math.floor(Math.sqrt(Math.max(0,d-1))*2.6)!==r?'#6b3d28':n===0?'#74442c':A.rand(x>>4,r,1)>.6?'#b0764a':'#a56c42'},
    tatami:(x,y,d)=>{const r=Math.floor(d/22),n=(x+r*38+400)%76;return d%22<2||n<2?'#3c5a3c':x%2?'#b9b56e':'#c6c27c'},
    tiles:(x,y,d)=>{const r=Math.floor(d/11),n=(Math.floor((x+400)/20)+r)%2;return d%11===0||(x+400)%20===0?'#6d94c8':n?'#bfe3f7':'#93c4e8'},
    plum:(x,y)=>A.rand(x,y,6)>.82?'#9c5e94':(x+y)%2?'#8a5084':'#814a7c'};
  for(const k in HOME_ADD.fill)FILL[k]=HOME_ADD.fill[k];
  for(const s of HOME_SLOTS)if(s.key==='wall'||s.key==='floor')for(const[k]of s.items)if(!FILL[k])FILL[k]=FILL[s.items[0][0]]; // an old file on a phone never leaves a hole
  const RUG={round:['#b93a3f','#fff3dc'],flake:['#3b5596','#ffffff'],star:['#57378f','#ffd25e'],fish:['#1f5a8a','#c2f0ff']};
  function rugAt(k,u,v){ // inside the circle, -1..1
    const r=Math.hypot(u,v),a=Math.atan2(v,u);if(HOME_ADD.rug[k])return r>1?null:HOME_ADD.rug[k](u,v,r,a);const[c,m]=RUG[k]||RUG.round;if(r>1)return null;if(r>.9)return m;
    if(k==='round')return r>.62&&r<.72||r<.28?m:c;if(k==='flake')return r<.78&&Math.abs(Math.sin(a*3))*r<.09||r<.5&&r>.4&&Math.abs(Math.sin(a*3))<.5?m:c;
    if(k==='star'){const q=Math.PI/5,e=Math.abs(((a+Math.PI/2+20*q)%(2*q)+2*q)%(2*q)-q)/q;return r<.3+.5*Math.pow(e,1.5)?m:c}const e=(u+.08)**2/.3+v*v/.14;return e<1&&!(Math.abs(u+.36)<.06&&Math.abs(v+.08)<.09)||u>.4&&u<.72&&Math.abs(v)<(u-.36)*.95?m:c;
  }
  let drawn=null;
  function shell(use,w,h,hz){ // wall, floor and rug as one picture
    const key=[use.wall,use.floor,use.rug,w,h,hz].join();if(drawn&&drawn.key===key)return drawn.c;const X=w>>1,ry=hz+(h-hz)*.66,rh=(h-hz)*.25,rw=Math.min(64,w*.36),rows=[];
    for(let y=0;y<h;y++)rows.push(Array.from({length:w},(_,i)=>{const x=i-X+480;if(y<hz-5){const c=FILL[use.wall](x,y);return y<3?C.wood[1]:c}if(y<hz)return y===hz-5?C.wood[3]:y===hz-1?C.wood[0]:C.wood[2];if(y===hz)return'#3a2320';return rugAt(use.rug,(i-X)/rw,(y-ry)/rh)||FILL[use.floor](x,y,y-hz)}));
    drawn={key,c:toCanvas(rows)};return drawn.c;
  }
  const thumb=(s,k)=>{const far=HOME_ADD.view&&HOME_ADD.view[k]?2:1;if(s==='wall'||s==='floor')return toCanvas(Array.from({length:34},(_,y)=>Array.from({length:44},(_,x)=>FILL[k]((x-22)*far+(far>1?480:502),y*far+3,y*far+3))));if(s==='rug')return toCanvas(Array.from({length:34},(_,y)=>Array.from({length:44},(_,x)=>rugAt(k,(x-21.5)/21,(y-16.5)/16))));
    if(s==='pet'){const c=el('canvas',''),p=HomeCore.shopPet(k),M=MONSTERS[k];if(p){const a=toCanvas(petPixels(p,'idle',0));c.width=a.width;c.height=a.height+4;c.getContext('2d').drawImage(a,0,2);return c}
      if(M&&M.w){const a=toCanvas(M.draw({}));c.width=118;c.height=104;c.getContext('2d').drawImage(a,59-M.x,102-M.g);return c}c.width=58;c.height=52;if(k!=='none')c.getContext('2d').drawImage(toCanvas(M.draw({})),-28,-16);return c}const a=artOf(k),c=el('canvas','');c.width=a.width;c.height=a.height;c.getContext('2d').drawImage(a,0,0);return c};

  // owner: {id,nick,home} when visiting, or null for your own room. home: {data:{own,use},save(),purse}
  function open(outer,{me,lang=0,live,owner=null,home,room=0,nickOf,tidy,leave}){
    const t=(k,v={})=>HOME_TEXT[k][lang].replace(/\{(\w)\}/g,(_,x)=>v[x]),play=n=>typeof Sound!=='undefined'&&Sound.play(n),cast=Square.cast,K=HomeCore,mine=!owner,host=mine?(live?live.id:'me'):String(owner.id);
    const view=el('canvas','sled-view'),g=view.getContext('2d'),tags=el('div','sq-tags'),toast=el('div','toast sq-toast'),gold=el('b',''),purse=mine?el('div','sq-count hm-gold',icon('gold'),gold):null,stage=el('div','sled-stage',view,tags,el('div','hm-name',mine?t('mine'):t('of',{n:nickOf(owner.nick)})),purse,button('exit sq-exit',t('exit'),quit),toast),low=el('div','hm-low'),root=el('div','sled hm',stage,low);outer.append(root);
    let running=true,S=2,vw=1,vh=1,hz=60,tick=0,last=performance.now(),slot=0,use=K.tidy(mine?home.data.use:owner.home),trying=null,sel=null,drag=null,boxes=[],marks=[],said=0,air=K.airOf(use);
    const kindOf=k=>K.slotOf(k).key,pets=()=>mine&&home.pets?home.pets():[];if(mine){home.data.pets=pets;if(home.winters)home.data.winters=home.winters}
    // things answer a tap: a little hop, a sound of their own (HOME_MORE.toy), and a note or a heart
    const TOY=HOME_ADD.toy||{},pokes=new Map(),poke=b=>{const pal=kindOf(b.k)==='pet',y=TOY[b.k]||(pal?'pop':'tick');pokes.set(b.k,tick);play(y);if(pal||/music|drum|bell/.test(y))marks.push([{x:b.x0+b.w/2,y:b.y0+b.h,top:Math.min(b.h,46)-4},pal?'heart':'note',tick])};
    // new things carry a tag until they have been tried or bought; it flashes the first time only (home.saw and home.see keep the list on this device)
    const NEW=new Set(Object.values(HOME_FRESH).flat().map(i=>i[0])),old=new Set(mine&&home.saw?home.saw():[]),seen=new Set(old),icons=new Map(),ICON={wall:'brick',floor:'boards',rug:'round',bed:'sofa',light:'lava',decor:'plant',art:'clock',pet:'snowball',hang:'starmobile',small:'teaset'};
    const say=x=>{toast.textContent=x;toast.classList.remove('in');void toast.offsetWidth;toast.classList.add('in')};
    const people=new Map(),add=(id,w,isMe)=>{const p={id,nick:w.nick,look:w.look,pics:new Map(),seed:String(id).charCodeAt(0)*7,x:0,y:0,u:isMe?0:20,v:.8,tu:0,tv:.8,face:1,go:null,rest:'',act:null,mine:isMe,tag:el('span','sq-tag'+(isMe?' mine':''),nickOf(w.nick))};p.top=52-heroPixels(p.look,{bare:true}).findIndex(r=>r.some(Boolean));tags.append(p.tag);people.set(id,p);return p};
    const self=add('me',me,true);self.u=self.tu=mine?-12:26;const num=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):a;
    // who else is in this room
    function look(id,k,v){
      if(!running||!live)return;const r=live.all().get(id),p=people.get(id),inside=r&&r.who&&r.in===host;
      if(!inside){if(p){p.tag.remove();people.delete(id)}}
      else if(!p){const q=add(id,tidy(r.who)),s=r.spot||[0,.8];q.u=q.tu=num(s[0],-84,84);q.v=q.tv=num(s[1],.5,.97);if(mine)say(t('came',{n:nickOf(q.nick)}))}
      else if(k==='spot'&&v){p.tu=num(v[0],-84,84);p.tv=num(v[1],.5,.97);p.act=null}
      else if(k==='act'&&v&&['wave','cheer'].includes(v.k)){p.act={k:v.k,at:tick};marks.push([p,v.k==='wave'?'heart':'note',tick])}
      if(k==='act'&&v&&v.k==='like'&&v.to===live.id&&mine){say(t('liked',{n:nickOf(tidy(r.who).nick)}));play('sparkle');if(people.get(id))marks.push([people.get(id),'heart',tick])}
      if(k==='home'&&id===host){use=K.tidy(v);air=K.airOf(use)}
    }
    const off=live?live.on(look):()=>{};
    function go(u,v){self.tu=Math.max(-84,Math.min(84,u));self.tv=Math.max(.5,Math.min(.97,v));self.act=null;if(live)live.set('spot',[Math.round(self.tu),Math.round(self.tv*100)/100])}
    function act(k){self.tu=self.u;self.tv=self.v;self.act={k,at:tick};marks.push([self,k==='wave'?'heart':'note',tick]);if(live)live.set('act',{k,to:null,n:'h'+ ++said+Date.now()%1e5})}
    function like(){self.act={k:'cheer',at:tick};marks.push([self,'heart',tick]);say(t('sent'));play('sparkle');if(live)live.set('act',{k:'like',to:host,n:'h'+ ++said+Date.now()%1e5})}
    // in your own room a thing can be picked up and carried anywhere; a tap anywhere else walks there
    const at_=e=>{const b=view.getBoundingClientRect();return[(e.clientX-b.left)/S,(e.clientY-b.top)/S]};
    const hitAt=(x,y)=>{for(let i=boxes.length-1;i>=0;i--){const b=boxes[i];if(x>=b.x0&&x<=b.x0+b.w&&y>=b.y0&&y<=b.y0+b.h)return b}return null};
    // where a thing's picture is: its feet (x,y), and the box round it
    const boxOf=([k,u,v,f])=>{const hung=K.isHung(k),x=(vw>>1)+u*wide(),y=hung?3:K.onWall(k)?v*hz:hz+v*(vh-hz),a=artOf(k,room);return{k,x,y,x0:f>0?x-a.ax:x-(a.width-a.ax),y0:y-a.ay,w:a.width,h:a.height}};
    // a small thing can stand on the furniture: under gives what is under it, and riders what stands on a piece (it comes along when the piece moves)
    const SOLID=['bed','light','decor'],under=(p,all=use.put)=>{let best=null;const x=(vw>>1)+p[1]*wide(),y=hz+p[2]*(vh-hz);for(const q of all){if(q[0]==='fairy'||!SOLID.includes(kindOf(q[0])))continue;const b=boxOf(q);if(x>b.x0+2&&x<b.x0+b.w-2&&y>b.y0+5&&y<=b.y+1&&(!best||q[2]>best[2]))best=q}return best};
    const riders=p=>SOLID.includes(kindOf(p[0]))?use.put.filter(q=>kindOf(q[0])==='small'&&under(q)===p).map(q=>[q,q[1]-p[1],q[2]-p[2]]):[];
    const put=(p,u,v,on=[])=>{const[lo,hi]=K.reach(p[0]),r=n=>Math.round(n*100)/100;p[1]=Math.round(Math.max(-96,Math.min(96,u)));p[2]=r(Math.max(lo,Math.min(hi,v)));for(const[q,a,b]of on){q[1]=Math.round(Math.max(-96,Math.min(96,p[1]+a)));q[2]=r(p[2]+b)}};
    const land=()=>{for(const p of use.put)if(kindOf(p[0])==='small'&&p[2]<.04&&!under(p))p[2]=.04}; // nothing under it any more: down to the floor
    function moveTo(d,x,y){put(d.p,(x-(vw>>1))/wide(),K.isHung(d.p[0])?0:K.onWall(d.p[0])?y/hz:(y-hz)/(vh-hz),d.on)}
    view.onpointerdown=e=>{const[x,y]=at_(e),any=trying?null:hitAt(x,y),hit=mine?any:null;if(any)poke(any);
      if(hit){const p=use.put.find(q=>q[0]===hit.k);if(p&&pals.has(hit.k)&&sel!==hit.k){const w=pals.get(hit.k);put(p,w.u,w.v)}if(sel!==hit.k){sel=hit.k;panel()}if(p&&hit.k!=='fairy'){drag={p,on:riders(p),dx:x-hit.x,dy:y-hit.y};view.setPointerCapture(e.pointerId)}return}
      if(sel){sel=null;panel()}go((x-vw/2)/wide(),(y-hz)/(vh-hz))};
    view.onpointermove=e=>{if(!drag)return;const[x,y]=at_(e);moveTo(drag,x-drag.dx,y-drag.dy)};
    view.onpointerup=view.onpointercancel=()=>{if(drag){drag=null;land();save()}};

    // four things at a time: each place has one or two pages, and the arrows go through them all
    // (twelve at a time on a big screen lying down, where the menu stands beside the room: css/square.css has the same rule)
    const SIDE=matchMedia('(min-width:900px) and (min-height:560px) and (min-aspect-ratio:5/4)');let PER=0,PAGES=[],at=0;
    function pages(){const n=SIDE.matches?12:4;if(n===PER)return false;const s=PAGES[at]?PAGES[at][0]:0;PER=n;PAGES=HOME_SLOTS.flatMap((q,i)=>Array.from({length:Math.ceil(itemsOf(q).length/n)},(_,p)=>[i,p]));at=PAGES.findIndex(p=>p[0]===s);world=null;return true}
    // your own pets come first among the friends. And the ten worlds have a shelf of their own: world is [which, page] while it is open
    const petName=k=>{const u=typeof UNLOCKS!=='undefined'&&UNLOCKS.find(u=>u.part==='pet'&&u.key===k);return u?u.name:[k,k]},itemsOf=q=>q.key==='pet'?[q.items[0],...pets().map(k=>['p-'+k,petName(k)]),...q.items.slice(1)]:q.items;
    const WORLD=Object.keys(HOME_WORLDS),thingsOf=w=>Object.values(HOME_WORLDS[WORLD[w]]),worldName=w=>{const x=typeof WORLDS!=='undefined'&&WORLDS.find(q=>q.key===w);return x?x.name[lang]:w};let world=null;
    const leaf=d=>{const n=Math.ceil(9/PER),i=(world[0]*n+world[1]+d+WORLD.length*n)%(WORLD.length*n);world=[Math.floor(i/n),i%n]},shelf=new Map(),shelfPic=k=>{if(!shelf.has(k))shelf.set(k,thumb(kindOf(k),k));return shelf.get(k)};
    const turn=d=>{at=(at+d+PAGES.length)%PAGES.length;slot=PAGES[at][0]};
    const nameOf=k=>{if(K.shopPet(k))return petName(K.shopPet(k))[lang];const s=K.slotOf(k);return s?s.items.find(i=>i[0]===k)[1][lang]:k};
    // a thing comes into the room where things of its kind stood before, a little to the side if something is already there
    function place(k){if(use.put.some(p=>p[0]===k))return true;if(use.put.length>=K.MAX_PUT){say(t('full'));play('wrong');return false}
      const q=kindOf(k),[u,v]=K.SPOT[q],wideOnes=q==='hang'||q==='art',[gap,by]=wideOnes?[34,42]:[12,16];let d=0;while(d<90&&use.put.some(p=>(!wideOnes||kindOf(p[0])===q)&&Math.abs(p[1]-(u+d))<gap&&Math.abs(p[2]-v)<.08))d=d>0?-d:-d+by;
      use.put.push([k,Math.max(-96,Math.min(96,u+d)),v,1]);sel=k;return true}
    let tall=0;const keep=()=>{low.style.minHeight=tall&&mine?tall+'px':''};
    function panel(){low.style.minHeight='';drawPanel();if(!mine||SIDE.matches)return;if(!sel&&!trying)tall=low.offsetHeight;keep()}
    function drawPanel(){
      const acts=[['wave','hand'],['cheer','note']].map(([k,i])=>button('skill sq-act',[icon(i),el('span','',t(k))],()=>act(k))),WNEW=()=>WORLD.some((_,w)=>thingsOf(w).some(i=>NEW.has(i[0])&&!seen.has(i[0])&&!K.has(home.data,i[0])));
      if(!mine)return low.replaceChildren(button('main hm-like',t('like'),like),el('div','sq-acts hm-acts',acts));
      gold.textContent=home.purse.gold().toLocaleString();
      // a thing in the room is chosen: move it, turn it round, or put it away
      if(sel&&use.put.some(p=>p[0]===sel)){const P=()=>use.put.find(q=>q[0]===sel)||[],wall=K.onWall(sel),hung=K.isHung(sel),pal=kindOf(sel)==='pet',nudge=(du,dv)=>()=>{const p=P();put(p,p[1]+du,p[2]+dv,riders(p));if(kindOf(p[0])!=='small')land();save()};
        const mv=(x,l,f)=>{const b=button('plain sq-step hm-nudge'+(hung?' hm-wide':''),x,f);b.setAttribute('aria-label',t(l));return b};
        return low.replaceChildren(el('div','hm-row hm-sel',el('b','sq-word',nameOf(sel)),el('small','hm-tip',t('drag'))),
          el('div','hm-move',...[mv('‹','moveL',nudge(-6,0)),!hung&&mv('˄','moveU',nudge(0,-.04)),!hung&&mv('˅','moveD',nudge(0,.04)),mv('›','moveR',nudge(6,0))].filter(Boolean),
            wall||hung?false:button('plain hm-flip',t('flip'),()=>{const p=P();p[3]=-p[3];save();play('tick')}),button('plain hm-away'+(wall||hung?' hm-wide':''),t('away'),()=>{use.put=use.put.filter(q=>q[0]!==sel);sel=null;land();save();play('tick');panel()})),
          el('div','hm-acts hm-end'+(pal?' one':''),!pal&&HOME_ADD.dyes&&button('plain hm-dye',[Object.assign(el('i',''),{style:'background:'+HOME_ADD.dyes[P()[4]||0].c}),el('span','',t('dye'))],()=>{const p=P(),n=((p[4]||0)+1)%(K.DYE+1);p.length=4;if(n)p.push(n);save();play('tick');panel()}),
            button('main hm-done',t('done'),()=>{sel=null;panel()})))}
      sel=null;
      const s=HOME_SLOTS[slot],step=d=>()=>{trying=null;if(world)leaf(d);else turn(d);panel()},h=home.data,c=trying?K.price(trying):0,pg=world?world[1]:PAGES[at][1],list=world?thingsOf(world[0]):itemsOf(s),worldsNew=WNEW();
      const arrow=(d,x,l)=>{const b=button('plain sq-step',x,step(d));b.setAttribute('aria-label',l[lang]);return b};
      const page=list.slice(pg*PER,pg*PER+PER),isNew=k=>NEW.has(k)&&!seen.has(k)&&!K.has(h,k),untried=i=>NEW.has(i[0])&&!K.has(h,i[0])&&!seen.has('tried '+i[0]),newTag=still=>el('b','newtag'+(still?' still':''),t('fresh')),
        later=(world?WORLD.flatMap((_,w)=>thingsOf(w)).filter(i=>!page.includes(i)):list.slice(pg*PER+PER)).filter(untried);for(const[k]of page)if(NEW.has(k))seen.add(k);if(home.see)home.see([...seen]);
      const tabs=HOME_SLOTS.map((q,i)=>{if(!icons.has(q.key))icons.set(q.key,thumb(q.key,ICON[q.key]));const b=button('hm-tab'+(i===slot&&!world?' on':''),[icons.get(q.key)],()=>{trying=null;world=null;at=PAGES.findIndex(p=>p[0]===i);slot=i;panel()});b.setAttribute('aria-label',q.name[lang]);b.setAttribute('aria-pressed',i===slot&&!world);if(q.items.some(j=>isNew(j[0])))b.append(el('i','newdot'));return b});
      const tiles=page.map(([k,name])=>{const q=kindOf(k),surf=K.SURF.includes(q),has=K.has(h,k),inRoom=surf?use[q]===k:use.put.some(p=>p[0]===k),on=trying===k||!trying&&inRoom,
        b=button('hm-item'+(on?' on':'')+(has?'':' sale'),[shelfPic(k),el('span','',has?name[lang]:K.need(h,k)?[icon('lock'),t('winter',{n:K.need(h,k)})]:[icon('gold'),K.price(k).toLocaleString()])],()=>pick(k));b.setAttribute('aria-label',name[lang]+(inRoom?' ('+t('placed')+')':''));if(untried([k]))b.append(newTag(old.has(k)));return b});
      const next=arrow(1,'›',['Next','次へ']);if(later.length)next.append(newTag(later.every(i=>old.has(i[0])))); // there are more new ones further on
      low.replaceChildren(el('div','hm-tabs',tabs),el('div','hm-row',arrow(-1,'‹',['Previous','前へ']),world?el('b','sq-word hm-world',worldName(WORLD[world[0]]),el('small','',t('own',{n:list.filter(i=>K.has(h,i[0])).length,m:list.length}))):el('b','sq-word',s.name[lang]+(list.length>PER?' '+(pg+1)+'/'+Math.ceil(list.length/PER):'')),next),el('div','hm-items',tiles),trying&&K.need(h,trying)?el('div','hm-acts',Object.assign(button('main hm-buy poor',[icon('lock'),el('span','',t(K.need(h,trying)>1?'opens':'opens1',{n:K.need(h,trying)}))],()=>{say(t('winters',{n:h.winters()}));play('wrong')}))):trying?el('div','hm-acts',button('main hm-buy'+(home.purse.gold()<c?' poor':''),t('buy',{n:c.toLocaleString()}),buy)):el('div','sq-acts hm-acts three',acts,worldsBtn()));
      function worldsBtn(){const b=button('skill sq-act'+(world?' on':''),[icon('star'),el('span','',t('worlds'))],()=>{trying=null;world=world?null:[airWorld(),0];panel();if(world)say(t('hint',{n:K.AIR}))});b.setAttribute('aria-pressed',!!world);if(worldsNew&&!world)b.append(el('i','newdot'));return b}
    }
    const airWorld=()=>Math.max(0,WORLD.indexOf(air));
    // a tap on a thing you have puts it in the room (or picks it out, if it is there); on one for sale, tries it; only the red button spends gold
    function pick(k){const q=kindOf(k);if(NEW.has(k)){seen.add('tried '+k);if(home.see)home.see([...seen])}
      if(!K.has(home.data,k)){trying=trying===k?null:k;play('tick');return panel()}
      trying=null;if(K.SURF.includes(q)){use[q]=k;save()}else if(k==='none'){}else if(use.put.some(p=>p[0]===k))sel=k;else if(place(k))save();play('tick');panel()}
    function buy(){if(!trying)return;const k=trying;if(!K.buy(home.data,k,home.purse)){say(t('poor'));return play('wrong')}
      trying=null;const q=kindOf(k),was=air;if(K.SURF.includes(q))use[q]=k;else place(k);save();play('buy');if(air===was)say(t('got'));self.act={k:'cheer',at:tick};panel()}
    function save(){use=K.tidy(use);if(sel&&!use.put.some(p=>p[0]===sel))sel=null;home.data.use=JSON.parse(JSON.stringify(use));home.save();if(live)live.set('home',home.data.use);
      const a=K.airOf(use);if(a&&a!==air){say(t('air',{w:worldName(a)}));play('gear')}air=a}

    let was=0;
    function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;if(was&&w!==was){tall=0;if(low.firstChild)panel()}was=w; // turned round: the menu is measured again
      S=Math.max(1,Math.round(Math.min(w/190,h/165)));if(S>2&&w/S<240&&w/(S-1)<290)S--;vw=Math.ceil(w/S);vh=Math.ceil(h/S);view.width=vw;view.height=vh;view.style.width=vw*S+'px';view.style.height=vh*S+'px';hz=Math.round(vh*.46);if(pages()&&low.firstChild)panel()}
    const watch=new ResizeObserver(fit);watch.observe(stage);fit();
    // how far a friend's picture reaches to the left, to the right and up from where it stands, so a great one is never cut off by the side of the room
    const reaches=new Map(),reachOf=(k,c,M)=>{if(!reaches.has(k)){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,ax=M.x||MON_X,ay=M.g||MON_G;let a=0,b=0,t=0,p=99,q=-99;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]){a=Math.max(a,ax-x);b=Math.max(b,x+1-ax);t=Math.max(t,ay-y);if(y>=ay-7){p=Math.min(p,x-ax);q=Math.max(q,x+1-ax)}}if(p>q){p=-20;q=20}reaches.set(k,[a,b,t,p,q])}return reaches.get(k)};
    const wide=()=>Math.min(1,vw/194); // on a narrow phone everything stands a little closer together
    const px=Math.round,MARK={heart:['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],note:['..XXXX','..X..X','..X..X','XXX.XX','XXX.XX']};
    // pets walk a few steps, stop, look round, and walk on; the one that is picked out stays where it is put
    const pals=new Map(),stroll=(p,dt,F)=>{let w=pals.get(p[0]);if(!w)pals.set(p[0],w={u:p[1],v:p[2],tu:p[1],tv:p[2],f:p[3],next:tick+40+Math.random()*80,go:false});
      if(sel===p[0]||trying===p[0]){w.u=w.tu=p[1];w.v=w.tv=p[2];w.f=p[3];w.go=false;w.next=tick+60;return w}
      if(tick>w.next){w.tu=Math.max(-92,Math.min(92,p[1]+(Math.random()-.5)*64));w.tv=Math.max(.12,Math.min(.95,p[2]+(Math.random()-.5)*.24));w.next=tick+90+Math.random()*150}
      const dx=w.tu-w.u,dy=(w.tv-w.v)*F,d=Math.hypot(dx,dy);w.go=d>1;if(w.go){const s=Math.min(1,34*dt/d);w.u+=dx*s;w.v+=dy*s/F;if(Math.abs(dx)>1)w.f=dx<0?-1:1}return w};
    function draw(dt){
      const X=vw>>1,F=vh-hz,W=wide(),now={...use,put:use.put.slice()};
      if(trying){const q=kindOf(trying);if(K.SURF.includes(q))now[q]=trying;else if(q!=='pet'||trying!=='none')now.put.push([trying,...K.SPOT[q],1])} // a thing for sale, tried where its kind stands
      g.imageSmoothingEnabled=false;g.drawImage(shell(now,vw,vh,hz),0,0);
      const shade=(x,y,w)=>{w=px(w);g.fillStyle='rgba(30,16,40,.28)';g.fillRect(px(x-w/2),px(y)-1,w,3);if(w>50)g.fillRect(px(x-w/2)+4,px(y)-2,w-8,5)}; // a great one's shadow is rounder
      // one thing, facing its way; its box is kept so a tap can find it
      const thing=([k,u,v,f,dye],on)=>{const hung=K.isHung(k),wall=K.onWall(k)||hung,n=pokes.has(k)?tick-pokes.get(k):99,x=X+u*W+(wall&&n<10?[0,1,1,0,-1,-1,0,1,0,-1][n]:0),y=hung?3:wall?v*hz:hz+v*F,up=!wall&&n<10?px(Math.abs(Math.sin(n*Math.PI/5))*(n<5?5:2)):0,kind=kindOf(k),pet=K.shopPet(k);
        if(k==='fairy'){boxes.push({k,x,y,x0:0,y0:0,w:vw,h:24});return}
        if(pet){const w=pals.get(k),c=cast.pet(pet,n<20?'cheer':w&&w.go?'hop':'idle',n<20?n:tick);shade(x,y,18);g.save();g.translate(px(x),px(y));g.scale(w?w.f:f,1);g.drawImage(c,-14,-23);g.restore();boxes.push({k,x,y,x0:x-14,y0:y-24,w:28,h:26});return}
        if(kind==='pet'){const c=cast.mon(k,'idle',tick),M=MONSTERS[k],big=!!M.w,[ra,rb,rt,p,q]=reachOf(k,c,M),l=f<0?rb:ra,r=f<0?ra:rb,sx=l+r>vw-4?x:Math.max(l+2,Math.min(vw-r-2,x));shade(big?sx+f*(p+q)/2:x,y,big?(q-p)*1.06:34);g.save();g.translate(px(big?sx:x),px(y)-up);g.scale(f,1);g.drawImage(c,-(M.x||MON_X),-(M.g||MON_G));g.restore();boxes.push(big?{k,x,y,x0:sx-l,y0:y-rt,w:l+r,h:rt+2}:{k,x,y,x0:x-22,y0:y-44,w:44,h:46});return}
        const a=artOf(k,room,Math.floor(tick/(HOME_ADD.pace&&HOME_ADD.pace[k]||4))%framesOf(k),dye);if(!wall&&!on)shade(x,y,Math.round(a.width*.62));g.save();g.translate(px(x),px(y)-up);g.scale(f,1);g.drawImage(a,-a.ax,-a.ay);g.restore();
        boxes.push({k,x,y,x0:f>0?x-a.ax:x-(a.width-a.ax),y0:y-a.ay,w:a.width,h:a.height});
        const G=HOME_ADD.glow&&HOME_ADD.glow[k]||(kind==='light'?{c:'#ffe6a6',y:30,r:34}:null);
        if(G){for(const[r,q]of[[1,.07],[.7,.08],[.41,.1]]){g.globalAlpha=q+(tick%9<2?.01:0);g.fillStyle=Array.isArray(G.c)?G.c[(tick>>4)%G.c.length]:G.c;g.beginPath();g.arc(x,y-G.y,G.r*r,0,7);g.fill()}g.globalAlpha=1}};
      boxes=[];
      for(const p of now.put)if(K.onWall(p[0]))thing(p); // on the wall, behind everything
      if(now.put.some(p=>p[0]==='fairy'))for(let x=-11;x<vw+10;x+=7){const u=(x/60%1+1)%1,y=8+Math.sin(u*Math.PI)*9,c=['#ff7f9c','#ffe27a','#7fdcff','#9adf95'][((x+11)/7)%4],on=(tick>>3)%4!==((x+11)/7)%4;g.fillStyle='#26386f';g.fillRect(x,px(y),7,1);g.fillStyle=on?c:'#5a6690';g.fillRect(x+2,px(y)+1,3,4);if(on){g.globalAlpha=.25;g.fillStyle=c;g.fillRect(x,px(y)-1,7,8);g.globalAlpha=1}}
      // a shop pet strolls about near its place; a small thing is drawn right after what it stands on; ceiling things hang in the middle of the room
      const L=now.put.filter(p=>!K.onWall(p[0])).map(p=>{const k=p[0];if(K.isHung(k))return[.3*F,()=>thing(p)];
        if(K.shopPet(k)){const w=stroll(p,dt,F);return[w.v*F,()=>thing([k,w.u,w.v,p[3]])]}
        if(kindOf(k)==='small'){const b=under(p,now.put);if(b)return[b[2]*F+.2,()=>thing(p,1)];if(p[2]<.04)return[.04*F,()=>thing([k,p[1],.04,...p.slice(3)])]}
        return[p[2]*F,()=>thing(p)]});
      for(const p of people.values()){
        const dx=p.tu-p.u,dy=(p.tv-p.v)*F,d=Math.hypot(dx,dy),s=62*dt;if(d>1){const k=Math.min(1,s/d);p.u+=dx*k;p.v+=dy*k/F;p.go=(p.go||0)+s;if(Math.abs(dx)>1)p.face=dx<0?-1:1}else p.go=null;p.x=X+p.u*W;p.y=hz+p.v*F;
        L.push([p.v*F,()=>{const[c]=cast.frame({...p,x:0,y:0},tick);shade(p.x,p.y,24);g.save();g.translate(px(p.x),px(p.y));g.scale(p.face,1);g.drawImage(c,p.face<0?-34:-33,-52);g.restore();Lobby.tagAt(p,px(p.x)*S,px(p.y-p.top-3)*S,vw*S)}]);
      }
      L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]();
      if(air&&HOME_ADD.air)HOME_ADD.air(g,air,tick,vw,vh,hz);
      if(sel){const b=boxes.find(q=>q.k===sel);if(b&&(tick>>2)%4){g.fillStyle='#ffd43f';for(let i=0;i<b.w;i+=4){g.fillRect(px(b.x0+i),px(b.y0)-1,2,1);g.fillRect(px(b.x0+i),px(b.y0+b.h)+1,2,1)}for(let j=0;j<b.h;j+=4){g.fillRect(px(b.x0)-1,px(b.y0+j),1,2);g.fillRect(px(b.x0+b.w)+1,px(b.y0+j),1,2)}}}
      marks=marks.filter(([p,k,a])=>{const n=tick-a;if(n>26)return false;MARK[k].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='X'){g.fillStyle='#0c1335';g.fillRect(px(p.x)-5+i,px(p.y-p.top-14-Math.min(8,n*.6))+j,3,2)}}));MARK[k].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='X'){g.fillStyle=k==='heart'?'#ff7f9c':'#ffd43f';g.fillRect(px(p.x)-4+i,px(p.y-p.top-14-Math.min(8,n*.6))+j,1,1)}}));return true});
    }
    function loop(at){if(!running)return;if(!root.isConnected)return quit();requestAnimationFrame(loop);const dt=Math.min(.1,(at-last)/1000);if(dt<.015)return;last=at;tick=Math.floor(at/50);draw(dt)}
    function quit(){if(!running)return;running=false;watch.disconnect();off();root.remove();if(live){live.set('in',null);live.set('spot',null)}leave()}
    if(live){live.set('spot',[self.u,self.v]);live.set('in',host);for(const id of live.all().keys())look(id)}
    pages();panel();requestAnimationFrame(loop);
    return{peek:()=>({slot,use:JSON.parse(JSON.stringify(use)),sel,boxes:boxes.map(b=>({k:b.k,x:b.x0,y:b.y0,w:b.w,h:b.h,S})),trying,air,world:world&&WORLD[world[0]],own:mine?home.data.own.slice():null,here:[...people.values()].map(p=>nickOf(p.nick))}),go,act,like,step:d=>{turn(d);trying=null;panel()},pick,buy,quit};
  }
  return{open,thumb,pic:artOf,shell,frames:framesOf}; // the last three are for tools/room-sheet.js
})();
if(typeof module!=='undefined')module.exports={HomeCore,HOME_SLOTS,HOME_WORLDS};
