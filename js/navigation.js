/* ============================================================
   DSW Navigation - Header, Scroll, Theme, UI Interactions
   ============================================================ */
(function ($) {
  'use strict';

  // ====== STICKY HEADER + SCROLL HIDE (Consolidated) ======
  var lastScroll = 0;
  var scrollDelta = 0;
  $(window).on('scroll', function () {
    var st = $(this).scrollTop();

    // Scrolled background class
    if (st > 80) {
      $('.site-header').addClass('scrolled');
    } else {
      $('.site-header').removeClass('scrolled');
    }

    // Scroll-to-top button
    if (st > 400) {
      $('#scrollTopBtn').addClass('show');
    } else {
      $('#scrollTopBtn').removeClass('show');
    }

    // Navbar hide/show on scroll direction
    if (st > 200) {
      scrollDelta = st - lastScroll;
      if (scrollDelta > 5) {
        // Scrolling DOWN — hide
        $('.site-header').addClass('hide-nav');
      } else if (scrollDelta < -5) {
        // Scrolling UP — show
        $('.site-header').removeClass('hide-nav');
      }
    } else {
      $('.site-header').removeClass('hide-nav');
    }
    lastScroll = st;
  });

  // ====== SCROLL TO TOP ======
  $('#scrollTopBtn').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 800);
  });

  // ====== FORM SUBMIT (newsletter + contact) ======

  // ====== FORMS SUBMIT ======
  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    var $btn = $(this).find('.btn-subscribe');
    var original = $btn.html();
    $btn.html('<i class="fas fa-spinner fa-spin"></i>');
    $btn.prop('disabled', true);
    setTimeout(function () {
      $btn.html('<i class="fas fa-check"></i> \u062A\u0645');
      $('#newsletterForm')[0].reset();
      setTimeout(function () {
        $btn.html(original);
        $btn.prop('disabled', false);
      }, 2000);
    }, 1000);
  });

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var $btn = $(this).find('button[type="submit"]');
    var original = $btn.html();
    $btn.html('<i class="fas fa-spinner fa-spin"></i> \u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644...');
    $btn.prop('disabled', true);
    setTimeout(function () {
      $btn.html('<i class="fas fa-check-circle"></i> \u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u062A\u0643 \u0628\u0646\u062C\u0627\u062D!');
      setTimeout(function () {
        $('#contactForm')[0].reset();
        $btn.html(original);
        $btn.prop('disabled', false);
      }, 2500);
    }, 1200);
  });

  // ====== SCROLL PARALLAX (removed - GSAP handles this) ======

  // ====== MOBILE NAV CLOSE ON LINK CLICK ======
  $('.nav-link').on('click', function () {
    var $nav = $('.navbar-collapse');
    if ($nav.hasClass('show')) {
      $('.navbar-toggler').trigger('click');
    }
  });

  // ====== INIT BOOTSTRAP TOOLTIPS ======
  if (typeof bootstrap !== 'undefined') {
    var tooltips = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltips.map(function (el) { return new bootstrap.Tooltip(el); });
  }

  // ====== RIPPLE EFFECT ON BUTTONS ======
  $('.btn-primary-custom, .btn-light-custom, .btn-outline-custom, .header-cta').on('click', function (e) {
    var $this = $(this);
    var ripple = $('<span class="ripple-effect"></span>');
    var pos = $this.offset();
    var x = e.pageX - pos.left;
    var y = e.pageY - pos.top;
    ripple.css({ top: y + 'px', left: x + 'px' });
    $this.append(ripple);
    setTimeout(function() { ripple.remove(); }, 600);
  });

  // ====== MAGNETIC BUTTON EFFECT (handled by GSAP in animations.js) ======

  // ====== MOUSE FOLLOWER ======
  var follower = $('<div class="mouse-follower"></div>');
  $('body').append(follower);
  $(document).on('mousemove', function(e) {
    follower.css({ left: e.clientX + 'px', top: e.clientY + 'px' });
  });
  $(document).on('mouseenter', 'a, button, .flip-card, .service-card', function() {
    follower.addClass('hover');
  });
  $(document).on('mouseleave', 'a, button, .flip-card, .service-card', function() {
    follower.removeClass('hover');
  });

  // ====== PARALLAX ON MOUSE MOVE ======
  $(document).on('mousemove', '.hero-image-wrapper, .about-img-wrap', function(e) {
    var rect = this.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    $(this).find('img').css('transform', 'translate(' + (x * 15) + 'px, ' + (y * 15) + 'px)');
  });
  $(document).on('mouseleave', '.hero-image-wrapper, .about-img-wrap', function() {
    $(this).find('img').css('transform', 'translate(0, 0)');
  });

  // ====== TOAST CONTAINER ======
  if (!$('.toast-container').length) {
    $('body').append('<div class="toast-container"></div>');
  }

  // ====== LOGO ======
  console.log('%c Digital Systems World ',
    'background: #1a5a8a; color: #4db8d9; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
  console.log('%c \u0648\u0643\u0627\u0644\u0629 \u062a\u0633\u0648\u064a\u0642 \u0631\u0642\u0645\u064a \u0645\u062a\u0643\u0627\u0645\u0644\u0629 ',
    'color: #1a5a8a; font-size: 14px; font-weight: 500;');

  // ====== DARK MODE TOGGLE ======
  var $themeBtn = $('.theme-toggle');
  var savedTheme = localStorage.getItem('dsw_theme') || 'light';
  if (savedTheme === 'dark') {
    $('html').attr('data-theme', 'dark');
    $themeBtn.html('<i class="fas fa-sun"></i>');
  }
  $themeBtn.on('click', function() {
    var isDark = $('html').attr('data-theme') === 'dark';
    if (isDark) {
      $('html').removeAttr('data-theme');
      localStorage.setItem('dsw_theme', 'light');
      $(this).html('<i class="fas fa-moon"></i>');
    } else {
      $('html').attr('data-theme', 'dark');
      localStorage.setItem('dsw_theme', 'dark');
      $(this).html('<i class="fas fa-sun"></i>');
    }
  });

  // ====== TESTIMONIALS CAROUSEL ======
  var testimonialIdx = 0;
  var $testCards = $('.testimonial-card');
  var $dots = $('.testimonial-dots .dot');
  function showTestimonial(idx) {
    $testCards.removeClass('active').eq(idx).addClass('active');
    $dots.removeClass('active').eq(idx).addClass('active');
  }
  $dots.on('click', function() {
    testimonialIdx = $(this).data('index');
    showTestimonial(testimonialIdx);
  });
  if ($testCards.length > 1) {
    setInterval(function() {
      testimonialIdx = (testimonialIdx + 1) % $testCards.length;
      showTestimonial(testimonialIdx);
    }, 5000);
  }

  // ====== FAQ ACCORDION ======
  $(document).on('click', '.faq-question', function() {
    var $item = $(this).parent('.faq-item');
    if ($item.hasClass('active')) {
      $item.removeClass('active');
    } else {
      $('.faq-item').removeClass('active');
      $item.addClass('active');
    }
  });

})(jQuery);
