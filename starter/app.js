/** 견본 앱 '읽은 날'. 잉크(요약) · 종이(기록) · 유리(조작)를 가계부가 아닌 앱에 쓰면 이렇게 됨. 자료는 지어낸 것이고 저장하지 않음 */
(() => {
  'use strict';
  const LG = LiquidGlass, $ = id => document.getElementById(id), { esc } = LG, svg = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = { list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', chart: 'M6 20v-7M12 20V4M18 20v-10', plus: 'M12 5v14M5 12h14', down: 'M7 10l5 5 5-5', 소설: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z', 과학: 'M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8', 역사: 'M4 10l8-6 8 6M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16' };
  const KIND = { 소설: 't-pink', 과학: 't-blue', 역사: 't-brown' }; // 종류마다 색 하나, 아이콘과 이름은 늘 같이

  // ───────── 지어낸 자료 ─────────
  const now = new Date(), Y = now.getFullYear(), M = now.getMonth(), today = now.getDate(), BOOKS = [['바다 건너는 법', '소설'], ['작은 별의 온도', '과학'], ['항구의 백 년', '역사'], ['여름 끝의 우체국', '소설']];
  const make = (m, last) => Array.from({ length: last }, (_, i) => (i * 7 + m * 3) % 5 < 3 ? [{ id: `${m}-${i}`, m, day: i + 1, name: BOOKS[(i + m) % 4][0], kind: BOOKS[(i + m) % 4][1], n: i === 4 ? 210 : 12 + (i * 13 + m * 5) % 37 }] : []).flat();
  let rows = [...make(0, today), ...make(1, 28)]; // m: 몇 달 전인지
  const st = { tab: 'log', m: 0 }, monthOf = m => new Date(Y, M - m, 1).getMonth() + 1 + '월', of = m => rows.filter(r => r.m === m), sum = l => l.reduce((s, r) => s + r.n, 0), days = m => new Date(Y, M - m + 1, 0).getDate();
  const dayName = r => r.m === 0 && r.day === today ? '오늘' : new Date(Y, M - r.m, r.day).toLocaleDateString('ko', { month: 'long', day: 'numeric', weekday: 'long' });

  // ───────── 잉크: 숫자 하나, 문장 하나, 막대 하나 ─────────
  let bar = null;
  function ink() {
    const l = of(st.m), upTo = st.m ? 31 : today, was = sum(of(st.m + 1).filter(r => r.day <= upTo)), d = sum(l) - was, n = days(st.m), v = Array.from({ length: n }, (_, i) => sum(l.filter(r => r.day === i + 1)));
    $('top').innerHTML = `<button type="button" class="gbtn" id="month">${monthOf(st.m)}${svg(ICON.down)}</button><span class="peek" aria-hidden="true">${sum(l)}쪽</span>`;
    if (!$('total')) $('hero').innerHTML = '<p class="big"><span id="total"></span><em>쪽</em></p><p class="say" id="say"></p>'; LG.roll($('total'), sum(l));
    $('say').innerHTML = was ? `지난달 이맘때보다 <b class="${d > 0 ? 'up' : 'down'}">${Math.abs(d)}쪽 ${d > 0 ? '더' : '덜'}</b> 읽었어요` : `${l.length}일 읽었어요`; // 비교는 같은 날짜까지, 사실만
    bar = LG.bars($('strip').firstElementChild || $('strip').appendChild(document.createElement('div')), { values: v, now: st.m ? n - 1 : today - 1, ticks: { 0: '1', 7: '8', 14: '15', 21: '22', 28: '29' }, text: i => `${i + 1}일 · ${v[i] ? v[i] + '쪽' : '쉰 날'}`, onPick: (i, done) => done && jump(i + 1) });
    $('month').onclick = () => LG.menu($('month'), [0, 1].map(m => [String(m), monthOf(m), sum(of(m)) + '쪽']), String(st.m), k => { st.m = +k; render(); });
  }
  const jump = day => { const h = [...document.querySelectorAll('.day')].find(e => +e.dataset.day <= day); if (h) scrollTo({ top: h.getBoundingClientRect().top + scrollY - $('top').offsetHeight - $('strip').offsetHeight - 6, behavior: 'smooth' }); };

  // ───────── 종이: 기록과 비교. 상자 없음 ─────────
  const glyph = k => `<span class="glyph ${KIND[k]}">${svg(ICON[k])}</span>`;
  const log = () => { const by = {}; of(st.m).sort((a, b) => b.day - a.day).forEach(r => (by[r.day] = by[r.day] || []).push(r)); return Object.keys(by).sort((a, b) => b - a).map(d => `<div class="day" data-day="${d}"><h3>${dayName(by[d][0])}</h3><span>${sum(by[d])}쪽</span></div>${by[d].map(r => `<button type="button" class="it" data-id="${r.id}">${glyph(r.kind)}<span class="tx"><b>${esc(r.name)}</b><small>${r.kind}</small></span><span class="am">${r.n}쪽</span></button>`).join('')}`).join('') || '<div class="empty"><b>아직 기록이 없어요</b>아래 + 를 눌러 적어 보세요.</div>'; };
  const look = () => { const upTo = st.m ? 31 : today, was = k => sum(of(st.m + 1).filter(r => r.kind === k && r.day <= upTo)), l = Object.keys(KIND).map(k => ({ k, n: sum(of(st.m).filter(r => r.kind === k)), w: was(k) })).sort((a, b) => b.n - a.n), top = Math.max(1, l[0].n);
    return `<section class="sec"><header><h2>종류</h2><small>${st.m ? '' : '지난달 이맘때와 비교'}</small></header>${l.map(({ k, n, w }) => `<div class="it ${KIND[k]}">${glyph(k)}<span class="tx"><b>${k}</b><span class="track"><i style="width:${n / top * 100}%"></i></span></span><span class="am">${n}쪽${w ? `<small class="${n > w ? 'up' : n < w ? 'down' : ''}">${n === w ? '같음' : (n > w ? '+' : '−') + Math.abs(n - w)}</small>` : ''}</span></div>`).join('')}</section>`; };
  function render() { ink(); $('view').innerHTML = st.tab === 'log' ? log() : look(); fold(); }

  // ───────── 유리: 누르는 것만 ─────────
  function edit(r) {
    let kind = r ? r.kind : '소설'; const b = LG.sheet(r ? '기록' : '오늘 읽은 것', `<label class="fieldrow">책<input class="field" id="fName" value="${esc(r ? r.name : '')}" placeholder="책 이름"></label><label class="fieldrow">쪽수<input class="field" id="fN" inputmode="numeric" value="${r ? r.n : ''}" placeholder="0"></label><div id="fKind" class="wrap"></div><button type="button" class="primary" id="save">저장</button>${r ? '<button type="button" class="second" id="del">지우기</button>' : ''}`);
    LG.chips($('fKind'), Object.keys(KIND).map(k => [k, k]), kind, k => { kind = k; });
    b.querySelector('#save').onclick = () => { const name = $('fName').value.trim(), n = +$('fN').value.replace(/\D/g, ''); if (!name || !n) return LG.toast('책 이름과 쪽수를 적어 주세요'); const keep = rows; rows = r ? rows.map(x => x === r ? { ...r, name, n, kind } : x) : [...rows, { id: 'n' + Date.now(), m: 0, day: today, name, kind, n }]; done('저장했어요', keep); };
    if (r) b.querySelector('#del').onclick = () => { const keep = rows; rows = rows.filter(x => x !== r); done('지웠어요', keep); };
  }
  function done(msg, keep) { LG.closeSheet(); render(); LG.toast(msg, () => { rows = keep; render(); }); } // 누르면 바로 바뀌고, 잘못 눌렀으면 되돌림

  const force = new URLSearchParams(location.search).get('theme'); if (force) document.documentElement.dataset.theme = force; else LG.followTheme(); LG.appFeel(); const fold = LG.foldOnScroll($('hero')); $('add').innerHTML = svg(ICON.plus); $('add').onclick = () => edit();
  $('view').onclick = ev => { const b = ev.target.closest('[data-id]'); if (b) edit(rows.find(r => r.id === b.dataset.id)); };
  const nav = LG.tabBar($('tabs'), [['log', `${svg(ICON.list)}<span>기록</span>`], ['look', `${svg(ICON.chart)}<span>분석</span>`]], st.tab, k => { st.tab = k; LG.holdShrink(nav); render(); scrollTo(0, 0); }); LG.shrinkOnScroll(nav);
  addEventListener('scroll', () => { if (st.tab !== 'log' || !bar) return; const e = $('strip').getBoundingClientRect().bottom + 8, h = [...document.querySelectorAll('.day')].filter(x => x.getBoundingClientRect().top <= e).pop(); bar.mark(h && scrollY > 60 ? h.dataset.day - 1 : null); }, { passive: true }); // 목록을 내리면 막대가 따라옴
  render();
})();
