// The web app link from the Google Sheet (see sheet/SETUP.md). Empty = results stay on the device.
const SHEET_LINK='https://script.google.com/macros/s/AKfycbx7vmaFE4PGFEh5qJPVbhI5YlshWpaVglnU7uE06JhIFA7BdNCf5-wZUhMv2b1u0k0Y7Q/exec';
// Testing on this computer does not write to the real Sheet unless the address has ?send=1. ?sheet=test uses the pretend one in tools/serve.js.
const SHEET_URL=!/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)||/[?&]send=1/.test(location.search)?SHEET_LINK:/[?&]sheet=test/.test(location.search)?'/sheet':'';

// The class boss (js/raid.js) opens by itself as Christmas Day begins in Japan (Friday 12/25, 0:00) and ends as Monday 12/28 does (24:00). Before it the
// home screen has a locked button that counts down; after it the class's result stays. To move it, change the two dates here, and the days in the
// words raidWhen (js/i18n.js) and in the guides (js/tour.js). On this computer ?boss=1 opens it now, ?opens=20 in 20 seconds, and ?ends=20 ends it in 20.
const[RAID_OPENS,RAID_ENDS]=(()=>{const from=Date.parse('2026-12-25T00:00:00+09:00'),to=Date.parse('2026-12-29T00:00:00+09:00'),q=new URLSearchParams(location.search),at=k=>Date.now()+1e3*q.get(k);if(SHEET_URL===SHEET_LINK)return[from,to];
  return[q.get('boss')==='1'?0:q.has('opens')?at('opens'):from,q.has('ends')?at('ends'):Math.max(to,Date.now()+3*864e5)]})(),raidOpen=()=>Date.now()>=RAID_OPENS,raidOver=()=>Date.now()>=RAID_ENDS;

// The free Firebase project for the village square (students seeing each other live). These are not passwords: every site
// that uses Firebase shows them. What may be read and written is decided by the rules in sheet/firebase-rules.json.
const FIREBASE={
  apiKey:'AIzaSyCLo2VVlr_ULN_W91M7SIfN0cIr66yGu8o',
  authDomain:'eigo-tango-2de69.firebaseapp.com',
  databaseURL:'https://eigo-tango-2de69-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId:'eigo-tango-2de69',
  storageBucket:'eigo-tango-2de69.firebasestorage.app',
  messagingSenderId:'808706355235',
  appId:'1:808706355235:web:87ede8198c508b174dc196'
};
