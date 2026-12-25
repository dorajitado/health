'use strict';
var ICON = {"wind":"M3 9 H13 A2.5 2.5 0 1 0 10.5 6.5 M3 13 H18 A2.5 2.5 0 1 1 15.5 15.5 M3 17 H10","moon":"M19 14.5 A8 8 0 1 1 9.5 5 A6.5 6.5 0 0 0 19 14.5 Z","flame":"M12 3 C13 7 17.5 9 17.5 14 A5.5 5.5 0 0 1 6.5 14 C6.5 11.5 8 10 9 8.5 C9.5 10 10.5 10.5 11 10.5 C12 8.5 11.5 5.5 12 3 Z","home":"M4 11 L12 4 L20 11 V19 A1 1 0 0 1 19 20 H15 V14 H9 V20 H5 A1 1 0 0 1 4 19 Z","flask":"M9 4 H15 M10 4 V10 L5 18 A1.5 1.5 0 0 0 6.4 20 H17.6 A1.5 1.5 0 0 0 19 18 L14 10 V4 M7.5 15 H16.5","doc":"M7 4 H14 L18 8 V20 H7 Z M10 12 H15 M10 16 H15","box":"M4 8 H20 V19 A1 1 0 0 1 19 20 H5 A1 1 0 0 1 4 19 Z M4 8 L6 4 H18 L20 8 M10 12 H14","plus":"M12 5 V19 M5 12 H19","x":"M6 6 L18 18 M18 6 L6 18","back":"M14.5 5 L7.5 12 L14.5 19","go":"M9.5 5 L16.5 12 L9.5 19","phone":"M6 4 H9.5 L11 8.5 L8.8 10.2 A11 11 0 0 0 13.8 15.2 L15.5 13 L20 14.5 V18 A2 2 0 0 1 18 20 A14 14 0 0 1 4 6 A2 2 0 0 1 6 4 Z","check":"M5 12.5 L10 17.5 L19 7.5","alert":"M12 4 L21 19.5 H3 Z M12 10 V14 M12 16.8 V17","meal":"M7 4 V20 M4.5 4 V8 A2.5 2.5 0 0 0 9.5 8 V4 M17 20 V4 C14.5 5.5 14 9 14 13 H17","lie":"M3 6 V19 M3 15 H21 V19 M21 15 V13 A3 3 0 0 0 18 10 H11 V15 M7 12 A1.6 1.6 0 1 0 7 8.8 A1.6 1.6 0 0 0 7 12","cup":"M5 9 H16 V15 A4 4 0 0 1 12 19 H9 A4 4 0 0 1 5 15 Z M16 10.5 H17.5 A2.2 2.2 0 0 1 17.5 15 H16 M8.5 3.5 V6 M12.5 3.5 V6","wine":"M7 4 H17 C17 9.5 15.5 12.5 12 12.5 C8.5 12.5 7 9.5 7 4 Z M12 12.5 V20 M8.5 20 H15.5","bend":"M7 20 V12 A4 4 0 0 1 11 8 H15 M11 20 V13 M18 10 A2 2 0 1 0 18 6 A2 2 0 0 0 18 10","bolt":"M13 3 L6 13.5 H11.5 L10.5 21 L18 10 H12.5 Z","pill":"M8 20 A4.2 4.2 0 0 1 4 12.8 L11.2 5.6 A4.2 4.2 0 0 1 18.4 12.8 L11.2 19 A4.2 4.2 0 0 1 8 20 Z M8 9 L14.8 16","run":"M14 6 A1.8 1.8 0 1 0 14 2.4 A1.8 1.8 0 0 0 14 6 M7 10 L11 7.5 L14.5 9.5 L13 14 L16.5 16.5 L16 21 M13 14 L9 16 L5.5 20 M14.5 9.5 L18.5 11.5","desk":"M4 5 H20 V15 H4 Z M9 19 H15 M12 15 V19","sheet":"M5 4 H19 V20 H5 Z M5 9.5 H19 M5 14.5 H19 M11 4 V20"};
var INK = '#10231F';

// ---------- 화면 그리기: 바뀐 부분만 고칩니다 ----------
function get(p, s) { return p.trim().split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, s); }
function render(n, s, out) { n.childNodes.forEach(function (c) { node(c, s, out); }); }
function node(c, s, out, inRow) {
    if (c.nodeType === 3) { out.append(c.data.replace(/{{(.*?)}}/g, function (m, p) { var v = get(p, s); return v == null ? '' : v; })); return; }
    if (c.nodeType !== 1) return;
    if (c.localName === 'sc-if') { if (get(c.getAttribute('value').slice(2, -2), s)) render(c, s, out); return; }
    if (c.localName === 'sc-for') {
      (get(c.getAttribute('list').slice(2, -2), s) || []).forEach(function (x) { var t = Object.assign({}, s); t[c.getAttribute('as')] = x; render(c, t, out); });
      return;
    }
    if (!inRow && c.hasAttribute('data-for')) {
      (get(c.getAttribute('data-for'), s) || []).forEach(function (x) { var t = Object.assign({}, s); t[c.getAttribute('data-as')] = x; node(c, t, out, true); });
      return;
    }
    var e = c.cloneNode(false); e.removeAttribute('data-for'); e.removeAttribute('data-as');
    Array.from(e.attributes).forEach(function (a) {
      var w = a.value.match(/^{{([^}]*)}}$/), v = w ? get(w[1], s) : a.value.replace(/{{(.*?)}}/g, function (m, p) { var x = get(p, s); return x == null ? '' : x; });
      if (/^data-on/.test(a.name)) { e.removeAttribute(a.name); e[a.name.slice(5)] = v || null; }
      else if (v == null || (v === false && a.name === 'selected')) e.removeAttribute(a.name);
      else e.setAttribute(a.name, v);
    });
    render(c, s, e); out.append(e);
}
function morph(a, b) {
  var x = Array.from(a.childNodes), y = Array.from(b.childNodes);
  for (var i = 0; i < Math.max(x.length, y.length); i++) {
    var o = x[i], n = y[i];
    if (!n) { o.remove(); continue; }
    if (!o) { a.append(n); continue; }
    if (o.nodeName !== n.nodeName || (o.id || '') !== (n.id || '')) { o.replaceWith(n); continue; }
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; continue; }
    Array.from(o.attributes).forEach(function (t) { if (!n.hasAttribute(t.name)) o.removeAttribute(t.name); });
    Array.from(n.attributes).forEach(function (t) { if (o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value); });
    o.onclick = n.onclick; o.oninput = n.oninput; o.onchange = n.onchange;
    if (o.nodeName === 'INPUT' && o !== document.activeElement && o.value !== n.value) o.value = n.value;
    morph(o, n);
  }
}
var root = document.getElementById('root'), tpl = document.getElementById('tpl').content, lastView = null, waiting = false;
function paint() {
  waiting = false;
  var f = document.createElement('div');
  render(tpl, values(), f);
  if (S.view !== lastView) { root.replaceChildren.apply(root, Array.from(f.childNodes)); lastView = S.view; } else morph(root, f);
}
function draw() { if (!waiting) { waiting = true; requestAnimationFrame(paint); } }
function set(o) { Object.assign(S, o); draw(); }

// ---------- 날짜 ----------
function pad(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function plus(s, n) { var p = s.split('-'); return iso(new Date(+p[0], p[1] - 1, +p[2] + n)); }
function gap(a, b) { var f = function (s) { var p = s.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }; return Math.round((f(b) - f(a)) / 864e5); }
// 새벽 4시 전 기록은 전날 밤으로 봅니다.
function now() { var d = new Date(), h = d.getHours(); if (h < 4) { d.setDate(d.getDate() - 1); return { date: iso(d), slot: '밤' }; } return { date: iso(d), slot: h < 15 ? '아침' : '밤' }; }
function md(s) { return +s.slice(5, 7) + '월 ' + +s.slice(8, 10) + '일'; }
function uid() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }

// ---------- 저장: 휴대폰에 먼저, 연결돼 있으면 구글 시트에도 ----------
function keep(k, v) { Native.put(k, JSON.stringify(v)); }
function kept(k, d) { try { var v = Native.get(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
var DB = kept('db', { config: null, logs: [], exps: [], labs: [], todos: [] });
var LINK = kept('link', { on: false, id: '', need: false }), queue = kept('queue', []), sending = false, timer = 0, pulled = 0;
var S = { view: DB.config ? 'home' : 'start', back: 'home', toast: '', linking: false, level: 0, sel: {}, x: {}, arm: null, memo: '', last: null, dept: 0, copied: false, f: {}, err: '', src: '병원 검사지', packs: ['gi'], conf: null };

function apply(db, q) {
  var d = q.data, add = function (k) { if (!db[k].some(function (r) { return r.id === d.id; })) db[k].push(d); };
  if (q.op === 'log') add('logs');
  else if (q.op === 'unlog') db.logs = db.logs.filter(function (r) { return r.id !== d.id; });
  else if (q.op === 'conf') db.config = d;
  else if (q.op === 'status') db[d.tab + 's'].forEach(function (r) { if (d.ids.indexOf(r.id) >= 0) r.status = d.status; });
  else add(q.op + 's');
}
function send(op, data) {
  var q = { op: op, data: data }; apply(DB, q); keep('db', DB);
  if (op === 'log' || op === 'unlog') keep('done', DB.logs.slice(-6).map(function (r) { return r.date + ' ' + r.slot; }));
  if (LINK.id) { queue.push(q); keep('queue', queue); flush(); }
  draw();
}
function flush() {
  clearTimeout(timer);
  if (sending || !LINK.on || !queue.length) return Promise.resolve();
  sending = true;
  var n = queue.length, ops = queue.slice(0, n);
  return pushOps(LINK.id, ops, DB.logs).then(function () { queue.splice(0, n); keep('queue', queue); sending = false; setNeed(false); draw(); return flush(); }, function (e) { sending = false; trouble(e); });
}
function setNeed(v) { if (LINK.need !== v) { LINK.need = v; keep('link', LINK); } }
function trouble(e) {
  setNeed(e.code === 'login'); draw();
  if (e.code === 'gone') { LINK = { on: false, id: '', need: false }; queue = []; keep('link', LINK); keep('queue', queue); return notice('구글 시트가 지워졌어요. 다시 연결하면 휴대폰 기록으로 새로 만들어요.'); }
  if (e.code !== 'login') timer = setTimeout(flush, 30000);
}
/** 시트에서 직접 고친 내용을 가져옵니다. */
async function pull() {
  if (!LINK.on || sending || Date.now() - pulled < 300000) return flush();
  sending = true;
  try {
    var f = await call(DRIVE + '/' + LINK.id + '?fields=trashed'); if (f.trashed) throw fail('gone');
    var db = toDB(await readTabs(LINK.id, Object.keys(TABS)));
    pulled = Date.now(); sending = false; setNeed(false);
    // 시트가 통째로 비었다면 실수일 수 있어 휴대폰 기록을 지우지 않습니다.
    if (!db.logs.length && DB.logs.length) return notice('시트의 기록이 비어 있어요. 휴대폰 기록은 그대로예요.');
    if (!db.config) db.config = DB.config;
    queue.forEach(function (q) { apply(db, q); });
    DB = db; keep('db', DB); draw();
  } catch (e) { sending = false; trouble(e); }
  return flush();
}
async function connect() {
  if (S.linking) return;
  set({ linking: true });
  try {
    await getToken(true);
    while (sending) await new Promise(function (r) { setTimeout(r, 200); });
    sending = true;
    var id = await openSheet(), far = toDB(await readTabs(id, Object.keys(TABS)));
    var ops = queue.slice(), has = function (l, x) { return l.some(function (r) { return r.id === x.id; }); };
    ops.forEach(function (q) { apply(far, q); });
    // 휴대폰에만 있는 기록은 올리고, 시트에만 있는 기록은 가져옵니다.
    [['logs', 'log'], ['exps', 'exp'], ['labs', 'lab'], ['todos', 'todo']].forEach(function (k) {
      DB[k[0]].forEach(function (x) { if (!has(far[k[0]], x)) { far[k[0]].push(x); ops.push({ op: k[1], data: x }); } });
    });
    if (DB.config) { far.config = DB.config; ops.push({ op: 'conf', data: DB.config }); }
    DB = far; queue = ops; LINK = { on: true, id: id, need: false }; pulled = Date.now();
    keep('db', DB); keep('queue', queue); keep('link', LINK); sending = false;
    set({ linking: false }); if (S.view === 'start' && DB.config) set({ view: 'home' });
    await flush();
    notice(queue.length ? '연결했어요. 기록은 잠시 뒤에 올릴게요.' : '구글 시트에 연결했어요');
  } catch (e) {
    sending = false; set({ linking: false });
    notice({ cancel: '연결을 취소했어요', network: '인터넷 연결을 확인해주세요', setup: '구글 클라우드 설정이 아직 안 됐어요. 설치 안내의 “구글 연결 준비”를 확인해주세요.', api: '구글 클라우드에서 Sheets API와 Drive API를 켜주세요.' }[e.code] || '연결하지 못했어요 (' + (e.code || '알 수 없음') + ')');
  }
}
function notice(t) { set({ toast: t }); clearTimeout(notice.t); notice.t = setTimeout(function () { set({ toast: '' }); }, 5000); }

// ---------- 안드로이드에서 부르는 함수 ----------
function wake() { pull(); draw(); }
function openCheck() { if (DB.config) set(FRESH('check')); }
function onNotify(ok) { if (!ok) { DB.config.remind = Object.assign({}, DB.config.remind, { on: false }); send('conf', DB.config); keep('remind', DB.config.remind); Native.remind(false); notice('휴대폰 설정에서 케어로그 알림을 허용해주세요'); } }
function goBackOne() {
  var to = { check: 'home', detail: 'check', saved: 'home', exp: 'home', visit: 'home', rec: 'home', lab: 'rec', todo: 'rec', rules: 'rec', alert: S.back, print: 'visit', start: DB.config ? 'home' : null }[S.view];
  if (!to) return false; set({ view: to, err: '' }); return true;
}
function FRESH(v) { return { view: v, level: 0, sel: {}, x: {}, arm: null, memo: '', last: null }; }
window.addEventListener('online', flush);

// ---------- 질문 ----------
var PACKS = [
  { id: 'gi', t: '속쓰림, 소화', d: '신물, 목 이물감', i: 'flame', spots: ['목', '가슴 가운데', '명치', '배'], acts: [['식사', 'meal'], ['눕기', 'lie'], ['커피', 'cup'], ['술', 'wine'], ['몸 숙이기', 'bend'], ['긴장', 'bolt']], helps: ['물', '앉기', '산책', '약'] },
  { id: 'resp', t: '숨, 기침', d: '답답함, 가래', i: 'wind', spots: ['목', '가슴 가운데', '등'], acts: [['움직임', 'run'], ['찬 공기', 'wind'], ['눕기', 'lie'], ['긴장', 'bolt']], helps: ['쉬기', '앉기', '물', '약'] },
  { id: 'sleep', t: '코막힘, 잠', d: '코골이, 입마름', i: 'moon', spots: ['코', '목', '머리'], acts: [['눕기', 'lie'], ['술', 'wine'], ['커피', 'cup']], helps: ['옆으로 눕기', '환기', '약'] },
  { id: 'pain', t: '두통, 허리', d: '목, 어깨까지', i: 'bolt', spots: ['머리', '목', '어깨', '등', '허리'], acts: [['오래 앉기', 'desk'], ['움직임', 'run'], ['몸 숙이기', 'bend'], ['긴장', 'bolt']], helps: ['스트레칭', '쉬기', '산책', '약'] },
  { id: 'check', t: '검진 관리', d: '약, 술, 재검', i: 'doc', spots: [], acts: [['술', 'wine'], ['약 먹음', 'pill']], helps: [] },
  { id: 'own', t: '직접 만들기', d: '내 질문 적기', i: 'plus', spots: [], acts: [], helps: [] }
];
var XQ = { '자는 자세': ['똑바로', '왼쪽', '오른쪽', '엎드려'], '코막힘': ['없음', '조금', '많이'], '입마름': ['없음', '조금', '많이'] };
var WORDS = ['아주 편안해요', '거의 모르겠어요', '살짝 느껴져요', '조금 신경 쓰여요', '자꾸 신경 쓰여요', '일에 방해돼요', '꽤 방해돼요', '집중하기 어려워요', '하던 일을 멈췄어요', '아무것도 못 하겠어요', '견딜 수 없어요'];
var DEPTS = [['전체', null], ['소화기', ['목', '가슴 가운데', '명치', '배']], ['호흡기', ['목', '가슴 가운데', '등']], ['이비인후', ['코', '목', '머리']], ['재활', ['머리', '목', '어깨', '등', '허리']]];
function uniq(a, k) { var seen = {}; return a.filter(function (x) { var v = k ? x[0] : x; return seen[v] ? false : (seen[v] = true); }); }
// 받침에 맞는 조사
function josa(w, a, b) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return w + (c >= 0 && c < 11172 && c % 28 ? a : b); }
function split(s) { return s ? String(s).split(', ').filter(Boolean) : []; }

// ---------- 색과 모양 ----------
var STOPS = [[0, 74, 198, 192], [2, 122, 214, 172], [4, 250, 214, 104], [6.5, 255, 160, 92], [10, 236, 82, 88]];
function rgb(n) { var i = 0; while (i < 3 && n > STOPS[i + 1][0]) i++; var a = STOPS[i], z = STOPS[i + 1], t = (n - a[0]) / (z[0] - a[0]); return [1, 2, 3].map(function (k) { return Math.round(a[k] + (z[k] - a[k]) * t); }); }
function css(n) { return 'rgb(' + rgb(n).join(',') + ')'; }
function mix(n, a) { return 'rgba(' + rgb(n).join(',') + ',' + a + ')'; }
function shape(n) {
  var t = n / 10, K = 9, amp = 0.02 + t * 0.2, d = '';
  for (var i = 0; i < 216; i++) {
    var a = i / 216 * Math.PI * 2, w = (1 - t) * Math.cos(K * a) + t * (1 - 2 * Math.abs(Math.sin(K * a / 2)));
    var r = 116 * (1 + (n < 0.3 ? 0 : amp * w) + (1 - t) * 0.025 * Math.sin(2 * a + 1)), q = a + n * 0.09;
    d += (i ? 'L' : 'M') + (r * Math.cos(q)).toFixed(1) + ' ' + (r * Math.sin(q)).toFixed(1);
  }
  return { d: d + 'Z', c: css(n), dark: css(Math.min(10, n + 1)) };
}
function look(on) { return { on: on, cls: on ? 'd' : 'c' }; }
function avg(a) { return Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length * 10) / 10; }

// ---------- 화면에 넣을 값 ----------
function values() {
  var v = S.view, V = { typing: typing, goAlert: function () { set({ view: 'alert', back: v }); }, goBack: function () { set({ view: S.back }); }, toast: S.toast, link: connect, linkText: S.linking ? '연결하는 중이에요' : LINK.need ? '구글에 다시 로그인하기' : '구글 시트에 연결' };
  ['start', 'home', 'check', 'detail', 'saved', 'exp', 'visit', 'rec', 'lab', 'todo', 'rules', 'alert', 'print'].forEach(function (k) { V['is' + k[0].toUpperCase() + k.slice(1)] = v === k; });
  var go = function (k) { return function () { set({ view: k, err: '', copied: false }); }; };
  V.goHome = go('home'); V.goExp = go('exp'); V.goVisit = go('visit'); V.goRec = go('rec'); V.goPrint = go('print');
  var tone = v === 'check' || v === 'detail' ? S.level : 0;
  var p = tone < 3 ? ['rgba(255,214,186,0.85)', 'rgba(112,214,208,0.7)', 'rgba(132,200,240,0.7)', '#EDF7F8'] : [mix(Math.min(10, tone + 1.5), 0.6), mix(tone, 0.55), mix(Math.max(3.6, tone - 2), 0.55), '#FFF8F1'];
  V.wall = 'radial-gradient(100% 50% at 100% 0%,' + p[0] + ',transparent 75%),radial-gradient(95% 48% at 0% 38%,' + p[1] + ',transparent 75%),radial-gradient(100% 46% at 100% 80%,' + p[2] + ',transparent 75%),' + p[3];
  V.calm = shape(0);
  if (v === 'alert') return V;

  var conf = Object.assign({ packs: ['gi'], min: 2, det: 'both', xs: '아침', x: '없음', own: '', remind: { on: false, am: '08:00', pm: '22:30' } }, DB.config || {});
  V.f = S.f; V.err = S.err;
  if (v === 'start') {
    V.packs = PACKS.map(function (k) { return Object.assign({ t: k.t, d: k.d, i: ICON[k.i], pick: function () { set({ packs: S.packs.indexOf(k.id) >= 0 ? S.packs.filter(function (x) { return x !== k.id; }) : S.packs.concat(k.id) }); } }, look(S.packs.indexOf(k.id) >= 0)); });
    V.packNote = S.packs.length ? S.packs.length + '개 골랐어요. 하루 두 번이면 돼요.' : '안 골라도 괜찮아요. 점수만 여쭤볼게요.';
    V.startBtn = DB.config ? '저장하기' : '시작하기';
    V.begin = function () { var own = S.packs.indexOf('own') >= 0 && !conf.own; send('conf', Object.assign({}, conf, { packs: S.packs })); if (own) openRules(); else set({ view: 'home' }); };
    return V;
  }

  var n = now(), logs = DB.logs, exp = DB.exps.filter(function (e) { return e.status !== '끝'; }).pop(), live = !!exp && n.date <= exp.end;
  var best = {}; logs.forEach(function (r) { best[r.date] = Math.max(best[r.date] == null ? 0 : best[r.date], +r.score); });
  var today = logs.filter(function (r) { return r.date === n.date && r.slot === n.slot; }).sort(function (a, b) { return a.at < b.at ? -1 : 1; }).pop();
  V.pending = LINK.on && !LINK.need && queue.length > 0 && !sending; V.pendingText = '인터넷이 연결되면 구글 시트에 올릴게요 (' + queue.length + '개)'; V.relog = LINK.on && LINK.need; V.unlinked = !LINK.on; V.linked = LINK.on;
  var tab = function (l, k, i) { return { l: l, t: l, i: ICON[i], go: go(k), cls: v === k ? 'on' : '' }; };
  V.goCheck = function () { set(v === 'detail' ? { view: 'check' } : FRESH('check')); };
  V.hasTabs = ['home', 'exp', 'visit', 'rec'].indexOf(v) >= 0;
  V.tabs = [tab('홈', 'home', 'home'), tab('실험', 'exp', 'flask'), { l: '기록', t: '기록하기', i: ICON.plus, go: V.goCheck, cls: 'd' }, tab('진료', 'visit', 'doc'), tab('검사', 'rec', 'box')];

  var packs = PACKS.filter(function (k) { return conf.packs.indexOf(k.id) >= 0; }), join = function (k) { return packs.reduce(function (a, b) { return a.concat(b[k]); }, []); };
  var ask = conf.packs.length === 1 && conf.packs[0] === 'gi' ? '지금 속은' : '지금 몸은';

  if (v === 'home') {
    var wd = new Date(n.date + 'T12:00:00').getDay(), mon = plus(n.date, -((wd + 6) % 7)), cnt = 0;
    V.dateText = md(n.date) + ' ' + '일월화수목금토'[wd] + '요일';
    V.hello = today ? '오늘 ' + n.slot + '은 끝났어요' : n.slot === '아침' ? '좋은 아침이에요' : '오늘 하루 어떠셨어요';
    V.cardTitle = today ? '오늘 ' + n.slot + ' ' + today.score + '\n' + WORDS[today.score] : ask + '\n어떠세요?';
    V.cardSub = today ? (n.slot === '아침' ? '밤에 다시 만나요' : '내일 아침에 만나요') : '밀어서 고르면 끝'; V.cardBtn = today ? '다시 기록' : '기록하기';
    V.mini = shape(today ? +today.score : 1.4); V.heroCls = today ? 'has' : '';
    V.week = [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      var d = plus(mon, i), s = best[d], no = s == null; if (!no) cnt++;
      return { t: '월화수목금토일'[i], n: no ? '' : s, h: no ? '26px' : 26 + s * 7 + 'px', bg: no ? 'transparent' : 'linear-gradient(120deg,rgba(255,255,255,.75),rgba(255,255,255,0) 55%),' + css(s), bd: no ? '2px dashed rgba(16,35,31,.25)' : '0', sh: no ? 'none' : 'inset 0 0 0 1.5px rgba(255,255,255,.6),0 5px 12px ' + mix(s, 0.4), cls: d === n.date ? 'now' : 'sub' };
    });
    V.weekNote = cnt ? cnt + '일 기록' : '아직 기록이 없어요';
    var at = exp ? Math.min(14, gap(exp.start, n.date) + 1) : 0;
    V.expTop = exp ? (live ? '실험 ' + at + '일째' : '실험 끝') : '실험'; V.expName = exp ? exp.title : '하나 해볼까요?';
    V.days = Array.from({ length: 14 }, function (_, i) { return { bg: i < at ? INK : 'rgba(16,35,31,.16)' }; });
    var nx = DB.todos.filter(function (t) { return t.status !== '완료'; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; })[0];
    V.nextName = nx ? nx.title : '적어둔 것 없음'; V.nextWhen = nx ? (nx.due < n.date ? '날짜 지남' : +nx.due.slice(5, 7) + '월') : '';
  }

  if (v === 'check' || v === 'detail') {
    var num = Math.round(S.level); V.level = S.level; V.num = num; V.word = WORDS[num]; V.say = num + '점, ' + WORDS[num]; V.big = shape(S.level); V.ask = ask + ' 어떠세요?';
    V.ticks = Array.from({ length: 11 }, function () { return {}; });
    V.slide = function (e) { var l = +e.target.value; if (Math.round(l) !== Math.round(S.level)) Native.tick(); set({ level: l }); };
    // 실험 조건은 점수와 상관없이 묻습니다. 편안한 날도 비교에 들어가야 합니다.
    V.askArm = live && n.slot === '아침' && n.date > exp.start; V.armAsk = exp ? '어젯밤 ' + exp.title : '';
    V.arms = exp ? [exp.a, exp.b].map(function (t) { return Object.assign({ t: t, pick: function () { set({ arm: S.arm === t ? null : t }); } }, look(S.arm === t)); }) : [];
    var chip = function (g, t, i) { var a = S.sel[g] || []; return Object.assign({ t: t, i: ICON[i], pick: function () { var b = {}; b[g] = a.indexOf(t) >= 0 ? a.filter(function (x) { return x !== t; }) : a.concat(t); set({ sel: Object.assign({}, S.sel, b) }); } }, look(a.indexOf(t) >= 0)); };
    var q = [];
    if (conf.x !== '없음' && XQ[conf.x] && conf.xs === n.slot) q.push([conf.x, XQ[conf.x]]);
    if (conf.own) q.push([conf.own, ['예', '아니요']]);
    V.extras = q.map(function (e) { return { t: e[0], opts: e[1].map(function (o) { return Object.assign({ t: o, pick: function () { var x = Object.assign({}, S.x); if (x[e[0]] === o) delete x[e[0]]; else x[e[0]] = o; set({ x: x }); } }, look(S.x[e[0]] === o)); }) }; });
    V.spots = uniq(join('spots')).map(function (t) { return chip('spots', t); }); V.acts = uniq(join('acts'), true).map(function (a) { return chip('acts', a[0], a[1]); }); V.helps = uniq(join('helps').concat('없음')).map(function (t) { return chip('helps', t); });
    V.askSpots = conf.det !== 'acts' && V.spots.length > 0; V.askActs = conf.det !== 'spots' && V.acts.length > 0; V.memo = S.memo;
    V.save = function () {
      var d = new Date(), r = { id: uid(), at: iso(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()), date: n.date, slot: n.slot, score: num, spots: (S.sel.spots || []).join(', '), acts: (S.sel.acts || []).join(', '), helps: (S.sel.helps || []).join(', '), exp: V.askArm && S.arm ? exp.id : '', arm: V.askArm && S.arm ? S.arm : '', extra: Object.keys(S.x).map(function (k) { return k + ': ' + S.x[k]; }).join(' / '), memo: S.memo.trim() };
      set({ view: 'saved', last: r }); send('log', r);
    };
    V.next = function () { if (num < conf.min) V.save(); else set({ view: 'detail' }); }; V.checkBtn = num < conf.min ? '이대로 저장' : '다음';
  }

  if (v === 'saved') {
    V.savedTitle = '잘 적어뒀어요'; V.savedSub = LINK.on && !queue.length ? '구글 시트에도 저장했어요. 이제 잊고 지내세요.' : '휴대폰에 저장했어요. 이제 잊고 지내세요.';
    V.severe = S.last && S.last.score >= 8;
    V.undo = function () { if (S.last) send('unlog', { id: S.last.id }); set({ view: 'home', last: null }); };
  }

  if (v === 'exp') {
    V.expOn = !!exp; V.expOff = !exp; V.expLive = live; V.expHead = exp ? exp.title + ', 바꾸면 나을까?' : '하나만 바꿔볼까요?';
    if (exp) {
      var of = function (arm) { var d = {}; logs.forEach(function (r) { if (r.exp === exp.id && r.arm === arm) d[r.date] = +r.score; }); return Object.keys(d).sort().map(function (k) { return d[k]; }); };
      var A = of(exp.a), B = of(exp.b), dots = function (a) { var x = a.slice(-5).map(function (s) { return Object.assign(shape(s), { has: true, none: false, n: s }); }); while (x.length < 5) x.push({ has: false, none: true, n: '' }); return x; };
      V.expA = exp.a; V.expB = exp.b; V.laneA = dots(A); V.laneB = dots(B); V.cntA = A.length + '번'; V.cntB = B.length + '번';
      var full = A.length >= 5 && B.length >= 5;
      V.resT = full ? '평균 ' + avg(A) + '점과 ' + avg(B) + '점' : live ? '아직은 우연일 수 있어요' : '비교하기엔 기록이 모자라요';
      V.resD = full ? exp.a + ' ' + avg(A) + '점, ' + exp.b + ' ' + avg(B) + '점이에요. 짧은 실험이라 참고만 하고, 진료 때 보여주세요.' : live ? '양쪽 모두 5번씩 모이면 평균을 알려드릴게요.' : '양쪽 모두 5번은 있어야 해요.';
      V.tonight = (gap(exp.start, n.date) % 2 ? exp.b : exp.a) + ' (' + exp.title + ')'; V.stopText = live ? '그만하기' : '새 실험 하기';
      V.stopExp = function () { if (!live || confirm('이 실험을 끝낼까요? 기록은 시트에 남아요.')) { S.f = {}; send('status', { tab: 'exp', ids: [exp.id], status: '끝' }); } };
    }
    V.newExp = function () {
      var t = val('xt'), a = val('xa'), b = val('xb');
      if (!t || !a || !b) return set({ err: '세 칸을 모두 적어주세요.' });
      if (a === b) return set({ err: '두 가지를 서로 다르게 적어주세요.' });
      S.err = ''; send('exp', { id: uid(), title: t, a: a, b: b, start: n.date, end: plus(n.date, 14), status: '진행' });
    };
  }

  if (v === 'visit' || v === 'print') {
    var start = plus(n.date, -29), part = DEPTS[S.dept][1], M = logs.filter(function (r) { return r.date >= start; }), bad = M.filter(function (r) { return +r.score >= 2 && (!part || split(r.spots).some(function (x) { return part.indexOf(x) >= 0; })); });
    var badDays = uniq(bad.map(function (r) { return r.date; })).length, tally = function (k) {
      var o = {}; bad.forEach(function (r) { split(r[k]).forEach(function (x) { if (x !== '없음') (o[x] = o[x] || []).push(+r.score); }); });
      return Object.keys(o).map(function (x) { return { t: x, n: o[x].length, a: avg(o[x]) }; }).sort(function (a, b) { return b.n - a.n; });
    };
    var ta = tally('acts'), th = tally('helps'), ts = tally('spots');
    V.depts = DEPTS.map(function (d, i) { return Object.assign({ t: d[0], pick: function () { set({ dept: i, copied: false }); } }, look(i === S.dept)); });
    // 기록에 있는 횟수만 말합니다. 원인은 추측하지 않습니다.
    var lines = badDays ? ['“지난 30일 중 ' + badDays + '일 불편했어요.”'] : [M.length ? '“지난 30일 동안 적어둔 불편이 없어요.”' : '아직 기록이 없어요.'];
    if (ts[0]) lines.push('“' + ts[0].t + ' 쪽이 가장 잦았어요. ' + ts[0].n + '번이에요.”');
    if (ta[0]) lines.push('“불편할 때 ' + josa(ta[0].t, '을', '를') + ' 가장 많이 적었어요.”');
    if (th[0]) lines.push('“' + josa(th[0].t, '이', '가') + ' 도움이 됐다고 ' + th[0].n + '번 적었어요.”');
    V.lines = lines; V.from = md(start); V.monthNote = M.length ? uniq(M.map(function (r) { return r.date; })).length + '일 기록' : '';
    var miss = 0;
    V.month = Array.from({ length: 30 }, function (_, i) { var s = best[plus(start, i)], no = s == null; if (no) miss++; return { n: no ? '' : s, h: no ? '3px' : 8 + s * 8.2 + 'px', h2: no ? '2px' : 5 + s * 12 + 'px', bg: no ? 'rgba(16,35,31,.25)' : css(s) }; });
    V.copyText = S.copied ? '복사했어요' : '문장 복사하기';
    V.copy = function () { copy(lines.join('\n')); set({ copied: true }); };
    V.pTitle = (S.dept ? DEPTS[S.dept][0] + ' ' : '') + '진료용 기록'; V.pRange = md(start) + '부터 ' + md(n.date) + '까지'; V.pMiss = miss;
    V.pHead = badDays ? '30일 중 ' + badDays + '일 불편했습니다.' + (ta[0] ? '\n불편할 때 가장 많이 적은 상황은 ' + josa(ta[0].t, '입니다', '입니다') + '.' : '') : '지난 30일 동안 적어둔 불편이 없습니다.';
    V.pActs = ta.slice(0, 5); V.pHelps = th.slice(0, 5); V.print = function () { Native.print('케어로그 ' + n.date); };
    V.pMemos = M.filter(function (r) { return r.memo; }).slice(-5).reverse().map(function (r) { return md(r.date) + ' ' + r.slot + ', ' + r.score + '점: ' + r.memo; });
  }

  if (v === 'rec' || v === 'print') {
    var labs = DB.labs.filter(function (l) { return l.status !== '제외'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }), grp = {};
    labs.forEach(function (l) { var k = l.date + '|' + String(l.item).replace(/\s/g, ''); (grp[k] = grp[k] || []).push(l); });
    V.clash = Object.keys(grp).map(function (k) { return grp[k]; }).filter(function (g) { return uniq(g.map(function (l) { return String(l.value).trim(); })).length > 1; }).map(function (g) {
      return { t: md(g[0].date) + ' ' + g[0].item + ' 결과가 서로 달라요', vals: g.map(function (l) { return { src: l.source, v: l.value, pick: function () { send('status', { tab: 'lab', ids: g.filter(function (o) { return o.id !== l.id; }).map(function (o) { return o.id; }), status: '제외' }); } }; }) };
    });
    V.labs = labs.map(function (l) { return { when: +l.date.slice(5, 7) + '월', t: l.item, d: l.date.slice(0, 4) + '년 ' + md(l.date) + ', ' + l.source, v: l.value }; }); V.noLab = !labs.length;
    V.pLabs = labs.slice(0, 6).map(function (l) { return { t: l.item, v: l.value + (l.unit ? ' ' + l.unit : ''), d: l.date.replace(/-/g, '. ') }; });
    var todos = DB.todos.filter(function (t) { return t.status !== '완료'; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    V.todos = todos.map(function (t) { return { when: t.due < n.date ? '지남' : +t.due.slice(5, 7) + '월', t: t.title, d: t.note || md(t.due), done: function () { send('status', { tab: 'todo', ids: [t.id], status: '완료' }); } }; }); V.noTodo = !todos.length;
    V.sheet = 'https://docs.google.com/spreadsheets/d/' + LINK.id; V.unlink = function () { if (confirm('구글 시트 연결을 끊을까요? 이미 올린 기록은 시트에 남아요.')) { LINK.on = false; keep('link', LINK); draw(); } }; V.goRules = openRules; V.goLab = function () { set({ view: 'lab', f: { ld: n.date }, err: '' }); }; V.goTodo = function () { set({ view: 'todo', f: {}, err: '' }); };
  }
  if (v === 'lab') {
    V.srcs = ['병원 검사지', '검진 문진표', '내 메모'].map(function (t) { return Object.assign({ t: t, pick: function () { set({ src: t }); } }, look(S.src === t)); });
    V.addLab = function () { if (!val('li') || !val('lv2') || !val('ld')) return set({ err: '검사 이름, 결과, 날짜를 적어주세요.' }); send('lab', { id: uid(), date: val('ld'), item: val('li'), value: val('lv2'), unit: val('lu'), source: S.src, status: '' }); set({ view: 'rec', f: {}, err: '' }); };
  }
  if (v === 'todo') V.addTodo = function () { if (!val('tt') || !val('td')) return set({ err: '받을 검사와 날짜를 적어주세요.' }); send('todo', { id: uid(), title: val('tt'), due: val('td'), note: val('tn'), status: '' }); set({ view: 'rec', f: {}, err: '' }); };
  if (v === 'rules') {
    var c = S.conf, opt = function (k, list) { return list.map(function (o) { return { v: o[0], t: o[1], on: String(c[k]) === String(o[0]) }; }); }, pick = function (k, num) { return function (e) { c[k] = num ? +e.target.value : e.target.value; }; };
    V.mins = opt('min', [[2, '2점'], [3, '3점'], [4, '4점']]); V.dets = opt('det', [['both', '위치와 상황'], ['spots', '위치만'], ['acts', '상황만']]); V.xss = opt('xs', [['아침', '아침'], ['밤', '밤']]); V.xs = opt('x', [['없음', '다른 질문 없음']].concat(Object.keys(XQ).map(function (k) { return [k, k]; })));
    V.setMin = pick('min', true); V.setDet = pick('det'); V.setXs = pick('xs'); V.setX = pick('x');
    V.rem = [['켜기', true], ['끄기', false]].map(function (m) { return Object.assign({ t: m[0], pick: function () { c.remind.on = m[1]; draw(); } }, look(!!c.remind.on === m[1])); }); V.remOn = c.remind.on;
    V.goStart = function () { set({ view: 'start', packs: conf.packs.slice() }); };
    V.saveRules = function () { c.own = val('own'); c.remind.am = val('ram') || c.remind.am; c.remind.pm = val('rpm') || c.remind.pm; send('conf', c); keep('remind', c.remind); Native.remind(c.remind.on); set({ view: 'rec', f: {} }); };
  }
  return V;
}
function openRules() { var c = Object.assign({ packs: ['gi'], min: 2, det: 'both', xs: '아침', x: '없음', own: '', remind: { on: false, am: '08:00', pm: '22:30' } }, DB.config || {}); c.remind = Object.assign({ on: false, am: '08:00', pm: '22:30' }, c.remind); set({ view: 'rules', conf: c, f: { own: c.own, ram: c.remind.am, rpm: c.remind.pm }, err: '' }); }
function typing(e) { if (e.target.id === 'memo') S.memo = e.target.value; else S.f[e.target.id] = e.target.value; }
function val(k) { return String(S.f[k] || '').trim(); }
function copy(t) { Native.copy(t); }
draw();
pull();
