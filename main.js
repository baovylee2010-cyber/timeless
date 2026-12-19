// TIMELESS — main interactions
var THEMES = [
  { id:'theme-sage',   dot:'#BFCFBB', label:'Chủ đạo' },
  { id:'theme-dark',   dot:'#333',    label:'Tối' },
  { id:'theme-pink',   dot:'#E8A0B8', label:'Hồng' },
  { id:'theme-ocean',  dot:'#7EB8C9', label:'Xanh biển' },
  { id:'theme-beige',  dot:'#C4A882', label:'Be nâu' },
  { id:'theme-purple', dot:'#C8A8D4', label:'Tím' }
];
var THEME_CLASSES = ['theme-sage','theme-dark','theme-pink','theme-ocean','theme-beige','theme-purple'];

/** Palette + outfit labels cho bản vẽ hero theo từng giao diện */
var HERO_SKETCH = {
  'theme-sage':   { paper:'#f3f0ea', ink:'#2a3228', soft:'#d7e2d2', mid:'#9fb39a', deep:'#5f735c', wash:'#e8eee4', label:'LOOK 01 · LINEN EDIT' },
  'theme-dark':   { paper:'#141414', ink:'#e8e8e8', soft:'#3a3a3a', mid:'#6e6e6e', deep:'#b8b8b8', wash:'#1c1c1c', label:'LOOK 02 · NOIR TAILOR' },
  'theme-pink':   { paper:'#fff4f7', ink:'#4a2030', soft:'#f7d4e0', mid:'#e8a0b8', deep:'#c4607a', wash:'#fde8ef', label:'LOOK 03 · ROSE ATELIER' },
  'theme-ocean':  { paper:'#eef6fa', ink:'#163848', soft:'#c5e0ea', mid:'#7eb8c9', deep:'#3f7f96', wash:'#e2f0f6', label:'LOOK 04 · COASTAL SET' },
  'theme-beige':  { paper:'#f7f1e6', ink:'#3a2a18', soft:'#e8d7bc', mid:'#c4a882', deep:'#8b6840', wash:'#f0e6d4', label:'LOOK 05 · EARTH FORM' },
  'theme-purple': { paper:'#f6f2fa', ink:'#2e1848', soft:'#e4d4f0', mid:'#c8a8d4', deep:'#8a5aaa', wash:'#eee4f6', label:'LOOK 06 · VIOLET LINE' }
};

function heroSketchDataUri(themeId) {
  var p = HERO_SKETCH[themeId] || HERO_SKETCH['theme-sage'];
  var svg = ''
    + '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" fill="none">'
    + '<defs>'
    + '<linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0%" stop-color="' + p.paper + '"/>'
    + '<stop offset="55%" stop-color="' + p.wash + '"/>'
    + '<stop offset="100%" stop-color="' + p.paper + '"/>'
    + '</linearGradient>'
    + '<radialGradient id="glowA" cx="22%" cy="30%" r="42%">'
    + '<stop offset="0%" stop-color="' + p.mid + '" stop-opacity=".38"/>'
    + '<stop offset="100%" stop-color="' + p.mid + '" stop-opacity="0"/>'
    + '</radialGradient>'
    + '<radialGradient id="glowB" cx="78%" cy="68%" r="46%">'
    + '<stop offset="0%" stop-color="' + p.deep + '" stop-opacity=".28"/>'
    + '<stop offset="100%" stop-color="' + p.deep + '" stop-opacity="0"/>'
    + '</radialGradient>'
    + '<linearGradient id="fillSoft" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0%" stop-color="' + p.soft + '"/>'
    + '<stop offset="100%" stop-color="' + p.mid + '" stop-opacity=".85"/>'
    + '</linearGradient>'
    + '<linearGradient id="fillMid" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0%" stop-color="' + p.mid + '"/>'
    + '<stop offset="100%" stop-color="' + p.deep + '" stop-opacity=".9"/>'
    + '</linearGradient>'
    + '<linearGradient id="fillDeep" x1=".2" y1="0" x2=".9" y2="1">'
    + '<stop offset="0%" stop-color="' + p.soft + '"/>'
    + '<stop offset="45%" stop-color="' + p.mid + '"/>'
    + '<stop offset="100%" stop-color="' + p.deep + '"/>'
    + '</linearGradient>'
    + '<filter id="softShadow" x="-30%" y="-20%" width="160%" height="160%">'
    + '<feDropShadow dx="10" dy="22" stdDeviation="16" flood-color="' + p.ink + '" flood-opacity=".22"/>'
    + '</filter>'
    + '<filter id="softShadowFar" x="-40%" y="-30%" width="180%" height="180%">'
    + '<feDropShadow dx="4" dy="14" stdDeviation="12" flood-color="' + p.ink + '" flood-opacity=".14"/>'
    + '</filter>'
    + '<filter id="blurGlow"><feGaussianBlur stdDeviation="28"/></filter>'
    + '<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0%" stop-color="' + p.ink + '" stop-opacity="0"/>'
    + '<stop offset="100%" stop-color="' + p.ink + '" stop-opacity=".12"/>'
    + '</linearGradient>'
    + '<radialGradient id="vignette" cx="50%" cy="45%" r="70%">'
    + '<stop offset="55%" stop-color="' + p.paper + '" stop-opacity="0"/>'
    + '<stop offset="100%" stop-color="' + p.ink + '" stop-opacity=".18"/>'
    + '</radialGradient>'
    + '</defs>'

    + '<rect width="1600" height="900" fill="url(#paper)"/>'
    + '<ellipse cx="360" cy="260" rx="340" ry="260" fill="url(#glowA)"/>'
    + '<ellipse cx="1220" cy="620" rx="380" ry="280" fill="url(#glowB)"/>'
    + '<ellipse cx="800" cy="180" rx="260" ry="140" fill="' + p.mid + '" fill-opacity=".12" filter="url(#blurGlow)"/>'
    + '<rect x="0" y="620" width="1600" height="280" fill="url(#floor)"/>'

    /* distant guide rails */
    + '<g stroke="' + p.ink + '" stroke-opacity=".05" stroke-width="1">'
    + '<path d="M120 150 H1480"/><path d="M160 780 H1440"/>'
    + '<path d="M420 150 V780"/><path d="M1180 150 V780"/>'
    + '</g>'

    + '<text x="88" y="92" fill="' + p.ink + '" fill-opacity=".62" font-family="Georgia,serif" font-size="24" letter-spacing="5">' + p.label + '</text>'
    + '<text x="88" y="122" fill="' + p.ink + '" fill-opacity=".38" font-family="Georgia,serif" font-size="13" letter-spacing="3.5">TIMELESS · ATELIER DEPTH STUDY</text>'

    /* BACK — coat (smaller, farther) */
    + '<g transform="translate(1080,150) scale(.92)" filter="url(#softShadowFar)" opacity=".88">'
    + '<ellipse cx="128" cy="680" rx="78" ry="16" fill="' + p.ink + '" fill-opacity=".1"/>'
    + '<path d="M105 50 C95 62 88 80 86 100 L64 350 C58 410 52 480 66 560 L92 670 L164 670 L190 560 C204 480 198 410 192 350 L170 100 C168 80 160 62 150 50 C140 62 118 66 105 50Z" fill="url(#fillDeep)" stroke="' + p.ink + '" stroke-width="2" stroke-linejoin="round"/>'
    + '<path d="M105 50 C120 38 140 38 150 50" stroke="' + p.ink + '" stroke-width="2" stroke-linecap="round"/>'
    + '<path d="M96 118 C122 156 148 156 174 118" stroke="' + p.soft + '" stroke-width="10" stroke-linecap="round" stroke-opacity=".75"/>'
    + '<path d="M86 100 L170 100" stroke="' + p.ink + '" stroke-width="1.4" stroke-opacity=".55"/>'
    + '<path d="M127 100 V360" stroke="' + p.ink + '" stroke-width="1.3" stroke-opacity=".28" stroke-dasharray="5 7"/>'
    + '<path d="M78 250 C110 210 148 210 180 250" fill="' + p.soft + '" fill-opacity=".25" stroke="none"/>'
    + '<rect x="118" y="220" width="18" height="30" rx="2" fill="' + p.wash + '" stroke="' + p.ink + '" stroke-width="1.3" stroke-opacity=".7"/>'
    + '<text x="74" y="712" fill="' + p.ink + '" fill-opacity=".4" font-family="Georgia,serif" font-size="13">03 · LONG COAT</text>'
    + '</g>'

    /* MID — dress */
    + '<g transform="translate(150,175)" filter="url(#softShadowFar)" opacity=".94">'
    + '<ellipse cx="120" cy="660" rx="70" ry="14" fill="' + p.ink + '" fill-opacity=".11"/>'
    + '<path d="M120 36 C106 50 94 70 90 94 L74 310 C68 350 62 400 74 460 L96 640 L144 640 L166 460 C178 400 172 350 166 310 L150 94 C146 70 134 50 120 36Z" fill="url(#fillSoft)" stroke="' + p.ink + '" stroke-width="2.1" stroke-linejoin="round"/>'
    + '<path d="M98 36 C110 22 130 22 142 36" stroke="' + p.ink + '" stroke-width="2" stroke-linecap="round"/>'
    + '<path d="M90 94 L150 94" stroke="' + p.ink + '" stroke-width="1.5" stroke-opacity=".65"/>'
    + '<path d="M104 130 C120 118 136 118 152 130" fill="' + p.deep + '" fill-opacity=".18" stroke="none"/>'
    + '<path d="M120 94 V270" stroke="' + p.deep + '" stroke-width="1.3" stroke-opacity=".45" stroke-dasharray="4 6"/>'
    + '<circle cx="120" cy="136" r="3.2" fill="' + p.deep + '"/><circle cx="120" cy="168" r="3.2" fill="' + p.deep + '"/><circle cx="120" cy="200" r="3.2" fill="' + p.deep + '"/>'
    + '<path d="M74 310 C100 338 140 338 166 310" stroke="' + p.mid + '" stroke-width="1.6" fill="none"/>'
    + '<path d="M86 420 C120 450 154 450 174 420" fill="' + p.deep + '" fill-opacity=".12" stroke="none"/>'
    + '<text x="72" y="688" fill="' + p.ink + '" fill-opacity=".42" font-family="Georgia,serif" font-size="13">01 · MIDI DRESS</text>'
    + '</g>'

    /* FRONT — blazer set (largest, strongest shadow) */
    + '<g transform="translate(590,120) scale(1.08)" filter="url(#softShadow)">'
    + '<ellipse cx="100" cy="690" rx="92" ry="18" fill="' + p.ink + '" fill-opacity=".16"/>'
    + '<path d="M62 318 L48 590 L98 590 L100 430 L102 590 L152 590 L138 318Z" fill="url(#fillSoft)" stroke="' + p.ink + '" stroke-width="2.1" stroke-linejoin="round"/>'
    + '<path d="M100 318 V430" stroke="' + p.ink + '" stroke-width="1.3" stroke-opacity=".45"/>'
    + '<path d="M58 430 C100 456 142 456 142 430" fill="' + p.deep + '" fill-opacity=".1" stroke="none"/>'
    + '<path d="M70 78 L26 132 L54 146 L54 318 L146 318 L146 146 L174 132 L130 78 C116 88 100 94 100 94 C100 94 84 88 70 78Z" fill="url(#fillMid)" stroke="' + p.ink + '" stroke-width="2.2" stroke-linejoin="round"/>'
    + '<path d="M70 78 C84 62 116 62 130 78 L114 98 C106 90 100 88 100 88 C100 88 94 90 86 98Z" fill="' + p.deep + '" fill-opacity=".42" stroke="' + p.ink + '" stroke-width="1.8"/>'
    + '<path d="M100 94 V230" stroke="' + p.ink + '" stroke-width="1.4" stroke-opacity=".5"/>'
    + '<path d="M54 200 C78 170 122 170 146 200" fill="' + p.soft + '" fill-opacity=".22" stroke="none"/>'
    + '<path d="M34 210 H54 M146 210 H166" stroke="' + p.ink + '" stroke-width="1.2" stroke-opacity=".35"/>'
    + '<circle cx="100" cy="176" r="2.6" fill="' + p.wash + '" stroke="' + p.ink + '" stroke-width="1"/>'
    + '<circle cx="100" cy="206" r="2.6" fill="' + p.wash + '" stroke="' + p.ink + '" stroke-width="1"/>'
    + '<text x="48" y="628" fill="' + p.ink + '" fill-opacity=".5" font-family="Georgia,serif" font-size="14">02 · BLAZER SET</text>'
    + '</g>'

    /* floating swatches / depth markers */
    + '<g transform="translate(1410,70)">'
    + '<circle cx="40" cy="40" r="34" fill="' + p.soft + '" fill-opacity=".9" stroke="' + p.ink + '" stroke-opacity=".15"/>'
    + '<circle cx="40" cy="40" r="22" fill="' + p.mid + '"/>'
    + '<circle cx="40" cy="40" r="10" fill="' + p.deep + '"/>'
    + '<circle cx="92" cy="78" r="14" fill="' + p.deep + '" fill-opacity=".55"/>'
    + '<circle cx="8" cy="86" r="10" fill="' + p.soft + '" stroke="' + p.ink + '" stroke-opacity=".2"/>'
    + '</g>'

    + '<g fill="' + p.ink + '" fill-opacity=".3" font-family="Georgia,serif" font-size="12">'
    + '<text x="88" y="856">volume · shadow · silhouette · drape</text>'
    + '<text x="1240" y="856">atelier sketch · ' + (themeId || 'theme-sage').replace('theme-','') + '</text>'
    + '</g>'
    + '<rect width="1600" height="900" fill="url(#vignette)"/>'
    + '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function syncHeroTheme(themeId, instant) {
  var img = document.querySelector('.hero-bg-img');
  if (!img) return;
  var next = heroSketchDataUri(themeId);
  if (img.getAttribute('src') === next) return;
  var apply = function () {
    img.setAttribute('src', next);
    img.removeAttribute('onerror');
    img.classList.remove('is-swapping');
    var media = img.closest('.hero-media');
    if (media) media.classList.remove('is-fallback');
  };
  if (instant || !img.getAttribute('src')) {
    apply();
    return;
  }
  img.classList.add('is-swapping');
  window.clearTimeout(window.__heroSwapTimer);
  window.__heroSwapTimer = window.setTimeout(apply, 180);
}

function applyTheme(id) {
  var el = document.documentElement;
  for (var i = 0; i < THEME_CLASSES.length; i++) { el.classList.remove(THEME_CLASSES[i]); }
  el.classList.add(id);
  try { localStorage.setItem('timeless_theme', id); } catch (e) {}
  var sw = document.querySelectorAll('.theme-swatch');
  for (var j = 0; j < sw.length; j++) {
    sw[j].classList.toggle('active', sw[j].getAttribute('data-theme') === id);
  }
  syncHeroTheme(id);
}

function initTheme() {
  var saved = null;
  try { saved = localStorage.getItem('timeless_theme'); } catch (e) {}
  applyTheme(saved || 'theme-sage');
}

function updateCartBadge() {
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('timeless_cart') || '[]'); } catch (e) { cart = []; }
  var count = 0;
  for (var i = 0; i < cart.length; i++) { count += (cart[i].qty || 0); }
  var badges = document.querySelectorAll('.cart-badge');
  for (var j = 0; j < badges.length; j++) {
    badges[j].textContent = count;
    badges[j].setAttribute('data-count', count);
  }
}

function initHamburger() {
  var btn = document.querySelector('.hamburger');
  var drawer = document.querySelector('.nav-drawer');
  if (!btn || !drawer) return;
  btn.addEventListener('click', function () { drawer.classList.toggle('open'); });
}

function initThemeSwitcher() {
  var fab = document.querySelector('.theme-fab');
  var panel = document.querySelector('.theme-panel');
  if (!fab || !panel) return;
  if (!fab.querySelector('svg')) fab.innerHTML = themeFabIconHTML();
  // build swatches once
  if (!panel.querySelector('.theme-swatch')) {
    var title = document.createElement('div');
    title.className = 'tp-title';
    title.textContent = 'Giao diện';
    panel.appendChild(title);
    for (var i = 0; i < THEMES.length; i++) {
      (function (t) {
        var sw = document.createElement('button');
        sw.className = 'theme-swatch';
        sw.type = 'button';
        sw.setAttribute('data-theme', t.id);
        sw.innerHTML = '<span class="swatch-dot" style="background:' + t.dot + '"></span><span class="swatch-label">' + t.label + '</span>';
        sw.addEventListener('click', function () { applyTheme(t.id); });
        panel.appendChild(sw);
      })(THEMES[i]);
    }
  }
  fab.addEventListener('click', function (e) {
    e.stopPropagation();
    panel.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!panel.contains(e.target) && !fab.contains(e.target)) { panel.classList.remove('open'); }
  });
}

/** Icon SVG cho nút đổi theme (thay emoji). */
function themeFabIconHTML() {
  return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M12 3a9 9 0 0 0 0 18c.7 0 1.3-.4 1.5-1 .3-.8-.2-1.6-1-1.9a3 3 0 0 1 0-5.6c.8-.3 1.3-1.1 1-1.9C13.3 9.4 12.7 9 12 9"/>'
    + '<circle cx="7.5" cy="10" r="1" fill="currentColor" stroke="none"/>'
    + '<circle cx="9.5" cy="6.8" r="1" fill="currentColor" stroke="none"/>'
    + '<circle cx="14.5" cy="6.8" r="1" fill="currentColor" stroke="none"/>'
    + '<circle cx="16.5" cy="10" r="1" fill="currentColor" stroke="none"/>'
    + '</svg>';
}

function showToast(msg) {
  var t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__timelessToast);
  window.__timelessToast = setTimeout(function () { t.classList.remove('show'); }, 2200);
}

function getCategorySVGSafe(cat) {
  if (typeof getCategorySVG === 'function') { return getCategorySVG(cat); }
  return '';
}

function getProductSVGSafe(p, col) {
  if (typeof getProductSVG === 'function') {
    return getProductSVG(p, col || (p.colorHex && p.colorHex[0]) || '#BFCFBB');
  }
  return getCategorySVGSafe(p && p.category);
}

/** Placeholder SVG khi không có hình / hình lỗi */
function timelessPlaceholderSVG(label) {
  var t = (label || 'TIMELESS').toString().slice(0, 18);
  return '<svg class="img-ph-svg" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<rect width="200" height="260" fill="none"/>'
    + '<rect x="40" y="70" width="120" height="120" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/>'
    + '<path d="M70 110 L90 135 L115 100 L140 145" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/>'
    + '<circle cx="80" cy="95" r="8" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/>'
    + '<text x="100" y="220" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="13" font-weight="600" letter-spacing="3" fill="currentColor" opacity=".45">' + t + '</text>'
    + '</svg>';
}

/**
 * Fallback khi ảnh lỗi: ẩn img ngay (không flash icon lỗi),
 * preload lần lượt data-fallbacks / data-fallback-src, cuối cùng hiện SVG.
 * Dùng: onerror="imgError(this)"
 */
function imgError(img) {
  if (!img || img.dataset.fallback === '1') return;
  img.dataset.fallback = '1';
  img.style.display = 'none';
  img.classList.add('img-failed');

  var host = img.closest('.card-img, .ci-img, .pd-main-img, .pd-thumb, .gift-img, .cat-tile, .collection-img, .season-tile, .lookbook-media, .hero-media');
  if (host) host.classList.add('is-fallback');
  else if (img.parentElement) img.parentElement.classList.add('is-fallback');

  var queue = [];
  try {
    var raw = img.getAttribute('data-fallbacks');
    if (raw) queue = JSON.parse(raw);
  } catch (e) { queue = []; }
  var single = img.getAttribute('data-fallback-src');
  if (single) queue.unshift(single);
  img.removeAttribute('data-fallback-src');
  img.setAttribute('data-fallbacks', '[]');

  var seen = {};
  seen[img.getAttribute('src') || ''] = 1;
  seen[img.currentSrc || ''] = 1;

  function finishVisual() {
    if (!host) return;
    var hasVisual = host.querySelector('svg:not(.img-ph-svg)') || host.querySelector('.card-img-inner svg') || host.querySelector('[data-svglayer]');
    if (!hasVisual && !host.querySelector('.img-ph')) {
      var ph = document.createElement('div');
      ph.className = 'img-ph';
      ph.innerHTML = timelessPlaceholderSVG('TIMELESS');
      host.appendChild(ph);
    }
  }

  function tryNext() {
    while (queue.length) {
      var next = queue.shift();
      if (!next || seen[next]) continue;
      seen[next] = 1;
      var probe = new Image();
      probe.onload = function () {
        img.dataset.fallback = '';
        img.classList.remove('img-failed');
        img.style.display = '';
        if (host) host.classList.remove('is-fallback');
        img.setAttribute('data-fallbacks', JSON.stringify(queue));
        img.src = next;
      };
      probe.onerror = function () { tryNext(); };
      probe.src = next;
      return;
    }
    finishVisual();
  }

  tryNext();
}
window.imgError = imgError;

/** Link chi tiết — dùng hash vì `serve` cắt query (?id=). */
function productDetailHref(id) {
  return 'chi-tiet.html#' + id;
}

/** Đọc id sản phẩm từ ?id= / #12 / sessionStorage (fallback khi server cắt query). */
function resolveProductId() {
  var q = new URLSearchParams(location.search).get('id');
  if (q && /^\d+$/.test(q)) return parseInt(q, 10);
  var h = (location.hash || '').replace(/^#/, '');
  if (h.indexOf('id=') === 0) h = h.slice(3);
  if (/^\d+$/.test(h)) return parseInt(h, 10);
  try {
    var s = sessionStorage.getItem('timeless_pid');
    if (s && /^\d+$/.test(s)) return parseInt(s, 10);
  } catch (e) {}
  return NaN;
}

function rememberProductId(id) {
  try { sessionStorage.setItem('timeless_pid', String(id)); } catch (e) {}
}

// Shared product card renderer — chỉ dùng icon SVG (không ảnh thật).
function renderCard(p) {
  var fp = p.discount > 0 ? Math.round(p.price * (1 - p.discount / 100)) : p.price;
  var fmt = function (n) { return n.toLocaleString('vi-VN') + 'đ'; };
  var col = (p.colorHex && p.colorHex[0]) || '#BFCFBB';
  var svg = getProductSVGSafe(p, col);
  var gl = p.gender === 'nam' ? 'Nam' : p.gender === 'nu' ? 'Nữ' : 'Unisex';
  var gc = p.gender === 'nam' ? 'tg-nam' : p.gender === 'nu' ? 'tg-nu' : 'tg-unisex';
  var al = p.ageGroup === 'teen' ? 'Teen' : p.ageGroup === 'classic' ? 'Classic' : '';
  var pr = p.discount > 0 ? '<span class="c-sale">' + fmt(fp) + '</span> <span class="c-orig">' + fmt(p.price) + '</span>' : fmt(fp);
  var ovp = p.discount > 0 ? '<span class="ov-sale">' + fmt(fp) + '</span>' : fmt(fp);
  return '<a class="product-card" href="' + productDetailHref(p.id) + '" data-pid="' + p.id + '">'
    + '<div class="card-img is-fallback" style="background:' + (p.gradient || 'var(--bg2)') + ';">'
    + '<div class="card-img-inner">' + svg + '</div>'
    + '<div class="card-overlay"><span class="ov-cta">Xem chi tiết</span><div class="ov-price">' + ovp + '</div></div>'
    + (p.soldOut ? '<span class="badge badge-sold">Cháy hàng</span>' : '')
    + (p.comingSoon ? '<span class="badge badge-soon">Sắp về</span>' : '')
    + (!p.soldOut && !p.comingSoon && p.isNew ? '<span class="badge badge-new">Mới</span>' : '')
    + (p.discount > 0 && !p.soldOut ? '<span class="badge badge-sale">-' + p.discount + '%</span>' : '')
    + '</div>'
    + '<div class="card-body">'
    + '<div class="card-meta"><span class="tg ' + gc + '">' + gl + '</span>' + (al ? '<span class="tg tg-' + (p.ageGroup === 'teen' ? 'teen' : 'classic') + '">' + al + '</span>' : '') + '</div>'
    + '<div class="c-name">' + p.name + '</div>'
    + '<div class="c-price">' + pr + '</div>'
    + '</div></a>';
}

function setProductGradients() {
  if (typeof products === 'undefined') return;
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    if (p.gradient) continue;
    if (!p.colorHex || !p.colorHex.length) continue;
    var hex = (p.colorHex[0] || '#cccccc').replace('#', '');
    if (hex.length === 3) { hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]; }
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    var lr = Math.round(r + (255 - r) * 0.5);
    var lg = Math.round(g + (255 - g) * 0.5);
    var lb = Math.round(b + (255 - b) * 0.5);
    var lighter = '#' + [lr, lg, lb].map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    p.gradient = 'linear-gradient(135deg,' + lighter + ',' + p.colorHex[0] + ')';
  }
}

function loadMascot() {
  if (window.__timelessMascot || document.querySelector('script[data-tess]')) return;
  var s = document.createElement('script');
  s.src = 'mascot.js';
  s.setAttribute('data-tess', '1');
  document.body.appendChild(s);
}

/* Hero sketch sớm — DOM phần đầu trang đã có khi script chạy cuối body */
(function () {
  try {
    var t = localStorage.getItem('timeless_theme') || 'theme-sage';
    syncHeroTheme(t, true);
  } catch (e) { syncHeroTheme('theme-sage', true); }
})();

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  setProductGradients();
  updateCartBadge();
  initHamburger();
  initThemeSwitcher();
  loadMascot();
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-pid], a[href*="chi-tiet"]');
    if (!a) return;
    var pid = a.getAttribute('data-pid');
    if (!pid) {
      var m = (a.getAttribute('href') || '').match(/[#?&](?:id=)?(\d+)/);
      if (m) pid = m[1];
    }
    if (pid) rememberProductId(pid);
  }, true);
});
