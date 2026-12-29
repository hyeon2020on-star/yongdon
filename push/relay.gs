/* 우리집 용돈 통장: 휴대폰 알림 중계 (Google Apps Script)
   아이가 부모님 확인이 필요한 일을 보내면, 로그인과 기록을 직접 확인한 뒤 부모님 휴대폰으로 알림을 보낸다.
   이 파일에는 비밀번호나 비밀 키가 없다. 이 스크립트를 만든 구글 계정의 권한으로만 움직인다. */
var P = 'yongdon-e02b4';
var KEY = 'AIzaSyByi_OTsNsE1mVUUIUScnsazBMy9-0Jmyw';
var DB = 'https://firestore.googleapis.com/v1/projects/' + P + '/databases/(default)/documents/';
var BOOK = { s: '간식통장', v: '저금통장' };

function doGet() { return out_({ ok: true, name: 'yongdon' }); }
function doPost(e) {
  try { return out_(run_(JSON.parse(e.postData.contents))); }
  catch (x) { console.error(x); return out_({ ok: false, err: String(x && x.message || x).slice(0, 300) }); }
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function run_(b) {
  var uid = who_(b.t);
  if (!uid) return { ok: false, err: 'login' };
  var me = doc_('members/' + uid), own = (doc_('app/owner') || {}).uid, par = uid === own || !!(me && me.par);
  if (b.test) {
    if (!par) return { ok: false, err: 'parent' };
    return send_(tokens_(own, uid), '시험 알림이에요', '이렇게 부모님 휴대폰으로 알림이 와요.', 'test');
  }
  if (!me || !me.kid || b.k !== me.kid) return { ok: false, err: 'kid' };
  if (!/^\d{4}-\d{2}$/.test(b.m) || !/^[\w-]{1,40}$/.test(b.id)) return { ok: false, err: 'id' };
  var led = doc_('ledger/' + b.k + '-' + b.m), x = led && led.e && led.e[b.id];
  if (!x || !(x.st === 'wait' || (x.ask && x.st === 'ok' && !x.ans)) || Date.now() - x.ts > 6e5) return { ok: false, err: 'entry' };
  // 같은 일로 두 번 보내지 않는다
  var c = CacheService.getScriptCache(), q = b.k + b.id;
  if (c.get(q)) return { ok: true, sent: 0, dup: true };
  c.put(q, '1', 21600);
  return send_(tokens_(own), ((doc_('kids/' + b.k) || {}).name || '아이') + ' · 확인해 주세요', text_(x), b.id);
}
function won_(n) { return String(Math.abs(Math.round(Number(n) || 0))).replace(/\B(?=(\d{3})+$)/g, ',') + '원'; }
function text_(x) {
  var mv = x.mv || {}, memo = String(x.memo || '').slice(0, 60);
  if (x.ask) return '부모님께 제안했어요: ' + String(x.ask.name || '').slice(0, 60);
  if (x.t === 'buy' && x.to) return '목표통장에서 ' + (BOOK[x.to] || '다른 통장') + '으로 ' + won_(mv.g) + '을 옮기고 싶어 해요.';
  if (x.t === 'buy') return '목표를 이루고 싶어 해요: ' + memo + ' ' + won_(mv.g);
  return '해냈어요: ' + memo;
}

/* 로그인 확인: 앱이 보낸 로그인 증표를 구글에 물어본다 */
function who_(t) {
  if (typeof t !== 'string' || t.length < 100) return '';
  var r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + KEY,
    { method: 'post', contentType: 'application/json', payload: JSON.stringify({ idToken: t }), muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return '';
  var u = JSON.parse(r.getContentText()).users;
  return u && u[0] && !u[0].disabled ? u[0].localId : '';
}

/* 저장소 읽기 */
function api_(url, o) {
  o = o || {}; o.muteHttpExceptions = true;
  o.headers = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': P };
  return UrlFetchApp.fetch(url, o);
}
function val_(v) {
  if ('mapValue' in v) return map_(v.mapValue.fields);
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val_);
  if ('integerValue' in v || 'doubleValue' in v) return Number(v.integerValue || v.doubleValue || 0);
  if ('nullValue' in v) return null;
  return v[Object.keys(v)[0]];
}
function map_(f) { var o = {}; for (var k in f || {}) o[k] = val_(f[k]); return o; }
function read_(path) {
  var r = api_(DB + path), c = r.getResponseCode();
  if (c === 404) return null;
  if (c !== 200) throw new Error('저장소를 읽지 못했어요 (' + c + ') ' + r.getContentText().slice(0, 200));
  return JSON.parse(r.getContentText());
}
function doc_(path) { var d = read_(path); return d && map_(d.fields); }

/* 알림을 켠 부모님 기기 */
function tokens_(own, only) {
  var d = read_('members?pageSize=100'), l = [];
  ((d && d.documents) || []).forEach(function (x) {
    var id = x.name.split('/').pop(), m = map_(x.fields);
    if ((id === own || m.par) && (!only || id === only)) for (var k in m.tk || {}) if (m.tk[k] && m.tk[k].t) l.push({ id: id, k: k, t: m.tk[k].t });
  });
  return l;
}
function send_(l, title, body, tag) {
  var n = 0, err = '';
  l.forEach(function (d) {
    var r = api_('https://fcm.googleapis.com/v1/projects/' + P + '/messages:send', { method: 'post', contentType: 'application/json',
      payload: JSON.stringify({ message: { token: d.t, data: { title: title, body: body, tag: tag }, webpush: { headers: { Urgency: 'high', TTL: '86400' } } } }) });
    var c = r.getResponseCode(), s = r.getContentText();
    if (c === 200) { n++; return; }
    err = c + ' ' + s.slice(0, 200);
    // 앱을 지웠거나 알림을 끈 기기는 목록에서 뺀다
    if (c === 404 || /UNREGISTERED/.test(s)) api_(DB + 'members/' + d.id + '?updateMask.fieldPaths=tk.' + d.k, { method: 'patch', contentType: 'application/json', payload: '{"fields":{}}' });
  });
  return { ok: n > 0, sent: n, devices: l.length, err: n ? '' : (err || 'nodevice') };
}

/* 처음 한 번 실행해서 권한을 허용하고, 잘 이어졌는지 확인한다 */
function check() {
  var own = (doc_('app/owner') || {}).uid;
  if (!own) throw new Error('부모님 계정을 찾지 못했어요.');
  var r = api_('https://fcm.googleapis.com/v1/projects/' + P + '/messages:send', { method: 'post', contentType: 'application/json',
    payload: JSON.stringify({ validate_only: true, message: { topic: 'check', data: { a: '1' } } }) });
  if (r.getResponseCode() !== 200) throw new Error('알림 보내기가 막혀 있어요: ' + r.getContentText().slice(0, 300));
  console.log('좋아요! 저장소와 알림이 모두 이어졌어요. 이제 배포하면 돼요.');
}
