/* ============================================================
   DSW Cart - LocalStorage Cart System
   ============================================================ */
DSW.cart = {
  items: [],
  load: function() {
    try {
      var data = JSON.parse(localStorage.getItem('dsw_cart'));
      if (data && data.items) { this.items = data.items; DSW.discountCode = data.discountCode || ''; DSW.discountPercent = data.discountPercent || 0; }
      else { this.items = []; }
    }
    catch(e) { this.items = []; }
    this.updateUI();
    return this;
  },
  save: function() {
    var data = { items: this.items, discountCode: DSW.discountCode, discountPercent: DSW.discountPercent };
    localStorage.setItem('dsw_cart', JSON.stringify(data));
    this.updateUI();
  },
  add: function(id, qty) {
    if (qty === undefined) qty = 1;
    var existing = this.items.find(function(i) { return i.id === id; });
    if (existing) { existing.qty += qty; }
    else {
      var p = DSW.products.find(function(x) { return x.id === id; });
      if (!p) return false;
      this.items.push({ id: id, name: p.name, price: p.price, qty: qty });
    }
    this.save();
    var p2 = DSW.products.find(function(x) { return x.id === id; });
    DSW.showToast('\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 "' + p2.name + '" \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629');
    this.animateFlyToCart(id);
    return true;
  },
  remove: function(id) { this.items = this.items.filter(function(i) { return i.id !== id; }); this.save(); },
  updateQty: function(id, qty) {
    if (qty < 1) { this.remove(id); return; }
    var i = this.items.find(function(x) { return x.id === id; });
    if (i) { i.qty = qty; this.save(); }
  },
  getCount: function() { return this.items.reduce(function(s, i) { return s + i.qty; }, 0); },
  getSubtotal: function() { return this.items.reduce(function(s, i) { return s + i.price * i.qty; }, 0); },
  getDiscountAmount: function() {
    if (!DSW.discountPercent) return 0;
    var sub = this.getSubtotal();
    return Math.round(sub * DSW.discountPercent / 100);
  },
  getVatAmount: function() {
    var sub = this.getSubtotal();
    var afterDiscount = sub - this.getDiscountAmount();
    return Math.round(afterDiscount * DSW.vatRate);
  },
  getTotal: function() {
    var total = this.getSubtotal();
    if (DSW.discountPercent > 0) total -= total * DSW.discountPercent / 100;
    return Math.round(total * (1 + DSW.vatRate));
  },
  clear: function() { this.items = []; this.save(); },
  updateUI: function() {
    var count = this.getCount();
    $('.cart-count').text(count).toggleClass('d-none', count === 0);
    this.updateSidebar();
  },
  updateSidebar: function() {
    var $list = $('#cart-items-list');
    var $empty = $('#cart-empty');
    var $footer = $('#cart-footer');
    if (!this.items.length) {
      $list.html(''); $empty.show(); $footer.hide();
      return;
    }
    $empty.hide(); $footer.show();
    var h = '';
    for (var idx = 0; idx < this.items.length; idx++) {
      var item = this.items[idx];
      h += '<div class="cart-item" data-id="' + item.id + '">' +
        '<div class="cart-item-info">' +
          '<h5>' + item.name + '</h5>' +
          '<div class="item-price">' + formatPrice(item.price) + ' \u062C.\u0645</div>' +
          '<div class="cart-item-qty">' +
            '<button class="qty-btn qty-minus" data-id="' + item.id + '">\u2212</button>' +
            '<span class="qty-num">' + item.qty + '</span>' +
            '<button class="qty-btn qty-plus" data-id="' + item.id + '">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item-right">' +
          '<div class="cart-item-total">' + formatPrice(item.price * item.qty) + ' \u062C.\u0645</div>' +
          '<button class="cart-item-remove" data-id="' + item.id + '"><i class="fas fa-trash-alt"></i></button>' +
        '</div>' +
      '</div>';
    }
    $list.html(h);
    $('#cart-total-price').text(formatPrice(this.getTotal()));
    $('#cart-count-header').text(this.getCount());
  },
  animateFlyToCart: function(id) {
    var $btn = $('.btn-add-cart[data-id="' + id + '"]');
    var $cart = $('.navbar-cart-btn');
    if (!$btn.length || !$cart.length) return;
    var btnRect = $btn[0].getBoundingClientRect();
    var cartRect = $cart[0].getBoundingClientRect();
    var $fly = $('<div style="position:fixed;left:' + btnRect.left + 'px;top:' + btnRect.top + 'px;width:30px;height:30px;background:var(--primary);border-radius:50%;z-index:99999;pointer-events:none;box-shadow:0 0 20px rgba(26,90,138,0.4);"><i class="fas fa-shopping-cart" style="color:white;font-size:14px;display:flex;align-items:center;justify-content:center;height:100%;"></i></div>');
    $('body').append($fly);
    $fly.animate({
      left: cartRect.left + cartRect.width / 2 - 15,
      top: cartRect.top + cartRect.height / 2 - 15,
      width: 0, height: 0, opacity: 0.5
    }, 600, 'swing', function() { $fly.remove(); });
    $btn.addClass('in-cart').html('<i class="fas fa-check"></i> \u062A\u0645');
    setTimeout(function() {
      $btn.removeClass('in-cart').html('<i class="fas fa-shopping-cart"></i> \u0623\u0636\u0641');
    }, 1500);
  }
};
