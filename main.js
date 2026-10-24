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
    if (!panel.contains(e.target) && e.target !== fab) { panel.classList.remove('open'); }
  });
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

// Shared product card renderer (used on all pages).
// Real photo (p.image) sits over an SVG fallback layer; on error the photo
// hides and the on-brand SVG + gradient shows.
function renderCard(p) {
  var fp = p.discount > 0 ? Math.round(p.price * (1 - p.discount / 100)) : p.price;
  var fmt = function (n) { return n.toLocaleString('vi-VN') + 'đ'; };
  var svg = getCategorySVGSafe(p.category);
  var imgHtml = p.image
    ? '<img class="card-photo" src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.style.display=\'none\'">'
    : '';
  var gl = p.gender === 'nam' ? 'Nam' : p.gender === 'nu' ? 'Nữ' : 'Unisex';
  var gc = p.gender === 'nam' ? 'tg-nam' : p.gender === 'nu' ? 'tg-nu' : 'tg-unisex';
  var al = p.ageGroup === 'teen' ? 'Teen' : p.ageGroup === 'classic' ? 'Classic' : '';
  var pr = p.discount > 0 ? '<span class="c-sale">' + fmt(fp) + '</span> <span class="c-orig">' + fmt(p.price) + '</span>' : fmt(fp);
  var ovp = p.discount > 0 ? '<span class="ov-sale">' + fmt(fp) + '</span>' : fmt(fp);
  return '<a class="product-card" href="chi-tiet.html?id=' + p.id + '">'
    + '<div class="card-img" style="background:' + (p.gradient || '#f0f0f0') + ';">'
    + '<div class="card-img-inner">' + svg + imgHtml + '</div>'
    + '<div class="card-overlay"><div class="ov-name">' + p.name + '</div><div class="ov-price">' + ovp + '</div></div>'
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
});
