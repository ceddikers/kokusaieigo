// Eigo Tango: receives quiz results from the page and keeps the Daily and Summary tabs.
// Set-up steps are in SETUP.md. Run setup() once, then deploy as a web app.
var ZONE = 'Asia/Tokyo';
var OPTIONAL = '2027-01-01';
var HEAD = ['Student', 'Date', 'Hour', 'Score', 'Status', 'Started', 'Finished', 'Note',
  'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Received', 'Attempt'];
var ID_COL = 20;

function quizDays() {
  var out = [];
  for (var t = Date.UTC(2026, 11, 25); t <= Date.UTC(2027, 0, 7); t += 864e5) out.push(new Date(t).toISOString().slice(0, 10));
  return out;
}
function students() {
  var out = [];
  [1100, 1200, 1300].forEach(function (c) { for (var i = 1; i <= 40; i++) out.push(c + i); });
  return out;
}

// Safe to run again: it never clears results.
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(ZONE);
  var d = ss.getSheetByName('Daily') || ss.insertSheet('Daily');
  d.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  d.getRange('B:B').setNumberFormat('@');
  d.setFrozenRows(1);

  var s = ss.getSheetByName('Summary') || ss.insertSheet('Summary');
  var days = quizDays(), nums = students();
  s.getRange(1, 1, 2, days.length + 1).setValues([
    [''].concat(days.map(function (x) { return x === OPTIONAL ? 'optional' : ''; })),
    ['Student'].concat(days.map(function (x) { var p = x.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }))
  ]).setFontWeight('bold');
  s.getRange(2, 2, 1, days.length).setNumberFormat('m/d');
  s.getRange(3, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
  s.setFrozenRows(2);
  s.setFrozenColumns(1);
  var grid = s.getRange(3, 2, nums.length, days.length);
  s.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(B3="",B$2<TODAY(),B$1<>"optional")').setBackground('#f4c7c3').setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=B3="started"').setBackground('#fce8b2').setRanges([grid]).build()
  ]);
}

function doGet() { return reply({ ok: true, app: 'eigo-tango', version: 2 }); }

function doPost(e) {
  var m;
  try { m = JSON.parse(e.postData.contents); } catch (x) { return reply({ ok: false, error: 'not readable' }); }
  if (!m || !valid(m)) return reply({ ok: false, error: 'not valid' });
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return reply({ ok: false, retry: true });
  try { return reply(m.act === 'start' ? start(m) : finish(m)); }
  finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}

function valid(m) {
  if (m.act !== 'start' && m.act !== 'finish') return false;
  if (!/^1[123](0[1-9]|[123]\d|40)$/.test(String(m.num))) return false;
  if (quizDays().indexOf(m.date) < 0) return false;
  if (!/^[\w-]{10,60}$/.test(String(m.id))) return false;
  if (!(m.hour >= 0 && m.hour <= 23)) return false;
  return m.act === 'start' || (Array.isArray(m.items) && m.items.length === 10);
}

// Finds this attempt's row, and whether the student has another attempt that day.
function look(m) {
  var d = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily');
  var rows = d.getLastRow() > 1 ? d.getRange(2, 1, d.getLastRow() - 1, ID_COL).getValues() : [];
  var out = { sheet: d, row: 0, other: false };
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][ID_COL - 1] === m.id) { out.row = i + 2; out.note = rows[i][7]; out.status = rows[i][4]; }
    else if (String(rows[i][0]) === String(m.num) && day(rows[i][1]) === m.date) out.other = true;
  }
  return out;
}

function start(m) {
  var f = look(m);
  if (f.row) return { ok: true };
  if (f.other && !m.late) return { ok: true, taken: true };
  var note = f.other ? 'SECOND TRY (started offline)' : m.late ? 'started offline' : '';
  f.sheet.appendRow([+m.num, m.date, +m.hour, '', 'started', when(m.at), '', note, '', '', '', '', '', '', '', '', '', '', when(), m.id]);
  if (!f.other) mark(m, 'started');
  return { ok: true };
}

function finish(m) {
  var f = look(m);
  if (f.status === 'finished') return { ok: true };
  var score = m.items.filter(function (q) { return q.ok === true; }).length;
  var note = f.row ? f.note : f.other ? 'SECOND TRY' : '';
  var row = [+m.num, m.date, +m.hour, score, 'finished', when(m.started), when(m.at), note]
    .concat(m.items.map(function (q) { return text(q.ok === true ? q.w + ' ○' : q.w + ' × (' + (q.a || '-') + ')'); }), [when(), m.id]);
  if (f.row) f.sheet.getRange(f.row, 1, 1, row.length).setValues([row]); else f.sheet.appendRow(row);
  if (String(note).indexOf('SECOND TRY') < 0) mark(m, score);
  return { ok: true };
}

function mark(m, value) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary');
  s.getRange(students().indexOf(+m.num) + 3, quizDays().indexOf(m.date) + 2).setValue(value);
}
// Sheets turns date text into real dates, so both kinds are compared as text.
function day(v) { return Object.prototype.toString.call(v) === '[object Date]' ? Utilities.formatDate(v, ZONE, 'yyyy-MM-dd') : String(v); }
// What a student typed is never allowed to become a formula.
function text(s) { s = String(s).slice(0, 80); return /^[=+\-@']/.test(s) ? "'" + s : s; }
function when(iso) {
  var d = iso ? new Date(iso) : new Date();
  return isNaN(d.getTime()) ? '' : Utilities.formatDate(d, ZONE, 'yyyy-MM-dd HH:mm:ss');
}
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
