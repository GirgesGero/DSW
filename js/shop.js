/* ============================================================
   DSW Shop - Products Grid, Filter, Quick View, Compare
   ============================================================ */
DSW.renderProducts = function(category, sort) {
  if (category === undefined) category = 'all';
  if (sort === undefined) sort = 'featured';
  var $grid = $('#products-grid');
  var filtered = category === 'all' ? this.products.slice() : this.products.filter(function(p) { return p.category === category; });
  if (!filtered.length) {
    $grid.html('<div class="col-12 text-center py-5"><i class="fas fa-box-open" style="font-size:60px;color:var(--primary-light);opacity:0.5;"></i><p style="margin-top:15px;color:var(--text-light);font-size:18px;">\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0646\u062A\u062C\u0627\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645</p></div>');
    return;
  }
  if (sort === 'featured') filtered.sort(function(a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
  else if (sort === 'price-asc') filtered.sort(function(a, b) { return a.price - b.price; });
  else if (sort === 'price-desc') filtered.sort(function(a, b) { return b.price - a.price; });
  var html = '';
  for (var idx = 0; idx < filtered.length; idx++) {
    var p = filtered[idx];
    var inCart = this.cart.items.find(function(i) { return i.id === p.id; });
    var btnText = inCart ? '<i class="fas fa-check"></i> \u062A\u0645' : '<i class="fas fa-shopping-cart"></i> \u0623\u0636\u0641';
    var btnClass = inCart ? 'btn-add-cart in-cart' : 'btn-add-cart';
    var hasSale = p.originalPrice && p.originalPrice > p.price;
    var discount = hasSale ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    var cat = DSW.categories.find(function(c) { return c.id === p.category; });
    var inCompare = DSW.compareList.indexOf(p.id) > -1;
    html += '<div class="col-lg-4 col-md-6 mb-4 product-item" data-category="' + p.category + '" data-price="' + p.price + '">' +
      '<div class="flip-card' + (p.featured ? ' featured' : '') + '" style="animation-delay:' + (idx * 0.08) + 's">' +
        '<div class="flip-card-inner">' +
          '<div class="flip-card-front">' +
            (hasSale ? '<span class="discount-badge">-' + discount + '%</span>' : '') +
            (p.label ? '<span class="label-badge" style="background:' + p.color + '">' + p.label + '</span>' : '') +
            '<div class="flip-img-wrap" style="background:linear-gradient(135deg,' + p.color + '22,' + p.color + '44);">' +
              '<div class="flip-icon" style="background:' + p.color + '15;border:2px solid ' + p.color + '33;">' + p.badge + '</div>' +
              '<img src="' + p.image + '" alt="' + p.name + '" class="flip-img" loading="lazy" onerror="this.style.display=\'none\'">' +
            '</div>' +
            '<div class="flip-front-body">' +
              '<div class="flip-category"><i class="' + cat.icon + '"></i> ' + cat.name + '</div>' +
              '<h3 class="flip-title">' + p.name + '</h3>' +
              '<div class="flip-price">' +
                (hasSale ? '<span class="flip-price-old">' + formatPrice(p.originalPrice) + ' \u062C.\u0645</span>' : '') +
                '<span class="flip-price-current">' + formatPrice(p.price) + ' <small>\u062C.\u0645</small></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flip-card-back" style="background:linear-gradient(145deg, var(--white), ' + p.color + '08);">' +
            '<div class="flip-back-header">' +
              '<span class="flip-back-badge">' + p.badge + '</span>' +
              '<h4>' + p.name + '</h4>' +
            '</div>' +
            '<ul class="flip-features">' +
              p.features.map(function(f) { return '<li><i class="fas fa-check-circle" style="color:' + p.color + '"></i> ' + f + '</li>'; }).join('') +
            '</ul>' +
            '<div class="flip-delivery"><i class="fas fa-clock"></i> \u0645\u062F\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630: ' + p.delivery + '</div>' +
            (p.note ? '<div class="flip-note"><i class="fas fa-info-circle"></i> ' + p.note + '</div>' : '') +
            '<div class="flip-back-actions">' +
              '<button class="' + btnClass + '" data-id="' + p.id + '">' + btnText + '</button>' +
              '<button class="btn-quick-view" data-id="' + p.id + '"><i class="fas fa-eye"></i></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></div>';
  }
  $grid.html(html);
  $('#products-count').text(filtered.length);
  $('.flip-card').each(function(i) {
    $(this).css({ opacity: 0, transform: 'translateY(40px)' });
    setTimeout(function(el) {
      el.css({ opacity: 1, transform: 'translateY(0)' });
    }, i * 80, $(this));
  });
};

DSW.openQuickView = function(id) {
  var p = this.products.find(function(x) { return x.id === id; });
  if (!p) return;
  var cat = this.categories.find(function(c) { return c.id === p.category; });
  var inCart = this.cart.items.find(function(i) { return i.id === p.id; });
  var hasSale = p.originalPrice && p.originalPrice > p.price;
  var discount = hasSale ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  var html = '<div class="qv-overlay" id="qv-overlay"></div>' +
    '<div class="qv-modal" id="qv-modal">' +
      '<button class="qv-close" id="qv-close"><i class="fas fa-times"></i></button>' +
      '<div class="qv-grid">' +
        '<div class="qv-image" style="background:linear-gradient(135deg,' + p.color + '22,' + p.color + '44);">' +
          '<div class="qv-icon">' + p.badge + '</div>' +
          '<img src="' + p.image + '" alt="' + p.name + '">' +
        '</div>' +
        '<div class="qv-info">' +
          '<span class="qv-category"><i class="' + cat.icon + '"></i> ' + cat.name + '</span>' +
          '<h2>' + p.name + '</h2>' +
          '<div class="qv-price">' +
            (hasSale ? '<span class="qv-old">' + formatPrice(p.originalPrice) + ' \u062C.\u0645</span>' : '') +
            '<span class="qv-current">' + formatPrice(p.price) + ' <small>\u062C.\u0645</small></span>' +
            (hasSale ? '<span class="qv-discount">\u0648\u0641\u0631 ' + discount + '%</span>' : '') +
          '</div>' +
          '<div class="qv-delivery"><i class="fas fa-clock"></i> \u0645\u062F\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630: ' + p.delivery + '</div>' +
          '<ul class="qv-features">' +
            p.features.map(function(f) { return '<li><i class="fas fa-check-circle" style="color:' + p.color + '"></i> ' + f + '</li>'; }).join('') +
          '</ul>' +
          (p.note ? '<div class="qv-note"><i class="fas fa-info-circle"></i> ' + p.note + '</div>' : '') +
          '<button class="btn-add-cart qv-add ' + (inCart ? 'in-cart' : '') + '" data-id="' + p.id + '">' + (inCart ? '<i class="fas fa-check"></i> \u062A\u0645\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629' : '<i class="fas fa-shopping-cart"></i> \u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629') + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  $('body').append(html).css('overflow', 'hidden');
  $('#qv-overlay, #qv-modal').fadeIn(300);
  $(document).off('click.qv').on('click.qv', '#qv-overlay, #qv-close', function() {
    $('#qv-modal, #qv-overlay').fadeOut(300, function() { $('#qv-modal, #qv-overlay').remove(); $('body').css('overflow', ''); });
  });
};

DSW.toggleCompare = function(id) {
  var idx = this.compareList.indexOf(id);
  if (idx > -1) { this.compareList.splice(idx, 1); }
  else { this.compareList.push(id); }
  this.updateCompareUI();
  $('.compare-btn[data-id="' + id + '"]').toggleClass('active');
};

DSW.updateCompareUI = function() {
  var $bar = $('#compare-bar');
  var count = this.compareList.length;
  if (count > 0) { $bar.show().find('.compare-count').text(count); }
  else { $bar.hide(); }
};

DSW.openCompare = function() {
  if (this.compareList.length < 2) { this.showToast('\u0627\u062E\u062A\u0631 \u0645\u0646\u062A\u062C\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629', 'fa-info-circle'); return; }
  var items = this.compareList.map(function(id) { return DSW.products.find(function(p) { return p.id === id; }); }).filter(Boolean);
  if (items.length < 2) return;
  var rows = '<table class="compare-table"><thead><tr><th>\u0627\u0644\u0645\u064A\u0632\u0629</th>';
  for (var ci = 0; ci < items.length; ci++) {
    var pi = items[ci];
    var cat = this.categories.find(function(c) { return c.id === pi.category; });
    rows += '<th><span class="cmp-badge">' + pi.badge + '</span> ' + pi.name + '<br><small><i class="' + cat.icon + '"></i> ' + cat.name + '</small></th>';
  }
  rows += '</tr></thead><tbody>';
  rows += '<tr><td>\u0627\u0644\u0633\u0639\u0631</td>';
  for (var ci2 = 0; ci2 < items.length; ci2++) {
    var pi2 = items[ci2];
    rows += '<td' + (pi2.originalPrice > pi2.price ? ' class="cmp-sale"' : '') + '>' + formatPrice(pi2.price) + ' \u062C.\u0645' + (pi2.originalPrice ? '<br><del>' + formatPrice(pi2.originalPrice) + ' \u062C.\u0645</del>' : '') + '</td>';
  }
  rows += '</tr>';
  rows += '<tr><td>\u0645\u062F\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630</td>';
  for (var ci3 = 0; ci3 < items.length; ci3++) { rows += '<td>' + items[ci3].delivery + '</td>'; }
  rows += '</tr>';
  var maxFeat = 0;
  for (var fi = 0; fi < items.length; fi++) { if (items[fi].features.length > maxFeat) maxFeat = items[fi].features.length; }
  for (var fi2 = 0; fi2 < maxFeat; fi2++) {
    rows += '<tr><td>\u0645\u064A\u0632\u0629 ' + (fi2 + 1) + '</td>';
    for (var ci4 = 0; ci4 < items.length; ci4++) { rows += '<td>' + (items[ci4].features[fi2] || '\u2014') + '</td>'; }
    rows += '</tr>';
  }
  rows += '</tbody></table>';
  var html = '<div class="cmp-overlay" id="cmp-overlay"></div><div class="cmp-modal" id="cmp-modal"><button class="cmp-close" id="cmp-close"><i class="fas fa-times"></i></button><h3><i class="fas fa-scale-balanced"></i> \u0645\u0642\u0627\u0631\u0646\u0629 \u0627\u0644\u0628\u0627\u0642\u0627\u062A</h3>' + rows + '</div>';
  $('body').append(html).css('overflow', 'hidden');
  $('#cmp-overlay, #cmp-modal').fadeIn(300);
  $(document).off('click.cmp').on('click.cmp', '#cmp-overlay, #cmp-close', function() {
    $('#cmp-modal, #cmp-overlay').fadeOut(300, function() { $('#cmp-modal, #cmp-overlay').remove(); $('body').css('overflow', ''); });
  });
};

DSW.initShop = function() {
  this.cart.load();
  this.compareList = JSON.parse(localStorage.getItem('dsw_compare')) || [];
  this.updateCompareUI();

  var $filter = $('#shop-filter');
  if ($filter.length) {
    var h = '';
    this.categories.forEach(function(c) {
      var cnt = c.id === 'all' ? DSW.products.length : DSW.products.filter(function(p) { return p.category === c.id; }).length;
      h += '<button class="category-tab' + (c.id === 'all' ? ' active' : '') + '" data-category="' + c.id + '"><i class="' + c.icon + '"></i> ' + c.name + ' <span class="tab-count">' + cnt + '</span></button>';
    });
    $filter.html(h);
    $filter.on('click', '.category-tab', function() {
      $('.category-tab').removeClass('active');
      $(this).addClass('active');
      this.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      DSW.renderProducts($(this).data('category'), $('#sort-select').val() || 'featured');
    });
  }

  $(document).on('change', '#sort-select', function() {
    DSW.renderProducts($('.category-tab.active').data('category') || 'all', $(this).val());
  });

  $(document).on('input', '#shop-search-input', function() {
    var q = $(this).val().trim().toLowerCase();
    if (!q) { DSW.renderProducts($('.category-tab.active').data('category') || 'all', $('#sort-select').val() || 'featured'); return; }
    DSW.renderProducts('all');
    if (q) {
      $('.product-item').each(function() {
        var name = $(this).find('.flip-title').text().toLowerCase();
        $(this).toggle(name.indexOf(q) > -1);
      });
    }
  });

  this.renderProducts('all');

  $(document).on('click', '.btn-add-cart:not(.in-cart)', function() {
    DSW.cart.add($(this).data('id'));
  });

  $(document).on('click', '.btn-quick-view', function(e) {
    e.stopPropagation();
    DSW.openQuickView($(this).data('id'));
  });

  $(document).on('click', '.compare-btn', function() {
    DSW.toggleCompare($(this).data('id'));
  });
  $(document).on('click', '#btn-compare', function() { DSW.openCompare(); });
  $(document).on('click', '#btn-clear-compare', function() {
    DSW.compareList = [];
    localStorage.removeItem('dsw_compare');
    DSW.updateCompareUI();
    $('.compare-btn').removeClass('active');
  });

  $(document).on('click', '.cart-toggle', function(e) {
    e.preventDefault();
    DSW.cart.updateSidebar();
    $('#cart-overlay, #cart-sidebar').addClass('show');
    $('body').css('overflow', 'hidden');
  });
  $(document).on('click', '#cart-overlay, .cart-close', function() {
    $('#cart-overlay, #cart-sidebar').removeClass('show');
    $('body').css('overflow', '');
  });

  $(document).on('click', '.qty-plus', function() {
    var id = $(this).data('id');
    var item = DSW.cart.items.find(function(i) { return i.id === id; });
    if (item) DSW.cart.updateQty(id, item.qty + 1);
  });
  $(document).on('click', '.qty-minus', function() {
    var id = $(this).data('id');
    var item = DSW.cart.items.find(function(i) { return i.id === id; });
    if (item) DSW.cart.updateQty(id, item.qty - 1);
  });
  $(document).on('click', '.cart-item-remove', function() {
    DSW.cart.remove($(this).data('id'));
  });

  $(document).on('click', '#btn-checkout', function() { DSW.openCheckout(); });

  // ====== TAP-TO-FLIP (mobile touch devices) ======
  $(document).on('click', '.flip-card', function(e) {
    if (e.target.closest('a') || e.target.closest('button')) return;
    if (matchMedia('(hover: none) and (pointer: coarse)').matches) {
      $(this).toggleClass('flipped');
    }
  });
};

$(document).ready(function() {
  if ($('#products-grid').length) DSW.initShop();
  else DSW.cart.load();
});
