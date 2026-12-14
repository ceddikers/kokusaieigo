// The web app link from the Google Sheet (see sheet/SETUP.md). Empty = results stay on the device.
const SHEET_LINK='https://script.google.com/macros/s/AKfycbx7vmaFE4PGFEh5qJPVbhI5YlshWpaVglnU7uE06JhIFA7BdNCf5-wZUhMv2b1u0k0Y7Q/exec';
// Testing on this computer does not write to the real Sheet unless the address has ?send=1. ?sheet=test uses the pretend one in tools/serve.js.
const SHEET_URL=!/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)||/[?&]send=1/.test(location.search)?SHEET_LINK:/[?&]sheet=test/.test(location.search)?'/sheet':'';
