/* TIMELESS — Mila, mascot chăm sóc khách (demo) */
(function () {
  if (window.__timelessMascot) return;
  window.__timelessMascot = true;

  var NAME = 'Mila';
  var LETTER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
  var LETTER_RANK = { XXS: 0, XS: 1, S: 2, M: 3, L: 4, XL: 5, XXL: 6 };

  var MENUS = [
    { id: 'fit', label: 'Chọn size theo dáng', icon: '📐' },
    { id: 'stock', label: 'Kiểm tra còn hàng', icon: '📦' },
    { id: 'style', label: 'Gợi ý outfit', icon: '✨' },
    { id: 'order', label: 'Tra cứu đơn hàng', icon: '🧾' },
    { id: 'ship', label: 'Giao hàng & đổi trả', icon: '🚚' },
    { id: 'promo', label: 'Mã giảm & quà', icon: '🎁' },
    { id: 'care', label: 'Bảo quản đồ', icon: '🧼' },
    { id: 'faq', label: 'Câu hỏi thường gặp', icon: '💬' }
  ];

  var FAQ = [
    { q: 'Ship bao lâu?', a: 'Nội thành 1–2 ngày, tỉnh thành 2–5 ngày làm việc. Đơn từ 500.000đ được miễn phí ship.' },
    { q: 'Đổi trả thế nào?', a: 'Đổi trả trong 7 ngày kể từ khi nhận hàng. SP còn tem, chưa giặt, chưa qua sử dụng. Lỗi NSX hoàn 100%.' },
    { q: 'Thanh toán ra sao?', a: 'Bạn có thể COD, chuyển khoản demo hoặc ví điện tử demo ngay trên trang thanh toán.' },
    { q: 'Có cửa hàng không?', a: 'TIMELESS đang bán online (demo). Mila hỗ trợ tư vấn size & đơn ngay tại đây.' },
    { q: 'Giặt đồ thế nào?', a: 'Ưu tiên giặt tay / máy chế độ nhẹ, nước lạnh, lộn trái, không tẩy mạnh. Phơi nơi thoáng, tránh nắng gắt.' }
  ];

  var STYLE_MOODS = [
    { id: 'office', label: 'Đi làm / tối giản', tags: ['classic'], cats: ['ao', 'quan', 'vay', 'giay'] },
    { id: 'weekend', label: 'Cuối tuần thoải mái', tags: ['teen', 'moi'], cats: ['ao', 'quan', 'giay', 'tui'] },
    { id: 'date', label: 'Hẹn hò / tiệc nhẹ', tags: ['noibat'], cats: ['vay', 'ao', 'giay', 'phukien'] },
    { id: 'travel', label: 'Du lịch / resort', tags: ['khuyenmai'], cats: ['ao', 'quan', 'vay', 'mu'] }
  ];

  function milaSvg(size) {
    size = size || 44;
    return '<svg class="mila-face" viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">'
      + '<ellipse cx="32" cy="38" rx="19" ry="20" fill="currentColor" opacity=".95"/>'
      + '<path d="M18 28c2-10 10-16 14-16s12 6 14 16" fill="currentColor"/>'
      + '<circle cx="24.5" cy="36" r="2.1" fill="#1a1a1a"/>'
      + '<circle cx="39.5" cy="36" r="2.1" fill="#1a1a1a"/>'
      + '<path d="M27 43c2.4 2.6 7.6 2.6 10 0" fill="none" stroke="#1a1a1a" stroke-width="1.7" stroke-linecap="round"/>'
      + '<circle cx="21" cy="40" r="2.3" fill="#E8A0B8" opacity=".75"/>'
      + '<circle cx="43" cy="40" r="2.3" fill="#E8A0B8" opacity=".75"/>'
      + '<path d="M30 12c1.5 3 1 6-1 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".5"/>'
      + '<circle cx="46" cy="22" r="3.2" fill="#fff" opacity=".35"/>'
      + '</svg>';
  }

  function getList() {
    if (typeof products !== 'undefined' && products && products.length) return products;
    if (window.TIMELESS_DATA && TIMELESS_DATA.products) return TIMELESS_DATA.products;
    return [];
  }

  function coupons() { return (window.TIMELESS_DATA && TIMELESS_DATA.coupons) || []; }
  function gifts() { return (window.TIMELESS_DATA && TIMELESS_DATA.gifts) || []; }

  function fmt(n) { return n.toLocaleString('vi-VN') + 'đ'; }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getOrders() {
    try { return JSON.parse(localStorage.getItem('timeless_orders') || '[]'); } catch (e) { return []; }
  }

  function suggestLetterSize(gender, heightCm, weightKg) {
    var h = heightCm / 100;
    var bmi = weightKg / (h * h);
    var base;
    if (gender === 'nam') {
      if (heightCm < 165 || weightKg < 55) base = 'S';
      else if (heightCm < 172 || weightKg < 65) base = 'M';
      else if (heightCm < 180 || weightKg < 78) base = 'L';
      else if (heightCm < 188 || weightKg < 90) base = 'XL';
      else base = 'XXL';
    } else {
      if (heightCm < 155 || weightKg < 45) base = 'XS';
      else if (heightCm < 162 || weightKg < 52) base = 'S';
      else if (heightCm < 168 || weightKg < 58) base = 'M';
      else if (heightCm < 175 || weightKg < 68) base = 'L';
      else base = 'XL';
    }
    if (bmi < 18.5 && LETTER_RANK[base] > 0) base = LETTER[LETTER_RANK[base] - 1];
    else if (bmi >= 25 && LETTER_RANK[base] < LETTER.length - 1) base = LETTER[LETTER_RANK[base] + 1];
    return { size: base, bmi: Math.round(bmi * 10) / 10 };
  }

  function suggestWaist(gender, weightKg, heightCm) {
    var w = gender === 'nam'
      ? Math.round(weightKg * 0.38 + heightCm * 0.08)
      : Math.round(weightKg * 0.36 + heightCm * 0.07);
    return String(Math.max(28, Math.min(34, w)));
  }

  function suggestShoe(gender, heightCm) {
    if (gender === 'nam') {
      if (heightCm < 165) return '39–40';
      if (heightCm < 175) return '41–42';
      return '42–43';
    }
    if (heightCm < 155) return '35–36';
    if (heightCm < 165) return '37–38';
    return '38–39';
  }

  function stockFor(p) {
    if (!p) return { status: 'missing', label: 'Không tìm thấy sản phẩm' };
    if (p.soldOut) return { status: 'sold', label: 'Đã cháy hàng — mọi size tạm hết' };
    if (p.comingSoon) return { status: 'soon', label: 'Sắp về — mở pre-order sớm' };
    var low = [];
    var ok = [];
    (p.sizes || []).forEach(function (sz, i) {
      if (((p.id * 7 + i * 3) % 5) === 0) low.push(sz);
      else ok.push(sz);
    });
    return { status: 'ok', label: 'Còn hàng', ok: ok, low: low, all: (p.sizes || []).slice() };
  }

  function findProducts(q) {
    q = (q || '').toLowerCase().trim();
    if (!q) return [];
    return getList().filter(function (p) {
      return (p.name || '').toLowerCase().indexOf(q) >= 0
        || (p.category || '').toLowerCase().indexOf(q) >= 0
        || (p.tags || []).join(' ').toLowerCase().indexOf(q) >= 0;
    }).slice(0, 6);
  }

  function recommendProducts(gender, letterSize, limit) {
    limit = limit || 4;
    var list = getList().filter(function (p) {
      if (p.soldOut || p.comingSoon) return false;
      if (gender === 'nam' && p.gender === 'nu') return false;
      if (gender === 'nu' && p.gender === 'nam') return false;
      if (['ao', 'quan', 'vay'].indexOf(p.category) < 0) return false;
      var sizes = p.sizes || [];
      if (!sizes.length) return false;
      if (/^\d+$/.test(sizes[0])) return true;
      return sizes.some(function (s) {
        if (s === letterSize) return true;
        var r = LETTER_RANK[s];
        var t = LETTER_RANK[letterSize];
        return r != null && t != null && Math.abs(r - t) <= 1;
      });
    });
    list.sort(function (a, b) {
      var sa = (a.tags && a.tags.indexOf('noibat') >= 0) ? 1 : 0;
      var sb = (b.tags && b.tags.indexOf('noibat') >= 0) ? 1 : 0;
      return sb - sa;
    });
    return list.slice(0, limit);
  }

  function stylePicks(moodId, gender) {
    var mood = STYLE_MOODS.find(function (m) { return m.id === moodId; }) || STYLE_MOODS[0];
    var list = getList().filter(function (p) {
      if (p.soldOut || p.comingSoon) return false;
      if (gender === 'nam' && p.gender === 'nu') return false;
      if (gender === 'nu' && p.gender === 'nam') return false;
      if (mood.cats.indexOf(p.category) < 0) return false;
      return true;
    });
    list.sort(function (a, b) {
      function score(p) {
        var s = 0;
        (mood.tags || []).forEach(function (t) {
          if (p.tags && p.tags.indexOf(t) >= 0) s += 2;
          if (p.ageGroup === t) s += 1;
        });
        if (p.isNew) s += 1;
        return s;
      }
      return score(b) - score(a);
    });
    return { mood: mood, items: list.slice(0, 4) };
  }

  function currentProduct() {
    if (typeof resolveProductId === 'function') {
      var id = resolveProductId();
      if (!isNaN(id)) return getList().find(function (p) { return p.id === id; }) || null;
    }
    return null;
  }

  function productHref(p) {
    return typeof productDetailHref === 'function' ? productDetailHref(p.id) : ('chi-tiet.html#' + p.id);
  }

  function productLink(p) {
    var price = p.discount > 0 ? Math.round(p.price * (1 - p.discount / 100)) : p.price;
    return '<a class="mila-prod" href="' + productHref(p) + '" data-pid="' + p.id + '">'
      + '<span class="mila-prod-name">' + escapeHtml(p.name) + '</span>'
      + '<span class="mila-prod-meta">' + escapeHtml((p.sizes || []).slice(0, 5).join(' · ')) + ' · ' + fmt(price) + '</span>'
      + '</a>';
  }

  function bot(html) {
    return '<div class="mila-msg mila-bot">' + html + '</div>';
  }

  function statusLabel(order) {
    if (order.paymentMethod === 'cod') return 'Đang chuẩn bị giao · COD';
    if (order.paymentMethod === 'bank') return 'Đã ghi nhận · chờ đối chiếu CK (demo)';
    return 'Đã thanh toán (demo) · đang đóng gói';
  }

  var state = { open: false, mode: 'home' };

  function ensureUi() {
    if (document.getElementById('mila-root')) return;
    var root = document.createElement('div');
    root.id = 'mila-root';
    root.innerHTML =
      '<button type="button" class="mila-fab" id="milaFab" aria-label="Mở ' + NAME + ' — chăm sóc khách TIMELESS">'
      + milaSvg(34)
      + '<span class="mila-fab-label">' + NAME + '</span>'
      + '<span class="mila-fab-dot" aria-hidden="true"></span>'
      + '</button>'
      + '<div class="mila-panel" id="milaPanel" hidden>'
      + '<div class="mila-head">'
      + '<div class="mila-avatar">' + milaSvg(40) + '</div>'
      + '<div class="mila-head-text">'
      + '<strong>' + NAME + '</strong>'
      + '<span>Stylist chăm sóc khách · TIMELESS</span>'
      + '</div>'
      + '<button type="button" class="mila-close" id="milaClose" aria-label="Đóng">×</button>'
      + '</div>'
      + '<div class="mila-body" id="milaBody"></div>'
      + '<form class="mila-chatbar" id="milaChatForm">'
      + '<input type="text" id="milaChatInput" placeholder="Hỏi ' + NAME + ' bất cứ điều gì…" autocomplete="off">'
      + '<button type="submit" aria-label="Gửi">➤</button>'
      + '</form>'
      + '</div>';
    document.body.appendChild(root);

    document.getElementById('milaFab').addEventListener('click', function () {
      state.open = !state.open;
      syncOpen();
      if (state.open) renderBody();
    });
    document.getElementById('milaClose').addEventListener('click', function () {
      state.open = false;
      syncOpen();
    });
    document.getElementById('milaChatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('milaChatInput');
      var q = (input.value || '').trim();
      if (!q) return;
      input.value = '';
      handleChat(q);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open) {
        state.open = false;
        syncOpen();
      }
    });
  }

  function syncOpen() {
    var panel = document.getElementById('milaPanel');
    var fab = document.getElementById('milaFab');
    if (!panel || !fab) return;
    panel.hidden = !state.open;
    fab.classList.toggle('open', state.open);
    fab.setAttribute('aria-expanded', state.open ? 'true' : 'false');
  }

  function menuGrid() {
    return '<div class="mila-menu">'
      + MENUS.map(function (m) {
        return '<button type="button" class="mila-menu-item" data-act="' + m.id + '">'
          + '<span class="mila-menu-ico">' + m.icon + '</span>'
          + '<span>' + m.label + '</span></button>';
      }).join('')
      + '</div>';
  }

  function backBtn() {
    return '<button type="button" class="mila-back" data-act="home">← Menu của ' + NAME + '</button>';
  }

  function renderHome() {
    var hour = new Date().getHours();
    var hello = hour < 11 ? 'Chào buổi sáng' : hour < 18 ? 'Xin chào' : 'Chào buổi tối';
    var cur = currentProduct();
    return bot(
      '<p class="mila-hi">' + hello + ', mình là <b>' + NAME + '</b> 🌿</p>'
      + '<p>Stylist chăm sóc khách của TIMELESS. Mình giúp chọn size, check hàng, gợi ý outfit, tra đơn, mã giảm…</p>'
      + (cur ? '<p class="mila-note">Bạn đang xem <b>' + escapeHtml(cur.name) + '</b> — hỏi mình về size món này cũng được.</p>' : '')
    ) + menuGrid();
  }

  function renderFit() {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem('timeless_fit') || '{}'); } catch (e) { saved = {}; }
    return bot('<p>Cho ' + NAME + ' chiều cao & cân nặng — mình gợi ý size áo/quần/giày và món còn hàng nhé.</p>')
      + '<form class="mila-form" id="milaFitForm">'
      + '<label class="mila-field"><span>Bạn mặc đồ</span><select name="gender">'
      + '<option value="nu"' + (saved.gender === 'nu' ? ' selected' : '') + '>Nữ</option>'
      + '<option value="nam"' + (saved.gender === 'nam' ? ' selected' : '') + '>Nam</option>'
      + '</select></label>'
      + '<div class="mila-row">'
      + '<label class="mila-field"><span>Chiều cao (cm)</span><input name="height" type="number" min="140" max="210" required placeholder="160" value="' + (saved.height || '') + '"></label>'
      + '<label class="mila-field"><span>Cân nặng (kg)</span><input name="weight" type="number" min="35" max="150" required placeholder="50" value="' + (saved.weight || '') + '"></label>'
      + '</div>'
      + '<button type="submit" class="mila-submit">' + NAME + ' gợi ý ngay</button>'
      + '</form>'
      + '<div id="milaFitResult"></div>'
      + backBtn();
  }

  function renderStock() {
    var cur = currentProduct();
    return bot('<p>Bạn muốn biết size nào còn không? Gõ tên món, hoặc kiểm tra luôn sản phẩm đang xem.</p>')
      + '<form class="mila-form" id="milaStockForm">'
      + '<label class="mila-field"><span>Tìm sản phẩm</span>'
      + '<input name="q" type="search" placeholder="linen, váy, sneaker…" autocomplete="off"></label>'
      + (cur ? '<button type="button" class="mila-submit alt" id="milaCheckCurrent">Kiểm tra: ' + escapeHtml(cur.name.slice(0, 28)) + (cur.name.length > 28 ? '…' : '') + '</button>' : '')
      + '<button type="submit" class="mila-submit">Tìm &amp; kiểm tra</button>'
      + '</form>'
      + '<div id="milaStockResult"></div>'
      + backBtn();
  }

  function renderStyle() {
    return bot('<p>Hôm nay bạn muốn mặc kiểu gì? ' + NAME + ' chọn vài món đang còn hàng cho mood đó.</p>')
      + '<div class="mila-chips">'
      + STYLE_MOODS.map(function (m) {
        return '<button type="button" class="mila-chip" data-mood="' + m.id + '">' + m.label + '</button>';
      }).join('')
      + '</div>'
      + '<form class="mila-form" id="milaStyleGender" style="margin-top:8px">'
      + '<label class="mila-field"><span>Gợi ý cho</span><select name="gender" id="milaStyleG">'
      + '<option value="nu">Nữ</option><option value="nam">Nam</option></select></label>'
      + '</form>'
      + '<div id="milaStyleResult"></div>'
      + backBtn();
  }

  function renderOrder() {
    var orders = getOrders();
    var html = bot('<p>Nhập mã đơn (vd. TL26…) hoặc xem đơn gần nhất trên trình duyệt này.</p>')
      + '<form class="mila-form" id="milaOrderForm">'
      + '<label class="mila-field"><span>Mã đơn hàng</span>'
      + '<input name="oid" type="text" placeholder="TL261219…" autocomplete="off"></label>'
      + '<button type="submit" class="mila-submit">Tra cứu</button>'
      + (orders[0] ? '<button type="button" class="mila-submit alt" id="milaLastOrder">Đơn gần nhất: ' + escapeHtml(orders[0].id) + '</button>' : '')
      + '</form>'
      + '<div id="milaOrderResult"></div>';
    if (!orders.length) {
      html += bot('<p class="mila-note">Chưa có đơn demo nào. Đặt thử ở giỏ hàng → thanh toán để ' + NAME + ' theo dõi giúp bạn.</p>');
    }
    return html + backBtn();
  }

  function renderShip() {
    return bot(
      '<p class="mila-result-title">Giao hàng</p>'
      + '<ul class="mila-bullets">'
      + '<li>Miễn phí ship đơn từ <b>500.000đ</b></li>'
      + '<li>Đơn dưới 500K: phí <b>30.000đ</b></li>'
      + '<li>Nội thành ~1–2 ngày · Tỉnh thành ~2–5 ngày</li>'
      + '</ul>'
      + '<p class="mila-result-title" style="margin-top:14px">Đổi trả</p>'
      + '<ul class="mila-bullets">'
      + '<li>Trong <b>7 ngày</b> sau khi nhận</li>'
      + '<li>Còn tem, chưa giặt, chưa dùng</li>'
      + '<li>Lỗi nhà sản xuất → hoàn 100%</li>'
      + '</ul>'
      + '<p class="mila-note">Đây là chính sách demo trên hệ thống TIMELESS.</p>'
    ) + backBtn();
  }

  function renderPromo() {
    var list = coupons();
    var giftList = gifts();
    var html = bot('<p>' + NAME + ' gửi bạn ưu đãi đang chạy và mốc quà tặng kèm đơn:</p>');
    html += '<div class="mila-promo-list">'
      + list.map(function (c) {
        return '<button type="button" class="mila-promo" data-code="' + escapeHtml(c.code) + '">'
          + '<strong>' + escapeHtml(c.code) + '</strong>'
          + '<span>' + escapeHtml(c.label) + ' · ' + escapeHtml(c.cond) + '</span>'
          + '</button>';
      }).join('')
      + '</div>';
    html += bot('<p class="mila-result-title">Quà tặng</p><ul class="mila-bullets">'
      + giftList.map(function (g) {
        return '<li><b>' + escapeHtml(g.name) + '</b> — ' + escapeHtml(g.cond) + '</li>';
      }).join('')
      + '</ul><p class="mila-note">Bấm mã để sao chép · dùng ở giỏ hàng / thanh toán.</p>');
    return html + backBtn();
  }

  function renderCare() {
    return bot(
      '<p class="mila-result-title">Bảo quản cùng ' + NAME + '</p>'
      + '<ul class="mila-bullets">'
      + '<li><b>Linen / cotton:</b> giặt nhẹ, nước lạnh, phơi bóng mát</li>'
      + '<li><b>Len / nỉ:</b> giặt tay, không vắt mạnh, xếp phẳng</li>'
      + '<li><b>Denim:</b> giặt ít, lộn trái, tránh máy sấy nóng</li>'
      + '<li><b>Giày:</b> lau khô, nhét giấy giữ form, tránh nắng gắt</li>'
      + '<li><b>Túi / phụ kiện:</b> bảo quản nơi khô, tránh đè nặng</li>'
      + '</ul>'
      + '<p class="mila-note">Tip: luôn đọc tem giặt trên sản phẩm trước khi giặt lần đầu.</p>'
    ) + backBtn();
  }

  function renderFaq() {
    return bot('<p>Câu hỏi khách hay hỏi ' + NAME + ' nhất:</p>')
      + '<div class="mila-faq">'
      + FAQ.map(function (f, i) {
        return '<button type="button" class="mila-faq-q" data-faq="' + i + '">' + escapeHtml(f.q) + '</button>';
      }).join('')
      + '</div>'
      + '<div id="milaFaqAnswer"></div>'
      + backBtn();
  }

  function showFitResult(gender, height, weight) {
    var box = document.getElementById('milaFitResult');
    if (!box) return;
    var letter = suggestLetterSize(gender, height, weight);
    var waist = suggestWaist(gender, weight, height);
    var shoe = suggestShoe(gender, height);
    var recs = recommendProducts(gender, letter.size, 4);
    try {
      localStorage.setItem('timeless_fit', JSON.stringify({ gender: gender, height: height, weight: weight, size: letter.size }));
    } catch (e) {}
    var html = bot(
      '<p class="mila-result-title">Gợi ý từ ' + NAME + '</p>'
      + '<ul class="mila-size-list">'
      + '<li><span>Áo / váy</span><strong>' + letter.size + '</strong></li>'
      + '<li><span>Quần (inch)</span><strong>' + waist + '</strong></li>'
      + '<li><span>Giày</span><strong>' + shoe + '</strong></li>'
      + '</ul>'
      + '<p class="mila-note">BMI ước lượng ~' + letter.bmi + ' · chỉ mang tính tham khảo.</p>'
    );
    if (recs.length) {
      html += bot('<p>Món hợp size <b>' + letter.size + '</b> đang còn:</p>')
        + '<div class="mila-prod-list">' + recs.map(productLink).join('') + '</div>';
    }
    box.innerHTML = html;
  }

  function showStockForProduct(p, mount) {
    var st = stockFor(p);
    var html = bot(
      '<p class="mila-result-title">' + escapeHtml(p.name) + '</p>'
      + '<p class="mila-stock is-' + st.status + '">' + escapeHtml(st.label) + '</p>'
      + (st.status === 'ok'
        ? ('<p><b>Còn đủ:</b> ' + (st.ok.length ? st.ok.join(', ') : '—') + '</p>'
          + (st.low.length ? '<p><b>Sắp hết:</b> ' + st.low.join(', ') + '</p>' : '')
          + '<p class="mila-note">Tồn kho demo trên hệ thống hiện tại.</p>')
        : '')
    ) + '<div class="mila-prod-list">' + productLink(p) + '</div>';
    mount.innerHTML = html;
  }

  function showStockSearch(q, mount) {
    var hits = findProducts(q);
    if (!hits.length) {
      mount.innerHTML = bot('<p>Không thấy món khớp “' + escapeHtml(q) + '”. Thử từ khóa khác giúp ' + NAME + ' nhé.</p>');
      return;
    }
    if (hits.length === 1) {
      showStockForProduct(hits[0], mount);
      return;
    }
    mount.innerHTML = bot('<p>Tìm thấy ' + hits.length + ' món — chọn một để xem size:</p>')
      + '<div class="mila-prod-list">' + hits.map(function (p) {
        return '<button type="button" class="mila-prod mila-prod-btn" data-pick="' + p.id + '">'
          + '<span class="mila-prod-name">' + escapeHtml(p.name) + '</span>'
          + '<span class="mila-prod-meta">' + (p.soldOut ? 'Cháy hàng' : p.comingSoon ? 'Sắp về' : ('Size: ' + (p.sizes || []).join(' · '))) + '</span>'
          + '</button>';
      }).join('') + '</div>';
    mount.querySelectorAll('[data-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = getList().find(function (x) { return String(x.id) === btn.getAttribute('data-pick'); });
        if (p) showStockForProduct(p, mount);
      });
    });
  }

  function showOrder(order, mount) {
    if (!order) {
      mount.innerHTML = bot('<p>Không tìm thấy đơn. Kiểm tra lại mã, hoặc đặt đơn demo trước nhé.</p>');
      return;
    }
    mount.innerHTML = bot(
      '<p class="mila-result-title">Đơn ' + escapeHtml(order.id) + '</p>'
      + '<p class="mila-stock is-ok">' + escapeHtml(statusLabel(order)) + '</p>'
      + '<p><b>Khách:</b> ' + escapeHtml(order.customer.name) + ' · ' + escapeHtml(order.customer.phone) + '</p>'
      + '<p><b>Tổng:</b> ' + fmt(order.total) + '</p>'
      + '<p><b>Thanh toán:</b> ' + escapeHtml(order.paymentLabel || order.paymentMethod) + '</p>'
      + (order.gifts && order.gifts.length ? '<p><b>Quà:</b> ' + escapeHtml(order.gifts.join(', ')) + '</p>' : '')
      + '<p class="mila-note"><a href="dat-hang-thanh-cong.html?id=' + encodeURIComponent(order.id) + '">Xem chi tiết đơn →</a></p>'
    );
  }

  function answerFaq(i) {
    var box = document.getElementById('milaFaqAnswer');
    var f = FAQ[i];
    if (!box || !f) return;
    box.innerHTML = bot('<p><b>' + escapeHtml(f.q) + '</b></p><p>' + escapeHtml(f.a) + '</p>');
  }

  function showStyle(moodId) {
    var genderEl = document.getElementById('milaStyleG');
    var gender = genderEl ? genderEl.value : 'nu';
    var pick = stylePicks(moodId, gender);
    var box = document.getElementById('milaStyleResult');
    if (!box) return;
    if (!pick.items.length) {
      box.innerHTML = bot('<p>Chưa có món phù hợp mood này. Thử mood khác nhé.</p>');
      return;
    }
    box.innerHTML = bot('<p>' + NAME + ' gợi ý cho mood <b>' + escapeHtml(pick.mood.label) + '</b>:</p>')
      + '<div class="mila-prod-list">' + pick.items.map(productLink).join('') + '</div>';
  }

  function handleChat(raw) {
    var q = raw.toLowerCase();
    state.mode = 'chat';
    var reply = '';

    if (/size|chiều cao|cân nặng|vừa không|mặc size/.test(q)) {
      state.mode = 'fit';
      renderBody();
      return;
    }
    if (/còn hàng|hết hàng|stock|size nào còn/.test(q)) {
      state.mode = 'stock';
      renderBody();
      return;
    }
    if (/đơn|order|tra cứu|giao chưa/.test(q)) {
      state.mode = 'order';
      renderBody();
      return;
    }
    if (/ship|giao hàng|đổi trả|hoàn tiền|return/.test(q)) {
      state.mode = 'ship';
      renderBody();
      return;
    }
    if (/mã|giảm|voucher|coupon|quà|freeship|hello|welcome/.test(q)) {
      state.mode = 'promo';
      renderBody();
      return;
    }
    if (/giặt|bảo quản|ủi|phơi|len|denim/.test(q)) {
      state.mode = 'care';
      renderBody();
      return;
    }
    if (/outfit|phối|mặc gì|style|đi làm|hẹn hò|du lịch/.test(q)) {
      state.mode = 'style';
      renderBody();
      return;
    }
    if (/xin chào|hello|hi |chào mila|mila ơi/.test(q)) {
      reply = 'Dạ ' + NAME + ' đây ạ! Bạn cần tư vấn size, check hàng, outfit hay tra đơn?';
    } else if (/cảm ơn|thanks/.test(q)) {
      reply = 'Không có chi! Cần gì cứ gọi ' + NAME + ' nhé 🌿';
    } else {
      var hits = findProducts(raw);
      if (hits.length) {
        renderBody();
        var body = document.getElementById('milaBody');
        body.innerHTML = bot('<p>Bạn hỏi “' + escapeHtml(raw) + '” — ' + NAME + ' thấy vài món liên quan:</p>')
          + '<div class="mila-prod-list">' + hits.map(productLink).join('') + '</div>'
          + menuGrid()
          + backBtn();
        bindBody();
        return;
      }
      reply = 'Mila chưa chắc ý bạn lắm. Bạn chọn nhanh bên dưới, hoặc hỏi về size / ship / mã giảm / đơn hàng nhé.';
    }

    var body = document.getElementById('milaBody');
    body.innerHTML = bot('<p><b>Bạn:</b> ' + escapeHtml(raw) + '</p>')
      + bot('<p>' + reply + '</p>')
      + menuGrid()
      + backBtn();
    bindBody();
  }

  function bindBody() {
    var body = document.getElementById('milaBody');
    if (!body) return;

    body.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-act') || 'home';
        renderBody();
      });
    });

    var fitForm = document.getElementById('milaFitForm');
    if (fitForm) {
      fitForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(fitForm);
        showFitResult((fd.get('gender') || 'nu').toString(), parseInt(fd.get('height'), 10), parseInt(fd.get('weight'), 10));
      });
    }

    var stockForm = document.getElementById('milaStockForm');
    if (stockForm) {
      stockForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = (new FormData(stockForm).get('q') || '').toString().trim();
        var mount = document.getElementById('milaStockResult');
        if (!q) {
          mount.innerHTML = bot('<p>Nhập tên sản phẩm giúp ' + NAME + ' nhé.</p>');
          return;
        }
        showStockSearch(q, mount);
      });
    }

    var curBtn = document.getElementById('milaCheckCurrent');
    if (curBtn) {
      curBtn.addEventListener('click', function () {
        var cur = currentProduct();
        var mount = document.getElementById('milaStockResult');
        if (cur && mount) showStockForProduct(cur, mount);
      });
    }

    body.querySelectorAll('[data-mood]').forEach(function (btn) {
      btn.addEventListener('click', function () { showStyle(btn.getAttribute('data-mood')); });
    });

    var orderForm = document.getElementById('milaOrderForm');
    if (orderForm) {
      orderForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var oid = (new FormData(orderForm).get('oid') || '').toString().trim().toUpperCase();
        var order = getOrders().find(function (o) { return o.id.toUpperCase() === oid; });
        showOrder(order, document.getElementById('milaOrderResult'));
      });
    }
    var lastBtn = document.getElementById('milaLastOrder');
    if (lastBtn) {
      lastBtn.addEventListener('click', function () {
        showOrder(getOrders()[0], document.getElementById('milaOrderResult'));
      });
    }

    body.querySelectorAll('[data-faq]').forEach(function (btn) {
      btn.addEventListener('click', function () { answerFaq(+btn.getAttribute('data-faq')); });
    });

    body.querySelectorAll('[data-code]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-code');
        try {
          if (navigator.clipboard) navigator.clipboard.writeText(code);
          sessionStorage.setItem('timeless_coupon', code);
        } catch (e) {}
        if (typeof showToast === 'function') showToast('Đã sao chép mã "' + code + '" ✓');
      });
    });
  }

  function renderBody() {
    var body = document.getElementById('milaBody');
    if (!body) return;
    var map = {
      home: renderHome,
      fit: renderFit,
      stock: renderStock,
      style: renderStyle,
      order: renderOrder,
      ship: renderShip,
      promo: renderPromo,
      care: renderCare,
      faq: renderFaq
    };
    body.innerHTML = (map[state.mode] || renderHome)();
    bindBody();
    body.scrollTop = 0;
  }

  function init() {
    // migrate old tess root if any
    var old = document.getElementById('tess-root');
    if (old) old.remove();
    ensureUi();
    try {
      if (!sessionStorage.getItem('mila_wave')) {
        sessionStorage.setItem('mila_wave', '1');
        var fab = document.getElementById('milaFab');
        if (fab) {
          fab.classList.add('mila-wave');
          setTimeout(function () { fab.classList.remove('mila-wave'); }, 2600);
        }
      }
    } catch (e) {}
  }

  // expose open helper for product size guide
  window.openMila = function (mode) {
    ensureUi();
    state.open = true;
    state.mode = mode || 'home';
    syncOpen();
    renderBody();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
