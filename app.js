(() => {
const N = 26, PW = 1683.75, PH = 2384.25;
const pct = (v, t) => (v / t * 100).toFixed(3) + '%';
const box = (x, y, w, h) => `left:${pct(x, PW)};top:${pct(y, PH)};width:${pct(w, PW)};height:${pct(h, PH)}`;
const $ = s => document.querySelector(s);
const store = { get(k, d) { try { const v = localStorage.getItem('ms_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem('ms_' + k, JSON.stringify(v)); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON = {
  play:'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
  toc:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  sound:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  photos:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/></svg>',
  compare:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 3v18"/></svg>',
  map:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  quiz:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
  chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>',
  time:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  shirt:'<svg viewBox="0 0 24 24"><path d="M9 3h6l5 4-3 3-1-1v12H8V9L7 10 4 7z"/></svg>',
  star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/></svg>',
  palm:'<svg viewBox="0 0 24 24"><path d="M12 22V10M12 10C9 6 5 6 3 8M12 10c3-4 7-4 9-2M12 10C11 6 8 3 5 3M12 10c1-4 4-7 7-7M12 10c-4-1-7 1-8 4M12 10c4-1 7 1 8 4"/></svg>',
  pen:'<svg viewBox="0 0 24 24"><path d="M4 20h4L20 8l-4-4L4 16z"/></svg>'
};
// in-page invitations, each placed in an empty spot of its page: [x, y, w, h, action, label, icon]
const CTAS = {   // [centre x, centre y, action, label, icon] in page points
  6:[[842,2010,'open:map','اضغط لاستكشاف خريطة المملكة','map']],
  18:[[448,1235,'open:outfit','اضغط لتنسيق زيّك','shirt']],
  21:[[392,1562,'open:timeline','الخط الزمني التفاعلي','time']],
  26:[[842,1500,'open:survey','اكتب كلمة للوطن','chat']]
};
const PALM_SVG = '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M19 52c0-9 .5-18 1-26h2c.5 8 1 17 1 26z"/><path d="M21 24c-6-6-14-6-19-2 6-1 12 0 19 3zM21 24c6-6 14-6 19-2-6-1-12 0-19 3zM21 24C18 15 11 11 5 12c6 2 11 6 15 13zM21 24c3-9 10-13 16-12-6 2-11 6-15 13zM21 24c-1-8 2-15 8-19-3 6-5 12-7 19zM21 24c-7 0-12 4-14 10 4-4 9-7 14-9zM21 24c7 0 12 4 14 10-4-4-9-7-14-9z"/></svg>';
const VIDEOS = {
  5:{id:'wgp1GJLBYtM', title:'الثقافة السعودية', r:[968,1100,716,550]},
  9:{id:'TNqj4itaf30', title:'تجربة العُلا', r:[139,1896,612,334]},
  12:{id:'1G3txidB_VA', title:'البحر الأحمر', r:[0,860,725,570]},
  14:{id:'om8opAhsxPI', title:'اكتشف جمال المملكة', r:[132,736,1420,967]},
  16:{id:'btv_qJU-s3I', title:'التحول الرقمي في السعودية', r:[760,1662,745,459]},
  18:{id:'_jkgS_jrhvs', title:'أسبوع الرياض للأزياء', r:[132,1543,632,412]},
  20:{id:'b5odfGH0dnI', title:'الهوية السعودية', r:[83,166,642,1356]},
  24:{id:'XuUOSeWsRjY', title:'SAUDI ARABIA: A Side You\'ve Never Seen', r:[0,899,1685,1018]}
};
const LINKS = {
  3:[[860,1140,692,170,5],[860,1327,692,170,6],[860,1515,692,170,15],[860,1702,692,170,16],[860,1890,692,170,17],
     [132,1140,670,170,18],[132,1327,670,170,21],[132,1515,670,170,22],[132,1702,670,170,24]],
  2:[[1100,1850,460,230,20],[680,1850,410,230,18],[132,1850,540,230,22]]
};
const SHOWS = {
  fashion:{title:'عرض الأزياء', kick:'من منصات أسبوع الرياض للأزياء', imgs:[1,2,3,4,5,6].map(i=>`fashion${i}.jpg`)},
  tour:{title:'جولة مصوّرة', kick:'وجهات تروي الحكاية', imgs:[1,2,3,4,5,6,7,8,9].map(i=>`tour${i}.jpg`)}
};
const CHIPS = {
  4:[['time','الخط الزمني','open:timeline']],
  6:[['photos','جولة مصوّرة','show:tour'],['map','خريطة الوجهات','open:map']],
  7:[['photos','جولة مصوّرة','show:tour'],['map','وجهة تشبهني','open:map']],
  18:[['shirt','صمّم زيّك','open:outfit']],
  19:[['photos','عرض الأزياء','show:fashion'],['shirt','صمّم زيّك','open:outfit']],
  21:[['time','الخط الزمني','open:timeline']],
  22:[['play','شغّل الأرقام','count']],
  23:[['chat','كلمة للوطن','open:survey']],
  25:[['quiz','اختبر نفسك','open:quiz']],
  26:[['quiz','اختبر نفسك','open:quiz'],['chat','كلمة للوطن','open:survey']]
};
// numbers that count up when their page opens: [page, x, y, w, h, to, decimals, suffix, size(cqw), colour, bg, from]
const COUNTS = [
  [22,1278,1300,250,130,4.5,1,'%',7.6,'#B9A17B','#353125',0],[22,1282,1934,96,72,123,0,'',3.7,'#EDE4D5','#353125',0],[22,1356,636,58,48,123,0,'',2.3,'#B6A27F','#353125',0],
  [4,1232,1826,168,94,1932,0,'',5.3,'#5B1F24','#D7CBB5',1700],[4,798,1826,90,94,13,0,'',5.3,'#5B1F24','#D7CBB5',0],[4,283,1826,172,94,2016,0,'',5.3,'#5B1F24','#D7CBB5',1900],
  [21,1448,822,116,64,2016,0,'',3.6,'#4B4F36','#E1D8C7',2000],[21,1448,1001,116,64,2018,0,'',3.6,'#4B4F36','#E1D8C7',2000],[21,1448,1180,116,64,2019,0,'',3.6,'#4B4F36','#E1D8C7',2000],
  [21,1444,1359,120,64,2023,0,'',3.6,'#4B4F36','#E1D8C7',2000],[21,1442,1539,122,64,2024,0,'',3.6,'#4B4F36','#E1D8C7',2000],[21,1444,1718,120,64,2025,0,'',3.6,'#4B4F36','#E1D8C7',2000]
];
const PALMS = {5:[66,1990,'الثقافة'],6:[1596,300,'السياحة'],15:[56,1500,'الإعلام'],16:[1600,1220,'الرقمي'],17:[1598,2080,'التعليم'],18:[56,1300,'الأزياء'],21:[1600,610,'الإنجازات'],22:[56,2010,'الأرقام']};

/* ---------- pages (reversed so the book reads right-to-left) ---------- */
const book = $('#book');
for (let n = N; n >= 1; n--) {
  const p = document.createElement('div');
  p.className = 'page' + (n === 1 || n === N ? ' hardcover' : ''); p.dataset.n = n; p.dataset.density = (n === 1 || n === N) ? 'hard' : 'soft';
  let html = `<div class="inner"><img class="pg" src="p-${String(n).padStart(2,'0')}.jpg" alt="صفحة ${n}" loading="${n<=4?'eager':'lazy'}" draggable="false"><div class="sheen"></div>`;
  for (const [x,y,w,h,go] of (LINKS[n]||[])) html += `<button class="hs" style="${box(x,y,w,h)}" data-go="${go}" aria-label="اذهب إلى صفحة ${go}"></button>`;
  for (const [x,y,act,label,ic] of (CTAS[n]||[])) html += `<button class="cta" style="left:${pct(x,PW)};top:${pct(y,PH)}" data-act="${act}">${ICON[ic]}<span>${label}</span></button>`;
  const v = VIDEOS[n];
  if (v) html += `<button class="play" style="${box(...v.r)}" data-video="${n}" aria-label="شغّل فيديو: ${v.title}"><span>${ICON.play}</span></button>`;
  COUNTS.forEach((c,i) => { if (c[0] === n) html += `<div class="count" data-ci="${i}" style="${box(c[1],c[2],c[3],c[4])};font-size:calc(var(--u) * ${c[8]});color:${c[9]};background:${c[10]}" hidden></div>`; });
  p.innerHTML = html + '</div>';
  p.classList.add(n % 2 ? 'pg-odd' : 'pg-even');
  book.appendChild(p);
}

// keep taps on in-page buttons away from the page-turn gesture (iOS)
book.querySelectorAll('.cta,.play,.hs').forEach(b => ['mousedown','touchstart','pointerdown'].forEach(ev => b.addEventListener(ev, e => e.stopPropagation(), {passive: true})));

/* ---------- flipbook ---------- */
let flip = null;
const toIndex = n => N - n, toPage = i => N - i;
const ind = $('#ind');
function visible(){
  if (!flip) return [1];
  const n = toPage(flip.getCurrentPageIndex());
  if (flip.getOrientation() === 'portrait' || n === 1 || n === N) return [n];
  const a = n % 2 ? n - 1 : n; return [a, a + 1];
}
function sizeBook(){
  const st = $('.stage').getBoundingClientRect();
  const h = Math.max(200, st.height - 24), wAvail = st.width - 20, ratio = PW / PH, spread = true; // always a double-page spread
  let ph = h, pw = ph * ratio;
  if (spread && pw * 2 > wAvail) { pw = wAvail / 2; ph = pw / ratio; }
  if (!spread && pw > wAvail) { pw = wAvail; ph = pw / ratio; }
  return {w: Math.floor(pw), h: Math.floor(ph)};
}
function onShown(){
  const vis = visible();
  ind.textContent = vis.length === 2 ? `صفحتا ${vis[0]}–${vis[1]} من ${N}` : (vis[0] === 1 ? 'الغلاف' : `صفحة ${vis[0]} من ${N}`);
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('enter');
    if (vis.includes(+p.dataset.n)) { void p.offsetWidth; p.classList.add('enter'); }
  });
  vis.forEach(n => runCounts(n));
  ambient();
  store.set('last', vis[0]);
  stopReading();
}
function initFlip(start){
  const s = sizeBook();
  document.documentElement.style.setProperty('--u', (s.w / 100) + 'px');
  if (!window.St || !St.PageFlip) { fallback(); return; }
  flip = new St.PageFlip(book, {
    width: s.w, height: s.h, size: 'fixed', showCover: true, usePortrait: false,
    startPage: toIndex(start), maxShadowOpacity: .45, mobileScrollSupport: false,
    disableFlipByClick: true, clickEventForward: true, flippingTime: 1000, showPageCorners: true
  });
  flip.loadFromHTML(book.querySelectorAll('.page'));
  flip.on('flip', () => { onShown(); }); flip.on('changeState', e => { if (e.data === 'flipping') pageSound(); }); flip.on('changeOrientation', onShown);
  onShown();
}
function fallback(){
  document.documentElement.style.setProperty('--u', (Math.min(520, innerWidth) / 100) + 'px');
  book.style.cssText = 'overflow:auto;max-height:100%;display:grid;gap:14px;filter:none';
  [...book.children].reverse().forEach(c => { book.appendChild(c); c.style.cssText = `position:relative;aspect-ratio:${PW}/${PH};width:min(520px,100%);margin-inline:auto`; });
}
// the flip library sometimes refuses a turn (e.g. from the last sheet in single-page mode): fall back to a direct turn
function safeFlip(target, act){
  const before = flip.getCurrentPageIndex(); if (target < 0 || target >= N || target === before) return;
  act(); setTimeout(() => { if (flip.getCurrentPageIndex() === before) { flip.turnToPage(target); onShown(); } }, 1100);
}
function step(d){ // d=+1 forward in reading order (towards a lower index in this RTL book)
  if (!flip) return; const i = flip.getCurrentPageIndex(), land = flip.getOrientation() !== 'portrait';
  let t = i - d;
  if (land) { const n = toPage(i), a = n === 1 ? 1 : (n % 2 ? n - 1 : n);
    const tn = d > 0 ? (a === 1 ? 2 : a + 2) : (a <= 2 ? 1 : a - 2); t = toIndex(Math.min(N, tn)); }
  safeFlip(Math.max(0, Math.min(N - 1, t)), () => d > 0 ? flip.flipPrev() : flip.flipNext());
}
function go(n){ n = Math.max(1, Math.min(N, n)); if (flip) safeFlip(toIndex(n), () => flip.flip(toIndex(n))); else document.querySelector(`.page[data-n="${n}"]`)?.scrollIntoView({behavior:'smooth'}); }
$('#next').onclick = () => { stopAuto(); step(1); };
$('#prev').onclick = () => { stopAuto(); step(-1); };
document.addEventListener('keydown', e => {
  if (!$('#modal').hidden || !$('#intro').hidden || !flip) return;
  if (e.key === 'ArrowLeft') { stopAuto(); step(1); }
  if (e.key === 'ArrowRight') { stopAuto(); step(-1); }
});
let rT, lastW = innerWidth, lastH = innerHeight;
addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => {
  if (!flip) return;
  const big = Math.abs(innerWidth - lastW) > 80 || Math.abs(innerHeight - lastH) > 160;
  if (!big) return;
  try { sessionStorage.setItem('ms_resume', visible()[0]); } catch (e) {}
  location.reload();
}, 500); });

/* ---------- delegated clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const g = t.closest('[data-go]'); if (g) { e.stopPropagation(); closeModal(); stopAuto(); go(+g.dataset.go); return; }
  const v = t.closest('[data-video]'); if (v) { e.stopPropagation(); stopAuto(); openVideo(+v.dataset.video); return; }
  const o = t.closest('[data-open]'); if (o) { e.stopPropagation(); stopAuto(); OPEN[o.dataset.open](); return; }
  const a = t.closest('[data-act]'); if (a) {
    e.stopPropagation(); stopAuto(); const act = a.dataset.act;
    if (act.startsWith('show:')) openShow(act.slice(5));
    else if (act.startsWith('open:')) OPEN[act.slice(5)]();
    else if (act === 'count') visible().forEach(n => runCounts(n, true));
    else { closeModal(); playScene(act, a); }
  }
}, true);
book.addEventListener('dblclick', e => { const p = e.target.closest('.page'); if (p && !e.target.closest('button')) openZoom(+p.dataset.n); });

let tT; function toast(msg){ const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(tT); tT = setTimeout(() => el.hidden = true, 2600); }

/* ---------- counters ---------- */
const counted = new Set();
function runCounts(page, force){
  if (counted.has(page) && !force) return; counted.add(page);
  document.querySelectorAll(`.page[data-n="${page}"] .count`).forEach(el => {
    const c = COUNTS[+el.dataset.ci], from = c[11], to = c[5]; el.hidden = false; const t0 = performance.now(), D = 1700;
    const tick = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (from + (to - from) * e).toFixed(c[6]) + c[7]; if (k < 1) requestAnimationFrame(tick); else setTimeout(() => el.hidden = true, 700); };
    requestAnimationFrame(tick);
  });
}

/* ---------- modal shell ---------- */
const modal = $('#modal'), mBody = $('#mBody');
let onClose = null, lastFocus = null;
function openModal(html, after){
  if (!modal.hidden) { onClose && onClose(); onClose = null; } else lastFocus = document.activeElement;
  mBody.innerHTML = html; modal.hidden = false;
  $('#mBack').hidden = /id="mTitle">(تجارب المجلة|اختر لغة المجلة|الفهرس)</.test(html); modal.querySelector('.sheet').scrollTop = 0;
  $('#mClose').focus(); after && after();
}
function closeModal(){ if (modal.hidden) return; modal.hidden = true; mBody.innerHTML = ''; onClose && onClose(); onClose = null; lastFocus?.focus?.(); lastFocus = null; }
$('#mClose').onclick = closeModal;
$('#mBack').onclick = () => OPEN.more();
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
const withTimeout = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(() => r(null), ms))]);
const cap = name => withTimeout(window.claude?.use?.(name), 8000);

/* ---------- menu of experiences ---------- */
function openMore(){
  const T = [['book','about','نبذة عن المجلة','التصميم والألوان والزخارف والأصوات والخطوط'],['map','map','خريطة المملكة ووجهة تشبهني','تجوّل في المدن، واختر المدينة اللي تشبهك'],['quiz','quiz','اختبر نفسك','خمسة أسئلة من صفحات المجلة'],
['shirt','outfit','صمّم زيّك','زي المناسبة، أزياء المناطق، العباءة، والزي الشعبي'],
    ['time','timeline','الخط الزمني','من 1727 إلى 2030'],
    ['chat','survey','كلمة للوطن','اسمك وكلمتك في دفتر الزوار']];
  const here = visible().flatMap(n => CHIPS[n] || []).filter((c,i,a) => a.findIndex(x => x[2] === c[2]) === i);
  const hereHtml = here.length ? `<label class="lb">في هذه الصفحة</label><div class="pick" style="margin-bottom:6px">${here.map(([ic,label,act]) => `<button class="chip-lg" data-act="${act}">${label}</button>`).join('')}</div><label class="lb">كل التجارب</label>` : '';
  openModal(`<h2 id="mTitle">تجارب المجلة</h2><p class="kick">اختر تجربة</p>${hereHtml}<div class="menu">${T.map(([ic,k,t,s]) => `<button class="tile" data-open="${k}">${ICON[ic]}<b>${t}</b><span>${s}</span></button>`).join('')}</div>`);
}
/* ---------- video ---------- */
const canEmbed = /github\.io$/.test(location.hostname);
function openVideo(n){
  const v = VIDEOS[n], url = `https://www.youtube.com/watch?v=${v.id}`;
  const media = canEmbed
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(v.title)}"></iframe>`
    : `<a href="${url}" target="_blank" rel="noopener"><img src="p-${String(n).padStart(2,'0')}.jpg" style="object-position:center ${Math.round((v.r[1]+v.r[3]/2)/PH*100)}%" alt="${esc(v.title)}"></a>`;
  duck(true);
  openModal(`<h2 id="mTitle">${esc(v.title)}</h2><p class="kick">من صفحة ${n}</p><div class="vid">${media}</div>
    <div class="row"><a class="btn primary" href="${url}" target="_blank" rel="noopener">${ICON.play}شاهد على يوتيوب</a><span class="muted">يفتح الفيديو في نافذة جديدة</span></div>`);
  onClose = () => duck(false);
}

/* ---------- slideshow & zoom ---------- */
function openShow(key){
  const s = SHOWS[key];
  openModal(`<h2 id="mTitle">${s.title}</h2><p class="kick">${s.kick}</p>
    <div class="show">${s.imgs.map((src,i)=>`<img src="${src}" alt="" class="${i?'':'on'}">`).join('')}</div>
    <div class="dots">${s.imgs.map((_,i)=>`<button aria-label="صورة ${i+1}" class="${i?'':'on'}" data-i="${i}"></button>`).join('')}</div>`, () => {
    const imgs = mBody.querySelectorAll('.show img'), dots = mBody.querySelectorAll('.dots button'); let k = 0, t;
    const show = i => { imgs[k].classList.remove('on'); dots[k].classList.remove('on'); k = (i + imgs.length) % imgs.length; imgs[k].classList.add('on'); dots[k].classList.add('on'); };
    const run = () => { clearInterval(t); t = setInterval(() => show(k + 1), 3800); };
    dots.forEach(d => d.onclick = () => { show(+d.dataset.i); run(); }); run(); onClose = () => clearInterval(t);
  });
}
function openZoom(n){
  const vis = visible(); n = n || vis[0];
  openModal(`<h2 id="mTitle">صفحة ${n}</h2><p class="kick">اضغط على الصفحة للتكبير أكثر، ثم مرّر لتتنقل فيها</p>
    <div class="zoom" id="zm"><img src="p-${String(n).padStart(2,'0')}.jpg" alt="صفحة ${n} مكبّرة"></div>
    ${vis.length === 2 ? `<div class="row">${vis.map(v => `<button class="btn${v===n?' primary':''}" data-zoom="${v}">صفحة ${v}</button>`).join('')}</div>` : ''}`, () => {
    $('#zm').onclick = () => $('#zm').classList.toggle('big');
    mBody.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => openZoom(+b.dataset.zoom));
  });
}
$('#zoomBtn').onclick = () => { stopAuto(); openZoom(); };

/* ---------- map + trip card ---------- */
const PLACES = {
  riyadh:{name:'الرياض', r:'الوسطى', page:8, img:'map_riyadh2.jpg', imgs:[['map_riyadh2.jpg','كافد ومترو الرياض'],['map_riyadh.jpg','الرياض'],['map_riyadh3.jpg','الرياض'],['map_riyadh4.jpg','الرياض'],['map_riyadh5.jpg','الرياض'],['map_riyadh6.jpg','الرياض']], text:'عاصمة المملكة العربية السعودية وقلبها النابض، تقع في منطقة نجد وسط الجزيرة العربية. تحوّلت من بلدة طينية صغيرة إلى واحدة من أكبر مدن الشرق الأوسط، تجمع بين الأحياء التاريخية مثل الدرعية والبطحاء، والأبراج الحديثة مثل برج المملكة والفيصلية ومركز الملك عبدالله المالي. وفيها مترو الرياض، وحديقة الملك سلمان، وبوليفارد الرياض، وتستعد لاستضافة إكسبو 2030.'},
  diriyah:{name:'الدرعية', r:'الوسطى', page:20, img:'map_diriyah.jpg', imgs:[['map_diriyah.jpg','الدرعية'],['map_diriyah2.jpg','الدرعية'],['map_diriyah3.jpg','الدرعية'],['map_diriyah4.jpg','الدرعية'],['map_diriyah5.jpg','الدرعية'],['map_diriyah6.jpg','الدرعية']], text:'مهد الدولة السعودية الأولى التي أسسها الإمام محمد بن سعود عام 1727م على ضفاف وادي حنيفة شمال غرب الرياض. يضم حي الطريف المسجّل في قائمة اليونسكو للتراث العالمي قصور آل سعود الطينية وقصر سلوى، وتُعد اليوم وجهة ثقافية عالمية تجمع العمارة النجدية والمطاعم والمتاحف في البجيري، وتحتفي بيوم التأسيس كل عام.'},
  qassim:{name:'القصيم', r:'الوسطى', text:'منطقة زراعية في قلب نجد عاصمتها مدينة بريدة، وتُلقّب بسلة غذاء المملكة لكثرة مزارع النخيل والقمح والخضروات. تشتهر بمهرجان تمور بريدة الذي يُعد من أكبر أسواق التمور في العالم، وتضم مدنًا تاريخية مثل عنيزة والرس والبكيرية، وبلدات طينية عريقة وأسواقًا شعبية تحكي حياة أهل نجد قديمًا.', img:'map_qassim.jpg', imgs:[['map_qassim.jpg','القصيم'],['map_qassim2.jpg','القصيم'],['map_qassim3.jpg','القصيم'],['map_qassim4.jpg','القصيم'],['map_qassim5.jpg','القصيم']]},
  makkah:{name:'مكة المكرمة', r:'الغربية', text:'أقدس بقاع الأرض، فيها المسجد الحرام والكعبة المشرفة قبلة المسلمين، ويقصدها الملايين كل عام لأداء الحج والعمرة. تحيط بها المشاعر المقدسة منى ومزدلفة وعرفات، ويطل على الحرم برج الساعة أحد أعلى المباني في العالم، وشهدت توسعات متتالية لخدمة ضيوف الرحمن.', img:'map_makkah.jpg', imgs:[['map_makkah.jpg','مكة المكرمة'],['map_makkah3.jpg','مكة المكرمة'],['map_makkah2.jpg','مكة المكرمة'],['map_makkah4.jpg','مكة المكرمة']]},
  madinah:{name:'المدينة المنورة', r:'الغربية', text:'طيبة الطيبة، ثاني أقدس مدن الإسلام، هاجر إليها النبي محمد ﷺ وفيها المسجد النبوي والقبة الخضراء. تشتهر بمظلاتها العملاقة في ساحات المسجد، وبمسجد قباء أول مسجد في الإسلام، وجبل أحد، ومزارع النخيل التي تنتج أجود أنواع التمور مثل العجوة.', img:'map_madinah.jpg', imgs:[['map_madinah.jpg','المدينة المنورة'],['map_madinah2.jpg','المدينة المنورة']]},
  jeddah:{name:'جدة', r:'الغربية', page:20, img:'map_jeddah2.jpg', imgs:[['map_jeddah2.jpg','كورنيش جدة'],['map_jeddah.jpg','جدة التاريخية'],['map_jeddah3.jpg','جدة'],['map_jeddah4.jpg','جدة']], text:'عروس البحر الأحمر وبوابة الحرمين الشريفين، مدينة تجارية وساحلية عريقة. تضم منطقة جدة التاريخية «البلد» المسجّلة في قائمة اليونسكو برواشينها الخشبية وبيوتها المرجانية، وكورنيشًا ممتدًا على الساحل فيه المسجد العائم، ونافورة الملك فهد التي تُعد من أعلى النوافير في العالم.'},
  taif:{name:'الطائف', r:'الغربية', img:'map_taif2.jpg', imgs:[['map_taif2.jpg','الطائف'],['map_taif3.jpg','الطائف'],['map_taif1.jpg','الطائف'],['map_taif4.jpg','الطائف'],['map_taif5.jpg','الطائف']], text:'مصيف المملكة ومدينة الورد، تقع على مرتفعات جبال السروات غرب المملكة بجوّ معتدل طوال العام. تشتهر بالورد الطائفي الذي يُستخرج منه أغلى العطور، وبمزارع الرمان والعنب، وطريق الهدا المتعرج بين الجبال، والتلفريك، وسوق عكاظ التاريخي، وقصورها القديمة مثل قصر شبرا وقصر الكاتب.'},
  alula:{name:'العُلا', r:'الغربية', page:9, img:'map_alula2.jpg', imgs:[['map_alula2.jpg','العلا'],['map_alula3.jpg','العلا'],['map_alula4.jpg','العلا'],['map_alula5.jpg','العلا'],['map_alula6.jpg','العلا'],['map_alula7.jpg','العلا']], text:'متحف مفتوح في شمال غرب المملكة، تحتضن الحِجر (مدائن صالح) أول موقع سعودي يُسجّل في قائمة اليونسكو، بمقابرها المنحوتة في الصخر مثل قصر الفريد. تتميز بتكويناتها الصخرية المدهشة كجبل الفيل، وقاعة مرايا أكبر مبنى مكسو بالمرايا في العالم، ومهرجان شتاء طنطورة، ورحلات المنطاد فوق الوادي.'},
  redsea:{name:'البحر الأحمر', r:'الغربية', page:12, img:'map_redsea1.jpg', imgs:[['map_redsea1.jpg','البحر الأحمر'],['map_redsea2.jpg','البحر الأحمر'],['map_redsea3.jpg','البحر الأحمر'],['map_redsea4.jpg','البحر الأحمر']], text:'ساحل يمتد لأكثر من ألف وثمانمئة كيلومتر غرب المملكة، يضم مئات الجزر والشعاب المرجانية النادرة. ويقام عليه مشروع البحر الأحمر، أحد أكبر مشاريع السياحة المتجددة في العالم، بمنتجعات فاخرة فوق الماء وفي الجزر، مع الحفاظ على البيئة البحرية والسلاحف والدلافين.'},
  tabuk:{name:'تبوك ونيوم', r:'الشمالية', text:'منطقة في شمال غرب المملكة تجمع الجبال الشاهقة والشواطئ الصافية، وتشهد تساقط الثلوج على جبل اللوز في الشتاء. فيها وادي الديسة بجباله الحمراء وينابيعه، وشواطئ خليج العقبة، وتحتضن مشروع نيوم مدينة المستقبل، ومن وجهاته جزيرة سندالة في البحر الأحمر.', img:'map_tabuk.jpg', imgs:[['map_tabuk.jpg','وادي الديسة — تبوك'],['map_neom.jpg','جزيرة سندالة — نيوم'],['map_tabuk2.jpg','تبوك'],['map_tabuk3.jpg','تبوك']]},
  hail:{name:'حائل', r:'الشمالية', text:'عروس الشمال، تقع بين جبلي أجا وسلمى وتشتهر بالكرم ومنها حاتم الطائي رمز الجود عند العرب. تضم نقوش جبة والشويمس الصخرية المسجّلة في قائمة اليونسكو، وقلعة عيرف وقصر القشلة، وواحات النخيل والصخور الغرانيتية، ويقام فيها رالي حائل الدولي.', img:'map_hail.jpg', imgs:[['map_hail.jpg','صخور حائل تحت النجوم'],['map_hail2.jpg','ليالي حائل'],['map_hail3.jpg','حائل'],['map_hail4.jpg','حائل']]},
  ahsa:{name:'الأحساء', r:'الشرقية', text:'أكبر واحة نخيل في العالم بأكثر من مليونين ونصف نخلة، ومسجّلة في قائمة اليونسكو للتراث العالمي. تشتهر بعيون الماء الطبيعية، وجبل القارة بكهوفه الباردة وممراته الصخرية، وسوق القيصرية التاريخي، وقصر إبراهيم، وصناعة البشوت الحساوية والفخار.', img:'map_ahsa.jpg', imgs:[['map_ahsa.jpg','واحة النخيل'],['map_ahsa2.jpg','كهوف جبل القارة']]},
  dammam:{name:'الدمام والخبر', r:'الشرقية', text:'حاضرة المنطقة الشرقية على ساحل الخليج العربي، ومركز صناعة النفط في المملكة منذ اكتشافه في بئر الدمام رقم 7. تضم الخبر بكورنيشها الطويل وبرج الماء الشهير، والظهران حيث مركز الملك عبدالعزيز الثقافي العالمي «إثراء»، وجسر الملك فهد الذي يربط المملكة بالبحرين.', img:'map_dammam2.jpg', imgs:[['map_dammam2.jpg','الدمام والخبر'],['map_dammam3.jpg','الدمام والخبر'],['map_dammam4.jpg','الدمام والخبر'],['map_dammam.jpg','الدمام والخبر']]},
  abha:{name:'أبها', r:'الجنوبية', page:6, img:'map_abha2.jpg', imgs:[['map_abha2.jpg','مدرجات الجبال الخضراء'],['map_abha.jpg','أبها'],['map_abha3.jpg','أبها'],['map_abha5.jpg','أبها']], text:'عاصمة منطقة عسير، تقع على قمم جبال السروات على ارتفاع أكثر من ألفي متر، وتتميز بجوّها الماطر والضباب طوال الصيف. تشتهر بالمدرجات الزراعية الخضراء، وجبل السودة أعلى قمة في المملكة، وقرية المفتاحة للفنون، والعمارة العسيرية الملوّنة وفن القط العسيري المسجّل في اليونسكو.'},
  almaa:{name:'رجال ألمع', r:'الجنوبية', page:7, img:'map_almaa2.jpg', text:'قرية تراثية في منطقة عسير معلّقة على سفوح الجبال، تتكون من بيوت حجرية متعددة الطوابق بنوافذ ملوّنة بالأبيض والأخضر والأحمر. كانت محطة تجارية بين اليمن والحجاز والشام، وتضم متحف رجال ألمع الذي يحكي تاريخ المنطقة، وتشتهر بفن القط العسيري على جدرانها.'},
  baha:{name:'الباحة', r:'الجنوبية', text:'حديقة الحجاز، تقع على جبال السروات بين الطائف وأبها، وتضم أكثر من خمسين غابة طبيعية أشهرها غابة رغدان. فيها قرية ذي عين الأثرية المبنية من الحجر الأبيض فوق جبل صخري، وتشتهر بالمزارع المتدرجة، وزراعة الموز والرمان، والعسل الطبيعي، والقرى التراثية.', img:'map_baha.jpg', imgs:[['map_baha.jpg','قرية ذي عين'],['map_baha2.jpg','جبال الباحة']]},
  jazan:{name:'جازان', r:'الجنوبية', img:'map_jazan1.jpg', imgs:[['map_jazan1.jpg','جبال جازان'],['map_jazan2.jpg','أودية جازان'],['map_jazan3.jpg','قرى جبال جازان'],['map_jazan4.jpg','جازان']], text:'منطقة في جنوب غرب المملكة على ساحل البحر الأحمر، تُلقّب بأرض الفل والكادي لكثرة الزهور العطرية فيها. تجمع بين السهول الساحلية والجبال الخضراء مثل جبال فيفاء بقراها المعلّقة ومدرجاتها، وتشتهر بالمانجو والبن الخولاني، وغابات المانجروف، وهي بوابة جزر فرسان.'},
  farasan:{name:'جزر فرسان', r:'الجنوبية', page:13, img:'map_jazan.jpg', imgs:[['map_jazan.jpg','جزر فرسان'],['map_farasan.jpg','جزر فرسان'],['map_farasan2.jpg','جزر فرسان'],['map_farasan3.jpg','جزر فرسان'],['map_farasan4.jpg','جزر فرسان']], text:'أرخبيل من أكثر من ثمانين جزيرة في جنوب البحر الأحمر قبالة ساحل جازان، بمياه صافية وشواطئ رملية بيضاء وشعاب مرجانية. يضم محمية جزر فرسان التي تعيش فيها غزلان الإدمي النادرة والطيور المهاجرة، وغابات المانجروف، والكهوف البحرية، ويقام فيها مهرجان الحريد السنوي.'},
  najran:{name:'نجران', r:'الجنوبية', text:'منطقة في جنوب المملكة على الحدود مع اليمن، عُرفت قديمًا بمدينة الأخدود الأثرية التي ورد ذكرها في القرآن الكريم. تشتهر بقصورها الطينية متعددة الطوابق مثل قصر الإمارة التاريخي، وبالصخور الغرانيتية والنقوش الصخرية، ووادي نجران الخصيب بمزارع النخيل والحمضيات.', img:'map_najran.jpg', imgs:[['map_najran.jpg','نجران'],['map_najran2.jpg','نجران'],['map_najran3.jpg','نجران'],['map_najran4.jpg','نجران']]}
};
window.PLACES_REF = PLACES;
const REGIONS = ['الوسطى','الغربية','الشمالية','الشرقية','الجنوبية'];
// push pins that sit too close apart so each one can be tapped; a hairline links each moved pin to its real spot
function spread(pts, min){
  const P = Object.fromEntries(Object.entries(pts).map(([k, v]) => [k, v.slice()]));
  for (let it = 0; it < 80; it++) for (const a in P) for (const b in P) { if (a >= b) continue;
    const dx = P[b][0] - P[a][0], dy = P[b][1] - P[a][1], d = Math.hypot(dx, dy) || .1;
    if (d < min) { const f = (min - d) / 2, ux = dx / d || 1, uy = dy / d; P[a][0] -= ux * f; P[a][1] -= uy * f; P[b][0] += ux * f; P[b][1] += uy * f; } }
  return P;
}
function placeImg(p){
  if (p.imgs) return `<div class="pgal">${p.imgs.map(([s, c]) => `<figure><div class="pimg"><img src="${s}" alt="${c}"></div></figure>`).join('')}</div>`;
  return p.img ? `<div class="pimg" style="--bg:url('${p.img}')"><img src="${p.img}" alt="${p.name}"></div>`
    : `<div class="pimg ph"><b>${p.name}</b><span>منطقة ${p.r}</span></div>`;
}
let MAP = null, trip = store.get('trip', []).filter(k => PLACES[k]);

// illustrated travel-map motifs in a flat, warm style (all original vector drawings)
const MI = {
  palm: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 C1 -10 1 -20 -1 -30" stroke="#8B5A3C" stroke-width="3" fill="none"/>${[-60, -20, 20, 60, 100, 140].map(a => `<path d="M-1 -30 q${Math.cos(a * Math.PI / 180) * 10} ${Math.sin(a * Math.PI / 180) * 6 - 6} ${Math.cos(a * Math.PI / 180) * 18} ${Math.sin(a * Math.PI / 180) * 10 + 2}" stroke="#2E7F6C" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('')}</g>`,
  tree: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0v-12M0 -8l-6 -5M0 -9l5 -4" stroke="#8B5A3C" stroke-width="2.2" fill="none"/><path d="M-13 -14 q0 -12 13 -13 q13 1 13 13 q-13 4 -26 0z" fill="#C2501F"/></g>`,
  dunes: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 0 Q-22 -26 0 -10 Q20 -30 48 0 Z" fill="#C98E55"/><path d="M-22 -14 Q-10 -8 0 -10 Q12 -22 20 -22 Q8 -8 0 0 L-46 0Z" fill="#E2B67E"/></g>`,
  camel: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#B04E22"><path d="M-18 -14 q4 -10 12 -8 q4 -8 10 -2 q4 4 8 2 l6 -10 l5 1 l-2 4 l-4 2 l-4 12 q-2 4 -6 4 h-22 q-4 0 -3 -5z"/><path d="M-16 -6v14M-10 -6v14M2 -6v14M8 -6v14" stroke="#B04E22" stroke-width="2.4"/></g>`,
  mount: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 0 L-14 -30 L0 -16 L16 -36 L44 0Z" fill="#3F7F78"/><path d="M-14 -30 L-6 -21 L-14 -18 L-20 -22Z M16 -36 L26 -24 L16 -20 L8 -26Z" fill="#D9E8E2"/></g>`,
  rocks: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-26 0 V-26 q0 -8 8 -8 h8 q4 0 4 4 v-6 q0 -6 8 -6 h6 q8 0 8 8 V0Z" fill="#C2501F"/><path d="M-20 -6 v-14 M-12 -4 v-20 M6 -6 v-24 M14 -4 v-16" stroke="#A9441E" stroke-width="2"/><path d="M-6 0 q4 -14 12 0z" fill="#A9441E"/></g>`,
  arch: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-26" y="-34" width="52" height="34" fill="#D8CDB4"/><path d="M-26 -34 h52 v-6 h-52z" fill="#B69E72"/>${[-16, 0, 16].map(d => `<path d="M${d - 6} 0 v-16 a6 6 0 0 1 12 0 v16z" fill="#6E5A3A"/>`).join('')}</g>`,
  dallah: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#B04E22"><path d="M-10 0 h20 q-2 -10 -6 -14 q4 -6 0 -14 h-8 q-4 8 0 14 q-4 4 -6 14z"/><path d="M-4 -28 q4 -6 8 0z"/><path d="M8 -16 q10 -2 14 -12 l2 2 q-4 12 -14 14" /><path d="M-8 -18 q-8 2 -6 10" stroke="#B04E22" stroke-width="2" fill="none"/></g>`,
  balloon: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -40 a20 22 0 0 1 20 22 q0 10 -14 22 h-12 q-14 -12 -14 -22 a20 22 0 0 1 20 -22z" fill="#C2501F"/><path d="M0 -40 q-8 18 -6 44 M0 -40 q8 18 6 44" stroke="#E2B67E" stroke-width="3" fill="none"/><path d="M-5 6 h10 v7 h-10z" fill="#8B5A3C"/><path d="M-6 4 l1 2 M6 4 l-1 2" stroke="#8B5A3C"/></g>`,
  boat: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 0 h28 l-5 6 h-18z" fill="#B04E22"/><path d="M0 -2 V-26 L12 -4Z" fill="#F4FBF6"/><path d="M-2 -2 V-20 L-10 -4Z" fill="#D9E8E2"/></g>`,
  cloud: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#F4FBF6"><path d="M-22 0 a8 8 0 0 1 6 -12 a10 10 0 0 1 18 -4 a9 9 0 0 1 16 6 a6 6 0 0 1 4 10z"/></g>`,
  tower: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 0 L-8 -52 Q0 -60 8 -52 L12 0Z" fill="#3F7F78"/><path d="M-6 -46 Q0 -30 6 -46 Q0 -54 -6 -46Z" fill="#A9C98F"/><path d="M-8 -20 h16 M-9 -10 h18" stroke="#D9E8E2" stroke-width="1.5"/></g>`,
  fort: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-24 0 V-22 h48 V0Z" fill="#C7834C"/><path d="M-24 -22 h48" stroke="#B04E22" stroke-width="2"/>${[-20, -10, 0, 10, 20].map(d => `<path d="M${d - 3} -22 v-5 h6 v5" fill="#C7834C"/>`).join('')}<path d="M-4 0 v-10 a4 4 0 0 1 8 0 v10z" fill="#A9441E"/><path d="M-16 -14 l3 -4 l3 4z M10 -14 l3 -4 l3 4z" fill="#A9441E"/></g>`,
};
const MAPSEA = () => [[70, 460], [40, 380], [110, 520], [200, 640], [640, 120], [700, 220], [640, 330], [60, 180], [745, 380]].map(([x, y]) => `<path d="M${x} ${y} q4 -4 8 0 q4 4 8 0 M${x + 6} ${y + 8} q4 -4 8 0 q4 4 8 0" stroke="#5FA3A0" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')
  + MI.boat(96, 430, 1) + MI.boat(668, 280, .9) + MI.cloud(70, 90, 1.1) + MI.cloud(700, 80, 1) + MI.cloud(740, 470, 1.2);
const MAPART = () => [
  MI.mount(150, 150, 1.05), MI.dunes(320, 150, 1.1), MI.camel(345, 182, .9), MI.rocks(176, 272, .95), MI.palm(392, 288, .9), MI.palm(584, 326, 1), MI.palm(604, 336, .8),
  MI.tower(476, 300, .8), MI.fort(420, 360, .9), MI.arch(176, 474, .9), MI.boat(150, 500, .9), MI.dallah(262, 404, .9), MI.dunes(520, 470, 1.4), MI.dunes(580, 520, 1.1),
  MI.camel(470, 500, 1), MI.mount(340, 520, .9), MI.cloud(336, 498, .8), MI.tree(300, 390, 1), MI.tree(520, 400, .9), MI.tree(250, 280, .8), MI.balloon(520, 200, .9), MI.tree(400, 230, .8), MI.palm(240, 360, .7)
].join('');

const MAPROUTE = () => { const P = MAP.pts, line = ks => ks.filter(k => P[k]).map(k => P[k]); const path = pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
  return [['tabuk', 'alula', 'madinah', 'jeddah', 'makkah', 'taif', 'baha', 'abha', 'najran'], ['madinah', 'qassim', 'riyadh', 'ahsa', 'dammam'], ['jouf', 'hail', 'qassim']]
    .map(r => `<path d="${path(line(r))}" fill="none" stroke="#F3D3AA" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".85"/>`).join(''); };
const MAPFRAME = () => {
  const cx = 720, cy = 560;
  const rose = `<g transform="translate(${cx} ${cy})"><circle r="34" fill="#0F3239" stroke="#E2B67E" stroke-width="1.5"/><circle r="26" fill="none" stroke="#E2B67E" stroke-opacity=".5" stroke-dasharray="2 3"/>
    <path d="M0 -30 L6 0 L0 30 L-6 0Z" fill="#E2B67E"/><path d="M-30 0 L0 6 L30 0 L0 -6Z" fill="#C2501F"/><path d="M0 -30 L6 0 L-6 0Z" fill="#F7E6C4"/><circle r="3" fill="#0F3239"/>
    <text y="-38" text-anchor="middle" font-size="12" font-weight="800" fill="#E2B67E">N</text></g>`;
  const turtle = (x, y) => `<g transform="translate(${x} ${y}) rotate(-25)"><ellipse rx="11" ry="8" fill="#3F7F78"/><path d="M-6 -4 h12 M-7 2 h14 M0 -8 v16" stroke="#2A5C55" stroke-width="1.2"/><circle cx="13" cy="0" r="3.5" fill="#6F8F5E"/><path d="M-6 -7 l-5 -5 M6 -7 l4 -6 M-6 7 l-5 5 M6 7 l4 6" stroke="#6F8F5E" stroke-width="3" stroke-linecap="round"/></g>`;
  const fish = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-9 0 q9 -8 18 0 q-9 8 -18 0z M9 0 l7 -5 v10z" fill="${c}"/><circle cx="-4" cy="-1" r="1.2" fill="#0F3239"/></g>`;
  const coral = (x, y) => `<g transform="translate(${x} ${y})" stroke="#C2501F" stroke-width="3" stroke-linecap="round" fill="none"><path d="M0 0 v-16 M0 -8 l-7 -8 M0 -10 l6 -9 M-7 -16 l-3 -5 M6 -19 l4 -3"/></g>`;
  const stars = [[40, 40], [130, 60], [420, 30], [560, 60], [760, 150], [30, 600], [600, 610]].map(([x, y]) => `<path d="M${x} ${y - 6} L${x + 1.6} ${y - 1.6} L${x + 6} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 6} L${x - 1.6} ${y + 1.6} L${x - 6} ${y} L${x - 1.6} ${y - 1.6}Z" fill="#F3D3AA" opacity=".7"/>`).join('');
  const sun = `<g transform="translate(660 70)"><circle r="20" fill="#E2B67E"/><circle r="28" fill="none" stroke="#E2B67E" stroke-opacity=".45" stroke-dasharray="3 5" stroke-width="3"/></g>`;
  const title = `<g transform="translate(400 22)"><path d="M-110 -14 h220 l-12 14 l12 14 h-220 l12 -14z" fill="#5B1F24" stroke="#E2B67E" stroke-width="1.5"/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#F7E6C4" style="direction:rtl">المملكة العربية السعودية</text></g>`;
  const frame = `<rect x="6" y="6" width="${MAP.W - 12}" height="${MAP.H - 12}" rx="14" fill="none" stroke="#E2B67E" stroke-width="2"/><rect x="13" y="13" width="${MAP.W - 26}" height="${MAP.H - 26}" rx="10" fill="none" stroke="#E2B67E" stroke-opacity=".45" stroke-dasharray="1 6" stroke-linecap="round" stroke-width="2.5"/>`;
  return turtle(70, 300) + turtle(690, 330) + fish(120, 600, '#E2B67E') + fish(60, 520, '#C2501F') + fish(740, 260, '#E2B67E') + coral(240, 630) + coral(256, 634) + stars + sun + rose + frame + title;
};
async function loadMap(){ if (!MAP) { try { MAP = await (await fetch('map.json')).json(); for (const k of Object.keys(MAP.pts)) if (!PLACES[k]) delete MAP.pts[k]; } catch (e) { MAP = null; } } return MAP; }
async function openMap(){
  if (!await loadMap()) { openModal('<h2 id="mTitle">خريطة المملكة</h2><p>تعذّر تحميل الخريطة. حاول مرة أخرى.</p>'); return; }
  const D = spread(MAP.pts, 34);
  // label every pin; try right, left, above, below and keep the first spot that does not collide
  const boxes = Object.values(D).map(([x, y]) => [x - 9, y - 9, x + 9, y + 9]), LB = {};
  const hit = b => boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  Object.keys(D).sort((p, q) => D[p][0] - D[q][0]).forEach(k => { const [px, py] = D[k], w = PLACES[k].name.length * 8.6 + 6;
    // text is right-to-left, so 'end' grows rightwards from the anchor and 'start' grows leftwards
    const opts = [[px + 12, py + 6, 'end', [px + 11, py - 9, px + 12 + w, py + 8]], [px - 12, py + 6, 'start', [px - 12 - w, py - 9, px - 11, py + 8]],
      [px, py - 15, 'middle', [px - w / 2, py - 30, px + w / 2, py - 12]], [px, py + 28, 'middle', [px - w / 2, py + 12, px + w / 2, py + 30]]];
    const pick = opts.find(o => !hit(o[3]) && o[3][0] > 0 && o[3][2] < MAP.W) || opts[0]; boxes.push(pick[3]); LB[k] = pick; });
  const pins = Object.entries(MAP.pts).map(([k,[x,y]]) => { const [px, py] = D[k], moved = Math.hypot(px - x, py - y) > 2;
    return `<g class="pin" tabindex="0" role="button" data-k="${k}" aria-label="${PLACES[k].name}">
      ${moved ? `<line x1="${x}" y1="${y}" x2="${px}" y2="${py}" stroke="#4E8F5A" stroke-width="1.2" opacity=".7"/><circle cx="${x}" cy="${y}" r="2.5" fill="#4E8F5A"/>` : ''}
      <circle class="hit" cx="${px}" cy="${py - 8}" r="17"/><path class="drop" d="M${px} ${py} c-3 -6 -9 -10 -9 -16 a9 9 0 1 1 18 0 c0 6 -6 10 -9 16z"/><circle cx="${px}" cy="${py - 16}" r="3.4" fill="#F4FBF6"/>
      <text x="${LB[k][0]}" y="${LB[k][1]}" text-anchor="${LB[k][2]}">${PLACES[k].name}</text></g>`; }).join('');
  openModal(`<h2 id="mTitle">خريطة المملكة</h2><p class="kick">اضغط على أي مدينة لتتعرف عليها</p>
    <div class="grid2"><div><div class="map"><svg viewBox="0 0 ${MAP.W} ${MAP.H}" role="img" aria-label="خريطة المملكة العربية السعودية">
      <defs><radialGradient id="seaG" cx="45%" cy="45%" r="75%"><stop offset="0" stop-color="#1E5A63"/><stop offset="1" stop-color="#0F3239"/></radialGradient><radialGradient id="landG" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#6F8F5E"/><stop offset="1" stop-color="#4C6B45"/></radialGradient><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#2F5B46"/><path d="M0 0v7" stroke="#28503D" stroke-width="2.4"/></pattern>
      <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#A9C98F" opacity=".35"/><circle cx="4.5" cy="4.2" r=".5" fill="#E2B67E" opacity=".25"/></pattern>
      <filter id="coast"><feMorphology operator="dilate" radius="5" in="SourceAlpha" result="d"/><feGaussianBlur in="d" stdDeviation="1.5" result="b"/><feFlood flood-color="#E9D9B5"/><feComposite in2="b" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect x="-50" y="-50" width="${MAP.W + 100}" height="${MAP.H + 100}" fill="url(#seaG)"/>${MAPSEA()}
      ${MAP.near.map(d=>`<path d="${d}" fill="url(#hatch)" stroke="#16323A" stroke-width="3"/>`).join('')}
      <path d="${MAP.sa}" fill="url(#landG)" filter="url(#coast)"/><path d="${MAP.sa}" fill="url(#grain)"/>${MAPROUTE()}${MAPART()}${pins}${MAPFRAME()}</svg></div>
      <div class="cities">${REGIONS.map(r => `<div class="reg"><span>${r}</span><div class="pick">${Object.keys(PLACES).filter(k => PLACES[k].r === r).map(k => `<button data-city="${k}">${PLACES[k].name}</button>`).join('')}</div></div>`).join('')}</div></div>
      <div><div class="place" id="place"></div></div></div>
    <div class="likeme"><label class="lb">وجهة تشبهني</label><p class="muted">اختر المدينة اللي تشبهك واضغط إرسال</p>
      <div class="pick" id="lmCity">${Object.keys(PLACES).map(k => `<button data-lc="${k}">${PLACES[k].name}</button>`).join('')}</div>
      <button class="btn primary" id="lmSend" disabled>إرسال</button>
      <p class="muted" id="lmStat" aria-live="polite"></p><div class="lmres" id="lmRes"></div></div>`, async () => {
    const show = k => { const p = PLACES[k];
      mBody.querySelectorAll('.pin').forEach(g => g.classList.toggle('on', g.dataset.k === k));
      mBody.querySelectorAll('.cities button').forEach(b => b.classList.toggle('on', b.dataset.city === k));
      $('#place').innerHTML = `<h3>${p.name}</h3><p class="ptext">${p.text}</p>${placeImg(p)}
        ${p.page ? `<div class="row"><button class="btn primary" data-go="${p.page}">اقرأ عنها في صفحة ${p.page}</button></div>` : ''}`;
    };
    const pick = (k, fromTap) => { show(k); if (fromTap && innerWidth < 720) $('#place').scrollIntoView({behavior:'smooth', block:'start'}); };
    mBody.querySelectorAll('.pin').forEach(g => {
      g.addEventListener('pointerup', e => { e.preventDefault(); pick(g.dataset.k, true); });
      g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.dataset.k); } }; });
    mBody.querySelectorAll('.cities button').forEach(b => b.onclick = () => pick(b.dataset.city, true));
    show('riyadh');
    // وجهة تشبهني: one vote per person, shared tally
    const db = await cap('db'), user = await cap('user'); let mine = store.get('likeme', null), all = [], unsub = null, timer = null;
    let sel = mine && PLACES[mine.city] ? mine.city : null;
    const paint = () => { const box = $('#lmRes'); if (!box) return;
      const votes = db ? all : (mine ? [mine] : []), n = votes.length, cnt = {};
      votes.forEach(v => { if (PLACES[v.city]) cnt[v.city] = (cnt[v.city] || 0) + 1; });
      const rows = Object.entries(cnt).sort((p, q) => q[1] - p[1]);
      $('#lmStat').innerHTML = n ? `عدد المشاركين: <b>${n}</b>${rows[0] ? ` · الأكثر اختيارًا: <b>${PLACES[rows[0][0]].name}</b>` : ''}` : 'كن أول من يختار.';
      box.innerHTML = rows.map(([k, c]) => `<div class="lmrow${mine && mine.city === k ? ' me' : ''}"><span>${PLACES[k].name}</span><i style="width:${Math.max(6, c / n * 100)}%"></i><b>${Math.round(c / n * 100)}% · ${c}</b></div>`).join(''); };
    const mark = () => { mBody.querySelectorAll('[data-lc]').forEach(b => b.classList.toggle('on', b.dataset.lc === sel));
      const btn = $('#lmSend'); btn.disabled = !sel || (mine && mine.city === sel); btn.textContent = mine && mine.city === sel ? 'تم الإرسال ✓' : 'إرسال'; };
    $('#lmCity').onclick = e => { const b = e.target.closest('[data-lc]'); if (!b) return; sel = b.dataset.lc; mark(); };
    $('#lmSend').onclick = async () => { if (!sel) return; const k = sel;
      mine = {city: k, region: PLACES[k].r, at: new Date().toISOString()}; store.set('likeme', mine); mark(); paint(); toast('تم إرسال اختيارك: ' + PLACES[k].name);
      try { const id = user ? await user.id() : null; if (db && id) await db.collection('likeme').doc(id).set(mine); } catch (err) {} };
    mark();
    if (db) { timer = setTimeout(paint, 10000);
      try { unsub = db.collection('likeme').limit(1000).onSnapshot(snap => { clearTimeout(timer); all = (snap.docs || []).map(d => typeof d.data === 'function' ? d.data() : (d.data || d)); paint(); }, () => { clearTimeout(timer); paint(); }); } catch (err) { paint(); } }
    else paint();
    onClose = () => { clearTimeout(timer); try { unsub && unsub(); } catch (err) {} };
  });
}
const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
async function tripCard(){
  try { await document.fonts?.ready; } catch (e) {}
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const bgr = g.createLinearGradient(0, 0, 0, H); bgr.addColorStop(0, '#1c1511'); bgr.addColorStop(1, '#402120'); g.fillStyle = bgr; g.fillRect(0, 0, W, H);
  g.direction = 'rtl'; g.textAlign = 'right'; g.fillStyle = '#B4935A';
  for (let x = 60; x < W - 60; x += 34) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x + 12, 50); g.lineTo(x + 24, 70); g.fill(); }
  g.fillStyle = '#E2D8C7'; g.font = '800 76px Tajawal, sans-serif'; g.fillText('رحلتي في المملكة', W - 70, 170);
  g.fillStyle = '#D2B07A'; g.font = '500 34px Tajawal, sans-serif'; g.fillText('من مجلة المشهد السعودي', W - 70, 225);
  const n = trip.length, top = 280, slot = (H - top - 140) / n;
  for (let i = 0; i < n; i++) {
    const p = PLACES[trip[i]], im = p.img ? await loadImg(p.img) : null, y = top + i * slot, ih = Math.min(slot - 40, 380), iw = Math.min(ih * 1.5, 560);
    g.save(); g.shadowColor = 'rgba(255,230,180,.45)'; g.shadowBlur = 30; g.fillStyle = '#000'; g.fillRect(W - 70 - iw, y, iw, ih); g.restore();
    if (im) { const s = Math.max(iw / im.width, ih / im.height), sw = iw / s, sh = ih / s; g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, W - 70 - iw, y, iw, ih); }
    g.textAlign = 'left'; g.fillStyle = '#B4935A'; g.font = '800 90px Tajawal, sans-serif'; g.fillText(String(i + 1), 70, y + 100);
    g.fillStyle = '#E2D8C7'; g.font = '800 44px Tajawal, sans-serif'; g.textAlign = 'right'; g.fillText(p.name, W - 100 - iw, y + 70);
    g.fillStyle = 'rgba(226,216,199,.7)'; g.font = '400 26px Tajawal, sans-serif'; g.fillText(p.page ? `صفحة ${p.page}` : `منطقة ${p.r}`, W - 100 - iw, y + 115);
    if (i < n - 1) { g.strokeStyle = '#B4935A'; g.setLineDash([10, 10]); g.lineWidth = 3; g.beginPath(); g.moveTo(110, y + 130); g.lineTo(110, y + slot + 20); g.stroke(); g.setLineDash([]); }
  }
  g.fillStyle = '#B4935A'; g.font = '700 30px Tajawal, sans-serif'; g.textAlign = 'center'; g.fillText('«حكاية وطن يصنع المستقبل»', W / 2, H - 70);
  showImageResult('بطاقة رحلتي', c, 'رحلتي-المشهد-السعودي.png');
}
function showImageResult(title, canvas, filename){
  const url = canvas.toDataURL('image/png');
  openModal(`<h2 id="mTitle">${title}</h2><p class="kick">احفظ الصورة وشاركها</p><div class="card-out"><img src="${url}" alt="${title}"></div>
    <div class="row" style="justify-content:center"><button class="btn primary" id="dl">حفظ الصورة</button><span class="muted" id="dlm"></span></div>`, () => {
    $('#dl').onclick = async () => {
      const dl = await cap('downloads');
      if (!dl) { $('#dlm').textContent = 'اضغط مطولًا على الصورة لحفظها.'; return; }
      try { const blob = await new Promise(r => canvas.toBlob(r, 'image/png')); await dl.save({ filename, data: blob }); $('#dlm').textContent = 'تم.'; }
      catch (e) { $('#dlm').textContent = 'لم يتم الحفظ. اضغط مطولًا على الصورة لحفظها.'; }
    };
  });
}

/* ---------- quiz ---------- */
const QUIZ = [
  ['في أي عام توحّدت المملكة العربية السعودية؟', ['1902','1932','1945','1971'], 1, 'صفحة 4: توحيد المملكة عام 1932.'],
  ['ما أول موقع سعودي أُدرج في قائمة التراث العالمي لليونسكو؟', ['الدرعية','جدة التاريخية','الحِجر في العُلا','واحة الأحساء'], 2, 'صفحة 9: الحِجر في العُلا.'],
  ['متى أُطلقت رؤية السعودية 2030؟', ['2012','2016','2019','2020'], 1, 'صفحتا 4 و21: أُطلقت عام 2016.'],
  ['كم عدد السياح في المملكة عام 2025 حسب المجلة؟', ['63 مليون','100 مليون','123 مليون','150 مليون'], 2, 'صفحة 22: 123 مليون سائح.'],
  ['أي مدينة فازت باستضافة إكسبو 2030؟', ['جدة','الرياض','نيوم','الدمام'], 1, 'صفحة 21: الرياض تفوز باستضافة إكسبو 2030.']
];
function openQuiz(){
  let i = 0, score = 0;
  const render = () => {
    if (i >= QUIZ.length) {
      mBody.innerHTML = `<h2 id="mTitle">نتيجتك ${score} من ${QUIZ.length}</h2><p class="kick">${score === QUIZ.length ? 'ممتاز! قرأت المجلة بعناية.' : score >= 3 ? 'جميل! تعرف الكثير عن المملكة.' : 'لا بأس، تصفح المجلة مرة أخرى وجرّب.'}</p>
        <div class="frieze"></div><div class="row"><button class="btn primary" data-open="survey">${ICON.chat}اكتب كلمة للوطن</button><button class="btn" id="again">أعد الاختبار</button></div>`;
      $('#again').onclick = () => { i = 0; score = 0; render(); }; if (score === QUIZ.length) chime(); return;
    }
    const [q, opts, ok, why] = QUIZ[i];
    mBody.innerHTML = `<h2 id="mTitle">اختبر نفسك</h2><div class="prog">${QUIZ.map((_,k)=>`<i class="${k<i?'done':''}"></i>`).join('')}</div>
      <p class="kick">السؤال ${i+1} من ${QUIZ.length}</p><p class="q">${q}</p>
      <div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
    mBody.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k; mBody.querySelectorAll('.opt').forEach(x => x.disabled = true);
      mBody.querySelector(`.opt[data-k="${ok}"]`).classList.add('ok');
      if (k === ok) score++; else b.classList.add('no');
      mBody.querySelector('.fb').textContent = (k === ok ? 'إجابة صحيحة. ' : 'الإجابة الصحيحة مظللة. ') + why;
      setTimeout(() => { i++; render(); }, 1700);
    });
  };
  openModal('', render);
}

/* ---------- which destination are you ---------- */
const PERSONA = [
  ['إجازتك المثالية؟', [['هدوء البحر','redsea'],['مغامرة بين الصخور','alula'],['غيم وجبال','abha'],['حياة المدينة','riyadh'],['أزقة وتاريخ','jeddah']]],
  ['وقتك المفضل؟', [['الغروب على الشاطئ','redsea'],['ليل النجوم','alula'],['صباح ضبابي','abha'],['أضواء المساء','riyadh'],['عصر في السوق القديم','jeddah']]],
  ['أي صوت يريحك؟', [['الموج','redsea'],['صمت الصحراء','alula'],['المطر','abha'],['نبض المدينة','riyadh'],['نداء الباعة في البلد','jeddah']]],
  ['ماذا تحمل في حقيبتك؟', [['نظارة غوص','redsea'],['كاميرا للنجوم','alula'],['جاكيت خفيف','abha'],['تذكرة فعالية','riyadh'],['دفتر رسم','jeddah']]]
];
function openPersona(){
  let i = 0; const score = {};
  const render = () => {
    if (i >= PERSONA.length) {
      const k = Object.entries(score).sort((a,b) => b[1] - a[1])[0][0], p = PLACES[k];
      chime();
      mBody.innerHTML = `<h2 id="mTitle">وجهتك: ${p.name}</h2><p class="kick">هذي الوجهة تشبهك</p><div class="grid2 result"><img src="${p.img}" alt="${p.name}">
        <div><p style="line-height:1.8;margin-top:0">${p.text}</p><div class="row"><button class="btn primary" data-go="${p.page}">اقرأ عنها في صفحة ${p.page}</button><button class="btn" id="again">أعد</button></div></div></div>`;
      $('#again').onclick = () => { i = 0; for (const x in score) delete score[x]; render(); }; return;
    }
    const [q, opts] = PERSONA[i];
    mBody.innerHTML = `<h2 id="mTitle">أي وجهة سعودية تشبهك؟</h2><div class="prog">${PERSONA.map((_,k)=>`<i class="${k<i?'done':''}"></i>`).join('')}</div>
      <p class="q">${q}</p><div class="opts">${opts.map(([t,k])=>`<button class="opt" data-k="${k}">${t}</button>`).join('')}</div>`;
    mBody.querySelectorAll('.opt').forEach(b => b.onclick = () => { score[b.dataset.k] = (score[b.dataset.k] || 0) + 1; i++; render(); });
  };
  openModal('', render);
}

/* ---------- design your outfit (outfit.js) ---------- */
function openOutfit(){
  if (!window.MS_OUTFIT) { openModal('<h2 id="mTitle">صمّم زيّك</h2><p>تعذّر تحميل المصمم.</p>'); return; }
  openModal(`<h2 id="mTitle">صمّم زيّك</h2><p class="kick">اختر الزي وكل تفاصيله</p><div id="ofRoot">${MS_OUTFIT.html()}</div>`, async () => {
    const onSave = async (svgText, mode) => {
      const img = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText));
      const c = document.createElement('canvas'); c.width = 900; c.height = 1300; const g = c.getContext('2d');
      const gr = g.createRadialGradient(450, 560, 60, 450, 650, 760); gr.addColorStop(0, '#3a2420'); gr.addColorStop(1, '#120e0b'); g.fillStyle = gr; g.fillRect(0, 0, 900, 1300);
      if (img) g.drawImage(img, 135, 120, 630, 1246 * 0.92);
      g.direction = 'rtl'; g.textAlign = 'center'; g.fillStyle = '#E2D8C7'; g.font = '800 54px Tajawal, sans-serif'; g.fillText('تصميمي من المشهد السعودي', 450, 86);
      g.fillStyle = '#B4935A'; g.font = '700 30px Tajawal, sans-serif'; g.fillText(MS_OUTFIT.MODE_NAMES[mode] || '', 450, 1270);
      showImageResult('تصميمي', c, 'تصميمي-المشهد-السعودي.png');
    };
    const db = await cap('db'), user = await cap('user');
    let unsub = null, timer = null;
    const api = db ? {
      async share(name, mode, state){ const id = user ? await user.id() : null; if (!id) throw new Error('no user');
        await db.collection('outfits').doc(id).set({name, mode, state: JSON.stringify(state), at: new Date().toISOString()}); },
      watch(box){
        timer = setTimeout(() => { box.innerHTML = '<p class="muted">تعذّر تحميل التصاميم الآن.</p>'; }, 10000);
        try { unsub = db.collection('outfits').orderBy('at', 'desc').limit(30).onSnapshot(snap => {
          clearTimeout(timer); const docs = snap.docs || []; box.innerHTML = '';
          if (!docs.length) { box.innerHTML = '<p class="muted">كن أول من ينشر تصميمه.</p>'; return; }
          docs.forEach(d => { const v = typeof d.data === 'function' ? d.data() : (d.data || d); let st = null; try { st = JSON.parse(v.state); } catch (e) {}
            const svgText = MS_OUTFIT.render(v.mode, st); if (!svgText) return;
            const card = document.createElement('figure'); card.className = 'ofcard';
            const im = document.createElement('img'); im.alt = 'تصميم'; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
            const cap1 = document.createElement('figcaption'); const b = document.createElement('b'); b.textContent = String(v.name || 'زائر').slice(0, 24);
            const sp = document.createElement('span'); sp.textContent = MS_OUTFIT.MODE_NAMES[v.mode] || ''; cap1.append(b, sp); card.append(im, cap1); box.appendChild(card); });
        }, () => { clearTimeout(timer); box.innerHTML = '<p class="muted">تعذّر تحميل التصاميم الآن.</p>'; }); }
        catch (e) { clearTimeout(timer); box.innerHTML = '<p class="muted">تعذّر تحميل التصاميم الآن.</p>'; }
      }} : null;
    if (!$('#ofRoot')) return;
    MS_OUTFIT.bind($('#ofRoot'), onSave, api);
    onClose = () => { clearTimeout(timer); try { unsub && unsub(); } catch (e) {} };
  });
}

/* ---------- timeline ---------- */
// [year, title, detail, kind: h = history, a = achievement, magazine page]
const TIMELINE = [
  ['1727', 'تأسيس الدولة السعودية الأولى', 'الإمام محمد بن سعود يؤسس الدولة السعودية الأولى في الدرعية، ومن هذا التاريخ يُحتفى بيوم التأسيس في 22 فبراير من كل عام.', 'h', 20],
  ['1824', 'الدولة السعودية الثانية', 'الإمام تركي بن عبدالله يعيد تأسيس الدولة ويتخذ من الرياض عاصمةً لها.', 'h', null],
  ['1902', 'استرداد الرياض', 'الملك عبدالعزيز بن عبدالرحمن آل سعود يسترد الرياض، لتبدأ مسيرة التوحيد.', 'h', 8],
  ['1932', 'توحيد المملكة', 'إعلان توحيد البلاد باسم المملكة العربية السعودية في 23 سبتمبر، وهو اليوم الوطني.', 'h', 4],
  ['1938', 'اكتشاف النفط', 'تدفّق النفط بكميات تجارية من بئر الدمام رقم 7، فتبدأ مرحلة تحوّل اقتصادي كبرى.', 'h', null],
  ['1945', 'عضو مؤسس في الأمم المتحدة', 'المملكة من الدول المؤسسة للأمم المتحدة وجامعة الدول العربية.', 'a', null],
  ['1957', 'أول جامعة سعودية', 'تأسيس جامعة الملك سعود في الرياض، أول جامعة في المملكة.', 'a', 17],
  ['1960', 'عضو مؤسس في أوبك', 'المملكة من الدول المؤسسة لمنظمة الدول المصدرة للبترول.', 'a', null],
  ['1981', 'مجلس التعاون الخليجي', 'المملكة من الدول المؤسسة لمجلس التعاون لدول الخليج العربية.', 'a', null],
  ['1985', 'أول رائد فضاء عربي', 'الأمير سلطان بن سلمان يصعد إلى الفضاء على متن المكوك ديسكفري.', 'a', null],
  ['2008', 'الحِجر في قائمة اليونسكو', 'أول موقع سعودي يُدرج في قائمة التراث العالمي.', 'a', 9],
  ['2016', 'إطلاق رؤية السعودية 2030', 'خارطة طريق لتنويع الاقتصاد وتنمية الإنسان والمكان.', 'a', 21],
  ['2019', 'التأشيرة السياحية', 'فتح أبواب المملكة أمام زوّار العالم.', 'a', 6],
  ['2020', 'رئاسة مجموعة العشرين', 'المملكة تترأس مجموعة العشرين وتستضيف قمّة قادتها.', 'a', null],
  ['2023', 'أول رائدة فضاء سعودية', 'ريانة برناوي وعلي القرني في محطة الفضاء الدولية.', 'a', null],
  ['2023', 'الرياض تفوز بإكسبو 2030', 'العاصمة تستضيف المعرض العالمي عام 2030.', 'a', 21],
  ['2024', 'استضافة كأس العالم 2034', 'اعتماد المملكة مستضيفةً لبطولة كأس العالم لكرة القدم 2034.', 'a', 21],
  ['2030', 'رؤية تتحقق', 'موعد مع إكسبو الرياض، ومحطة كبرى في مسيرة الرؤية.', 'a', 25]
];
window.TIMELINE_REF = TIMELINE;
function openTimeline(){
  openModal(`<h2 id="mTitle">تاريخ المملكة وإنجازاتها</h2><p class="kick">من الدرعية إلى رؤية 2030</p>
    <div class="pick" id="tlf"><button data-f="all" class="on">الكل</button><button data-f="h">التاريخ</button><button data-f="a">الإنجازات</button></div>
    <ol class="tlv" id="tlv"></ol>`, () => {
    const draw = f => { $('#tlv').innerHTML = TIMELINE.filter(r => f === 'all' || r[3] === f).map(([y, t, d, k, pg]) =>
      `<li class="${k}"><span class="yr">${y}</span><div><h3>${t}</h3><p>${d}</p>${pg ? `<button class="btn sm" data-go="${pg}">في المجلة: صفحة ${pg}</button>` : ''}</div></li>`).join('');
      mBody.querySelectorAll('#tlf button').forEach(b => b.classList.toggle('on', b.dataset.f === f)); };
    $('#tlf').onclick = e => { const b = e.target.closest('[data-f]'); if (b) draw(b.dataset.f); };
    draw('all');
  });
}

/* ---------- opinion + guestbook in one (shared database) ---------- */
const SECTIONS = ['الثقافة','السياحة','الإعلام','الرقمي','التعليم','الأزياء','الإنجازات','الأرقام'];
function openSurvey(){
  openModal(`<h2 id="mTitle">كلمة للوطن</h2><p class="kick">اكتب اسمك وكلمتك، وتظهر في دفتر الزوار</p>
    <div class="grid2"><div>
      <label class="lb" for="gName">اسمك</label><input class="tx" id="gName" maxlength="30" placeholder="مثال: نورة">
      <label class="lb" for="gMsg">كلمة للوطن</label><textarea id="gMsg" maxlength="140" placeholder="دام عزك يا وطن…"></textarea>
      <div class="row"><button class="btn primary" id="gSend">إرسال</button><span class="muted" id="gStat" aria-live="polite"></span></div></div>
      <div><label class="lb">دفتر الزوار</label><div class="muted" id="gInfo">جارٍ تحميل الدفتر…</div><div class="wall" id="wall"></div></div></div>`, async () => {
    const db = await cap('db'), user = await cap('user');
    if (modal.hidden || !$('#wall')) return;
    let unsub = null, timer = null;
    if (!db) $('#gInfo').textContent = 'الدفتر يظهر عند فتح المجلة من رابطها على Claude.';
    else {
      timer = setTimeout(() => { if ($('#gInfo')) $('#gInfo').textContent = 'تعذّر تحميل الدفتر الآن.'; }, 10000);
      try {
        unsub = db.collection('guestbook').orderBy('at', 'desc').limit(40).onSnapshot(snap => {
          clearTimeout(timer); const w = $('#wall'); if (!w) return;
          const docs = snap.docs || []; $('#gInfo').textContent = docs.length ? `${docs.length} كلمة في الدفتر` : 'كن أول من يكتب في الدفتر.';
          w.innerHTML = ''; docs.forEach(d => { const v = typeof d.data === 'function' ? d.data() : (d.data || d); if (!v.msg) return;
            const el = document.createElement('div'); el.className = 'note';
            const b = document.createElement('b'); b.textContent = (v.name || 'زائر');
            const p = document.createElement('div'); p.textContent = v.msg; el.append(b, p); w.appendChild(el); });
        }, () => { clearTimeout(timer); if ($('#gInfo')) $('#gInfo').textContent = 'تعذّر تحميل الدفتر الآن.'; });
      } catch (e) { clearTimeout(timer); $('#gInfo').textContent = 'تعذّر تحميل الدفتر الآن.'; }
    }
    onClose = () => { clearTimeout(timer); try { unsub && unsub(); } catch (e) {} };
    $('#gSend').onclick = async () => {
      const st = $('#gStat'), name = $('#gName').value.trim().slice(0,30), msg = $('#gMsg').value.trim().slice(0,140);
      if (!msg) { st.textContent = 'اكتب كلمتك أولًا.'; return; }
      st.textContent = 'جارٍ الإرسال…';
      const row = {name: name || 'زائر', msg, at: new Date().toISOString()};
      store.set('feedback', row);
      try { const id = user ? await user.id() : null; if (!db || !id) throw new Error('no db');
        await db.collection('guestbook').doc(id).set(row);
        st.textContent = 'شكرًا لك! نُشرت كلمتك في الدفتر.'; chime(); }
      catch (e) { st.textContent = 'شكرًا لك! سجّلنا كلمتك على هذا الجهاز.'; }
    };
  });
}

/* ---------- music, read-aloud and synthesized section sounds ---------- */
const music = new Audio('music.mp3'); music.loop = true; music.volume = .6; music.preload = 'auto';
const mBtn = $('#music');
const setMusic = on => { mBtn.setAttribute('aria-pressed', on); mBtn.setAttribute('aria-label', on ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى');
  if (on) music.play().catch(() => setMusic(false)); else music.pause(); };
mBtn.onclick = () => { if (music.paused) NOMUSIC = false; setMusic(music.paused); soundOn = !music.paused; setTimeout(ambient, 50); };
let ducks = 0; function duck(on){ ducks = Math.max(0, ducks + (on ? 1 : -1)); music.volume = ducks ? .15 : .6; }
let AC = null, scene = null;
let MASTER = null;
function ac(){ if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); MASTER = AC.createGain(); MASTER.gain.value = .28; MASTER.connect(AC.destination); } if (AC.state === 'suspended') AC.resume(); return AC; }
function noiseBuf(c, sec){ const b = c.createBuffer(1, Math.floor(c.sampleRate * sec), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function hit(c, out, t, f0, f1, vol, dec){
  const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dec * .8);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dec); o.connect(g).connect(out); o.start(t); o.stop(t + dec + .05);
  const n = c.createBufferSource(); n.buffer = noiseBuf(c, .06); const ng = c.createGain(); ng.gain.setValueAtTime(vol * .35, t); ng.gain.exponentialRampToValueAtTime(.001, t + .05); n.connect(ng).connect(out); n.start(t);
}
function ping(c, out, t, base){ [1, 1.55, 2.2].forEach((m, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = (base || 2350) * m;
  g.gain.setValueAtTime(.12 / (i + 1), t); g.gain.exponentialRampToValueAtTime(.0005, t + .6); o.connect(g).connect(out); o.start(t); o.stop(t + .65); }); }
function chime(){ try { const c = ac(), g = c.createGain(); g.gain.value = .6; g.connect(MASTER); [0, .12, .24].forEach((d, i) => ping(c, g, c.currentTime + d, [1320, 1660, 1980][i])); } catch (e) {} }
let NOMUSIC = false;
function drums(c, out, start, end){ if (NOMUSIC) return; const beat = 60 / 96, pat = [1,0,0,1,0,1,0,0], hi = [0,0,1,0,0,0,1,1]; let t = start, k = 0;
  while (t < end) { if (pat[k % 8]) hit(c, out, t, 115, 48, .9, .45); if (hi[k % 8]) hit(c, out, t, 260, 150, .45, .18); t += beat / 2; k++; } }
const SCENES = {
  wind(c, out, T){ const n = c.createBufferSource(); n.buffer = noiseBuf(c, 4); n.loop = true; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .7;
    const g = c.createGain(); g.gain.value = .5; for (let t = 0; t < T; t += 3) { bp.frequency.setTargetAtTime(300 + Math.random() * 500, c.currentTime + t, 1.2); g.gain.setTargetAtTime(.25 + Math.random() * .5, c.currentTime + t, 1.3); }
    n.connect(bp).connect(g).connect(out); n.start(); n.stop(c.currentTime + T); },
  night(c, out, T){ SCENES.wind(c, out, T); for (let t = .3; t < T; t += .9 + Math.random()) for (let k = 0; k < 3; k++) { const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t + k * .07;
    o.frequency.value = 4200 + Math.random() * 300; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.04, s + .01); g.gain.linearRampToValueAtTime(0, s + .05); o.connect(g).connect(out); o.start(s); o.stop(s + .06); } },
  city(c, out, T){ const n = c.createBufferSource(); n.buffer = noiseBuf(c, 4); n.loop = true; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const g = c.createGain(); g.gain.value = .7; n.connect(lp).connect(g).connect(out); n.start(); n.stop(c.currentTime + T);
    for (let t = 1; t < T; t += 3 + Math.random() * 3) { const nn = c.createBufferSource(); nn.buffer = noiseBuf(c, 2); const bp = c.createBiquadFilter(); bp.type = 'lowpass'; const gg = c.createGain(), s = c.currentTime + t;
      bp.frequency.setValueAtTime(300, s); bp.frequency.linearRampToValueAtTime(1400, s + 1); bp.frequency.linearRampToValueAtTime(300, s + 2); gg.gain.setValueAtTime(0, s); gg.gain.linearRampToValueAtTime(.35, s + 1); gg.gain.linearRampToValueAtTime(0, s + 2);
      nn.connect(bp).connect(gg).connect(out); nn.start(s); } },
  news(c, out, T){ SCENES.city(c, out, T); for (let t = .5; t < T; t += 2.5) ping(c, out, c.currentTime + t, 880); },
  digital(c, out, T){ for (let t = .2; t < T; t += .35) { if (Math.random() < .45) continue; const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t; o.type = 'sine';
    o.frequency.value = [880, 1175, 1320, 1568, 1760][Math.floor(Math.random() * 5)]; g.gain.setValueAtTime(.07, s); g.gain.exponentialRampToValueAtTime(.0005, s + .25); o.connect(g).connect(out); o.start(s); o.stop(s + .3); } },
  library(c, out, T){ for (let t = .8; t < T; t += 2.6 + Math.random() * 2) { const n = c.createBufferSource(); n.buffer = noiseBuf(c, .5); const bp = c.createBiquadFilter(); bp.type = 'bandpass';
    const s = c.currentTime + t, g = c.createGain(); bp.frequency.setValueAtTime(900, s); bp.frequency.exponentialRampToValueAtTime(3600, s + .3); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.18, s + .08); g.gain.exponentialRampToValueAtTime(.001, s + .4);
    n.connect(bp).connect(g).connect(out); n.start(s); n.stop(s + .45); } },
  runway(c, out, T){ const beat = 60 / 112; for (let t = .1; t < T; t += beat) { hit(c, out, c.currentTime + t, 90, 42, .5, .3); }
    for (let t = .6; t < T; t += 1.3 + Math.random() * 1.5) { const s = c.currentTime + t; for (let k = 0; k < 2; k++) { const n = c.createBufferSource(); n.buffer = noiseBuf(c, .05); const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500;
      const g = c.createGain(); g.gain.setValueAtTime(.25, s + k * .06); g.gain.exponentialRampToValueAtTime(.001, s + k * .06 + .04); n.connect(hp).connect(g).connect(out); n.start(s + k * .06); } } },
  waves(c, out, T){ const n = c.createBufferSource(); n.buffer = noiseBuf(c, 4); n.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650; const g = c.createGain(); g.gain.value = 0;
    for (let t = 0; t < T; t += 4.2) { g.gain.setTargetAtTime(.75, c.currentTime + t, 1.1); g.gain.setTargetAtTime(.08, c.currentTime + t + 2.2, .9);
      lp.frequency.setTargetAtTime(1100, c.currentTime + t, 1); lp.frequency.setTargetAtTime(420, c.currentTime + t + 2.2, 1); }
    n.connect(lp).connect(g).connect(out); n.start(); n.stop(c.currentTime + T); },
  ardah(c, out, T){ drums(c, out, c.currentTime + .05, c.currentTime + T); },
  majlis(c, out, T){ const n = c.createBufferSource(); n.buffer = noiseBuf(c, 4);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 1.4;
    const g = c.createGain(), t0 = c.currentTime + .1; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.5, t0 + .3);
    for (let i = 0; i < 14; i++) g.gain.setValueAtTime(.32 + Math.random() * .25, t0 + .3 + i * .17);
    g.gain.linearRampToValueAtTime(0, t0 + 3); bp.frequency.linearRampToValueAtTime(1100, t0 + 3);
    n.connect(bp).connect(g).connect(out); n.start(t0); n.stop(t0 + 3.2);
    [3.4, 4.1].forEach(dt => ping(c, out, t0 + dt)); drums(c, out, t0 + 5, c.currentTime + T); }
};
// page soundscapes play by themselves while their page is open (only when sound is on)
const AMBIENT = {4:'wind', 5:'majlis', 6:'night', 7:'night', 9:'wind', 10:'wind', 11:'wind', 12:'waves', 13:'waves', 17:'library', 20:'ardah'};
let amb = null;
function ambient(){
  let want = (!music.paused || soundOn) ? (visible().map(n => AMBIENT[n]).find(Boolean) || null) : null; if (NOMUSIC && want === 'ardah') want = 'wind';
  if (amb && amb.name === want) return;
  if (amb) { const a = amb; amb = null; clearInterval(a.loop); try { a.g.gain.setTargetAtTime(0, AC.currentTime, .4); setTimeout(() => a.g.disconnect(), 1500); } catch (e) {} duck(false); }
  if (!want) return;
  const c = ac(), g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime({waves:.8, wind:.5, night:.45, city:.4, news:.35, digital:.3, library:.4, runway:.45}[want] || .55, c.currentTime, .6); g.connect(MASTER);
  const T = want === 'majlis' ? 14 : 12; SCENES[want](c, g, T);
  amb = {name: want, g, loop: setInterval(() => { if (amb && amb.g === g) SCENES[want](c, g, T); }, T * 1000)}; duck(true);
}
let soundOn = false, lastPS = 0;
// soft paper rustle when a page turns
function pageSound(){
  if (music.paused && !soundOn) return; const now = performance.now(); if (now - lastPS < 500) return; lastPS = now;
  try { const c = ac(), t = c.currentTime, n = c.createBufferSource(); n.buffer = noiseBuf(c, .5);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .8; bp.frequency.setValueAtTime(900, t); bp.frequency.exponentialRampToValueAtTime(3800, t + .32);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .08); g.gain.exponentialRampToValueAtTime(.001, t + .42);
    n.connect(bp).connect(g).connect(MASTER); n.start(t); n.stop(t + .45); } catch (e) {}
}
function playScene(name, btn){
  const c = ac();
  if (scene) { const s = scene; scene = null; s.g.gain.setTargetAtTime(0, c.currentTime, .15); setTimeout(() => s.g.disconnect(), 500);
    document.querySelectorAll(`.chip[data-act="${s.name}"]`).forEach(b => b.removeAttribute('aria-pressed')); duck(false); if (s.name === name) return; }
  const g = c.createGain(); g.gain.value = .9; g.connect(MASTER);
  const T = name === 'majlis' ? 14 : 12; SCENES[name](c, g, T);
  btn.setAttribute('aria-pressed', 'true'); duck(true);
  const mine = scene = {name, g};
  setTimeout(() => { if (scene === mine) { btn.removeAttribute('aria-pressed'); scene = null; duck(false); } }, T * 1000);
}
// read aloud: a Claude voice when available, else the browser's Arabic voice
let TEXTS = null, reading = false, ttsCap;
const readBtn = $('#read');
function stopReading(){ if (!reading) return; reading = false; readBtn.setAttribute('aria-pressed', 'false'); try { ttsCap?.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} duck(false); }
// the reader: one voice; read the whole spread, the titles, or tap any text on the page to hear it
let BOXES = null, tapRead = false, curRd = null;
async function loadTexts(){ if (!TEXTS) { try { TEXTS = await (await fetch('texts.json')).json(); } catch (e) { TEXTS = {}; } } return TEXTS; }
async function loadBoxes(){ if (!BOXES) { try { BOXES = await (await fetch('textboxes.json')).json(); } catch (e) { BOXES = {}; } } return BOXES; }
const LOC = {ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', tr: 'tr-TR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR'};
const rdLang = () => { try { return (window.MS_PAGETR && MS_PAGETR.lang()) || 'ar'; } catch (e) { return 'ar'; } };
function bestVoice(loc){
  const pre = loc.slice(0, 2), vs = (speechSynthesis.getVoices() || []).filter(v => v.lang.toLowerCase().startsWith(pre));
  const score = v => (v.lang.replace('_', '-').toLowerCase() === loc.toLowerCase() ? 4 : 0) + (/premium|enhanced|natural|neural|siri/i.test(v.name) ? 8 : 0) + (/google|microsoft.*online/i.test(v.name) ? 5 : 0) + (v.localService ? 0 : 1);
  return vs.sort((x, y) => score(y) - score(x))[0] || null;
}
try { speechSynthesis.onvoiceschanged = () => {}; speechSynthesis.getVoices(); } catch (e) {}
async function speakList(list, onDone){
  stopReading(); if (!list.length) return;
  reading = true; readBtn.setAttribute('aria-pressed', 'true'); duck(true); stopAuto();
  const done = () => { onDone && onDone(); stopReading(); };
  if (ttsCap === undefined) ttsCap = await cap('tts');
  if (!reading) return;
  const loc = LOC[rdLang()] || 'ar-SA';
  const chunks = list.flatMap(t => t.match(/[^.!؟?。！？]{1,600}[.!؟?。！？]?/g) || [t]).map(t => t.trim()).filter(Boolean);
  if (ttsCap) { try { await ttsCap.speak(chunks.map(text => ({text, voice: 'rounded', language: loc}))); } catch (e) {} done(); return; }
  if ('speechSynthesis' in window) {
    const v = bestVoice(loc);
    chunks.forEach((ch, i) => { const u = new SpeechSynthesisUtterance(ch); u.lang = loc; if (v) u.voice = v; u.rate = .95; u.pitch = 1;
      if (i === chunks.length - 1) u.onend = done; speechSynthesis.speak(u); });
    return;
  }
  toast('القراءة الصوتية غير متاحة في هذا المتصفح'); done();
}
async function setTapRead(on){
  tapRead = on; document.body.classList.toggle('tapread', on);
  if (on) {
    const B = await loadBoxes();
    document.querySelectorAll('.page[data-n]').forEach(p => { if (p.querySelector('.rd')) return; const n = p.dataset.n, inner = p.querySelector('.inner');
      (B[n] || []).forEach((it, k) => { const b = document.createElement('button'); b.className = 'rd' + (it.h ? ' h' : ''); b.setAttribute('style', box(...it.r)); b.dataset.rd = n + ':' + k; b.setAttribute('aria-label', 'اقرأ: ' + it.t.slice(0, 40));
        ['mousedown','touchstart','pointerdown'].forEach(ev => b.addEventListener(ev, e => e.stopPropagation(), {passive: true}));
        b.onclick = e => { e.stopPropagation(); if (curRd === b && reading) { stopReading(); return; } document.querySelectorAll('.rd.on').forEach(x => x.classList.remove('on')); curRd = b; b.classList.add('on'); speakList([(window.MS_PAGETR && MS_PAGETR.text(n, k)) || it.t], () => b.classList.remove('on')); };
        inner.appendChild(b); }); });
    $('#rdBar').hidden = false; toast('اضغط على أي عنوان أو فقرة في الصفحة ليُقرأ');
  } else { $('#rdBar').hidden = true; stopReading(); document.querySelectorAll('.rd.on').forEach(x => x.classList.remove('on')); }
}
readBtn.onclick = async () => {
  if (tapRead) { setTapRead(false); return; }
  if (reading) { stopReading(); return; }
  const pages = visible(); let items;
  if (rdLang() !== 'ar') { const B = await loadBoxes(); items = pages.flatMap(n => (B[n] || []).map((x, k) => ({t: MS_PAGETR.text(n, k) || x.t, h: x.h, n}))); }
  else { const T = await loadTexts(); items = pages.flatMap(n => (T[n] || []).map(x => ({...x, n}))); }
  openModal(`<h2 id="mTitle">القارئ</h2><p class="kick">اختر طريقة الاستماع</p>
    <div class="rdopts">
      <button class="rdopt" data-read="tap">${ICON.sound}<b>اضغط على النص ليُقرأ</b><span>اضغط على أي عنوان أو فقرة في الصفحة وتسمعها</span></button>
      <button class="rdopt" data-read="all">${ICON.sound}<b>اقرأ الصفحة كاملة</b><span>${pages.length === 2 ? `الصفحتان ${pages.join(' و')}` : `صفحة ${pages[0]}`}</span></button>
      <button class="rdopt" data-read="titles">${ICON.sound}<b>العناوين فقط</b><span>جولة سريعة على عناوين الصفحة</span></button>
    </div>`, () => {
    mBody.querySelectorAll('[data-read]').forEach(b => b.onclick = () => { const k = b.dataset.read; closeModal();
      if (k === 'tap') { setTapRead(true); return; }
      const list = k === 'all' ? items.map(x => x.t) : items.filter(x => x.h).map(x => x.t);
      if (!list.length) { toast('لا يوجد نص للقراءة هنا'); return; } speakList(list); });
  });
};
$('#rdStop').onclick = () => setTapRead(false);

/* ---------- presentation mode ---------- */
let autoT = null; const autoBtn = $('#auto');
function stopAuto(){ if (!autoT) return; clearInterval(autoT); autoT = null; autoBtn.setAttribute('aria-pressed', 'false'); autoBtn.setAttribute('aria-label', 'وضع العرض التلقائي'); }
function startAuto(){
  stopAuto(); if (music.paused && !NOMUSIC) setMusic(true);
  autoBtn.setAttribute('aria-pressed', 'true'); autoBtn.setAttribute('aria-label', 'إيقاف العرض التلقائي');
  try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch (e) {}
  autoT = setInterval(() => { if (!$('#modal').hidden || !flip) return; if (visible().includes(N)) { flip.turnToPage(toIndex(1)); onShown(); return; } step(1); }, 7000);
  toast('وضع العرض: تتقلب الصفحات كل 7 ثوانٍ');
}
autoBtn.onclick = () => autoT ? stopAuto() : startAuto();


function openAbout(){
  const COLS = [['#0D121C','كحلي الليل','خلفية الصفحات الليلية'],['#280909','عنّابي داكن','الغلاف الأمامي والخلفي'],['#5B1F24','عنّابي','العناوين والتأكيد'],['#402120','خمري','الإطارات والأزرار'],
    ['#B4935A','نحاسي ذهبي','الزخارف والخطوط والأرقام'],['#E2D8C7','عاجي','الصفحات الفاتحة والنصوص'],['#F4F2DF','أبيض طيني','مساحات القراءة'],['#353125','زيتوني','صفحة المحتويات'],
    ['#5A6248','زيتوني فاتح','إطارات الصور'],['#7A4E36','بني طيني','لون الطين النجدي'],['#A25A3F','طوبي','لمسات العمارة'],['#217463','أخضر سعودي','لمسة الهوية الوطنية']];
  const L = (t, items) => `<label class="lb">${t}</label><ul class="ab">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  openModal(`<h2 id="mTitle">نبذة عن المجلة</h2><p class="kick">المشهد السعودي — رحلة بصرية داخل وطن يصنع مستقبله</p>
    <div class="abcard"><b>التصميم والإعداد</b><span>رزن صالح الغازي</span><small>تخصص إعلام رقمي — جامعة الأمير مساعد بن عبدالرحمن</small></div>
    <p class="abp">مجلة رقمية من ستٍّ وعشرين صفحة تبدأ من الثقافة، وتمرّ بالسياحة والإعلام والتحول الرقمي والتعليم والأزياء والهوية والإنجازات، وتنتهي عند الأرقام ومستقبلٍ تُبنى ملامحه اليوم.</p>
    <label class="lb">فكرة المجلة</label><p class="abp">انطلقت الفكرة من سؤال بسيط: كيف نروي قصة المملكة اليوم بصورة تُرى وتُسمع وتُعاش؟ فجاءت «المشهد السعودي» مجلةً تجمع روح المطبوع بإمكانات الرقمي؛ صفحات تُقلَّب كأي مجلة حقيقية، وهوية بصرية مستوحاة من العمارة النجدية ونقوش السدو، وتجارب تفاعلية تجعل القارئ جزءًا من المشهد لا مجرد متفرّج.</p>
    <label class="lb">الجمهور</label><p class="abp">صُمّمت للقارئ السعودي الذي يعتز بهويته، وللزائر الذي يريد أن يتعرف على المملكة، وللطلاب والمهتمين بالإعلام الرقمي والتصميم.</p>
    ${L('أقسام العدد', ['الافتتاحية', 'المملكة اليوم', 'المشهد الثقافي', 'المشهد السياحي', 'المشهد الإعلامي', 'المشهد الرقمي', 'التعليم وبناء المستقبل', 'الأزياء والهوية', 'الإنجازات والتحولات', 'السعودية بالأرقام', 'قصة بصرية'])}
    <label class="lb">الألوان المستخدمة</label><div class="abcols">${COLS.map(([c,n,u]) => `<div><i style="background:${c}"></i><b>${n}</b><span>${u}</span><code>${c}</code></div>`).join('')}</div>
    ${L('الخطوط', ['<b>Tajawal Bold</b> — للعناوين والأرقام', '<b>Tajawal</b> — لنصوص القراءة والتعليقات', 'خط عربي هندسي واضح يجمع بين البساطة والطابع العصري'])}
    ${L('الزخارف والتطريزات', ['المثلثات النجدية — مستوحاة من زخارف أبواب ونوافذ البيوت الطينية', 'الحواف المسنّنة (الشرفات) — من أعالي جدران القصور النجدية', 'نقوش السدو — في الشرائط والفواصل بين الأقسام', 'الأقواس النجدية — إطارات الصور على شكل أبواب ونوافذ', 'النخيل والدلة والفناجيل — رموز الكرم والهوية', 'الخط الرفيع حول رقم الصفحة — توقيع ثابت في كل صفحة'])}
    ${L('الخلفية', ['خريطة العالم ليلًا، تنير فيها المملكة العربية السعودية وحدها بأضوائها الذهبية، لتكون المملكة هي المشهد', 'وهجٌ أبيض يحيط بالمجلة كأنها نافذة مضيئة على الخريطة'])}
    ${L('الأصوات', ['أغنية «عشق وحمية» خلفية موسيقية للمجلة تصاحب القراءة', 'صوت تقليب الورق عند كل صفحة', 'أصوات تتغيّر مع الصفحات: نسيم الصحراء، سكون الليل، أمواج البحر، المجلس، المكتبة، وإيقاع العرضة'])}
    ${L('التجارب التفاعلية', ['خريطة المملكة ووجهة تشبهني', 'صمّم زيّك', 'الخط الزمني', 'اختبر معلوماتك', 'القارئ الصوتي والعرض التلقائي', 'مقاطع فيديو', 'كلمة للوطن'])}
    ${L('اللغات', ['العربية', 'English — الإنجليزية', 'Français — الفرنسية', 'Español — الإسبانية', 'Italiano — الإيطالية', 'Deutsch — الألمانية', 'Türkçe — التركية', '中文 — الصينية', '日本語 — اليابانية', '한국어 — الكورية'])}`);
}
function openLang(){ openModal(MS_I18N.picker(), () => mBody.querySelector('.langs').onclick = e => { const b = e.target.closest('[data-lang]'); if (b) { MS_I18N.set(b.dataset.lang); closeModal(); } }); }
const TOC = [[1,'الغلاف'],[2,'من رئيسة التحرير'],[3,'المحتويات'],[4,'المملكة اليوم'],[5,'المشهد الثقافي'],[6,'المشهد السياحي'],[8,'الرياض'],[9,'العُلا'],[12,'البحر الأحمر'],[13,'جزر فرسان'],[14,'تجربة سياحية مرئية'],[15,'المشهد الإعلامي'],[16,'التحول الرقمي والخدمات'],[17,'التعليم وبناء المستقبل'],[18,'أسبوع الموضة في الرياض'],[19,'الأناقة بملامح سعودية'],[20,'الهوية السعودية'],[21,'الإنجازات والتحولات'],[22,'المملكة بالأرقام'],[23,'مسيرة وطن'],[24,'قصة بصرية'],[25,'المشهد مستمر'],[26,'الغلاف الأخير']];
function openToc(){
  openModal(`<h2 id="mTitle">الفهرس</h2><p class="kick">اختر القسم للانتقال إليه</p><ol class="toc">${TOC.map(([n,t]) => `<li><button data-tocgo="${n}"><b>${String(n).padStart(2,'0')}</b><span>${t}</span></button></li>`).join('')}</ol>`,
    () => mBody.querySelector('.toc').onclick = e => { const b = e.target.closest('[data-tocgo]'); if (b) { closeModal(); go(+b.dataset.tocgo); } });
}
const OPEN = {toc: openToc, lang: openLang, about: openAbout, more: openMore, map: openMap, quiz: openQuiz, survey: openSurvey, persona: openPersona,
  outfit: openOutfit, timeline: openTimeline, guestbook: openSurvey};

/* ---------- start ---------- */
const intro = $('#intro');
let startAt = 1; try { startAt = +sessionStorage.getItem('ms_resume') || 1; sessionStorage.removeItem('ms_resume'); } catch (e) {}
const openBook = () => { intro.hidden = true; book.style.opacity = 1; };
$('#startSound').onclick = () => { NOMUSIC = false; openBook(); soundOn = true; setMusic(true); ac(); startAuto(); };
$('#startQuiet').onclick = () => { NOMUSIC = true; openBook(); soundOn = true; setMusic(false); ac(); startAuto(); setTimeout(ambient, 300); };
if (startAt > 1) openBook(); else book.style.opacity = 0;   // before opening, only the Kingdom map shows
const last = store.get('last', 1);
if (last > 2 && startAt === 1) { const r = $('#resume'); r.hidden = false; r.textContent = `أكمل من صفحة ${last}`; r.onclick = () => { openBook(); go(last); }; }
initFlip(startAt);
window.__flip = () => flip;
})();
