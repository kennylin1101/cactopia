/* 一植仙 CACTOPIA — shared code for every page:
 * header (with mega menu), footer, cart drawer, checkout, mobile menu, post lightbox, helpers.
 * Each page includes data.js, products.js, then this file, then its own script.
 */
(() => {
  const POSTS = window.POSTS || [], S = window.SHOP || {};
  const P = (window.PRODUCTS || []).filter(p => p.status !== 'draft');  // drafts from the photo station stay hidden until priced
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const nt = (n) => 'NT$' + n.toLocaleString('zh-TW');
  const fmt = (d) => d ? d.replace(/-/g, '.') : '';
  const bySku = (k) => P.find(p => p.sku === k);
  const imgOf = (id, i = 0) => POSTS.find(p => p.id === id)?.imgs[i] || '';
  const STATUS = {reserved: '保留中', sold: '已售出'};
  const isPlan = (p) => p.sku.startsWith('NB');
  // internal numbers use Latin codes (FR-012); customers see the Chinese species name (銀冠玉-012)
  const ZH = {FR: '銀冠玉', WI: '烏羽玉', DI: '翠冠玉', OT: '其他品種'};
  const code = (p) => { const m = /^(FR|WI|DI|OT)-(\d+)$/.exec(p.sku); return m ? `${ZH[m[1]]}-${m[2]}` : p.sku; };
  const catLine = (p) => [p.species === '其他' ? '其他品種' : p.species, ...p.forms].join('・');
  const FB = 'https://www.facebook.com/groups/964044775006179';
  const FBP = 'https://www.facebook.com/profile.php?id=61578704421560';  // 一植仙 粉專
  const IG = 'https://www.instagram.com/__cactopia__/';

  // ---------- URLs ----------
  const q = (o) => Object.entries(o).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  const shopUrl = (o = {}) => 'shop.html' + (Object.keys(o).length ? '?' + q(o) : '');
  const catUrl = (c) => 'category.html?c=' + encodeURIComponent(c);
  const productUrl = (sku) => 'product.html?sku=' + encodeURIComponent(sku);

  // ---------- species landing-page content ----------
  const CATS = {
    '銀冠玉': {
      latin: 'Lophophora fricii', alt: 'L. williamsii var. decipiens',
      tagline: '一植仙的主力品種',
      intro: ['灰綠到灰白的扁球，疣粒寬而扁，刺座上的白毛蓬鬆。屬內花最大、粉色最濃，栽培下容易開花，不需要低溫刺激。',
              '同一個品種，疣型、毛量、膚色都能長得很不一樣：大疣、皺疣、毛毛、白肌，甚至綴化和錦斑，是最耐玩的烏羽玉屬。'],
      facts: [['學名', 'Lophophora fricii'], ['原產地', '墨西哥 科阿韋拉州'], ['外觀', '灰綠至灰白、5–13 稜、無刺'], ['花', '淡粉至深粉紅，屬內最大'], ['生長', '極慢，實生數年才開花']],
      heroes: [
        {img: [33, 1], k: '型態', t: '皺疣銀冠玉', d: '整顆布滿皺褶紋路，越老越明顯。', go: {species: '銀冠玉', form: '皺疣'}},
        {img: [8, 0], k: '藏家最愛', t: '大疣與毛毛', d: '疣粒隆起、白毛蓬鬆，6–8 cm 仍維持五稜最難得。', go: {species: '銀冠玉', form: '大疣'}},
        {img: [57, 0], k: '選育', t: '母本與實生', d: '與吳昱樺老闆共同選育的母本，一顆一顆挑出來。', go: {species: '銀冠玉', root: '實生'}},
      ],
      feat: [{img: [8, 1], k: '稀有變異', t: '綴化銀冠玉', go: {species: '銀冠玉', form: '綴化'}},
             {img: [32, 0], k: '最稀有', t: '銀冠玉錦', go: {species: '銀冠玉', form: '錦斑'}}],
    },
    '烏羽玉': {
      latin: 'Lophophora williamsii', tagline: '烏羽玉屬的原種',
      intro: ['藍綠色的扁球，稜線清楚，刺座毛簇明顯。花色淡粉到粉白。',
              '養到膚色泛白、毛色轉黃時特別耐看；也有肋骨型、大疣型等不同表現。'],
      facts: [['學名', 'Lophophora williamsii'], ['原產地', '美國德州南部至墨西哥北部'], ['外觀', '藍綠色、稜線清楚、無刺'], ['花', '淡粉至粉白'], ['生長', '極慢']],
      heroes: [
        {img: [91, 0], k: '白肌', t: '白白的烏羽玉', d: '膚色養到泛白，再加上黃色毛簇點綴。', go: {species: '烏羽玉'}},
        {img: [52, 0], k: '知識', t: '實生與實根', d: '尺寸相近，曾嫁接的實根個體疣型更明顯。', go: {species: '烏羽玉'}},
        {img: [50, 0], k: '花季', t: '各種烏羽玉屬的花', d: '外翻、內彎、長條、淡色，每一朵都不一樣。', go: {species: '烏羽玉'}},
      ],
      feat: [{img: [18, 0], k: '特色', t: '毛毛的照顧方式', go: {species: '烏羽玉'}},
             {img: [16, 0], k: '特色', t: '烏羽玉屬的綴化', go: {form: '綴化'}}],
    },
    '翠冠玉': {
      latin: 'Lophophora diffusa', tagline: '溫潤的翠綠色',
      intro: ['偏黃綠的翠色，稜溝不明顯，球體圓潤柔軟。花多為白到淡黃。',
              '生長慢、株型溫和，和銀冠玉、烏羽玉放在一起很有層次。'],
      facts: [['學名', 'Lophophora diffusa'], ['原產地', '墨西哥 克雷塔羅州'], ['外觀', '黃綠色、稜溝柔和、無刺'], ['花', '白至淡黃'], ['生長', '極慢']],
      heroes: [
        {img: [56, 1], k: '五吋盆', t: '胖胖翠冠玉', d: '翠綠圓潤、稜溝柔和。', go: {species: '翠冠玉'}},
      ],
      feat: [],
    },
  };

  // ---------- header ----------
  function megaFor(sp) {
    const list = P.filter(p => p.species === sp);
    const forms = [...new Set(list.flatMap(p => p.forms))];
    const roots = [...new Set(list.map(p => p.root))];
    return `<div class="mega">
      <div><h4>精選</h4><a href="${catUrl(sp)}">${sp}首頁</a><a href="${shopUrl({species: sp})}">所有${sp}</a><a href="${shopUrl({species: sp, avail: 1})}">只看可購買</a></div>
      <div><h4>依型態選購</h4>${forms.map(f => `<a href="${shopUrl({species: sp, form: f})}">${f}</a>`).join('') || '<span class="muted">即將上架</span>'}</div>
      <div><h4>依根系選購</h4>${roots.map(r => `<a href="${shopUrl({species: sp, root: r})}">${r}</a>`).join('')}</div>
      <div><h4>認識${sp}</h4><a href="${catUrl(sp)}#intro">品種介紹</a><a href="index.html#learn">栽培知識</a><a href="index.html#faq">常見問題</a></div>
    </div>`;
  }
  function renderHeader(active) {
    const item = (key, href, label, mega = '') => `<div class="item"><a href="${href}" ${active === key ? 'aria-current="page"' : ''}>${label}</a>${mega}</div>`;
    $('#site-header').outerHTML = `
      <div class="util px"><span class="brandmini">LOPHOPHORA SPECIALIST</span>
        <nav><a href="${FBP}" target="_blank" rel="noopener">FB 粉專</a><a href="${FB}" target="_blank" rel="noopener">FB 社團</a><a href="${IG}" target="_blank" rel="noopener">Instagram</a><a href="index.html#faq">常見問題</a></nav></div>
      <header class="main px" id="hdr">
        <a class="logo" href="index.html">一植仙<small>CACTOPIA</small></a>
        <nav class="links" aria-label="主選單">
          ${item('new', shopUrl({avail: 1}), '新上架')}
          ${item('銀冠玉', catUrl('銀冠玉'), '銀冠玉', megaFor('銀冠玉'))}
          ${item('烏羽玉', catUrl('烏羽玉'), '烏羽玉', megaFor('烏羽玉'))}
          ${item('翠冠玉', catUrl('翠冠玉'), '翠冠玉', megaFor('翠冠玉'))}
          ${item('plan', shopUrl({plan: '新手方案'}), '新手方案')}
          ${item('learn', 'index.html#learn', '栽培知識')}
        </nav>
        <div class="icons">
          <button class="icon-btn" id="cartBtn" aria-label="購物車">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8.25 8.25V6a3.75 3.75 0 1 1 7.5 0v2.25"/><path d="M3.75 8.25h16.5v12H3.75z"/></svg>
            <span class="count" id="cartCount"></span></button>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="選單">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"/></svg></button>
        </div>
      </header>
      <div class="promo"><b>網站直購上線</b><span class="muted">每一株都是唯一一株・7-11 店到店 60 元・</span><a href="index.html#how">購買方式</a></div>`;
    let lastY = 0;
    addEventListener('scroll', () => { const y = scrollY; $('#hdr').classList.toggle('hide', y > lastY && y > 200); lastY = y; }, {passive: true});
  }

  // ---------- footer ----------
  function renderFooter() {
    $('#site-footer').outerHTML = `
      <footer class="px">
        <div class="fcols">
          <div><h4>選購</h4><a href="${shopUrl({avail: 1})}">新上架</a><a href="${catUrl('銀冠玉')}">銀冠玉</a><a href="${catUrl('烏羽玉')}">烏羽玉</a><a href="${catUrl('翠冠玉')}">翠冠玉</a><a href="${shopUrl({plan: '新手方案'})}">新手方案</a></div>
          <div><h4>協助</h4><a href="index.html#how">購買方式</a><a href="index.html#how">寄送範圍</a><a href="index.html#faq">常見問題</a></div>
          <div><h4>知識</h4><a href="index.html#learn">栽培知識</a><a href="index.html#shopby">品種與型態</a><a href="index.html#community">植友與藏品</a></div>
          <div><h4>關於一植仙</h4><a href="index.html#about">我們的故事</a><a href="${FBP}" target="_blank" rel="noopener">FB 粉專</a><a href="${FB}" target="_blank" rel="noopener">FB 社團</a><a href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
        </div>
        <div class="fbottom">
          <p class="legal"><b>觀賞栽培聲明</b>　本站所有植株僅供觀賞與園藝栽培。一植仙不提供、也不回答任何與食用、萃取或成分相關的問題，並保留拒絕交易的權利。植株皆為人工繁殖，非野外採集。</p>
          <span>© 一植仙 CACTOPIA・台灣</span>
        </div>
      </footer>`;
  }

  // ---------- dialogs (cart, checkout, menu, post) ----------
  function renderDialogs() {
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="drawer" id="cart" aria-label="購物車"><div class="drawer-in">
        <div class="drawer-head"><h3>購物車</h3><button class="close" data-close aria-label="關閉">✕</button></div>
        <div id="cartItems"></div><div class="sum" id="cartSum"></div>
        <button class="pill lg" id="toCheckout">結帳</button></div></dialog>
      <dialog class="drawer" id="co" aria-label="訂購資料"><div class="drawer-in">
        <div class="drawer-head"><h3 id="coTitle">訂購資料</h3><button class="close" data-close aria-label="關閉">✕</button></div>
        <form id="coForm" class="co-form">
          <label>姓名<input name="name" required autocomplete="name"></label>
          <label>手機<input name="phone" required inputmode="tel" pattern="09\\d{2}-?\\d{3}-?\\d{3}" placeholder="0912345678" autocomplete="tel"></label>
          <label>7-11 取貨門市（店名或店號）<input name="store" required placeholder="例：鑫台大門市 / 123456"></label>
          <label>FB 或 LINE 名稱（方便聯絡）<input name="contact"></label>
          <label>付款方式<select name="pay" id="paySel"></select></label>
          <label>備註<textarea name="memo" rows="2" placeholder="例：希望某天後再寄出"></textarea></label>
          <label class="agree"><input type="checkbox" required> 我了解植株僅供觀賞栽培、只寄送台灣，並同意由一植仙確認訂單後再付款。</label>
          <div class="sum" id="coSum"></div>
          <button class="pill lg" type="submit">產生訂單</button>
        </form>
        <div id="coDone" hidden>
          <p>訂單已產生，<b>還沒送出</b>。請用下面任一方式把訂單傳給一植仙，確認後會回覆匯款帳號。</p>
          <pre class="order-text" id="orderText"></pre><div class="send" id="sendBtns"></div>
          <p class="fine" id="copyMsg" aria-live="polite"></p>
        </div></div></dialog>
      <dialog class="drawer" id="menu" aria-label="選單"><div class="drawer-in">
        <div class="drawer-head"><span class="logo">一植仙</span><button class="close" data-close aria-label="關閉">✕</button></div>
        <nav class="mlinks">
          <a href="${shopUrl({avail: 1})}">新上架</a><a href="${catUrl('銀冠玉')}">銀冠玉</a><a href="${catUrl('烏羽玉')}">烏羽玉</a>
          <a href="${catUrl('翠冠玉')}">翠冠玉</a><a href="${shopUrl({plan: '新手方案'})}">新手方案</a><a href="index.html#learn">栽培知識</a>
          <div class="small"><a href="${shopUrl()}">所有植株</a><a href="index.html#how">購買方式</a><a href="index.html#faq">常見問題</a><a href="index.html#about">關於一植仙</a></div>
        </nav>
        <a class="pill" href="${FB}" target="_blank" rel="noopener">加入 FB 社團</a></div></dialog>
      <dialog class="post" id="lb" aria-label="貼文">
        <button class="close" data-close aria-label="關閉">✕</button>
        <div class="post-in">
          <div class="post-media"><img id="lbImg" alt=""><div class="nav" id="lbNav"><button id="lbPrev" aria-label="上一張">‹</button><span id="lbDots"></span><button id="lbNext" aria-label="下一張">›</button></div></div>
          <div class="post-text"><div class="muted" id="lbDate"></div><h3 id="lbTitle"></h3><div class="txt" id="lbTxt"></div></div>
        </div></dialog>`);
    document.querySelectorAll('dialog').forEach(dl => dl.addEventListener('click', e => {
      if (e.target === dl || e.target.closest('[data-close]')) dl.close();
    }));
    $('#menuBtn').onclick = () => $('#menu').showModal();
    $('#menu').addEventListener('click', e => { if (e.target.closest('a')) $('#menu').close(); });
  }

  // ---------- cart ----------
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('cactopia_cart') || '{}') || {}; } catch (e) { cart = {}; }
  const save = () => { try { localStorage.setItem('cactopia_cart', JSON.stringify(cart)); } catch (e) {} };
  Object.keys(cart).forEach(k => { const p = bySku(k); if (!p || p.status !== 'available') delete cart[k]; });
  const listeners = [];
  function totals() {
    const ls = Object.entries(cart).map(([k, n]) => ({p: bySku(k), q: n})).filter(l => l.p);
    const sub = ls.reduce((a, l) => a + l.p.price * l.q, 0);
    const ship = ls.some(l => !l.p.freeShip) ? (S.shipping || 0) : 0;
    return {ls, sub, ship, total: sub + ship, count: ls.reduce((a, l) => a + l.q, 0)};
  }
  const inCart = (sku) => cart[sku] || 0;
  function add(sku) { const p = bySku(sku); if (!p || p.status !== 'available') return; cart[sku] = p.multi ? (cart[sku] || 0) + 1 : 1; save(); changed(); }
  function setQty(sku, n) { if (n <= 0) delete cart[sku]; else cart[sku] = n; save(); changed(); }
  function changed() { $('#cartCount').textContent = totals().count || ''; if ($('#cart').open) renderCart(); listeners.forEach(f => f()); }
  const sumHtml = (t) => `<span>小計</span><span>${nt(t.sub)}</span><span>運費（7-11 店到店）</span><span>${t.ship ? nt(t.ship) : '免運'}</span><span class="tot">總計</span><span class="tot">${nt(t.total)}</span>`;
  function renderCart() {
    const t = totals();
    $('#cartItems').innerHTML = t.ls.length ? t.ls.map(({p, q: n}) => `
      <div class="ci"><a href="${productUrl(p.sku)}"><img src="${p.imgs[0]}" alt=""></a>
        <div><a class="n" href="${productUrl(p.sku)}">${esc(p.name)}</a><div class="s">${esc(catLine(p))}</div><div class="s">${code(p)}・${esc(p.root)}${p.size ? '・⌀' + p.size + ' cm' : ''}</div>
          <div class="act">${p.multi ? `<span class="qty"><button data-q="${p.sku}" data-d="-1" aria-label="減少">−</button>${n}<button data-q="${p.sku}" data-d="1" aria-label="增加">＋</button></span>` : ''}<button class="rm" data-rm="${p.sku}">移除</button></div></div>
        <div class="r">${nt(p.price * n)}</div></div>`).join('') : '<p class="muted">購物車裡沒有商品。</p>';
    $('#cartSum').innerHTML = t.ls.length ? sumHtml(t) : '';
    $('#toCheckout').disabled = !t.ls.length;
  }
  function openCart() { renderCart(); $('#cart').showModal(); }
  function wireCart() {
    $('#cartBtn').onclick = openCart;
    $('#cartItems').addEventListener('click', e => {
      const r = e.target.closest('[data-rm]'); if (r) return setQty(r.dataset.rm, 0);
      const b = e.target.closest('[data-q]'); if (b) setQty(b.dataset.q, (cart[b.dataset.q] || 0) + +b.dataset.d);
    });
    $('#paySel').innerHTML = (S.payments || ['銀行轉帳']).map(x => `<option>${esc(x)}</option>`).join('');
    $('#toCheckout').onclick = () => {
      $('#cart').close(); $('#coForm').hidden = false; $('#coDone').hidden = true; $('#coTitle').textContent = '訂購資料';
      $('#coSum').innerHTML = sumHtml(totals()); $('#co').showModal();
    };
    $('#coForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target)); const t = totals();
      const d = new Date(), pad = (n) => String(n).padStart(2, '0');
      const no = `CT${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${Math.floor(Math.random() * 90 + 10)}`;
      const text = [
        `【一植仙訂單】${no}${S.demo ? '（範例測試，非正式訂單）' : ''}`,
        ...t.ls.map(({p, q: n}) => `・${code(p)}${code(p) !== p.sku ? `（${p.sku}）` : ''} ${p.name}${n > 1 ? ` ×${n}` : ''}　${nt(p.price * n)}`),
        `小計 ${nt(t.sub)}／運費 ${t.ship ? nt(t.ship) : '免運'}／總計 ${nt(t.total)}`, '',
        `姓名：${f.name}`, `手機：${f.phone}`, `7-11 門市：${f.store}`,
        f.contact ? `FB／LINE：${f.contact}` : null, `付款：${f.pay}`, f.memo ? `備註：${f.memo}` : null,
      ].filter(x => x !== null).join('\n');
      $('#orderText').textContent = text;
      const btns = [`<button class="pill lg" id="copyOrder">複製訂單文字</button>`];
      if (S.line) btns.push(`<a class="pill ghost lg" href="${esc(S.line)}" target="_blank" rel="noopener">開啟 LINE 傳給一植仙</a>`);
      if (S.messenger) btns.push(`<a class="pill ghost lg" href="${esc(S.messenger)}" target="_blank" rel="noopener">開啟 FB 傳給一植仙</a>`);
      if (S.email) btns.push(`<a class="pill ghost lg" href="mailto:${encodeURIComponent(S.email)}?subject=${encodeURIComponent('一植仙訂單 ' + no)}&body=${encodeURIComponent(text)}">用 Email 寄出訂單</a>`);
      $('#sendBtns').innerHTML = btns.join('');
      $('#copyOrder').onclick = async () => {
        try { await navigator.clipboard.writeText(text); $('#copyMsg').textContent = '已複製，貼到 LINE 或 FB 私訊即可。'; }
        catch (err) { $('#copyMsg').textContent = '無法自動複製，請手動選取上方文字。'; }
      };
      $('#coForm').hidden = true; $('#coDone').hidden = false; $('#coTitle').textContent = '訂單 ' + no;
      cart = {}; save(); changed();
    });
  }

  // ---------- post lightbox ----------
  let post = null, pi = 0;
  function openPost(id) {
    post = POSTS.find(p => p.id === id); pi = 0; if (!post) return;
    $('#lbDate').textContent = fmt(post.date); $('#lbTitle').textContent = post.title || ''; $('#lbTxt').textContent = post.body;
    $('.post-media').style.display = post.imgs.length ? '' : 'none';
    showPostImg(); $('#lb').showModal();
  }
  function showPostImg() {
    if (!post.imgs.length) return;
    $('#lbImg').src = post.imgs[pi];
    $('#lbNav').style.display = post.imgs.length > 1 ? '' : 'none';
    $('#lbDots').textContent = `${pi + 1} / ${post.imgs.length}`;
  }
  function wirePosts() {
    $('#lbPrev').onclick = () => { pi = (pi - 1 + post.imgs.length) % post.imgs.length; showPostImg(); };
    $('#lbNext').onclick = () => { pi = (pi + 1) % post.imgs.length; showPostImg(); };
    document.addEventListener('click', e => { const b = e.target.closest('[data-post]'); if (b) openPost(+b.dataset.post); });
    document.addEventListener('keydown', e => {
      if ($('#lb').open && post && post.imgs.length > 1) { if (e.key === 'ArrowLeft') $('#lbPrev').click(); if (e.key === 'ArrowRight') $('#lbNext').click(); }
    });
  }

  // ---------- shared renderers ----------
  function tagOf(p) {
    if (p.status !== 'available') return `<span class="tag gray">${STATUS[p.status]}</span>`;
    return `<span class="tag">${p.multi ? '新手推薦' : '唯一一株'}</span>`;
  }
  const card = (p) => `
    <a class="pcard ${p.status}" href="${productUrl(p.sku)}">
      <div class="img"><img src="${p.imgs[0]}" alt="${esc(p.name)}" loading="lazy">${p.model ? '<span class="badge-3d">3D</span>' : (p.spin && p.spin.length ? '<span class="badge-3d">360°</span>' : '')}</div>
      <div class="meta">${tagOf(p)}<span class="name">${esc(p.name)}</span>
        <span class="sub">${esc(catLine(p))}</span>
        <span class="sub">${esc([p.root, p.size ? '⌀' + p.size + ' cm' : '', p.pot].filter(Boolean).join('・'))}</span>
        <span class="price">${p.price ? nt(p.price) : STATUS[p.status] || '—'}</span></div>
    </a>`;
  const titleOf = (b) => { const m = b.match(/(第.集)[：:]\s*([^\s今看所。！？]{1,12})/); return m ? `烏羽玉屬特色 ${m[1]}：${m[2]}` : b.split(/[\n。！？]/)[0].slice(0, 26); };
  const story = (p, square) => `
    <button class="story" data-post="${p.id}">${p.imgs[0] ? `<img src="${p.imgs[0]}" alt="" loading="lazy"${square ? ' style="aspect-ratio:1"' : ''}>` : `<div class="noimg">${esc((p.title || titleOf(p.body)).split('：')[0])}</div>`}
      <span class="date">${fmt(p.date)}</span><h3>${esc(p.title || (square ? (p.body.split(/[\n。！？]/)[0].slice(0, 22) || '植株分享') : titleOf(p.body)))}</h3></button>`;
  function railHead(title, id, extra = '') {
    return `<div class="block-head"><h2>${title}</h2><div class="ctrls">${extra}<button class="arrow" data-rail="${id}" data-d="-1" aria-label="上一組">‹</button><button class="arrow" data-rail="${id}" data-d="1" aria-label="下一組">›</button></div></div>`;
  }
  function wireRails() {
    document.addEventListener('click', e => {
      const b = e.target.closest('.arrow[data-rail]'); if (!b) return;
      const r = document.getElementById(b.dataset.rail); r.scrollBy({left: +b.dataset.d * r.clientWidth, behavior: 'smooth'});
    });
  }

  function init(active) {
    renderHeader(active); renderFooter(); renderDialogs(); wireCart(); wirePosts(); wireRails();
    $('#cartCount').textContent = totals().count || '';
  }

  window.APP = {POSTS, P, S, $, esc, nt, fmt, bySku, imgOf, STATUS, isPlan, code, catLine, CATS, FB, FBP,
    shopUrl, catUrl, productUrl, card, story, titleOf, tagOf, railHead, totals, add, setQty, inCart, openCart,
    onCart: (f) => listeners.push(f), init};
})();
