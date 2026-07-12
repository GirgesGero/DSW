/* ============================================================
   DSW Checkout - Modal, Discount, Order Processing
   ============================================================ */
DSW.openCheckout = function() {
  if (!this.cart.items.length) return;
  var h = '';
  var i = 1;
  this.cart.items.forEach(function(item) {
    h += '<div class="summary-item"><span>' + (i++) + '. ' + item.name + ' \u00D7 ' + item.qty + '</span><span>' + formatPrice(item.price * item.qty) + ' \u062C.\u0645</span></div>';
  });
  $('#checkout-summary-items').html(h);
  var sub = this.cart.getSubtotal();
  var disc = this.cart.getDiscountAmount();
  var vat = this.cart.getVatAmount();
  var total = this.cart.getTotal();
  $('#checkout-subtotal').text(formatPrice(sub));
  if (disc > 0) { $('#discount-row').show(); $('#checkout-discount').text(formatPrice(disc)); }
  else { $('#discount-row').hide(); }
  if (vat > 0) { $('#vat-row').show(); $('#checkout-vat').text(formatPrice(vat)); }
  else { $('#vat-row').hide(); }
  $('#checkout-total-price').text(formatPrice(total));
  $('#checkout-form')[0].reset();
  $('#discount-code').val(DSW.discountCode || '');
  $('#checkout-form').show();
  $('#checkout-success').removeClass('show').hide();
  $('#btn-place-order').prop('disabled', false).html('<i class="fas fa-credit-card"></i> \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628');
  $('#checkout-modal').addClass('show');
};

$(document).on('click', '#checkout-overlay, #checkout-close', function() {
  $('#checkout-modal').removeClass('show');
});

$(document).on('click', '#btn-apply-discount', function() {
  var code = $('#discount-code').val().trim().toUpperCase();
  if (!code) { DSW.showToast('\u064A\u0631\u062C\u0649 \u0625\u062F\u062E\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645', 'fa-exclamation-circle'); return; }
  var pct = DSW.discountCodes[code];
  if (pct) {
    DSW.discountPercent = pct;
    DSW.discountCode = code;
    DSW.cart.save();
    DSW.showToast('\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062E\u0635\u0645 \u0628\u0646\u0633\u0628\u0629 ' + pct + '%', 'fa-tags');
    DSW.openCheckout();
  } else {
    DSW.showToast('\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D', 'fa-times-circle');
  }
});

$(document).on('submit', '#checkout-form', function(e) {
  e.preventDefault();
  var $btn = $('#btn-place-order');
  $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> \u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644...');
  var orderNum = 'DSW-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  var itemsDetail = DSW.cart.items.map(function(i) { return i.name + ' \u00D7 ' + i.qty + ' = ' + formatPrice(i.price * i.qty) + ' \u062C.\u0645'; }).join('\n');
  var data = {
    to_email: 'Info@DigitalSystemsWorld.com',
    order_number: orderNum,
    client_name: $('#client-name').val(),
    client_company: $('#client-company').val(),
    client_phone: $('#client-phone').val(),
    client_email: $('#client-email').val(),
    client_country: $('#client-country').val(),
    client_city: $('#client-city').val(),
    client_address: $('#client-address').val(),
    client_notes: $('#client-notes').val(),
    order_items: itemsDetail,
    order_discount: DSW.discountPercent > 0 ? '\u0627\u0644\u062E\u0635\u0645: ' + DSW.discountPercent + '% (\u0643\u0648\u062F: ' + DSW.discountCode + ')' : '\u0644\u0627 \u064A\u0648\u062C\u062F',
    order_vat: formatPrice(DSW.cart.getVatAmount()) + ' \u062C.\u0645',
    order_subtotal: formatPrice(DSW.cart.getSubtotal()) + ' \u062C.\u0645',
    order_total: formatPrice(DSW.cart.getTotal()) + ' \u062C.\u0645'
  };
  if (typeof emailjs !== 'undefined') {
    emailjs.send('default_service', 'template_order', data, 'YOUR_USER_ID')
      .then(function() { DSW.orderSuccess(orderNum); }, function() { DSW.fallbackEmail(data); });
  } else { DSW.fallbackEmail(data); }
});

DSW.fallbackEmail = function(data) {
  var s = encodeURIComponent('\u0637\u0644\u0628 \u062C\u062F\u064A\u062F #' + data.order_number + ' - Digital Systems World');
  var b = encodeURIComponent(
    '\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557\n' +
    '\u2551        \u0637\u0644\u0628 \u062C\u062F\u064A\u062F #' + data.order_number + '         \u2551\n' +
    '\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D\n\n' +
    '\uD83D\uDC64 \u0627\u0644\u0639\u0645\u064A\u0644: ' + data.client_name + '\n' +
    '\uD83C\uDFE2 \u0627\u0644\u0634\u0631\u0643\u0629: ' + (data.client_company || '\u2014') + '\n' +
    '\uD83D\uDCDE \u0627\u0644\u0647\u0627\u062A\u0641: ' + data.client_phone + '\n' +
    '\u2709\uFE0F \u0627\u0644\u0625\u064A\u0645\u064A\u0644: ' + (data.client_email || '\u2014') + '\n' +
    '\uD83C\uDF0D \u0627\u0644\u062F\u0648\u0644\u0629: ' + data.client_country + '\n' +
    '\uD83C\uDFD9\uFE0F \u0627\u0644\u0645\u062F\u064A\u0646\u0629: ' + data.client_city + '\n' +
    '\uD83D\uDCCD \u0627\u0644\u0639\u0646\u0648\u0627\u0646: ' + data.client_address + '\n' +
    '\uD83D\uDCDD \u0645\u0644\u0627\u062D\u0638\u0627\u062A: ' + (data.client_notes || '\u0644\u0627 \u064A\u0648\u062C\u062F') + '\n\n' +
    '\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n' + data.order_items + '\n' +
    '\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n' +
    '\uD83D\uDCB0 \u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A: ' + data.order_subtotal + '\n' +
    '\uD83C\uDFF7\uFE0F ' + data.order_discount + '\n' +
    '\uD83E\uDDFE \u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0636\u0627\u0641\u0629: ' + data.order_vat + '\n' +
    '\uD83D\uDCB5 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0646\u0647\u0627\u0626\u064A: ' + data.order_total + '\n' +
    '\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n' +
    '\uD83D\uDCC5 \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ' + new Date().toLocaleDateString('ar-EG') + '\n'
  );
  window.open('mailto:' + data.to_email + '?subject=' + s + '&body=' + b, '_blank');
  DSW.orderSuccess(data.order_number);
};

DSW.orderSuccess = function(orderNum) {
  $('#checkout-form').hide();
  $('#order-number-display').text(orderNum || 'DSW-' + Date.now().toString(36).toUpperCase());
  $('#checkout-success').addClass('show').show();
  DSW.launchConfetti();
  DSW.cart.clear();
  DSW.discountPercent = 0;
  DSW.discountCode = '';
  $('#btn-place-order').prop('disabled', false).html('<i class="fas fa-credit-card"></i> \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628');
  setTimeout(function() { $('#checkout-modal').removeClass('show'); }, 5000);
};

DSW.launchConfetti = function() {
  var colors = ['#1a5a8a','#4db8d9','#FFD700','#10b981','#E4405F','#833AB4','#f59e0b'];
  var $c = $('<div class="confetti-container"></div>');
  $('body').append($c);
  for (var i = 0; i < 100; i++) {
    var $p = $('<div class="confetti-piece" style="left:' + (Math.random() * 100) + '%;background:' + colors[Math.floor(Math.random() * colors.length)] + ';width:' + (6 + Math.random() * 8) + 'px;height:' + (6 + Math.random() * 8) + 'px;border-radius:' + (Math.random() > 0.5 ? '50%' : '2px') + ';animation-delay:' + (Math.random() * 2) + 's;animation-duration:' + (2 + Math.random() * 2) + 's;"></div>');
    $c.append($p);
  }
  setTimeout(function() { $c.remove(); }, 5000);
};
