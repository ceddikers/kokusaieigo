// Eigo Tango: receives quiz results from the page and keeps the Daily and Summary tabs.
// It also keeps each student's practice (Progress tab), for the leaderboard and for changing devices.
// Set-up steps are in SETUP.md. Run setup() once, then deploy as a web app.
var ZONE = 'Asia/Tokyo';
// A quiz may not be taken before its day: the date comes from the student's phone, so it is checked against Japan's date.
// EARLY_HOURS of leeway are for a student on holiday somewhere ahead of Japan (New Zealand is 4 hours ahead in winter).
var EARLY_HOURS = 5;
function japanDate(hours) { return Utilities.formatDate(new Date(Date.now() + (hours || 0) * 36e5), ZONE, 'yyyy-MM-dd'); }
function early(m) { return !apart(m.num) && String(m.date) > japanDate(EARLY_HOURS); }
// A make-up: a missed day's quiz taken on a later day. Marked 'make-up' in Daily, and shown in yellow in Summary and Daily.
function makeup(m) { return m.makeup === true && String(m.date) < japanDate(0); }
var HEAD = ['Student', 'Date', 'Hour', 'Score', 'Status', 'Started', 'Finished', 'Note',
  'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12', 'Q13', 'Q14', 'Q15', 'Received', 'Attempt'];
var ID_COL = 25, QUESTIONS = 15;
// One row per student. Save is the game's own data: leave it alone. The rest is for reading.
var PROGRESS = ['Student', 'Words mastered', 'Stage', 'Level', 'Questions answered', 'Right answers', 'Last played', 'Look', 'Rev', 'Save'];
// Column K of the Progress tab: each student's PIN, made when they register. Clear a cell to let that number register again.
var PIN_COL = 11, TRIES = 5, LOCK_SECONDS = 600;

// The teachers' numbers. Their quizzes go to their own Teachers tab, never to Daily or Summary.
// A number with no name yet ('') is kept for a teacher still to come and is refused: write the name to open it
// (and the same in js/quiz-core.js, TEACHERS).
var TEACHER_NAMES = { '0001': 'Bill', '0002': 'Ando', '0003': 'Ikemoto', '0004': 'Fong', '0005': 'Iwasaki', '0006': 'Jonathan', '0007': 'Fukui', '0008': '' };
// Teachers' rows are at the bottom of Progress, written as text so they keep their zeros,
// and never show on the leaderboard. Delete those rows when the game is over.
function isTest(n) { return /^000\d$/.test(String(n)) && !!TEACHER_NAMES[String(n)]; }
// 1141, 1241 and 1341 are test students: they play exactly like students, but their quizzes go to the Teachers tab
// marked 'test student', and they never show in Summary or on the leaderboard. No real student has these numbers.
function isTry(n) { return /^1[123]41$/.test(String(n)); }
function apart(n) { return isTest(n) || isTry(n); }
// Second-years (2101-2140, 2201-2240, 2301-2340) play practice only: no daily quiz, so they are never in Daily or Summary.
// Their saves and PINs are in their own tab, SECOND_TAB; their leaderboard only shows second-years.
var SECOND_TAB = '2年生 Progress';
function isSecond(n) { return /^2[123](0[1-9]|[123]\d|40)$/.test(String(n)); }
// Students who moved to another school (12/15). Their numbers are refused; their Summary rows stay, so nothing shifts.
var GONE = ['1225', '1331', '1337'];
function gone(n) { return GONE.indexOf(String(n)) >= 0; }
function numCell(n) { return isTest(n) ? String(n) : +n; }
// The row for this number; a teacher's or test student's row is made the first time it is needed.
function rowFor(s, num) {
  var r = rowOf(s, num);
  if (r || !apart(num)) return r;
  r = s.getLastRow() + 1;
  if (isTest(num)) s.getRange(r, 1).setNumberFormat('@').setValue(String(num)); else s.getRange(r, 1).setValue(+num);
  return r;
}
// A new row in the Daily tab, with a test number kept as text.
function addRow(s, row, num) {
  s.appendRow(row);
  if (isTest(num)) s.getRange(s.getLastRow(), 1).setNumberFormat('@').setValue(String(num));
}

function quizDays() {
  var out = [];
  for (var t = Date.UTC(2026, 11, 22); t <= Date.UTC(2027, 0, 10); t += 864e5) out.push(new Date(t).toISOString().slice(0, 10));
  return out;
}
function students() {
  var out = [];
  [1100, 1200, 1300].forEach(function (c) { for (var i = 1; i <= 40; i++) out.push(c + i); });
  return out;
}
function seconds() {
  var out = [];
  [2100, 2200, 2300].forEach(function (c) { for (var i = 1; i <= 40; i++) out.push(c + i); });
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
    ['Average'].concat(days.map(function () { return ''; })),
    ['Student'].concat(days.map(function (x) { var p = x.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }))
  ]).setFontWeight('bold');
  s.getRange(2, 2, 1, days.length).setNumberFormat('m/d');
  // the numbers only go in once: after that the tab may have been sorted, and writing them again would put scores beside the wrong student
  if (s.getLastRow() < 3 || s.getRange(3, 1).getValues()[0][0] === '') s.getRange(3, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
  s.setFrozenRows(2);
  s.setFrozenColumns(1);
  progress();
  progress(SECOND_TAB);
  decorate();
  report(true);
}

// ---- colours, totals and the Dashboard. Run by setup(); safe to run again on its own (it only redoes the colours,
// formulas and charts, never results). Formulas only go where the script never writes: row 1 and the columns after the days.
// Scores: 12-15 pass, in greens from light to dark; 11-0 in reds that grow darker as the score drops.
var PASS = 12;
// make-ups are yellow; LATE is true for a Summary cell whose quiz has a 'make-up' row in Daily (same student, same day)
var YELLOW = '#fff2a8', LATE = 'COUNTIFS(INDIRECT("Daily!A:A"),$A3,INDIRECT("Daily!B:B"),B$2,INDIRECT("Daily!H:H"),"make-up")>0';
var GREENS = { 12: '#d4efc9', 13: '#9bd88d', 14: '#57b85e', 15: '#1e7d34' };
function scoreColour(n) { // [background, text]
  if (n >= PASS) return [GREENS[n], n === 15 ? '#ffffff' : '#0b3d17'];
  var t = (PASS - 1 - n) / (PASS - 1), a = [249, 211, 207], b = [127, 29, 29]; // 11 light pink … 0 deep red
  var hex = '#' + a.map(function (x, i) { return ('0' + Math.round(x + (b[i] - x) * t).toString(16)).slice(-2); }).join('');
  return [hex, n <= 4 ? '#ffffff' : '#5c0d0d'];
}
function scoreRules(range) {
  var out = [];
  for (var n = 15; n >= 0; n--) {
    var c = scoreColour(n);
    out.push(SpreadsheetApp.newConditionalFormatRule().whenNumberEqualTo(n).setBackground(c[0]).setFontColor(c[1]).setRanges([range]).build());
  }
  return out;
}
// a colour scale: low value → low colour, (mid) → mid colour, high value → high colour
function scale(range, low, high, mid) {
  var N = SpreadsheetApp.InterpolationType.NUMBER, r = SpreadsheetApp.newConditionalFormatRule().setRanges([range])
    .setGradientMinpointWithValue(low[1], N, String(low[0])).setGradientMaxpointWithValue(high[1], N, String(high[0]));
  if (mid) r.setGradientMidpointWithValue(mid[1], N, String(mid[0]));
  return r.build();
}
function col(n) { var s = ''; for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; }
function decorate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), days = quizDays(), D = days.length, nums = students(), N = nums.length;
  var last = col(D + 1), redGreen = function (r) { return scale(r, [0, '#e67c73'], [15, '#57bb8a'], [11.5, '#ffe599']); };

  // Summary: score colours, grey for a missed day, purple for started, yellow for a make-up; each day's average in row 1;
  // for each student, after the days: days done, average, days passed (12+), days missed
  var s = ss.getSheetByName('Summary'), grid = s.getRange(3, 2, N, D), top = s.getRange(1, 2, 1, D), T = D + 2;
  top.setFormulaR1C1('=IFERROR(ROUND(AVERAGE(R3C:R' + (N + 2) + 'C),1),"")').setFontWeight('bold').setHorizontalAlignment('center');
  s.getRange(1, 1).setValue('Average').setFontWeight('bold');
  s.getRange(2, T, 1, 4).setValues([['Done', 'Average', 'Passed', 'Missed']]).setFontWeight('bold');
  var days$ = 'R[0]C2:R[0]C' + (D + 1);
  s.getRange(3, T, N, 1).setFormulaR1C1('=COUNT(' + days$ + ')');
  s.getRange(3, T + 1, N, 1).setFormulaR1C1('=IFERROR(ROUND(AVERAGE(' + days$ + '),1),"")');
  s.getRange(3, T + 2, N, 1).setFormulaR1C1('=COUNTIF(' + days$ + ',">=' + PASS + '")');
  s.getRange(3, T + 3, N, 1).setFormulaR1C1('=COUNTIFS(' + days$ + ',"",R2C2:R2C' + (D + 1) + ',"<"&TODAY())');
  s.getRange(1, 1, N + 2, T + 3).setHorizontalAlignment('center');
  s.setColumnWidths(2, D, 46);
  s.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(B3="",B$2<TODAY())').setBackground('#d9d9d9').setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=B3="started"').setBackground('#e4dcf5').setFontColor('#4a3b7a').setRanges([grid]).build(),
    // a make-up taken late: yellow, with the score in green for a pass and red for a fail. Read from the Daily tab's notes,
    // so it stays right however Summary is sorted.
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(ISNUMBER(B3),B3>=' + PASS + ',' + LATE + ')').setBackground(YELLOW).setFontColor('#1e7d34').setBold(true).setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(ISNUMBER(B3),' + LATE + ')').setBackground(YELLOW).setFontColor('#b3261e').setBold(true).setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=B$2=TODAY()').setBackground('#e8f0fe').setRanges([s.getRange(2, 2, 1, D)]).build()
  ].concat(scoreRules(grid), [
    redGreen(top), redGreen(s.getRange(3, T + 1, N, 1)),
    scale(s.getRange(3, T + 2, N, 1), [0, '#ffffff'], [D, '#57bb8a']),
    scale(s.getRange(3, T + 3, N, 1), [0, '#ffffff'], [5, '#e67c73'])
  ]));
  s.setTabColor('#57bb8a');

  // Daily: the same score colours, right answers in green and wrong ones in red, second tries in orange, make-ups in yellow
  var d = ss.getSheetByName('Daily'), qs = d.getRange('I2:W'), rows = d.getRange('A2:H');
  d.setConditionalFormatRules(scoreRules(d.getRange('D2:D')).concat([
    SpreadsheetApp.newConditionalFormatRule().whenTextEndsWith('○').setFontColor('#1e7d34').setRanges([qs]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextContains('×').setFontColor('#b3261e').setBackground('#fdecea').setRanges([qs]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=ISNUMBER(SEARCH("SECOND TRY",$H2))').setBackground('#fbd3a5').setRanges([rows]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=ISNUMBER(SEARCH("make-up",$H2))').setBackground(YELLOW).setRanges([rows]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('started').setBackground('#e4dcf5').setRanges([d.getRange('E2:E')]).build()
  ]));
  d.setTabColor('#4a86e8');

  // Progress (both years): words mastered in greens, stage in blues
  [progressTab(), progressTab(SECOND_TAB)].forEach(function (p) {
    p.setConditionalFormatRules([
      scale(p.getRange('B2:B'), [0, '#ffffff'], [200, '#57bb8a']),
      scale(p.getRange('C2:C'), [1, '#ffffff'], [150, '#6fa8dc'])
    ]);
    p.setTabColor('#8e7cc3');
  });
  practiceLooks(practiceTab());

  dashboard(ss, days, last);
}

// The Dashboard tab: today at a glance, each day class by class, two charts and the top ten of each year.
function dashboard(ss, days, last) {
  var b = ss.getSheetByName('Dashboard') || ss.insertSheet('Dashboard', 0), D = days.length, end = 3 + D;
  b.getCharts().forEach(function (c) { b.removeChart(c); });
  b.clear();
  var today = 'INDEX(Summary!$B$3:$' + last + ',0,MATCH(TODAY(),Summary!$B$2:$' + last + '$2,0))';
  b.getRange(1, 1).setValue('Eigo Tango').setFontSize(18).setFontWeight('bold');
  b.getRange(2, 1).setFormula('=IFERROR("Today: "&COUNT(' + today + ')&" finished, "&COUNTIF(' + today + ',">=12")&" passed (12+), "&COUNTIF(' + today + ',"started")&" started but not finished","No quiz today")')
    .setFontSize(12);
  b.getRange(3, 1, 1, 8).setValues([['Day', 'Class 1', 'Class 2', 'Class 3', 'Everyone', 'Finished', 'Passed (12+)', 'Pass rate']]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
  var f = days.map(function (x, i) {
    var c = col(i + 2), r = 'Summary!' + c + '$3:' + c, cls = function (k) {
      var lo = 1000 + k * 100 + 1;
      return '=IFERROR(ROUND(AVERAGEIFS(' + r + ',Summary!$A$3:$A,">=' + lo + '",Summary!$A$3:$A,"<=' + (lo + 39) + '"),1),"")';
    };
    return ['=Summary!' + c + '$2', cls(1), cls(2), cls(3), '=IFERROR(ROUND(AVERAGE(' + r + '),1),"")', '=COUNT(' + r + ')', '=COUNTIF(' + r + ',">=12")',
      '=IF(F' + (i + 4) + '=0,"",G' + (i + 4) + '/F' + (i + 4) + ')'];
  });
  b.getRange(4, 1, D, 8).setFormulas(f).setHorizontalAlignment('center');
  b.getRange(4, 1, D, 1).setNumberFormat('m/d');
  b.getRange(4, 8, D, 1).setNumberFormat('0%');
  var N = SpreadsheetApp.InterpolationType.NUMBER;
  b.setConditionalFormatRules([
    scale(b.getRange(4, 2, D, 4), [0, '#e67c73'], [15, '#57bb8a'], [11.5, '#ffe599']),
    SpreadsheetApp.newConditionalFormatRule().setRanges([b.getRange(4, 8, D, 1)])
      .setGradientMinpointWithValue('#ffffff', N, '0').setGradientMaxpointWithValue('#57bb8a', N, '1').build()
  ]);
  b.insertChart(b.newChart().setChartType(Charts.ChartType.LINE).addRange(b.getRange(3, 1, D + 1, 4)).setPosition(3, 10, 0, 0)
    .setOption('title', 'Average score, class by class').setOption('vAxis', { minValue: 0, maxValue: 15 }).setOption('width', 560).setOption('height', 300)
    .setOption('colors', ['#4a86e8', '#e06666', '#f6b26b']).setOption('pointSize', 5).build());
  b.insertChart(b.newChart().setChartType(Charts.ChartType.COLUMN).addRange(b.getRange(3, 1, D + 1, 1)).addRange(b.getRange(3, 8, D + 1, 1)).setPosition(19, 10, 0, 0)
    .setOption('title', 'Pass rate (12 or more right)').setOption('vAxis', { minValue: 0, maxValue: 1, format: 'percent' }).setOption('width', 560).setOption('height', 300)
    .setOption('colors', ['#57bb8a']).setOption('legend', { position: 'none' }).build());

  // the top ten of each year by words mastered (test students and teachers left out)
  var top = function (tab, row, colN, title) {
    var t = "'" + tab + "'!", keep = 'ISNUMBER(' + t + 'A2:A),IFERROR(MOD(' + t + 'A2:A,100),41)<>41,' + t + 'B2:B>0';
    b.getRange(row, colN, 1, 3).setValues([[title, '', '']]).setFontWeight('bold');
    b.getRange(row + 1, colN, 1, 3).setValues([['Student', 'Words', 'Stage']]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
    b.getRange(row + 2, colN).setFormula('=IFERROR(ARRAY_CONSTRAIN(SORT(FILTER({' + t + 'A2:A,' + t + 'B2:B,' + t + 'C2:C},' + keep + '),2,FALSE,3,FALSE),10,3),"No one yet")');
  };
  top('Progress', end + 2, 1, 'Most words mastered: Year 1');
  top(SECOND_TAB, end + 2, 5, 'Most words mastered: Year 2');

  // Practice, from the Practice tab: today; questions answered each day, class by class, with a chart; the most practice
  // in the last 7 days in each year; and the first-years' quiz scores beside how much they practise.
  var p = practiceTab(), P = end + 16, pdays = Math.max(p.getLastColumn(), PDAY) - PDAY + 1, A = 'Practice!$A$2:$A';
  var head = function (r, c, v) { b.getRange(r, c, 1, v.length).setValues([v]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff'); };
  var todays = 'OFFSET(' + A + ',0,MATCH(TODAY(),Practice!$1:$1,0)-1)';
  b.getRange(P, 1).setValue('Practice').setFontSize(16).setFontWeight('bold');
  b.getRange(P + 1, 1).setFormula('=IFERROR("Today: "&COUNTIF(' + todays + ',">0")&" students practised, "&TEXT(SUM(' + todays + '),"#,##0")&" questions answered","No practice yet")').setFontSize(12);
  var ph = P + 3, CL = [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3]];
  head(ph, 1, ['Day'].concat(CL.map(function (x) { return x[0] + '年' + x[1] + '組'; }), ['Everyone']));
  var rows = [];
  for (var i = 0; i < pdays; i++) {
    var c = col(PDAY + i), r = 'Practice!' + c + '$2:' + c, R = ph + 1 + i;
    rows.push(['=Practice!' + c + '$1'].concat(CL.map(function (x) {
      var lo = x[0] * 1000 + x[1] * 100 + 1;
      return '=IF($A' + R + '>TODAY(),"",SUMIFS(' + r + ',' + A + ',">=' + lo + '",' + A + ',"<=' + (lo + 39) + '"))';
    }), ['=IF($A' + R + '>TODAY(),"",SUM(' + r + '))']));
  }
  b.getRange(ph + 1, 1, pdays, 8).setFormulas(rows).setHorizontalAlignment('center');
  b.getRange(ph + 1, 1, pdays, 1).setNumberFormat('m/d');
  b.insertChart(b.newChart().setChartType(Charts.ChartType.LINE).addRange(b.getRange(ph, 1, pdays + 1, 7)).setPosition(ph, 10, 0, 0)
    .setOption('title', 'Practice questions answered each day, class by class').setOption('vAxis', { minValue: 0 }).setOption('width', 560).setOption('height', 300)
    .setOption('colors', ['#4a86e8', '#e06666', '#f6b26b', '#6aa84f', '#8e7cc3', '#46bdc6']).setOption('pointSize', 4).build());

  var tt = Math.max(ph + pdays + 2, ph + 17), most = function (colN, lo, title) {
    b.getRange(tt, colN).setValue(title).setFontWeight('bold');
    head(tt + 1, colN, ['Student', 'Last 7 days', 'Practice days']);
    b.getRange(tt + 2, colN).setFormula('=IFERROR(ARRAY_CONSTRAIN(SORT(FILTER({Practice!A2:A,Practice!B2:B,Practice!E2:E},Practice!A2:A>=' + lo + ',Practice!A2:A<=' + (lo + 239) + ',Practice!B2:B>0),2,FALSE),10,3),"No one yet")');
  };
  most(1, 1101, 'Most practice, last 7 days: Year 1');
  most(5, 2101, 'Most practice, last 7 days: Year 2');

  // the first-years split in two by practice questions answered (Progress tab), each half's average quiz score
  var ones = students().length, av = col(D + 3), S = 'Summary!$A$3:$A$' + (ones + 2), AV = 'Summary!$' + av + '$3:$' + av + '$' + (ones + 2), cmp = tt + 14;
  var amt = 'IFERROR(VLOOKUP(' + S + ',Progress!$A:$E,5,FALSE),0)', M = '$B$' + (cmp + 4), half = function (op) { return 'FILTER(' + AV + ',ISNUMBER(' + AV + '),' + amt + op + M + ')'; };
  b.getRange(cmp, 1).setValue('Practice and quiz scores (Year 1)').setFontWeight('bold');
  head(cmp + 1, 1, ['Group', 'Students', 'Average quiz score']);
  b.getRange(cmp + 2, 1, 3, 3).setFormulas([
    ['="Practised more: "&TEXT(' + M + ',"#,##0")&"+ questions"', '=ARRAYFORMULA(IFERROR(COUNT(' + half('>=') + '),0))', '=ARRAYFORMULA(IFERROR(ROUND(AVERAGE(' + half('>=') + '),1),"–"))'],
    ['="Practised less: under "&TEXT(' + M + ',"#,##0")', '=ARRAYFORMULA(IFERROR(COUNT(' + half('<') + '),0))', '=ARRAYFORMULA(IFERROR(ROUND(AVERAGE(' + half('<') + '),1),"–"))'],
    ['Middle student\'s practice questions', '=ARRAYFORMULA(IFERROR(MEDIAN(FILTER(' + amt + ',ISNUMBER(' + AV + '))),0))', '']
  ]).setHorizontalAlignment('center');
  b.getRange(cmp + 2, 1, 3, 1).setHorizontalAlignment('left').setWrap(true);
  b.getRange(cmp + 4, 1, 1, 2).setFontColor('#666666');
  b.setFrozenRows(3);
  b.setColumnWidths(1, 8, 92);
  b.setTabColor('#ffd23f');
}

function doGet() { return reply({ ok: true, app: 'eigo-tango', version: 27 }); }

function doPost(e) {
  var m;
  try { m = JSON.parse(e.postData.contents); } catch (x) { return reply({ ok: false, error: 'not readable' }); }
  if (!m || !valid(m)) return reply({ ok: false, error: 'not valid' });
  // These two don't wait in line, so they can never hold up a quiz.
  if (m.act === 'board') return reply(boardFor(m));
  if (m.act === 'register') return reply(register(m));
  if (m.act === 'login') return reply(login(m));
  // everything else written for a student needs their PIN, once they have one
  if (!pinOk(m)) return reply({ ok: false, error: 'pin' });
  if ((m.act === 'start' || m.act === 'finish') && early(m)) return reply({ ok: false, error: 'early' });
  if (m.act === 'sync') return reply(sync(m));
  if (m.act === 'peek') return reply(peek(m));
  if (m.act === 'raid') return reply(raidFor(m));
  if (m.act === 'castle') return reply(castleFor(m));
  if (m.act === 'mail') return reply(mail(m));
  if (m.act === 'send') return reply(send(m));
  if (m.act === 'unsend') return reply(unsend(m));
  if (m.act === 'today') return reply(today(m));
  if (m.act === 'hard') return reply(hard(m));
  if (m.act === 'students') return reply(roster());
  if (m.act === 'profile') return reply(profile(m.who));
  if (m.act === 'reset' && !pins()[String(m.num)]) return reply({ ok: false, error: 'pin' }); // only a teacher who has signed in with a PIN
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return reply({ ok: false, retry: true });
  try { return reply(m.act === 'reset' ? reset(m) : m.act === 'start' ? start(m) : finish(m)); }
  finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}

function valid(m) {
  if (m.act === 'board' && m.num === undefined) return true; // an older game asks without a number
  if (!/^1[123](0[1-9]|[123]\d|40)$/.test(String(m.num)) && !apart(m.num) && !isSecond(m.num) || gone(m.num)) return false;
  if (m.act === 'peek' || m.act === 'mail' || m.act === 'board' || m.act === 'raid' || m.act === 'castle') return true;
  if (m.act === 'today') return isTest(m.num) && quizDays().indexOf(m.date) >= 0;
  if (m.act === 'hard') return isTest(m.num) && (m.date === 'all' || quizDays().indexOf(m.date) >= 0);
  if (m.act === 'send') return isTest(m.num) && typeof m.text === 'string' && /^(all|c[123]|g2|\d{4})$/.test(String(m.to));
  if (m.act === 'students') return isTest(m.num);
  if (m.act === 'profile') return isTest(m.num) && (/^1[123](0[1-9]|[123]\d|40)$/.test(String(m.who)) || isSecond(m.who)) && !gone(m.who);
  if (m.act === 'reset') return isTest(m.num) && /^1[123](0[1-9]|[123]\d|40)$/.test(String(m.who)) && !gone(m.who) && quizDays().indexOf(m.date) >= 0;
  if (m.act === 'unsend') return isTest(m.num) && /^\d{10,16}$/.test(String(m.id));
  if (m.act === 'register') return m.pin === undefined || /^\d{4}$/.test(String(m.pin));
  if (m.act === 'login') return /^\d{4}$/.test(String(m.pin));
  if (m.act === 'sync') return m.rev >= 0 && (m.save === undefined || (tidyLook(m.look) !== '' && !!read(m.save)));
  if (m.act !== 'start' && m.act !== 'finish') return false;
  if (isSecond(m.num)) return false; // no quiz for second-years
  if (quizDays().indexOf(m.date) < 0) return false;
  if (!/^[\w-]{10,60}$/.test(String(m.id))) return false;
  if (!(m.hour >= 0 && m.hour <= 23)) return false;
  return m.act === 'start' || (Array.isArray(m.items) && m.items.length === QUESTIONS);
}

// Finds this attempt's row, and whether the student has another attempt that day.
// The teachers' quizzes: same columns as Daily, with the teacher's name in Note.
function teacherTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName('Teachers');
  if (t) return t;
  t = ss.insertSheet('Teachers');
  t.getRange(1, 1, 1, HEAD.length).setValues([['Teacher'].concat(HEAD.slice(1))]).setFontWeight('bold');
  t.getRange('A:B').setNumberFormat('@');
  t.setFrozenRows(1);
  return t;
}
// Only the three columns it needs are read (number, date, ID), not the whole tab: by the last quiz day the Daily tab has
// thousands of rows, and every start and finish waits in line for this. Status and Note are read for the one row found.
function look(m) {
  var d = apart(m.num) ? teacherTab() : SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily');
  var n = d.getLastRow() - 1, out = { sheet: d, row: 0, other: false };
  if (n < 1) return out;
  var who = d.getRange(2, 1, n, 2).getValues(), ids = d.getRange(2, ID_COL, n, 1).getValues();
  for (var i = 0; i < n; i++) {
    if (ids[i][0] === m.id) out.row = i + 2;
    else if (ids[i][0] === RESET + m.id) out.reset = true;
    else if (String(ids[i][0]).indexOf(RESET) === 0) continue; // reset by a teacher: it no longer counts
    else if (String(who[i][0]) === String(m.num) && day(who[i][1]) === m.date) out.other = true;
  }
  if (out.row) { var x = d.getRange(out.row, 5, 1, 4).getValues()[0]; out.status = x[0]; out.note = x[3]; }
  return out;
}

function start(m) {
  var f = look(m);
  if (f.row || f.reset) return { ok: true };
  var teacher = isTest(m.num), tried = isTry(m.num);
  if (f.other && !m.late && !teacher) return { ok: true, taken: true };
  var note = teacher ? TEACHER_NAMES[m.num] + (f.other ? ', again' : '') : tried ? 'test student' : f.other ? 'SECOND TRY (started offline)' : makeup(m) ? 'make-up' : m.late ? 'started offline' : '';
  addRow(f.sheet, [numCell(m.num), m.date, +m.hour, '', 'started', when(m.at), '', note, '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', when(), m.id], m.num);
  if (!f.other && !teacher && !tried) mark(m, 'started');
  return { ok: true };
}

function finish(m) {
  var f = look(m);
  if (f.status === 'finished' || f.reset) return { ok: true }; // reset: a phone still finishing the old attempt changes nothing
  var score = m.items.filter(function (q) { return q.ok === true; }).length;
  var teacher = isTest(m.num), tried = isTry(m.num);
  var note = f.row ? f.note : teacher ? TEACHER_NAMES[m.num] + (f.other ? ', again' : '') : tried ? 'test student' : f.other ? 'SECOND TRY' : '';
  if (makeup(m) && !teacher && !tried && String(note).indexOf('SECOND TRY') < 0) note = 'make-up';
  var row = [numCell(m.num), m.date, +m.hour, score, 'finished', when(m.started), when(m.at), note]
    .concat(m.items.map(function (q) { return text(q.ok === true ? q.w + ' ○' : q.w + ' × (' + (q.a || '-') + ')'); }), [when(), m.id]);
  if (f.row) f.sheet.getRange(f.row, 1, 1, row.length).setValues([row]); else addRow(f.sheet, row, m.num);
  if (!teacher && !tried && String(note).indexOf('SECOND TRY') < 0) mark(m, score);
  return { ok: true };
}

// For teachers: takes away one student's quiz for one day, so they can take it again. Every attempt that day stays in Daily to
// read, with 'reset' as its Status and RESET before its ID, and counts for nothing. Summary says 'reset' until they start again,
// and their phone hears of it at its next sync.
var RESET = 'reset ';
function reset(m) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), d = ss.getSheetByName('Daily'), n = d.getLastRow() - 1, who = String(m.who), found = 0;
  if (n > 0) {
    var a = d.getRange(2, 1, n, 2).getValues(), ids = d.getRange(2, ID_COL, n, 1).getValues();
    for (var i = 0; i < n; i++) {
      if (String(a[i][0]) !== who || day(a[i][1]) !== m.date || String(ids[i][0]).indexOf(RESET) === 0) continue;
      d.getRange(i + 2, 5).setValue('reset');
      d.getRange(i + 2, 8).setValue('reset by ' + TEACHER_NAMES[m.num] + ', ' + when());
      d.getRange(i + 2, ID_COL).setValue(RESET + ids[i][0]);
      found++;
    }
  }
  if (!found) return { ok: false, error: 'none' };
  mark({ num: who, date: m.date }, 'reset');
  var c = CacheService.getScriptCache();
  ['today.' + m.date, 'hard.' + m.date, 'hard.all', 'board', 'roster'].forEach(function (k) { c.remove(k); });
  c.put('reset.' + who, String(Date.now()), 21600); // an open game hears of it within 20 seconds (peek)
  return { ok: true };
}

function mark(m, value) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary');
  s.getRange(rowFor(s, m.num), quizDays().indexOf(m.date) + 2).setValue(value);
}

// The row is looked up by number, so sorting a tab never mixes students up.
function rowOf(s, num) {
  var col = s.getRange(1, 1, s.getLastRow(), 1).getValues();
  for (var i = 0; i < col.length; i++) if (String(col[i][0]) === String(num)) return i + 1;
  return 0;
}

// ---- PINs
function pinOf(num) {
  var s = progressTab(num), r = rowOf(s, num);
  if (!r) return '';
  var v = String(s.getRange(r, PIN_COL).getValues()[0][0]).trim();
  return v === '' ? '' : ('0000' + v).slice(-4);
}
// Every PIN, kept for 5 minutes so the frequent checks stay quick. Only columns A and K are read.
function pins() {
  var c = CacheService.getScriptCache(), kept = c.get('pins');
  if (kept) return JSON.parse(kept);
  var out = {};
  [progressTab(), progressTab(SECOND_TAB)].forEach(function (s) { // both years' tabs
    var n = s.getLastRow() - 1;
    if (n < 1) return;
    var a = s.getRange(2, 1, n, 1).getValues(), k = s.getRange(2, PIN_COL, n, 1).getValues();
    for (var i = 0; i < n; i++) {
      var p = String(k[i][0]).trim(), num = String(a[i][0]);
      if (p !== '' && num !== '') out[num.length < 4 ? ('0000' + num).slice(-4) : num] = ('0000' + p).slice(-4);
    }
  });
  c.put('pins', JSON.stringify(out), 300);
  return out;
}
// A device that has a PIN for a number the Sheet has none for (the teacher cleared it) is signed out, so it can't write old data back.
function pinOk(m) { var p = pins()[String(m.num)]; return p ? String(m.pin) === p : m.pin === undefined; }
// Asked every 20 seconds by each open game: marks the student as online and says how many are, and which version
// of their save the Sheet has, so another device's change shows up quickly. Reads nothing from the Sheet when it can.
// Students only get the number of people. Teachers also get who: [number, seconds since last seen, seconds since they last touched the game].
function peek(m) {
  var c = CacheService.getScriptCache(), now = Date.now(), idle = Math.max(0, Math.min(86400, Math.floor(+m.idle) || 0));
  c.put('on.' + m.num, now + ',' + idle, 75);
  var keys = students().concat(seconds()).map(String).concat(Object.keys(TEACHER_NAMES).filter(isTest)).map(function (n) { return 'on.' + n; }), got = c.getAll(keys);
  var who = Object.keys(got).map(function (k) {
    var v = String(got[k]).split(','), ago = Math.max(0, Math.round((now - (+v[0] || now)) / 1000));
    return [k.slice(3), ago, (+v[1] || 0) + ago];
  });
  var rev = c.get('rev.' + m.num);
  if (rev === null) {
    var s = progressTab(m.num), r = rowOf(s, m.num);
    rev = r ? (+s.getRange(r, 9).getValues()[0][0] || 0) : 0;
    c.put('rev.' + m.num, String(rev), 21600);
  }
  // a student counts the people playing in their own year; a teacher counts everyone
  var mine = isTest(m.num) ? who : who.filter(function (x) { return x[0].charAt(0) === String(m.num).charAt(0); });
  var out = { ok: true, rev: +rev, count: mine.length, mail: mailRev() };
  if (isTest(m.num)) out.who = who;
  else { var again = c.get('reset.' + m.num); if (again) out.reset = again; }
  return out;
}
// A new student registers with the PIN they chose. A number that already has one is taken: they continue with it instead.
function register(m) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { ok: false, retry: true };
  try {
    var s = progressTab(m.num), r = rowFor(s, m.num);
    if (pinOf(m.num)) return { ok: false, error: 'taken' };
    var pin = m.pin !== undefined ? String(m.pin) : ('000' + Math.floor(Math.random() * 10000)).slice(-4);
    s.getRange(1, PIN_COL).setValue('PIN').setFontWeight('bold');
    s.getRange(r, PIN_COL).setNumberFormat('@').setValue(pin);
    CacheService.getScriptCache().remove('pins');
    return { ok: true, pin: pin };
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
// Five wrong PINs close a number for ten minutes, so it cannot be guessed.
function login(m) {
  var cache = CacheService.getScriptCache(), key = 'tries.' + m.num, tries = +(cache.get(key) || 0);
  if (tries >= TRIES) return { ok: false, error: 'locked' };
  var p = pinOf(m.num);
  if (!p) return { ok: false, error: 'new' };
  if (String(m.pin) === p) { cache.remove(key); return { ok: true }; }
  cache.put(key, String(tries + 1), LOCK_SECONDS);
  return { ok: false, error: tries + 1 >= TRIES ? 'locked' : 'wrong' };
}

// ---- messages: teachers write, students only read. The Messages tab keeps every one; Removed hides it.
// To is 'all' (every first-year), a first-year class (c1 = 1101-1140, c2 = 12xx, c3 = 13xx), 'g2' (every second-year) or one number.
var MAIL_HEAD = ['ID', 'Sent', 'From', 'Name', 'To', 'Message', 'Removed'];
function mailTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName('Messages');
  if (t) return t;
  t = ss.insertSheet('Messages');
  t.getRange(1, 1, 1, MAIL_HEAD.length).setValues([MAIL_HEAD]).setFontWeight('bold');
  t.getRange('C:C').setNumberFormat('@');
  t.getRange('E:E').setNumberFormat('@');
  t.setFrozenRows(1);
  return t;
}
// changes whenever a message is sent or removed, so open games know to fetch them
function mailRev() {
  var c = CacheService.getScriptCache(), v = c.get('mailrev');
  if (v === null) { v = String(Date.now()); c.put('mailrev', v, 21600); }
  return v;
}
// every message still shown, oldest first, kept for 5 minutes
function mailAll() {
  var c = CacheService.getScriptCache(), kept = c.get('mail');
  if (kept) return JSON.parse(kept);
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName('Messages'), out = [];
  if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, MAIL_HEAD.length).getValues().forEach(function (r) {
    if (r[0] && !r[6]) out.push({ id: +r[0], at: String(r[1]), from: ('0000' + r[2]).slice(-4), to: String(r[4]), text: String(r[5]) });
  });
  out = out.slice(-200);
  try { c.put('mail', JSON.stringify(out), 300); } catch (x) { }
  return out;
}
function mailChanged(id) { var c = CacheService.getScriptCache(); c.remove('mail'); c.put('mailrev', String(id || Date.now()), 21600); }
// a student gets what was sent to everyone, to their class and to them; a teacher sees every message
function mail(m) {
  var n = String(m.num), cls = 'c' + n.charAt(1), all = mailAll();
  var list = isTest(n) ? all : isSecond(n) ? all.filter(function (x) { return x.to === 'g2' || x.to === n; })
    : all.filter(function (x) { return x.to === 'all' || x.to === n || x.to === cls; });
  return { ok: true, rev: mailRev(), mail: list.slice(-50) };
}
function send(m) {
  var words = String(m.text).replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, 300), to = String(m.to);
  if (!words) return { ok: false, error: 'empty' };
  if (/^\d{4}$/.test(to) && !/^1[123](0[1-9]|[123]\d|40)$/.test(to) && !isSecond(to)) return { ok: false, error: 'to' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { ok: false, retry: true };
  try {
    var t = mailTab(), last = t.getLastRow() > 1 ? +t.getRange(t.getLastRow(), 1).getValues()[0][0] || 0 : 0, id = Math.max(Date.now(), last + 1); // never the same as the one before
    t.appendRow([id, when(), String(m.num), TEACHER_NAMES[m.num], to, /^[=+\-@']/.test(words) ? "'" + words : words, '']);
    t.getRange(t.getLastRow(), 3).setNumberFormat('@').setValue(String(m.num));
    t.getRange(t.getLastRow(), 5).setNumberFormat('@').setValue(to);
    mailChanged(id);
    return { ok: true, id: id };
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
function unsend(m) {
  var t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Messages');
  if (!t || t.getLastRow() < 2) return { ok: true };
  var ids = t.getRange(2, 1, t.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(m.id)) { t.getRange(i + 2, 7).setValue('removed by ' + TEACHER_NAMES[m.num]); break; }
  mailChanged();
  return { ok: true };
}

// ---- practice: the Progress tab
// name: 'Progress' (first-years, teachers and test students) or SECOND_TAB (second-years)
function progress(name) {
  name = name || 'Progress';
  var ss = SpreadsheetApp.getActiveSpreadsheet(), s = ss.getSheetByName(name);
  if (s) return s;
  s = ss.insertSheet(name);
  s.getRange(1, 1, 1, PROGRESS.length).setValues([PROGRESS]).setFontWeight('bold');
  var nums = name === SECOND_TAB ? seconds() : students();
  s.getRange(2, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
  s.setFrozenRows(1);
  s.setFrozenColumns(1);
  return s;
}
// The tab a student's row is in: give their number (or SECOND_TAB). Makes the tab the first time it is needed.
// Two students at once must not both make it.
function progressTab(num) {
  var name = num === SECOND_TAB || isSecond(num) ? SECOND_TAB : 'Progress';
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (s) return s;
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return progress(name); } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}

// The practice data must be readable and small enough for one cell. Returns it, or null.
function read(save) {
  if (typeof save !== 'string' || save.length > 48000 || save.charAt(0) !== '{') return null;
  try { var o = JSON.parse(save); } catch (x) { return null; }
  return o && (o.words === undefined || (o.words && typeof o.words === 'object')) ? o : null;
}
function whole(v, low) { v = Math.floor(+v); return v >= low && v < 1e6 ? v : low; }
// A look is a short list of simple names, nothing else. Returns it as text, or ''.
function tidyLook(l) {
  if (!l || typeof l !== 'object' || Array.isArray(l)) return '';
  var keys = Object.keys(l), out = {};
  if (!keys.length || keys.length > 15) return '';
  for (var i = 0; i < keys.length; i++) {
    if (!/^\w{1,16}$/.test(keys[i]) || !/^\w{1,16}$/.test(String(l[keys[i]]))) return '';
    out[keys[i]] = l[keys[i]];
  }
  return JSON.stringify(out);
}

// A device says which version (rev) it last saw. If the Sheet has a newer one from another device, nothing is
// written: the newer one goes back, the game joins the two together and sends again.
function sync(m) {
  var s = progressTab(m.num), r = rowFor(s, m.num), q = isSecond(m.num) ? { days: [], resets: [] } : quizzes(m.num);
  if (!r) return { ok: false, error: 'no row' };
  var row = s.getRange(r, 1, 1, PROGRESS.length).getValues()[0], rev = +row[8] || 0;
  if (m.save === undefined || +m.rev !== rev) {
    return { ok: true, stale: true, rev: rev, look: row[7] ? JSON.parse(row[7]) : null, save: row[9] ? String(row[9]) : null, days: q.days, resets: q.resets };
  }
  var o = read(m.save), words = 0;
  for (var k in o.words || {}) if (Array.isArray(o.words[k]) && o.words[k][0] >= 3) words++;
  s.getRange(r, 1, 1, PROGRESS.length).setValues([[numCell(m.num), Math.min(words, 1000), Math.max(whole(o.stage, 1), whole(o.top, 0)), whole(o.level, 1),
    whole(o.asked, 0), whole(o.right, 0), when(), tidyLook(m.look), rev + 1, m.save]]);
  CacheService.getScriptCache().put('rev.' + m.num, String(rev + 1), 21600);
  practiceLog(m.num, o, whole(row[4], 0));
  raidLog(m.num, o);
  giftLog(m.num, o);
  return { ok: true, rev: rev + 1, days: q.days, resets: q.resets };
}

// ---- the Practice tab: a calendar of practice. One row for every student of both years and one column for each day,
// from the day the tab was made. Each sync adds the questions answered since the last sync to today's cell, so a day's
// cell is how many practice questions that student answered that day (blank: none). Days before the tab was made are not known.
// A: Student · B: last 7 days · C: quests done today (of 3) · D: accuracy (right answers of all answered) · E: practice days
// (days with 15+ right answers) · F, G: hidden, written by the script (the day of the quests, how many are done) · H on: the days.
// B and C are formulas kept in row 1, so sorting the tab never moves them.
var PRACTICE_TAB = 'Practice', PDAY = 8, PRACTICE_HEAD = ['Student', 'Last 7 days', 'Quests today', 'Accuracy', 'Practice days', 'Quest day', 'Quests done'];
function dateOf(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function practiceTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), p = ss.getSheetByName(PRACTICE_TAB);
  if (p) return p;
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    p = ss.getSheetByName(PRACTICE_TAB);
    if (p) return p;
    p = ss.insertSheet(PRACTICE_TAB);
    // from today to the last quiz day (later days are added when someone practises on them)
    var days = [], first = japanDate(0), last = quizDays().slice(-1)[0], nums = students().concat(seconds());
    for (var t = Date.parse(first + 'T00:00:00Z'); t <= Math.max(Date.parse(last + 'T00:00:00Z'), Date.parse(first + 'T00:00:00Z')); t += 864e5) days.push(new Date(t).toISOString().slice(0, 10));
    room(p, PDAY + days.length);
    p.getRange(1, 1, 1, PRACTICE_HEAD.length).setValues([PRACTICE_HEAD]);
    p.getRange(1, PDAY, 1, days.length).setValues([days.map(dateOf)]);
    p.getRange(2, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
    p.setFrozenRows(1);
    p.setFrozenColumns(5);
    practiceLooks(p);
    return p;
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
// A new tab has 26 columns: make sure there are enough
function room(p, cols) { var have = p.getMaxColumns(); if (have < cols) p.insertColumnsAfter(have, cols - have); }
// The column of one day (found once, then kept for 6 hours). A day after the last column gets a new column.
function practiceCol(p, date) {
  var c = CacheService.getScriptCache(), key = 'pcol.' + date, kept = +c.get(key);
  if (kept >= PDAY) return kept;
  var find = function () {
    var w = p.getLastColumn(), head = p.getRange(1, 1, 1, w).getValues()[0];
    for (var i = PDAY - 1; i < w; i++) if (day(head[i]) === date) return i + 1;
    return -w;
  };
  var at = find();
  if (at < 0) {
    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      at = find();
      if (at < 0) { at = Math.max(PDAY, 1 - at); room(p, at); p.getRange(1, at).setValue(dateOf(date)).setNumberFormat('m/d').setFontWeight('bold'); practiceLooks(p); }
    } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
  }
  c.put(key, String(at), 21600);
  return at;
}
// After a student's sync: their accuracy, practice days and quests, and the questions answered since last time, written
// in one go from D to today's column. before: the questions answered that the Progress tab had. Teachers and test numbers
// are left out. The student's row is remembered for 6 hours and checked each time, as teachers may sort the tab.
function practiceLog(num, o, before) {
  if (apart(num)) return;
  var p = practiceTab(), c = CacheService.getScriptCache(), at = practiceCol(p, japanDate(0)), r = +c.get('prow.' + num) || 0, v = null;
  if (r > 1) { v = p.getRange(r, 1, 1, at).getValues()[0]; if (String(v[0]) !== String(num)) v = null; }
  if (!v) {
    r = rowOf(p, num);
    if (!r) { r = p.getLastRow() + 1; p.getRange(r, 1).setValue(+num); }
    v = p.getRange(r, 1, 1, at).getValues()[0];
    c.put('prow.' + num, String(r), 21600);
  }
  var asked = whole(o.asked, 0), right = Math.min(asked, whole(o.right, 0)), more = Math.max(0, Math.min(3000, asked - before));
  var q = o.quest && Array.isArray(o.quest.list) && /^\d{4}-\d\d-\d\d$/.test(String(o.quest.day)) ? o.quest : null;
  var done = q ? q.list.filter(function (x) { return Array.isArray(x) && x[2]; }).length : 0;
  p.getRange(r, 4, 1, at - 3).setValues([[asked ? Math.round(right / asked * 100) / 100 : '', whole(o.pdays, 0), q ? dateOf(q.day) : '', Math.min(3, done)]
    .concat(v.slice(PDAY - 1, at - 1), [more ? (+v[at - 1] || 0) + more : v[at - 1]])]);
}
// Formulas, colours and hidden columns. Run when the tab is made, when a day is added, and by decorate().
function practiceLooks(p) {
  var w = Math.max(p.getLastColumn(), PDAY), L = col(w), days = p.getRange(2, PDAY, 999, w - PDAY + 1);
  p.getRange(1, 2).setFormula('={"Last 7 days";ARRAYFORMULA(IF(A2:A="","",MMULT(IFERROR(H2:' + L + '*1,0),TRANSPOSE(--(H1:' + L + '1>=TODAY()-6)))))}');
  p.getRange(1, 3).setFormula('={"Quests today";ARRAYFORMULA(IF(A2:A="","",IF(F2:F=TODAY(),G2:G,"")))}');
  p.getRange(1, 1, 1, w).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff').setHorizontalAlignment('center');
  p.getRange(1, PDAY, 1, w - PDAY + 1).setNumberFormat('m/d');
  p.getRange('D2:D').setNumberFormat('0%');
  p.getRange('F2:F').setNumberFormat('m/d');
  p.getRange(2, 1, 999, w).setHorizontalAlignment('center');
  p.setColumnWidths(2, 4, 96);
  p.setColumnWidths(PDAY, w - PDAY + 1, 44);
  p.hideColumns(6, 2);
  p.setConditionalFormatRules([
    scale(days, [0, '#ffffff'], [150, '#1e7d34'], [40, '#b7e1a1']),
    scale(p.getRange('B2:B'), [0, '#ffffff'], [600, '#1e7d34'], [150, '#b7e1a1']),
    SpreadsheetApp.newConditionalFormatRule().whenNumberEqualTo(3).setBackground('#57b85e').setFontColor('#ffffff').setBold(true).setRanges([p.getRange('C2:C')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(1, 2).setBackground('#fff2a8').setRanges([p.getRange('C2:C')]).build(),
    scale(p.getRange('D2:D'), [0.5, '#e67c73'], [0.95, '#57bb8a'], [0.75, '#ffe599']),
    scale(p.getRange('E2:E'), [0, '#ffffff'], [20, '#8e7cc3'])
  ]);
  p.setTabColor('#f6b26b');
}

// For teachers: one quiz day, class by class. done / started: who finished it or began it; joined: who has signed up.
// Numbers are given as 1-40 within each class. Read from Summary and kept for 30 seconds, so it is quick to look at often.
function today(m) {
  var cache = CacheService.getScriptCache(), key = 'today.' + m.date, kept = cache.get(key);
  if (kept) return JSON.parse(kept);
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary'), col = quizDays().indexOf(m.date) + 2, n = s.getLastRow() - 2;
  var out = { ok: true, date: m.date, classes: [1, 2, 3].map(function (c) { return { c: c, done: [], started: [], joined: [] }; }) };
  var of = function (num) { num = +num; var k = num % 100, c = Math.floor(num / 100) - 10; return c >= 1 && c <= 3 && k >= 1 && k <= 40 ? [out.classes[c - 1], k] : null; };
  if (n > 0) {
    var nums = s.getRange(3, 1, n, 1).getValues(), vals = s.getRange(3, col, n, 1).getValues();
    for (var i = 0; i < n; i++) {
      var x = of(nums[i][0]), v = vals[i][0];
      if (!x || gone(nums[i][0])) continue;
      if (typeof v === 'number') x[0].done.push(x[1]); else if (v === 'started') x[0].started.push(x[1]);
    }
  }
  Object.keys(pins()).forEach(function (num) { var x = of(num); if (x && !gone(num)) x[0].joined.push(x[1]); });
  cache.put(key, JSON.stringify(out), 30);
  return out;
}

// For teachers: the words most often missed, from the Daily tab, for one quiz day or all of them. lists[0] is everyone,
// lists[1-3] the three classes; each word is [word, times asked, times wrong, [the wrong answers given most, up to 3]].
// Second tries and students who moved away are left out. Kept for 60 seconds.
function hard(m) {
  var cache = CacheService.getScriptCache(), key = 'hard.' + m.date, kept = cache.get(key);
  if (kept) return JSON.parse(kept);
  var all = wordTally(m.date), lists = all.tally.map(function (t) {
    return Object.keys(t).map(function (w) { return t[w]; }).filter(function (e) { return e[2] > 0; })
      .sort(function (a, b) { return b[2] / b[1] - a[2] / a[1] || b[2] - a[2]; }).slice(0, 40)
      .map(function (e) { return [e[0], e[1], e[2], topWrong(e)]; });
  });
  var out = { ok: true, date: m.date, takers: all.takers, lists: lists };
  cache.put(key, JSON.stringify(out), 60);
  return out;
}
function topWrong(e) { return Object.keys(e[3]).sort(function (a, b) { return e[3][b] - e[3][a]; }).slice(0, 3); }
// Every word asked on that day ('all': every day), for everyone and for each class: [word, times asked, times wrong, { wrong answer: how often }]
function wordTally(date) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily'), tally = [{}, {}, {}, {}], takers = [0, 0, 0, 0];
  var n = s ? s.getLastRow() - 1 : 0;
  if (n > 0) s.getRange(2, 1, n, 8 + QUESTIONS).getValues().forEach(function (r) {
    var num = +r[0], c = Math.floor(num / 100) - 10;
    if (r[4] !== 'finished' || String(r[7]).indexOf('SECOND TRY') >= 0 || !(c >= 1 && c <= 3) || gone(num)) return;
    if (date !== 'all' && day(r[1]) !== date) return;
    takers[0]++; takers[c]++;
    r.slice(8, 8 + QUESTIONS).forEach(function (cell) {
      var t = String(cell).replace(/^'/, ''), ok = / ○$/.test(t), x = t.match(/^(.*) × \((.*)\)$/), w = ok ? t.slice(0, -2) : x && x[1];
      if (!w) return;
      [0, c].forEach(function (k) {
        var e = tally[k][w] || (tally[k][w] = [w, 0, 0, {}]);
        e[1]++; if (!ok) { e[2]++; e[3][x[2]] = (e[3][x[2]] || 0) + 1; }
      });
    });
  });
  return { tally: tally, takers: takers };
}

// The days this student finished (the scores are left out on purpose: they are only for the teacher), and the days a teacher
// has reset that they have not started again, each with the IDs of the attempts taken away: [day, [IDs]].
// Daily is only read when there is such a day.
function quizzes(num) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary'), days = quizDays();
  var r = rowOf(s, num);
  if (!r) return { days: [], resets: [] };
  var row = s.getRange(r, 2, 1, days.length).getValues()[0];
  var resets = days.filter(function (d, i) { return row[i] === 'reset'; }).map(function (d) { return [d, []]; });
  if (resets.length) {
    var t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily'), n = t.getLastRow() - 1;
    var who = n > 0 ? t.getRange(2, 1, n, 2).getValues() : [], ids = n > 0 ? t.getRange(2, ID_COL, n, 1).getValues() : [];
    who.forEach(function (x, i) {
      if (String(x[0]) !== String(num) || String(ids[i][0]).indexOf(RESET) !== 0) return;
      resets.forEach(function (y) { if (y[0] === day(x[1])) y[1].push(String(ids[i][0]).slice(RESET.length)); });
    });
  }
  return { days: days.filter(function (d, i) { return typeof row[i] === 'number'; }), resets: resets };
}

// The leaderboard a game may see. First-years and second-years never see each other: a student gets only their own year
// (checked with their PIN), a teacher gets both, and an older game that sends no number gets the first-years.
function boardFor(m) {
  var all = board();
  if (m.num !== undefined && !pinOk(m)) return { ok: false, error: 'pin' };
  if (m.num !== undefined && isTest(m.num)) return all;
  var year = m.num !== undefined && isSecond(m.num) ? '2' : '1';
  return { ok: true, raid: true, rows: all.rows.filter(function (r) { return String(r[0]).charAt(0) === year; }) };
}
// Everyone who has played: [number, words, stage, level, quizzes done, look, right answers in practice]. Kept for a minute, so a whole class can look at once.
function board() {
  var cache = CacheService.getScriptCache(), kept = cache.get('board');
  if (kept) return JSON.parse(kept);
  var p = progressTab(), s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary'), done = {};
  s.getRange(3, 1, students().length, quizDays().length + 1).getValues().forEach(function (r) {
    done[r[0]] = r.slice(1).filter(function (v) { return typeof v === 'number'; }).length;
  });
  var rows = [];
  [p, progressTab(SECOND_TAB)].forEach(function (t) { // both years: each game shows its own year's students
    rows = rows.concat(t.getRange(2, 1, Math.max(1, t.getLastRow() - 1), 9).getValues().filter(function (r) { return r[8] > 0 && !apart(r[0]); }).map(function (r) {
      return [+r[0], +r[1], +r[2], +r[3], done[r[0]] || 0, JSON.parse(r[7]), +r[5] || 0];
    }));
  });
  var out = { ok: true, rows: rows, raid: true }; // raid: tells the game that this script keeps the highest stage, which New Winter needs
  try { cache.put('board', JSON.stringify(out), 60); } catch (x) { } // too big to keep: it is simply read again
  return out;
}

// ---- the class boss: the damage of every student, in the tab 'Class boss' (made by the first fight). Each class has one boss at a time:
// 10,000,000 health, and each one after it has twice as much, without end. Which boss a class is at follows from the class's damage alone.
// There are columns for 20 bosses: with every student doing the most a fight can (RAID_TOP), twice a day, boss 20 would fall after seven years.
// At the top: each class's damage, fights, how many bosses it has defeated, the boss it is at and the health that one has left. Under it one row for every student: all their damage, their
// fights, the last one, and the damage they did to each boss. Gold = the most in the class to that boss (its winner, once it has fallen).
// Hidden columns: how many fights each student had at each boss (the game shares out the gold by them), and each fight's damage, so the
// same fight sent twice, or by two devices, is only counted once. The top rows are frozen, so sorting the tab never moves them.
var RAID_TAB = 'Class boss', RAID_FIRST = 1e7, RAID_BOSSES = 20, RAID_HEAD = 9, RAID_CLASSES = ['11', '12', '13', '21', '22', '23'];
var RAID_AT = 5, RAID_FIGHTS = RAID_AT + RAID_BOSSES, RAID_LOG = RAID_FIGHTS + RAID_BOSSES; // the columns: boss 1, fights at boss 1, the fights
var RAID_LEAST = 5, RAID_TOP = 5e7; // right answers before a fight counts, and the most damage one fight can do (a changed save is not believed)
function raidTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName(RAID_TAB);
  if (t) return raidOld(t) ? raidGrow(t) : t;
  t = ss.insertSheet(RAID_TAB);
  var nums = students().concat(seconds()), first = RAID_HEAD + 1;
  room(t, RAID_LOG);
  raidHeads(t);
  t.getRange(first, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
  t.setFrozenRows(RAID_HEAD);
  t.setFrozenColumns(1);
  raidLooks(t);
  return t;
}
// A tab made by version 23 has columns for 10 bosses only: it gets the others, and every number stays with its boss.
function raidOld(t) { return t.getRange(RAID_HEAD, RAID_AT + 10).getValue() === 'Fights at 1'; }
function raidGrow(t) {
  t.insertColumnsAfter(RAID_AT + 19, RAID_BOSSES - 10); // after 'Fights at 10', and then after 'Boss 10'
  t.insertColumnsAfter(RAID_AT + 9, RAID_BOSSES - 10);
  raidHeads(t);
  raidLooks(t);
  return t;
}
function raidHeads(t) {
  var first = RAID_HEAD + 1, bosses = [], fights = [], i;
  for (i = 1; i <= RAID_BOSSES; i++) { bosses.push('Boss ' + i); fights.push('Fights at ' + i); }
  t.getRange(1, 1, 1, 6).setValues([['Class', 'Damage', 'Fights', 'Bosses defeated', 'Boss now', 'Health left']]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
  t.getRange(2, 1, 6, 6).setValues(RAID_CLASSES.map(function (c, k) {
    var r = k + 2, of = function (l) { return '=SUMIFS(' + l + first + ':' + l + ',A' + first + ':A,">=' + c + '01",A' + first + ':A,"<=' + c + '40")'; };
    return [c.charAt(0) + '年' + c.charAt(1) + '組', of('B'), of('C'), '=INT(LOG(B' + r + '/' + RAID_FIRST + '+1,2)+0.0000000001)', '=D' + r + '+1',
      '=MAX(0,1-(B' + r + '-' + RAID_FIRST + '*(2^D' + r + '-1))/(' + RAID_FIRST + '*2^D' + r + '))'];
  }));
  t.getRange(RAID_HEAD, 1, 1, RAID_LOG).setValues([['Student', 'All damage', 'Fights', 'Last fight'].concat(bosses, fights, ['Each fight'])]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
}
function raidLooks(t) {
  var first = RAID_HEAD + 1, a = '$A$' + first + ':$A', all = t.getRange(first, RAID_AT, 600, RAID_BOSSES);
  // gold: the most in the student's own class, in the column c
  var most = function (c, range) { return SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(' + c + first + '>0,' + c + first + '=MAXIFS(' + c + '$' + first + ':' + c + ',' + a + ',">="&INT($A' + first + '/100)*100,' + a + ',"<="&INT($A' + first + '/100)*100+99))')
    .setBackground('#ffd23f').setBold(true).setRanges([range]).build(); };
  t.getRange(1, 1, 700, RAID_LOG).setHorizontalAlignment('center');
  t.getRange('B:B').setNumberFormat('#,##0');
  t.getRange(2, 4, 6, 2).setNumberFormat('0');
  t.getRange(2, 6, 6, 1).setNumberFormat('0.0%');
  t.getRange(first, 4, 600, 1).setNumberFormat('m/d HH:mm');
  all.setNumberFormat('#,##0');
  t.setColumnWidths(2, 1, 120); t.setColumnWidths(3, 1, 84); t.setColumnWidths(4, 1, 120); t.setColumnWidths(RAID_AT, RAID_BOSSES, 100);
  t.hideColumns(RAID_FIGHTS, RAID_BOSSES + 1);
  t.setConditionalFormatRules([most('B', t.getRange(first, 2, 600, 1)), most(col(RAID_AT), all)]);
  t.setTabColor('#e06666');
}
// what boss a class is at after this much damage, from 0, and how much of its health is left (the same as raidAt in js/practice-core.js)
function raidAt(sum) {
  var n = 0;
  while (n < RAID_BOSSES - 1 && sum >= RAID_FIRST * (Math.pow(2, n + 1) - 1)) n++;
  return { n: n, left: RAID_FIRST * Math.pow(2, n) - (sum - RAID_FIRST * (Math.pow(2, n) - 1)) };
}
// new damage in a student's row w ([damage to each boss], [fights at each boss], all fights), when the class had done sum (raidAdd in js/practice-core.js)
function raidAdd(w, sum, more, fights) {
  var f = Math.max(0, fights - w[2]);
  while (more > 0) {
    var b = raidAt(sum), k = b.n >= RAID_BOSSES - 1 ? more : Math.min(more, b.left);
    w[0][b.n] += k; w[1][b.n] += f || (!w[1][b.n] && fights ? 1 : 0); f = 0; sum += k; more -= k;
  }
  w[2] = Math.max(w[2], fights);
}
// After a student's sync: the damage of their fights that the tab does not have yet. Nearly every sync has none, and then nothing is read.
// Teachers and test numbers are left out. The class's damage is added up under a lock, so two students at once are both counted.
function raidLog(num, o) {
  var log = o.boss && o.boss.log;
  if (apart(num) || !log || typeof log !== 'object') return;
  var now = {}, last = japanDate(EARLY_HOURS);
  Object.keys(log).sort().slice(-80).forEach(function (k) {
    var f = log[k];
    if (/^20\d\d-\d\d-\d\d[ab]$/.test(k) && k.slice(0, 10) <= last && Array.isArray(f) && f[0] > 0) now[k] = [Math.min(RAID_TOP, Math.floor(f[0])), Math.min(999, whole(f[1], 0))];
  });
  var c = CacheService.getScriptCache(), key = 'raid.' + num, is = JSON.stringify(now);
  if (is === '{}' || c.get(key) === is) return;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return; // the next sync sends the same fights again
  try {
    var t = raidTab(), first = RAID_HEAD + 1, n = t.getLastRow() - RAID_HEAD, all = t.getRange(first, 1, n, 2).getValues(), r = 0, sum = 0, cls = String(num).slice(0, 2);
    all.forEach(function (x, i) { if (String(x[0]) === String(num)) r = first + i; if (String(x[0]).slice(0, 2) === cls) sum += +x[1] || 0; });
    if (!r) { r = first + n; t.getRange(r, 1).setValue(+num); }
    var row = t.getRange(r, 1, 1, RAID_LOG).getValues()[0], had = {}, more = 0, fights = 0, k;
    try { had = JSON.parse(row[RAID_LOG - 1] || '{}'); } catch (x) { }
    for (k in now) { more += Math.max(0, now[k][0] - (had[k] ? had[k][0] : 0)); had[k] = had[k] ? [Math.max(had[k][0], now[k][0]), Math.max(had[k][1], now[k][1])] : now[k]; }
    for (k in had) if (had[k][1] >= RAID_LEAST) fights++;
    var num0 = function (x) { return +x || 0; }, w = [row.slice(RAID_AT - 1, RAID_FIGHTS - 1).map(num0), row.slice(RAID_FIGHTS - 1, RAID_LOG - 1).map(num0), num0(row[2])];
    if (more > 0 || fights > w[2]) {
      raidAdd(w, sum, more, fights);
      var blank = function (x) { return x || ''; };
      t.getRange(r, 2, 1, RAID_LOG - 1).setValues([[num0(row[1]) + more, w[2], new Date()].concat(w[0].map(blank), w[1].map(blank), [JSON.stringify(had)])]);
      c.remove('raidnow');
    }
    c.put(key, is, 21600);
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
// Every class: { '11': { sum: all its damage, who: { '1101': [[damage to each boss], [fights at each boss], all fights] } } }. Kept for a minute,
// or until the next damage.
function raidNow() {
  var c = CacheService.getScriptCache(), kept = c.get('raidnow');
  if (kept) return JSON.parse(kept);
  var out = {}, t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RAID_TAB), n = t ? t.getLastRow() - RAID_HEAD : 0;
  if (t && raidOld(t)) { // made by version 23
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try { raidTab(); } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
  }
  RAID_CLASSES.forEach(function (k) { out[k] = { sum: 0, who: {} }; });
  if (n > 0) t.getRange(RAID_HEAD + 1, 1, n, RAID_LOG - 1).getValues().forEach(function (r) {
    var x = out[String(r[0]).slice(0, 2)], end = 0;
    if (!x || !(r[1] > 0)) return;
    for (var i = 0; i < RAID_BOSSES; i++) if (r[RAID_AT - 1 + i] > 0) end = i + 1;
    var part = function (from) { return r.slice(from - 1, from - 1 + end).map(function (v) { return +v || 0; }); };
    x.sum += +r[1]; x.who[r[0]] = [part(RAID_AT), part(RAID_FIGHTS), +r[2] || 0];
  });
  try { c.put('raidnow', JSON.stringify(out), 60); } catch (x) { }
  return out;
}
// A student hears of the students in their own class only; a teacher of every class. sums: all the damage of each class, to show which one is winning.
function raidFor(m) {
  var all = raidNow(), out = {}, sums = {}, c = String(m.num).slice(0, 2);
  RAID_CLASSES.forEach(function (k) { sums[k] = all[k].sum; });
  if (isTest(m.num)) return { ok: true, raid: all, sums: sums };
  out[c] = all[c];
  return { ok: true, raid: out, sums: sums };
}

// ---- the class castle: the gold each student has given to build their class's castle in the village (the tab 'Class castle', made by the first
// gift). At the top: each class's gold and how many students have given. Under it one row for every student: all they have ever given and when
// they last gave. The game keeps the total in the student's save, so the same gift sent twice, or by two devices, counts once.
var GIFT_TAB = 'Class castle', GIFT_HEAD = 9, GIFT_TOP = 5e10; // the most one student can have given: the whole castle (a changed save is not believed). It was 2e7 before version 27
function giftTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName(GIFT_TAB);
  if (t) return t;
  t = ss.insertSheet(GIFT_TAB);
  var nums = students().concat(seconds()), first = GIFT_HEAD + 1;
  t.getRange(1, 1, 1, 3).setValues([['Class', 'Gold given', 'Students who gave']]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
  t.getRange(2, 1, 6, 3).setValues(RAID_CLASSES.map(function (c) {
    var of = '(B' + first + ':B,A' + first + ':A,">=' + c + '01",A' + first + ':A,"<=' + c + '40"';
    return [c.charAt(0) + '年' + c.charAt(1) + '組', '=SUMIFS' + of + ')', '=COUNTIFS(B' + first + ':B,">0",A' + first + ':A,">=' + c + '01",A' + first + ':A,"<=' + c + '40")'];
  }));
  t.getRange(GIFT_HEAD, 1, 1, 3).setValues([['Student', 'Gold given', 'Last gift']]).setFontWeight('bold').setBackground('#1b2550').setFontColor('#ffffff');
  t.getRange(first, 1, nums.length, 1).setValues(nums.map(function (n) { return [n]; }));
  t.setFrozenRows(GIFT_HEAD);
  t.getRange(1, 1, 700, 3).setHorizontalAlignment('center');
  t.getRange('B:B').setNumberFormat('#,##0');
  t.getRange(first, 3, 600, 1).setNumberFormat('m/d HH:mm');
  t.setColumnWidths(1, 3, 130);
  t.setTabColor('#ffd23f');
  return t;
}
// After a student's sync: what they have given, if it is more than the tab has. Nearly every sync has nothing new, and then nothing is read.
function giftLog(num, o) {
  var n = Math.min(GIFT_TOP, Math.floor(+o.gift) || 0), c = CacheService.getScriptCache(), key = 'gift.' + num;
  if (apart(num) || !(n > 0) || c.get(key) === String(n)) return;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return; // the next sync sends it again
  try {
    var t = giftTab(), first = GIFT_HEAD + 1, count = t.getLastRow() - GIFT_HEAD, all = t.getRange(first, 1, count, 2).getValues(), r = 0, had = 0;
    all.forEach(function (x, i) { if (String(x[0]) === String(num)) { r = first + i; had = +x[1] || 0; } });
    if (!r) { r = first + count; t.getRange(r, 1).setValue(+num); }
    if (n > had) { t.getRange(r, 2, 1, 2).setValues([[n, new Date()]]); c.remove('castlenow'); }
    c.put(key, String(n), 21600);
  } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
// Every class: { sums: { '11': all its gold }, who: { '1101': what they gave } }. Kept for a minute, or until the next gift.
function castleNow() {
  var c = CacheService.getScriptCache(), kept = c.get('castlenow');
  if (kept) return JSON.parse(kept);
  var out = { sums: {}, who: {} }, t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(GIFT_TAB), n = t ? t.getLastRow() - GIFT_HEAD : 0;
  RAID_CLASSES.forEach(function (k) { out.sums[k] = 0; });
  if (n > 0) t.getRange(GIFT_HEAD + 1, 1, n, 2).getValues().forEach(function (r) {
    var k = String(r[0]).slice(0, 2);
    if (out.sums[k] === undefined || !(r[1] > 0)) return;
    out.sums[k] += +r[1]; out.who[r[0]] = +r[1];
  });
  try { c.put('castlenow', JSON.stringify(out), 60); } catch (x) { }
  return out;
}
// A student hears of the classes in their own year, how many classmates have given, and what the Sheet has of their own gifts.
// who (version 26): the students of their own class who have given and how much, the most first, for the castle's list. Never another
// class's; a teacher gets every class.
function castleFor(m) {
  var all = castleNow(), out = { ok: true, castle: {}, who: {}, mine: all.who[m.num] || 0 }, year = isTest(m.num) ? '' : String(m.num).charAt(0);
  RAID_CLASSES.forEach(function (k) {
    if (year && k.charAt(0) !== year) return;
    var gave = Object.keys(all.who).filter(function (n) { return n.slice(0, 2) === k; });
    out.castle[k] = [all.sums[k], gave.length];
    if (!year || String(m.num).slice(0, 2) === k) out.who[k] = gave.map(function (n) { return [n, all.who[n]]; }).sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; });
  });
  return out;
}

// For teachers: every student who has signed up or played, both years. Each row is [number, words mastered, stage, level,
// questions answered, right answers, last played (ms, 0 = never), look (or null), quizzes done, practice in the last 7 days].
// Kept for a minute.
function roster() {
  var cache = CacheService.getScriptCache(), kept = cache.get('roster');
  if (kept) return JSON.parse(kept);
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary'), done = {}, week = {}, seen = {}, rows = [];
  s.getRange(3, 1, students().length, quizDays().length + 1).getValues().forEach(function (r) {
    done[r[0]] = r.slice(1).filter(function (v) { return typeof v === 'number'; }).length;
  });
  // practice in the last 7 days, added up here from the day columns (not read from column B, which is a formula)
  var p = practiceTab(), n = p.getLastRow() - 1, w = p.getLastColumn(), from = japanDate(-6 * 24), to = japanDate(0);
  if (n > 0 && w >= PDAY) {
    var all = p.getRange(1, 1, n + 1, w).getValues(), keep = [];
    all[0].forEach(function (h, i) { var d = day(h); if (i >= PDAY - 1 && d >= from && d <= to) keep.push(i); });
    for (var i = 1; i <= n; i++) week[all[i][0]] = keep.reduce(function (a, k) { return a + (+all[i][k] || 0); }, 0);
  }
  [progressTab(), progressTab(SECOND_TAB)].forEach(function (t) {
    t.getRange(2, 1, Math.max(1, t.getLastRow() - 1), 9).getValues().forEach(function (r) {
      if (!(r[8] > 0) || apart(r[0]) || gone(r[0])) return;
      var look = null; try { look = JSON.parse(r[7]); } catch (x) { }
      seen[r[0]] = 1;
      rows.push([+r[0], +r[1] || 0, +r[2] || 1, +r[3] || 1, +r[4] || 0, +r[5] || 0, played(r[6]), look, done[r[0]] || 0, week[r[0]] || 0]);
    });
  });
  Object.keys(pins()).forEach(function (k) { if (!seen[k] && !apart(k) && !gone(k)) rows.push([+k, 0, 1, 1, 0, 0, 0, null, done[k] || 0, 0]); });
  var out = { ok: true, rows: rows };
  try { cache.put('roster', JSON.stringify(out), 60); } catch (x) { }
  return out;
}
// Last played, as the time in ms (the Sheet may have turned the text into a date)
function played(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') return v.getTime() || 0;
  var t = Date.parse(String(v).replace(' ', 'T') + '+09:00');
  return t > 0 ? t : 0;
}
// For teachers: one student's page. save: their practice (as the game keeps it), quiz: their score for each quiz day
// ('' none, 'started', 'reset'), practice: [day, questions answered] for each day in the Practice tab up to today.
function profile(num) {
  var t = progressTab(num), r = rowOf(t, num), out = { ok: true, num: +num, save: null, look: null, last: 0, quiz: [], practice: [] };
  if (r) {
    var row = t.getRange(r, 1, 1, PROGRESS.length).getValues()[0];
    out.save = row[9] ? String(row[9]) : null; out.last = played(row[6]);
    try { out.look = row[7] ? JSON.parse(row[7]) : null; } catch (x) { }
  }
  if (!isSecond(num)) {
    var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary'), q = rowOf(s, num);
    if (q) out.quiz = s.getRange(q, 2, 1, quizDays().length).getValues()[0].map(function (v) { return typeof v === 'number' || v === 'started' || v === 'reset' ? v : ''; });
  }
  var p = practiceTab(), k = rowOf(p, num), w = p.getLastColumn(), today = japanDate(0);
  if (k && w >= PDAY) {
    var head = p.getRange(1, PDAY, 1, w - PDAY + 1).getValues()[0], vals = p.getRange(k, PDAY, 1, w - PDAY + 1).getValues()[0];
    head.forEach(function (h, i) { var d = day(h); if (/^\d{4}-\d\d-\d\d$/.test(d) && d <= today) out.practice.push([d, +vals[i] || 0]); });
    out.practice.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
  }
  return out;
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

// ---- the student tabs: Students, Classes and Hard words, for reading only. They are made from the other tabs, and written again each
// time the Sheet is opened on a computer, from the menu Eigo Tango → Update the student tabs, and by setup(). Nothing here runs while
// a student plays or takes a quiz, so it can never slow the game down. Anything typed into these three tabs is written over.
// Students: one row for each student. Classes: the six classes side by side, who to check on, who did well, when the quiz is taken.
// Hard words: the words most often wrong, in the quizzes and in practice.
var LOW_SCORE = 9, AWAY_DAYS = 5, LAST_DAYS = 14; // a low quiz average; days without playing before it is mentioned; days in the small chart
var CLASSES = ['11', '12', '13', '21', '22', '23'], NAVY = '#1b2550';
var NOTE_COLOURS = { red: '#f4b6b0', yellow: '#fff2a8', green: '#d4efc9', grey: '#eeeeee', none: '#ffffff' };
// the words of each quiz day (RANGES in js/quiz-core.js) and words 401-1400 in order (js/words.js); tools/test-report.js checks both
var QUIZ_WORDS = [[401, 443], [444, 490], [491, 537], [538, 583], [584, 626], [627, 670], [671, 710], [711, 755], [756, 799], [800, 842],
  [843, 881], [882, 923], [924, 966], [967, 1000], [1001, 1061], [1062, 1130], [1131, 1197], [1198, 1257], [1258, 1330], [1331, 1400]];
var FIRST_WORD = 401, WORD_LIST = (
  'debate|criticize|accuse|insist|object|protest|controversial|bound|bet|demand|desire|praise|honor|chat|refer|mention|convey|demonstrate|emphasize|' +
  'exaggerate|reply|respond|whisper|remark|observe|theory|analysis|phenomenon|device|experiment|chemical|fuel|nuclear|statistics|pursue|accomplish|' +
  'overcome|fulfill|devote|strive|aim|challenge|trial|dizzy|appetite|starve|mental|rest|surgery|disease|stomachache|symptom|cancer|ambulance|recover|sore|' +
  'swell|cough|bleed|faint|exhaust|cure|disabled|stiff|muscle|tongue|sense|sweat|gender|nationality|citizen|civil|racial|rural|domestic|global|suburb|' +
  'border|burden|impact|status|equal|relationship|reputation|trend|service|religion|moral|standard|prosperity|crisis|prejudice|discrimination|charity|' +
  'benefit|welfare|community|individual|official|immigrant|volunteer|interact|contribute|abolish|impose|access|duty|responsible|policy|elect|industry|' +
  'income|profit|tax|expense|debt|deposit|charge|wage|recession|consume|waste|invest|import|financial|hire|employ|resign|qualify|assign|occupation|career|' +
  'profession|unemployment|document|department|branch|retail|colleague|system|structure|architecture|construction|function|surface|aspect|edge|makeup|' +
  'consist|compose|attach|connect|relate|associate|stick|thief|crime|motive|punish|violate|legal|enemy|conflict|compete|defeat|victim|obstacle|harm|' +
  'invade|endanger|interrupt|spoil|spectator|relative|departure|destination|transportation|vehicle|baggage|via|lead|rise|flow|burst|melt|commute|' +
  'accompany|emit|progress|advance|deal|handle|treat|clue|restrict|limit|forbid|ban|refuse|reject|persuade|convince|inspire|discourage|promote|boost|' +
  'expand|extend|broaden|spread|tie|fasten|fix|install|resist|obey|engage|bump|bend|hug|stare|gaze|glance|glimpse|stretch|stumble|press|drag|lean|scratch|' +
  'bow|nod|sigh|yawn|sneeze|bury|perform|adopt|escape|scatter|fold|hang|release|strike|beat|protect|twist|skip|expose|stir|shake|polish|attend|imitate|' +
  'conduct|struggle|burn|cheat|participate|exist|arise|occur|involve|require|counterpart|advent|maintain|last|persist|examine|gain|obtain|acquire|search|' +
  'logical|scholarship|instruction|determine|conclude|distinguish|classify|estimate|organize|recognize|suppose|assume|care|approve|notice|aware|conscious|' +
  'concerned|regard|commit|doubt|memorize|forgive|grant|recall|outlook|perspective|abandon|eliminate|rid|remove|resource|conservation|preserve|disaster|' +
  'planet|environment|horizon|layer|agriculture|crop|soil|weed|pollen|drown|leak|climate|atmosphere|forecast|humid|tropical|solar|species|pesticide|' +
  'extinct|feed|energetic|greedy|brave|generous|intellectual|curious|imaginative|afford|eager|selfish|aggressive|cruel|addicted|stubborn|bold|guilty|' +
  'innocent|sincere|modest|stupid|indifferent|punctual|coward|precise|accurate|proper|tidy|efficient|reasonable|significant|precious|essential|' +
  'fundamental|outweigh|critical|serious|complex|complicated|delicate|plain|obvious|remarkable|outstanding|various|diversity|sort|marvelous|active|' +
  'positive|pure|steady|flexible|ripe|stable|negative|vague|weird|rough|severe|passive|vain|fake|risky|odd|ignorant|contrast|valid|rare|casual|available|' +
  'practical|abstract|brand-new|secondhand|rapid|urgent|shallow|sharp|calm|naked|independent|tense|narrow|vacant|vivid|awkward|objective|manual|alike|' +
  'alien|tend|deserve|fragment|range|scale|unique|particular|typical|general|ordinary|account|calculate|measure|decline|split|volume|proportion|dozen|' +
  'amount|mass|shortage|enormous|spare|arrange|adapt|match|fit|emergency|occasion|accidental|current|temporary|permanent|previous|former|contemporary|' +
  'lately|immediately|deadline|decade|supply|replace|exchange|substitute|submit|alternative|deliver|enclose|envelope|trick|load|content|household|good|' +
  'luxury|credit|questionnaire|reservation|fuss|reward|farewell|reception|portion|laundry|nap|wake|vending machine|grocery|appointment|consult|register|' +
  'dye|subscribe|guarantee|wipe|sweep|transfer|divorce|fate|destiny|flavor|perfume|ingredient|bitter|aisle|track|district|facility|height|distant|locate|' +
  'occupy|surround|classical|civilization|heritage|script|tale|literature|tragedy|poetry|biography|term|proverb|dialect|fluent|translate|define|interpret|' +
  'quote|literally|indicate|reveal|announce|broadcast|prove|advertise|clarify|seek|entertain|amuse|attract|fascinate|absorb|fond|scare|alarm|amaze|' +
  'irritate|upset|puzzle|confuse|bore|frustrate|disappoint|embarrass|ashamed|uneasy|hesitate|reluctant|tremble|boast|jealous|envy|yell|respect|despair|' +
  'emotion|sympathy|shame|confidence|courage|passion|sorrow|ignore|offend|depress|owe|fear|method|medium|means|extent|extremely|total|largely|moderate|' +
  'somewhat|subtle|possibly|eventually|necessarily|frankly|ironically|moreover|otherwise|regardless|worth|according to|despite|propose|dismiss|bless|' +
  'glory|compliment|feast|declare|highlight|imply|recite|ray|radiation|laboratory|oxygen|molecule|compound|tissue|cell|gene|substance|solid|satellite|' +
  'orbit|launch|attempt|capacity|capable|attain|desperate|dedicate|pain|strain|remedy|pharmacy|physician|disorder|pregnant|clinical|heal|infect|ankle|' +
  'thumb|forehead|chin|chest|breast|lung|organ|vision|skeleton|sensation|code|agenda|liberty|committee|humanity|mankind|authority|justice|insurance|' +
  'hardship|poverty|chaos|isolation|region|proof|warranty|principle|origin|setting|mission|project|monument|revolution|contract|infrastructure|negotiate|' +
  'cooperate|restore|found|conservative|affair|agency|council|kingdom|republic|empire|aid|reform|minister|parliament|territory|poll|fortune|property|fund|' +
  'stock|labor|overwork|firm|union|administration|secretary|editor|client|recruit|basis|element|constitute|unify|combine|unite|link|relevant|murder|' +
  'arrest|prison|vice|witness|bullet|sword|wound|triumph|military|strategy|conquer|defend|dominate|rob|deprive|devastate|crash|hazard|debris|orphan|slave|' +
  'acquaintance|merchant|resident|crew|chase|proceed|fade|dissolve|float|sink|bounce|transform|shift|modify|revise|enhance|lower|voyage|confirm|ensure|' +
  'address|approach|resolve|settle|enrich|warn|force|appeal|applause|leap|grab|seize|cast|stun|illuminate|uncover|mend|react|endure|bind|encounter|trace|' +
  'undergo|seal|incorporate|emerge|unfold|derive|generate|possess|retain|secure|capture|monitor|investigate|detect|inquiry|specialize|semester|biology|' +
  'ecology|philosophy|geography|institution|faculty|intermediate|notion|concept|meditation|insight|caution|will|option|prospect|cherish|intend|suspect|' +
  'identify|permit|acknowledge|perceive|evaluate|cultivate|shade|breeze|desert|fog|moisture|damp|path|trail|stream|tide|reef|habitat|volcano|mine|swallow|' +
  'web|mosquito|cattle|kitten|organism|wildlife|beast|ape|flock|vein|breed|reproduce|talkative|earnest|diligent|principal|prime|definite|evident|' +
  'prominent|marked|grace|charm|fancy|rational|magnificent|superior|loyal|horrible|miserable|dull|nasty|insane|ridiculous|rotten|notorious|evil|mess|vast|' +
  'huge|tiny|sphere|strip|vessel|internal|mobile|steep|intense|inevitable|neutral|brief|bare|mutual|potential|tough|conventional|supreme|resemble|' +
  'contrary|category|scope|given|peculiar|sufficient|numerous|substantial|unit|diameter|arithmetic|quantity|deficiency|maximum|bunch|lessen|era|session|' +
  'pause|annual|eternal|initial|prior|subsequent|meanwhile|routine|souvenir|brick|pole|mischief|superstition|storage|shelter|garment|canal|cabinet|' +
  'incident|circumstance|fetch|distribute|purchase|statue|sculpture|myth|craft|journal|encyclopedia|heaven|funeral|soul|priest|faith|sacred|divine|Muslim|' +
  'context|singular|command|instance|dialogue|usage|vowel|pronoun|accent|outline|remote|ambition|temper|affection|enthusiasm|rage|incredible|chuckle|dare|' +
  'scream|soothe|tempt|scold|oppress|threaten|mourn|sacrifice|curse|stem|trigger|consequence|process|resort|formula|procedure|extraordinary|absolute|' +
  'overwhelming|altogether|entire|tremendous|sheer|partial|barely|approximately|frequently|apparently|merely|nevertheless|somehow|thus|afterward|' +
  'on behalf of'
).split('|');

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Eigo Tango').addItem('Update the student tabs', 'report').addToUi();
  if (SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Summary')) report();
}
// again: true also redoes the headings, colours and chart (setup does this)
function report(again) {
  var all = reportStudents(), at = 'Updated ' + when().slice(5, 16).replace('-', '/') + '. It updates each time the Sheet is opened, or from the menu: Eigo Tango → Update the student tabs.';
  studentsTab(all, at, again === true);
  classesTab(all, at, again === true);
  hardTab(all, at, again === true);
}
function mean(list) { return list.length ? list.reduce(function (a, b) { return a + b; }, 0) / list.length : ''; }
function round1(v) { return v === '' ? '' : Math.round(v * 10) / 10; }
function className(c) { return c.charAt(0) + '年' + c.charAt(1) + '組'; }

// Everything the tabs show about each student, from Summary, Practice and the saved games. Only reads.
function reportStudents() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), today = japanDate(0), days = quizDays(), quiz = {}, practice = {}, rows = {}, back = [], i;
  ss.getSheetByName('Summary').getRange(3, 1, students().length, days.length + 1).getValues().forEach(function (r) { quiz[r[0]] = r.slice(1); });
  for (i = LAST_DAYS - 1; i >= 0; i--) back.push(japanDate(-24 * i));
  var p = ss.getSheetByName(PRACTICE_TAB);
  if (p && p.getLastRow() > 1) {
    var all = p.getRange(1, 1, p.getLastRow(), p.getLastColumn()).getValues(), head = all[0].map(day);
    var cols = back.map(function (d) { return head.indexOf(d, PDAY - 1); });
    all.slice(1).forEach(function (r) { practice[r[0]] = cols.map(function (k) { return k < 0 ? 0 : +r[k] || 0; }); });
  }
  [progressTab(), progressTab(SECOND_TAB)].forEach(function (t) {
    if (t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, PIN_COL).getValues().forEach(function (r) { rows[r[0]] = r; });
  });
  var next = days.filter(function (d) { return d < today; }).length; // the place of today's quiz in the list; before the first day: the first
  return students().concat(seconds()).filter(function (n) { return !gone(n); }).map(function (n) {
    var r = rows[n] || [], o = read(r[9] ? String(r[9]) : '{}') || {}, w = o.words || {}, q = isSecond(n) ? null : quiz[n] || [], k;
    var s = { num: n, cls: String(n).slice(0, 2), quiz: !!q, words: w, last: r[8] > 0 ? played(r[6]) : 0, asked: whole(o.asked, 0), right: 0, days: practice[n] || back.map(function () { return 0; }),
      practised: whole(o.pdays, 0), mastered: 0, golden: 0, stage: whole(o.stage, 1), level: whole(o.level, 1), winters: o.winter ? whole(o.winter.n, 0) : 0 };
    s.right = Math.min(s.asked, whole(o.right, 0));
    s.top = Math.max(s.stage, whole(o.top, 0));
    s.week = s.days.slice(-7).reduce(function (a, b) { return a + b; }, 0);
    s.away = s.last ? Math.max(0, Math.round((Date.parse(today) - Date.parse(Utilities.formatDate(new Date(s.last), ZONE, 'yyyy-MM-dd'))) / 864e5)) : '';
    var missed = [];
    for (k in w) if (Array.isArray(w[k])) {
      if (w[k][0] >= 3) { s.mastered++; if (w[k][4] >= 3) s.golden++; }
      else if (w[k][2] >= 2 && WORD_LIST[k - FIRST_WORD]) missed.push([WORD_LIST[k - FIRST_WORD], w[k][2]]);
    }
    s.review = missed.sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3).map(function (x) { return x[0]; }).join(', ');
    s.scores = (q || []).filter(function (v) { return typeof v === 'number'; });
    s.missed = q ? days.filter(function (d, j) { return d < today && (q[j] === '' || q[j] === undefined); }).length : 0;
    s.average = round1(mean(s.scores));
    s.change = s.scores.length >= 5 ? round1(mean(s.scores.slice(-3)) - mean(s.scores.slice(0, -3))) : '';
    s.signed = String(r[PIN_COL - 1] === undefined ? '' : r[PIN_COL - 1]).trim() !== '' || r[8] > 0 || s.scores.length > 0;
    var at = q && QUIZ_WORDS[next + (typeof q[next] === 'number' ? 1 : 0)], known = 0; // the quiz they take next, as in the game
    if (at) for (k = at[0]; k <= at[1]; k++) if (Array.isArray(w[k]) && w[k][0] >= 3) known++;
    s.ready = at ? known / (at[1] - at[0] + 1) : '';
    s.note = noteFor(s);
    return s;
  });
}
// What a teacher should know about a student, in plain words, with its colour. order: how soon to look at them (0: no need).
function noteFor(s) {
  if (!s.signed) return { text: 'Not signed up yet', colour: 'grey', order: 0 };
  var bad = [], order = 0, add = function (text, much) { bad.push(text); order += much; };
  if (s.missed >= 2) add('Missed ' + s.missed + ' quizzes', s.missed >= 3 ? 10 + s.missed : 5);
  if (s.scores.length >= 2 && s.average < LOW_SCORE) add('Low quiz scores', 10);
  if (s.change !== '' && s.change <= -3) add('Quiz scores going down', 5);
  if (!s.asked) add('Has not practised yet', 4); else if (s.away >= AWAY_DAYS) add('Not played for ' + s.away + ' days', 3);
  if (s.asked >= 50 && s.right / s.asked < 0.6) add('Often wrong in practice', 3);
  if (bad.length) return { text: bad.join(' · '), colour: order >= 10 ? 'red' : 'yellow', order: order };
  if (s.scores.length >= 3 && !s.missed && s.scores.every(function (v) { return v >= PASS; })) return { text: 'Passed every quiz', colour: 'green', order: 0 };
  if (s.change !== '' && s.change >= 3) return { text: 'Quiz scores going up', colour: 'green', order: 0 };
  return { text: '', colour: 'none', order: 0 };
}

// A report tab, made the first time beside the Dashboard. made: true when it is new.
function reportTab(name, place) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName(name);
  return t ? { tab: t, made: false } : { tab: ss.insertSheet(name, place), made: true };
}
function heading(t, r, c, names) { t.getRange(r, c, 1, names.length).setValues([names]).setFontWeight('bold').setBackground(NAVY).setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true); }
function section(t, r, c, text) { t.getRange(r, c).setValue(text).setFontSize(13).setFontWeight('bold'); }
// exactly n rows of this width: the rest is filled with empty cells, so nothing is left from last time
function fill(rows, n, width) {
  var out = [];
  for (var i = 0; i < n; i++) { var r = (rows[i] || []).slice(); while (r.length < width) r.push(''); out.push(r); }
  return out;
}

// [group, heading, width, what it means, number format, value]
var STUDENT_COLS = [
  ['', 'Student', 66, '', '0', function (s) { return s.num; }],
  ['', 'Class', 66, '', '@', function (s) { return className(s.cls); }],
  ['', 'What to know', 310, 'Red: look at this student first. Yellow: keep an eye on them. Green: doing well. Grey: not signed up.', '@', function (s) { return s.note.text; }],
  ['Quiz', 'Done', 56, 'Quizzes finished.', '0', function (s) { return s.quiz ? s.scores.length : ''; }],
  ['Quiz', 'Missed', 60, 'Quiz days that have passed with no quiz taken. A make-up brings it down.', '0', function (s) { return s.quiz ? s.missed : ''; }],
  ['Quiz', 'Average', 66, 'Average quiz score, out of 15. 12 is a pass.', '0.0', function (s) { return s.average; }],
  ['Quiz', 'Change', 66, 'The average of the last 3 quizzes compared with the ones before. Needs 5 quizzes.', '▲ 0.0;▼ 0.0;"same"', function (s) { return s.change; }],
  ['Quiz', 'Ready for next quiz', 78, 'How many of the next quiz\'s words they have mastered in practice.', '0%', function (s) { return s.ready; }],
  ['Practice', 'Last 14 days', 130, 'One bar for each day, today on the right. A taller bar is more questions, compared with their own best day.', '', function (s) {
    return s.days.some(Boolean) ? '=SPARKLINE({' + s.days.join(',') + '},{"charttype","column";"color","#57b85e";"ymin",0})' : ''; }],
  ['Practice', 'Questions, last 7 days', 84, 'Practice questions answered in the last 7 days.', '#,##0', function (s) { return s.week; }],
  ['Practice', 'Practice days', 72, 'Days with 15 or more right answers.', '0', function (s) { return s.practised; }],
  ['Practice', 'Right', 60, 'How often they are right in practice.', '0%', function (s) { return s.asked ? s.right / s.asked : ''; }],
  ['Practice', 'Last played', 92, '', '[=0]"Today";[=1]"Yesterday";0" days ago"', function (s) { return s.away; }],
  ['Words', 'Mastered', 74, 'Words with 3 stars (6 right answers). Year 1 has 1000 words, Year 2 has 374.', '0', function (s) { return s.mastered; }],
  ['Words', 'Golden', 62, 'Mastered words typed right again 1, 2 and 4 days later: the ones they will really remember.', '0', function (s) { return s.golden; }],
  ['Words', 'Words to review', 220, 'The words they miss most and have not mastered yet.', '@', function (s) { return s.review; }],
  ['Game', 'New Winters', 72, 'Times they started the climb again from stage 1 for snow crystals (possible after stage 30).', '0', function (s) { return s.winters; }],
  ['Game', 'Highest stage', 72, 'The highest stage they have ever reached.', '0', function (s) { return s.top; }],
  ['Game', 'Stage now', 62, 'A New Winter puts this back to 1.', '0', function (s) { return s.stage; }],
  ['Game', 'Level', 56, 'A New Winter puts this back to 1.', '0', function (s) { return s.level; }]
];
function studentsTab(all, at, again) {
  var x = reportTab('Students', 1), t = x.tab, W = STUDENT_COLS.length, n = all.length;
  if (x.made || again) studentsLooks(t, W, n);
  t.getRange(2, 1).setValue(at);
  t.getRange(5, 1, n, W).setValues(all.map(function (s) {
    return STUDENT_COLS.map(function (c, i) { return s.signed || i < 3 ? c[5](s) : ''; });
  }));
  t.getRange(5, 3, n, 1).setBackgrounds(all.map(function (s) { return [NOTE_COLOURS[s.note.colour]]; }));
}
function studentsLooks(t, W, n) {
  var bands = { '': NAVY, Quiz: '#2f6db5', Practice: '#2e7d4f', Words: '#7a4fa3', Game: '#b5651d' }, first = 5, before = null;
  var at = function (name) { for (var i = 0; i < W; i++) if (STUDENT_COLS[i][1] === name) return t.getRange(first, i + 1, n, 1); };
  room(t, W);
  t.getRange(1, 1).setValue('Students').setFontSize(18).setFontWeight('bold');
  t.getRange(2, 1).setFontColor('#666666');
  t.getRange(3, 1, 1, W).setValues([STUDENT_COLS.map(function (c) { var name = c[0] === before ? '' : c[0]; before = c[0]; return name; })])
    .setBackgrounds([STUDENT_COLS.map(function (c) { return bands[c[0]]; })]).setFontColor('#ffffff').setFontWeight('bold');
  heading(t, 4, 1, STUDENT_COLS.map(function (c) { return c[1]; }));
  t.getRange(4, 1, 1, W).setBackgrounds([STUDENT_COLS.map(function (c) { return bands[c[0]]; })]).setNotes([STUDENT_COLS.map(function (c) { return c[3]; })]);
  STUDENT_COLS.forEach(function (c, i) { t.setColumnWidth(i + 1, c[2]); if (c[4]) t.getRange(first, i + 1, n, 1).setNumberFormat(c[4]); });
  t.getRange(first, 1, n, W).setHorizontalAlignment('center').setVerticalAlignment('middle');
  at('What to know').setHorizontalAlignment('left').setWrap(true);
  at('Words to review').setHorizontalAlignment('left');
  t.setFrozenRows(4);
  t.setFrozenColumns(3);
  var is = function (range) { return SpreadsheetApp.newConditionalFormatRule().setRanges([range]); };
  t.setConditionalFormatRules([
    is(at('Missed')).whenNumberGreaterThan(2).setBackground('#f4b6b0').build(),
    is(at('Missed')).whenNumberBetween(1, 2).setBackground('#fff2a8').build(),
    is(at('Change')).whenNumberGreaterThan(0).setFontColor('#1e7d34').setBold(true).build(),
    is(at('Change')).whenNumberLessThan(0).setFontColor('#b3261e').setBold(true).build(),
    is(at('Last played')).whenNumberGreaterThan(AWAY_DAYS - 1).setFontColor('#b3261e').build(),
    is(at('New Winters')).whenNumberGreaterThan(0).setBackground('#cfe8ff').setBold(true).build(),
    is(at('Golden')).whenNumberGreaterThan(0).setBackground('#ffe9a8').setBold(true).build(),
    scale(at('Average'), [0, '#e67c73'], [15, '#57bb8a'], [11.5, '#ffe599']),
    scale(at('Ready for next quiz'), [0, '#ffffff'], [1, '#57bb8a']),
    scale(at('Questions, last 7 days'), [0, '#ffffff'], [600, '#57bb8a'], [150, '#d9f0d0']),
    scale(at('Right'), [0.5, '#e67c73'], [0.95, '#57bb8a'], [0.75, '#ffe599']),
    scale(at('Mastered'), [0, '#ffffff'], [400, '#b79ad6'])
  ]);
  if (!t.getFilter()) t.getRange(4, 1, n + 1, W).createFilter(); // the small arrows in the headings: choose one class, or sort
  t.setTabColor('#ffd23f');
}

var CLASS_HEAD = ['Class', 'Signed up', 'Played in the last 7 days', 'Questions each, last 7 days', 'Right in practice', 'Words mastered each', 'Ready for next quiz', 'Quiz average', 'Quizzes missed', 'New Winters'];
var TIMES = [['Before 9:00', 0, 8], ['9:00 to 11:59', 9, 11], ['12:00 to 14:59', 12, 14], ['15:00 to 17:59', 15, 17], ['18:00 to 20:59', 18, 20], ['21:00 or later', 21, 23]];
var CHECK_ON = 15, BEST = 5;
function classesTab(all, at, again) {
  var x = reportTab('Classes', 2), t = x.tab;
  if (x.made || again) classesLooks(t);
  t.getRange(2, 1).setValue(at);
  var of = function (c) { return all.filter(function (s) { return s.cls === c; }); }, sum = function (l, k) { return l.reduce(function (a, s) { return a + s[k]; }, 0); };
  t.getRange(5, 1, 6, CLASS_HEAD.length).setValues(CLASSES.map(function (c) {
    var them = of(c), l = them.filter(function (s) { return s.signed; }), n = l.length, asked = sum(l, 'asked'), scores = [], first = c.charAt(0) === '1';
    l.forEach(function (s) { scores = scores.concat(s.scores); });
    return [className(c), n + ' of ' + them.length, l.filter(function (s) { return s.away !== '' && s.away < 7; }).length, n ? Math.round(sum(l, 'week') / n) : '', asked ? sum(l, 'right') / asked : '',
      n ? Math.round(sum(l, 'mastered') / n) : '', n && l[0].ready !== '' ? mean(l.map(function (s) { return +s.ready || 0; })) : '', round1(mean(scores)), first ? sum(l, 'missed') : '', sum(l, 'winters')];
  }));

  var check = all.filter(function (s) { return s.note.order > 0; }).sort(function (a, b) { return b.note.order - a.note.order || a.num - b.num; });
  t.getRange(12, 1).setValue('Students to check on: ' + check.length);
  t.getRange(14, 1, CHECK_ON, 3).setValues(fill(check.map(function (s) { return [s.num, className(s.cls), s.note.text]; }), CHECK_ON, 3));
  t.getRange(14, 1, CHECK_ON, 1).setBackgrounds(fill(check.map(function (s) { return [NOTE_COLOURS[s.note.colour]]; }), CHECK_ON, 1).map(function (r) { return [r[0] || NOTE_COLOURS.none]; }));
  t.getRange(14 + CHECK_ON, 1).setValue(check.length > CHECK_ON ? 'and ' + (check.length - CHECK_ON) + ' more: see What to know in the Students tab' : '');
  t.getRange(14, 8, 6, 2).setValues(CLASSES.map(function (c) {
    var no = of(c).filter(function (s) { return !s.signed; }).map(function (s) { return s.num; });
    return [className(c), no.length ? no.slice(0, 10).join(', ') + (no.length > 10 ? ' and ' + (no.length - 10) + ' more' : '') : 'Everyone has signed up'];
  }));

  var best = function (c, value) {
    var l = all.filter(function (s) { return s[value] > 0; }).sort(function (a, b) { return b[value] - a[value] || b.mastered - a.mastered; });
    t.getRange(34, c, BEST, 2).setValues(fill(l.map(function (s) { return [s.num, s[value]]; }), BEST, 2));
  };
  best(1, 'winters'); best(4, 'golden'); best(7, 'practised'); best(10, 'change');

  var d = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Daily'), hours = TIMES.map(function () { return []; });
  if (d.getLastRow() > 1) d.getRange(2, 1, d.getLastRow() - 1, 8).getValues().forEach(function (r) {
    if (r[4] !== 'finished' || String(r[7]).indexOf('SECOND TRY') >= 0 || gone(r[0])) return;
    TIMES.forEach(function (h, i) { if (r[2] !== '' && r[2] >= h[1] && r[2] <= h[2]) hours[i].push(+r[3] || 0); });
  });
  t.getRange(43, 1, TIMES.length, 3).setValues(TIMES.map(function (h, i) { return [h[0], hours[i].length, round1(mean(hours[i]))]; }));
}
function classesLooks(t) {
  t.getRange(1, 1).setValue('Classes').setFontSize(18).setFontWeight('bold');
  t.getRange(2, 1).setFontColor('#666666');
  heading(t, 4, 1, CLASS_HEAD);
  section(t, 12, 1, 'Students to check on');
  heading(t, 13, 1, ['Student', 'Class', 'What to know', '', '', '']);
  section(t, 12, 8, 'Not signed up yet');
  heading(t, 13, 8, ['Class', 'Students', '', '', '']);
  section(t, 31, 1, 'Well done');
  [[1, 'Most New Winters', 'New Winters'], [4, 'Most golden words', 'Golden words'], [7, 'Most practice days', 'Practice days'], [10, 'Quiz scores going up', 'Points higher']].forEach(function (b) {
    t.getRange(32, b[0]).setValue(b[1]).setFontWeight('bold');
    heading(t, 33, b[0], ['Student', b[2]]);
  });
  section(t, 41, 1, 'When students take the quiz');
  heading(t, 42, 1, ['Time', 'Quizzes', 'Average score']);
  [[5, 6, 10], [34, BEST, 11], [43, TIMES.length, 3]].forEach(function (b) { t.getRange(b[0], 1, b[1], b[2]).setHorizontalAlignment('center'); });
  t.getRange(14, 1, CHECK_ON, 2).setHorizontalAlignment('center');
  t.getRange(14, 8, 6, 1).setHorizontalAlignment('center');
  t.getRange(14, 3, CHECK_ON, 1).setHorizontalAlignment('left');
  t.getRange(14, 9, 6, 1).setHorizontalAlignment('left').setNumberFormat('@');
  t.getRange(14 + CHECK_ON, 1).setFontColor('#666666');
  t.getRange(5, 5, 6, 1).setNumberFormat('0%');
  t.getRange(5, 7, 6, 1).setNumberFormat('0%');
  t.getRange(5, 8, 6, 1).setNumberFormat('0.0');
  t.getRange(34, 11, BEST, 1).setNumberFormat('0.0');
  t.getRange(43, 3, TIMES.length, 1).setNumberFormat('0.0');
  t.setColumnWidths(1, 12, 104);
  t.setConditionalFormatRules([
    scale(t.getRange(5, 4, 6, 1), [0, '#ffffff'], [300, '#57bb8a']),
    scale(t.getRange(5, 5, 6, 1), [0.5, '#e67c73'], [0.95, '#57bb8a'], [0.75, '#ffe599']),
    scale(t.getRange(5, 7, 6, 1), [0, '#ffffff'], [1, '#57bb8a']),
    scale(t.getRange(5, 8, 6, 1), [0, '#e67c73'], [15, '#57bb8a'], [11.5, '#ffe599']),
    scale(t.getRange(43, 3, TIMES.length, 1), [0, '#e67c73'], [15, '#57bb8a'], [11.5, '#ffe599'])
  ]);
  t.getCharts().forEach(function (c) { t.removeChart(c); });
  t.insertChart(t.newChart().setChartType(Charts.ChartType.COLUMN).addRange(t.getRange(42, 1, TIMES.length + 1, 2)).setPosition(41, 5, 0, 0)
    .setOption('title', 'Quizzes taken at each time of day').setOption('vAxis', { minValue: 0 }).setOption('width', 620).setOption('height', 260)
    .setOption('colors', ['#4a86e8']).setOption('legend', { position: 'none' }).build());
  t.setTabColor('#ffd23f');
}

// The words most often wrong. A word counts once enough answers are in (HARD_LEAST), so one unlucky answer does not put it at the top.
var HARD_ROWS = 30, HARD_LEAST = 5;
function hardTab(all, at, again) {
  var x = reportTab('Hard words', 3), t = x.tab, tally = wordTally('all').tally[0], put = function (c, width, rows) { t.getRange(6, c, HARD_ROWS, width).setValues(fill(rows.length ? rows : [['None yet']], HARD_ROWS, width)); };
  if (x.made || again) hardLooks(t);
  t.getRange(2, 1).setValue(at);
  var worst = function (l) { return l.filter(function (e) { return e[2] > 0; }).sort(function (a, b) { return b[3] - a[3] || b[2] - a[2]; }).slice(0, HARD_ROWS); };
  put(1, 5, worst(Object.keys(tally).map(function (w) { var e = tally[w]; return [w, e[1], e[2], e[2] / e[1], text(topWrong(e).join(', '))]; }).filter(function (e) { return e[1] >= HARD_LEAST; })));
  [['1', 7], ['2', 12]].forEach(function (y) {
    var by = {};
    all.forEach(function (s) {
      if (s.cls.charAt(0) === y[0]) for (var k in s.words) {
        var w = s.words[k], name = WORD_LIST[k - FIRST_WORD];
        if (!name || !Array.isArray(w)) continue;
        var e = by[k] || (by[k] = [name, 0, 0, 0]); // the word, students who tried it, times wrong, times right
        e[1]++; e[2] += whole(w[2], 0); e[3] += Math.max(whole(w[3], 0), [0, 2, 4, 6][w[0]] || 0);
      }
    });
    put(y[1], 4, worst(Object.keys(by).map(function (k) { var e = by[k]; return [e[0], e[1], e[2], e[2] / Math.max(1, e[2] + e[3])]; }).filter(function (e) { return e[1] >= HARD_LEAST; })));
  });
}
function hardLooks(t) {
  t.getRange(1, 1).setValue('Hard words').setFontSize(18).setFontWeight('bold');
  t.getRange(2, 1).setFontColor('#666666');
  section(t, 4, 1, 'In the quizzes (Year 1)');
  heading(t, 5, 1, ['Word', 'Times asked', 'Times wrong', 'Wrong', 'Wrong answers given most']);
  section(t, 4, 7, 'In practice (Year 1)');
  section(t, 4, 12, 'In practice (Year 2)');
  [7, 12].forEach(function (c) { heading(t, 5, c, ['Word', 'Students who tried it', 'Times wrong', 'Wrong']); t.setColumnWidth(c, 130); t.setColumnWidth(c + 1, 104); t.setColumnWidths(c + 2, 2, 78); });
  t.setColumnWidth(1, 130); t.setColumnWidths(2, 3, 78); t.setColumnWidth(5, 260); t.setColumnWidth(6, 30); t.setColumnWidth(11, 30);
  t.getRange(6, 1, HARD_ROWS, 15).setHorizontalAlignment('center');
  t.setConditionalFormatRules([4, 10, 15].map(function (c) {
    t.getRange(6, c, HARD_ROWS, 1).setNumberFormat('0%');
    t.getRange(6, c - 3, HARD_ROWS, 1).setHorizontalAlignment('left').setFontWeight('bold');
    return scale(t.getRange(6, c, HARD_ROWS, 1), [0.1, '#ffffff'], [0.8, '#e67c73']);
  }));
  t.getRange(6, 5, HARD_ROWS, 1).setHorizontalAlignment('left');
  t.setFrozenRows(5);
  t.setTabColor('#ffd23f');
}
