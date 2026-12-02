// Page-text translation: lays each translated text exactly where the Arabic text sits on the page image,
// with the same size, weight, colour, line spacing and (mirrored) alignment as the original layout.
(() => {
  const PW = 1683.75, PH = 2384.25, cache = {};
  let BOX = null, STY = null, META = null, cur = 'ar', busy = false;
  const pct = (v, t) => (v / t * 100).toFixed(3) + '%';
  const get = async u => { try { return await (await fetch(u)).json(); } catch (e) { return null; } };
  const CJK = l => /^(zh|ja|ko)$/.test(l);
  // original font size (page points) -> px, then shrink only as much as needed to fit the box
  function fit(el){
    const t = el.firstChild, inner = el.parentNode; if (!inner || !el.clientHeight) return;
    const sz = +el.dataset.sz || 14, scale = inner.clientWidth / PW, base = sz * scale * (sz >= 40 ? .74 : sz >= 28 ? .84 : .94) * (CJK(cur) ? .9 : 1);
    let f = base; t.style.fontSize = f + 'px';
    for (let i = 0; i < 40 && f > base * .35 && (t.scrollHeight > el.clientHeight + 1 || t.scrollWidth > el.clientWidth + 1); i++) { f *= .96; t.style.fontSize = f + 'px'; }
    if (t.scrollHeight > el.clientHeight + 1) el.style.alignItems = 'flex-start';
  }
  function fitAll(){ document.querySelectorAll('.trb').forEach(el => { if (el.offsetParent) fit(el); }); }
  const RO = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => { if (e.contentRect.height > 2) fit(e.target); })) : null;
  function clear(){ document.querySelectorAll('.trb').forEach(e => { RO && RO.unobserve(e); e.remove(); }); }
  const ALIGN = {r: 'left', l: 'right', ctr: 'center', just: 'justify', dist: 'justify'};
  const ANCHOR = {t: 'flex-start', ctr: 'center', b: 'flex-end'};
  // the magazine pages are re-rendered per language from the original design file: swap the page images
  const PAGE = /(^|\/)(?:[a-z]{2}[-\/])?p-(\d\d)\.jpg(\?.*)?$/;
  function srcFor(src, l){ const m = src.match(PAGE); if (!m) return null; const base = src.slice(0, src.length - m[0].length) + m[1];
    const folder = /pages\/$/.test(base) || /pages\/[a-z]{2}\/$/.test(base);
    const root = base.replace(/(pages\/)[a-z]{2}\/$/, '$1').replace(/[a-z]{2}-$/, '');
    if (l === 'ar') return root + 'p-' + m[2] + '.jpg';
    return folder ? root + l + '/p-' + m[2] + '.jpg' : root + l + '-p-' + m[2] + '.jpg'; }
  function swap(){ document.querySelectorAll('img').forEach(im => { const src = im.getAttribute('src') || ''; if (!PAGE.test(src)) return; const n = srcFor(src, cur); if (n && n !== src) im.setAttribute('src', n); }); }
  async function paint(){
    if (busy) return; busy = true;
    try {
      clear(); swap();
      if (cur === 'ar' || true) { if (cur !== 'ar' && !cache[cur]) cache[cur] = await get('tr-' + cur + '.json'); return; }
      BOX = BOX || await get('textboxes.json'); STY = STY || await get('trstyle.json'); META = META || await get('trmeta.json');
      const T = cache[cur] || (cache[cur] = await get('tr-' + cur + '.json'));
      if (!BOX || !T || cur === 'ar') return;
      document.querySelectorAll('.page[data-n]').forEach(p => {
        const n = p.dataset.n, inner = p.querySelector('.inner'); if (!inner) return;
        const L = BOX[n] || [];
        // a box may grow downward into empty space, but never into the next text box below it
        const lim = L.map((a, i) => { const [x, y, w, h] = a.r; let m = h * 1.12 + 18;
          L.forEach((b, j) => { if (j === i) return; const [x2, y2, w2] = b.r; const ov = Math.min(x + w, x2 + w2) - Math.max(x, x2);
            if (y2 > y + 8 && ov > Math.min(w, w2) * .3) m = Math.min(m, y2 - y - 4); }); return Math.max(m, h, 24); });
        L.map((it, k) => [it, k]).sort((p, q) => q[0].r[2] * q[0].r[3] - p[0].r[2] * p[0].r[3]).forEach(([it, k]) => {
          const s = T[n + '.' + k]; if (!s) return;
          const [al, an, sz, col, bold, lh] = (META && META[n] && META[n][k]) || ['r', 't', 14, '#E2D8C7', 0, 1.3];
          const [bg, , share] = (STY && STY[n] && STY[n][k]) || ['#0b0b0e', 0, 1]; const photo = share < .45;
          const d = document.createElement('div'); d.className = 'trb'; d.dataset.sz = sz; d.dataset.h = it.r[3];
          const [x, y, w] = it.r;
          d.style.cssText = `left:${pct(x - 6, PW)};top:${pct(y - 4, PH)};width:${pct(w + 12, PW)};height:${pct(lim[k] + 6, PH)};background:${photo ? bg + 'b8' : bg};${photo ? 'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);' : ''}align-items:${ANCHOR[an] || 'flex-start'}`;
          d.setAttribute('lang', cur);
          const t = document.createElement('div'); t.className = 'trt'; t.textContent = s;
          t.style.cssText = `color:${col || '#E2D8C7'};font-weight:${bold ? 700 : 400};line-height:${Math.max(1.05, Math.min(lh || 1.3, 1.7))};text-align:${ALIGN[al] || 'left'}`;
          d.appendChild(t); inner.appendChild(d); RO && RO.observe(d);
        });
      });
      requestAnimationFrame(() => { fitAll(); setTimeout(fitAll, 400); });
    } finally { busy = false; }
  }
  function set(l){ cur = l || 'ar'; paint(); }
  window.MS_PAGETR = { set, refresh: fitAll, text: (n, k) => cur !== 'ar' && cache[cur] ? cache[cur][n + '.' + k] : null, lang: () => cur };
  try { const l = localStorage.getItem('ms_lang'); if (l && l !== 'ar') setTimeout(() => set(l), 300); } catch (e) {}
  const css = document.createElement('style');
  css.textContent = `.trb{position:absolute;z-index:3;pointer-events:none;display:flex;justify-content:stretch;overflow:hidden;padding:0 6px;box-sizing:border-box;direction:ltr;border-radius:3px}
  .trb .trt{width:100%;font-family:"Tajawal","Segoe UI",system-ui,-apple-system,"Hiragino Sans","PingFang SC","Noto Sans CJK","Apple SD Gothic Neo",sans-serif;white-space:pre-line;overflow-wrap:break-word;hyphens:manual;letter-spacing:0}
  .trb[lang=zh] .trt,.trb[lang=ja] .trt,.trb[lang=ko] .trt{font-family:"PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Noto Sans CJK SC","Microsoft YaHei",sans-serif;overflow-wrap:anywhere}
  body.tapread .trb{opacity:.35}`;
  document.head.appendChild(css);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitAll, 200); });
  new MutationObserver(m => { if (cur !== 'ar' && m.some(r => r.addedNodes.length)) swap(); if (false && cur !== 'ar' && m.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && (n.matches?.('.page,.inner,img.pg') || n.querySelector?.('.inner'))))) { clearTimeout(rt); rt = setTimeout(() => { let miss = false; document.querySelectorAll('.page[data-n] .inner').forEach(i => { if (!i.querySelector('.trb')) miss = true; }); miss ? paint() : fitAll(); }, 120); } })
    .observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener('click', () => setTimeout(fitAll, 700), true);
})();
