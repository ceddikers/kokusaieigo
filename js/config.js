// The web app link from the Google Sheet (see sheet/SETUP.md). Empty = results stay on the device.
const SHEET_LINK='https://script.google.com/macros/s/AKfycbx7vmaFE4PGFEh5qJPVbhI5YlshWpaVglnU7uE06JhIFA7BdNCf5-wZUhMv2b1u0k0Y7Q/exec';
// Testing on this computer does not write to the real Sheet unless the address has ?send=1. ?sheet=test uses the pretend one in tools/serve.js.
const SHEET_URL=!/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)||/[?&]send=1/.test(location.search)?SHEET_LINK:/[?&]sheet=test/.test(location.search)?'/sheet':'';

// The class boss (js/raid.js) is made but not open yet: nothing in the game shows or mentions it. To open it: true here, once the
// Sheet runs version 23 or later of sheet/Code.gs, which keeps the damage in its own tab (it starts empty, so there is nothing to reset). On this computer ?boss=1 in the address shows it for testing.
const CLASS_BOSS=false||SHEET_URL!==SHEET_LINK&&/[?&]boss=1/.test(location.search);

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
