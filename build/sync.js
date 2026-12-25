'use strict';
// ---------- 구글 시트 동기화 ----------
// 휴대폰에 먼저 저장하고, 여기서는 시트로 옮기기만 합니다.
var TABS = {
  log: { name: '기록', cols: { id: '기록ID', at: '저장시각', date: '날짜', slot: '시간대', score: '점수', spots: '위치', acts: '직전상황', helps: '도움된것', exp: '실험ID', arm: '실험조건', extra: '추가질문', memo: '메모' } },
  exp: { name: '실험', cols: { id: '실험ID', title: '이름', a: '해보는조건', b: '평소조건', start: '시작일', end: '종료일', status: '상태' } },
  lab: { name: '검사값', cols: { id: '검사ID', date: '검사일', item: '항목', value: '값', unit: '단위', source: '출처', status: '상태' } },
  todo: { name: '다시받을검사', cols: { id: '일정ID', title: '검사', due: '예정일', note: '이유', status: '상태' } },
  conf: { name: '설정', cols: { id: '항목', value: '값' } }
};
var SHEETS = 'https://sheets.googleapis.com/v4/spreadsheets', DRIVE = 'https://www.googleapis.com/drive/v3/files';
var asks = {}, askNo = 0, token = '';

function fail(code) { var e = new Error(code); e.code = code; return e; }
function getToken(ask) {
  return new Promise(function (ok, no) { var id = ++askNo; asks[id] = { ok: ok, no: no }; Native.token(id, !!ask); });
}
function onToken(id, t, err) { var a = asks[id]; delete asks[id]; if (!a) return; if (t) { token = t; a.ok(t); } else a.no(fail(err || 'unknown')); }

async function call(url, method, body, again) {
  if (!token) await getToken(false);
  var r;
  try { r = await fetch(url, { method: method || 'GET', headers: Object.assign({ Authorization: 'Bearer ' + token }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw fail('network'); }
  if (r.status === 401 && !again) { Native.forget(token); token = ''; return call(url, method, body, true); }
  if (!r.ok) {
    var t = ''; try { t = (await r.json()).error.message || ''; } catch (e) {}
    throw fail(r.status === 404 ? 'gone' : r.status === 403 && /has not been used|disabled/.test(t) ? 'api' : 'http ' + r.status);
  }
  return r.status === 204 ? null : r.json();
}
function A1(name, range) { return encodeURIComponent("'" + name + "'!" + range); }
function letter(n) { var s = ''; for (n++; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; }

/** 전에 만든 시트가 있으면 다시 쓰고, 없으면 새로 만듭니다. */
async function openSheet() {
  var q = encodeURIComponent("appProperties has { key='carelog' and value='1' } and trashed = false");
  var found = await call(DRIVE + '?q=' + q + '&orderBy=createdTime&pageSize=1&fields=files(id)');
  if (found.files && found.files.length) return found.files[0].id;
  var made = await call(SHEETS, 'POST', {
    properties: { title: '케어로그 기록', locale: 'ko_KR', timeZone: 'Asia/Seoul' },
    sheets: Object.keys(TABS).map(function (k) {
      return { properties: { title: TABS[k].name, gridProperties: { frozenRowCount: 1 } }, data: [{ rowData: [{ values: Object.keys(TABS[k].cols).map(function (c) { return { userEnteredValue: { stringValue: TABS[k].cols[c] }, userEnteredFormat: { textFormat: { bold: true } } }; }) }] }] };
    }).concat({ properties: { title: '요약' } })
  });
  await call(DRIVE + '/' + made.spreadsheetId + '?fields=id', 'PATCH', { appProperties: { carelog: '1' } });
  return made.spreadsheetId;
}
/** 탭을 이름으로, 열을 첫 줄의 이름으로 찾습니다. 지워진 탭과 열은 다시 만듭니다. */
async function readTabs(id, keys) {
  var meta = await call(SHEETS + '/' + id + '?fields=sheets.properties(sheetId,title)'), gid = {};
  meta.sheets.forEach(function (s) { gid[s.properties.title] = s.properties.sheetId; });
  var lost = keys.map(function (k) { return TABS[k].name; }).concat('요약').filter(function (n) { return !(n in gid); });
  if (lost.length) (await call(SHEETS + '/' + id + ':batchUpdate', 'POST', { requests: lost.map(function (n) { return { addSheet: { properties: { title: n } } }; }) })).replies.forEach(function (r) { gid[r.addSheet.properties.title] = r.addSheet.properties.sheetId; });
  var got = await call(SHEETS + '/' + id + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=FORMATTED_STRING&' + keys.map(function (k) { return 'ranges=' + encodeURIComponent("'" + TABS[k].name + "'"); }).join('&'));
  var out = {};
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i], v = got.valueRanges[i].values || [], head = (v[0] || []).map(String);
    var miss = Object.keys(TABS[k].cols).map(function (c) { return TABS[k].cols[c]; }).filter(function (h) { return head.indexOf(h) < 0; });
    if (miss.length) { await call(SHEETS + '/' + id + '/values/' + A1(TABS[k].name, letter(head.length) + '1') + '?valueInputOption=RAW', 'PUT', { values: [miss] }); head = head.concat(miss); }
    out[k] = { gid: gid[TABS[k].name], head: head, rows: v.slice(1) };
  }
  return out;
}
function dateText(v) { var m = String(v == null ? '' : v).match(/^(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return m ? m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]) : ''; }
function toDB(t) {
  var pick = function (k) {
    return t[k].rows.map(function (r) { var o = {}; Object.keys(TABS[k].cols).forEach(function (c) { var v = r[t[k].head.indexOf(TABS[k].cols[c])]; o[c] = v == null ? '' : v; }); o.id = String(o.id); return o; }).filter(function (o) { return o.id; });
  };
  var day = function (k) { return function (o) { o[k] = dateText(o[k]); return !!o[k]; }; };
  var logs = pick('log').filter(day('date')).filter(function (r) { if (r.score === '') return false; r.score = Math.round(+r.score); return r.score >= 0 && r.score <= 10; });
  var conf = pick('conf').filter(function (r) { return r.id === 'config'; })[0], config = null;
  try { config = conf ? JSON.parse(conf.value) : null; } catch (e) {}
  if (config && !Array.isArray(config.packs)) config = null;
  return { config: config, logs: logs, exps: pick('exp').filter(day('start')).filter(day('end')), labs: pick('lab').filter(day('date')), todos: pick('todo').filter(day('due')) };
}
/** 여러 변경을 한 번에 보냅니다. ID로 확인하므로 다시 보내도 겹치지 않습니다. */
async function pushOps(id, ops, logs) {
  var keyOf = function (q) { return q.op === 'unlog' ? 'log' : q.op === 'status' ? q.data.tab : q.op; };
  var keys = ops.map(keyOf).filter(function (k, i, a) { return a.indexOf(k) === i; }), t = await readTabs(id, keys);
  var add = {}, cells = [], dels = [];
  keys.forEach(function (k) { add[k] = []; t[k].ids = t[k].rows.map(function (r) { return String(r[t[k].head.indexOf(TABS[k].cols.id)]); }); });
  var edit = function (k, rid, p) {
    var n = add[k].filter(function (r) { return r.id === rid; })[0];
    if (n) { Object.assign(n, p); return true; }
    var i = t[k].ids.indexOf(rid); if (i < 0) return false;
    Object.keys(p).forEach(function (c) { cells.push({ range: "'" + TABS[k].name + "'!" + letter(t[k].head.indexOf(TABS[k].cols[c])) + (i + 2), values: [[p[c]]] }); });
    return true;
  };
  ops.forEach(function (q) {
    var k = keyOf(q), d = q.data;
    if (q.op === 'unlog') { add[k] = add[k].filter(function (r) { return r.id !== d.id; }); var i = t[k].ids.indexOf(d.id); if (i >= 0) dels.push(i + 1); }
    else if (q.op === 'status') d.ids.forEach(function (x) { edit(k, x, { status: d.status }); });
    else if (q.op === 'conf') { if (!edit(k, 'config', { value: JSON.stringify(d) })) add[k].push({ id: 'config', value: JSON.stringify(d) }); }
    else if (t[k].ids.indexOf(d.id) < 0 && !add[k].some(function (r) { return r.id === d.id; })) add[k].push(Object.assign({}, d));
  });
  if (cells.length) await call(SHEETS + '/' + id + '/values:batchUpdate', 'POST', { valueInputOption: 'RAW', data: cells });
  for (var n = 0; n < keys.length; n++) {
    var k = keys[n]; if (!add[k].length) continue;
    var rows = add[k].map(function (r) { return t[k].head.map(function (h) { var c = Object.keys(TABS[k].cols).filter(function (x) { return TABS[k].cols[x] === h; })[0], v = c ? r[c] : ''; return v == null ? '' : v; }); });
    await call(SHEETS + '/' + id + '/values/' + A1(TABS[k].name, 'A1') + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', 'POST', { values: rows });
  }
  if (dels.length) {
    dels = dels.filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return b - a; });
    await call(SHEETS + '/' + id + ':batchUpdate', 'POST', { requests: dels.map(function (i) { return { deleteDimension: { range: { sheetId: t.log.gid, dimension: 'ROWS', startIndex: i, endIndex: i + 1 } } }; }) });
  }
  if (keys.indexOf('log') >= 0) await call(SHEETS + '/' + id + '/values/' + A1('요약', 'A1') + '?valueInputOption=RAW', 'PUT', { values: summary(logs) });
}
function summary(logs) {
  var out = [['기간', '기록한 날', '2점 이상인 날', '평균 점수', '가장 높은 점수']], today = now().date;
  [14, 30, 90].forEach(function (n) {
    var from = plus(today, 1 - n), max = {}, a = logs.filter(function (r) { return r.date >= from; });
    a.forEach(function (r) { max[r.date] = Math.max(max[r.date] || 0, r.score); });
    var d = Object.keys(max).map(function (k) { return max[k]; });
    out.push(['최근 ' + n + '일', d.length, d.filter(function (x) { return x >= 2; }).length, a.length ? avg(a.map(function (r) { return r.score; })) : '', d.length ? Math.max.apply(null, d) : '']);
  });
  return out;
}
