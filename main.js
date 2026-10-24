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

function applyTheme(id) {
  var el = document.documentElement;
  for (var i = 0; i < THEME_CLASSES.length; i++) { el.classList.remove(THEME_CLASSES[i]); }
  el.classList.add(id);
  try { localStorage.setItem('timeless_theme', id); } catch (e) {}
  var sw = document.querySelectorAll('.theme-swatch');
  for (var j = 0; j < sw.length; j++) {
    sw[j].classList.toggle('active', sw[j].getAttribute('data-theme') === id);
  }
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
    + '<text x="100" y="220" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="currentColor" opacity=".45">' + t + '</text>'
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

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  setProductGradients();
  updateCartBadge();
  initHamburger();
  initThemeSwitcher();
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
