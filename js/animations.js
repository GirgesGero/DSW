/* ============================================================
   DSW ANIMATIONS - GSAP + ScrollTrigger + Motion Design
   ============================================================ */

// ====== PAGE TRANSITION (Exit before link click) ======
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="javascript"]):not([href^="mailto"]):not([href^="tel"]):not(.cart-toggle):not(.qty-btn):not(.cart-item-remove):not(.btn-add-cart)').forEach(function(link) {
    var href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('//')) return;
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var target = this.href;
      var tl = gsap.timeline({ onComplete: function() { window.location.href = target; } });
      tl.to('#page-transition', { scaleY: 1, transformOrigin: 'bottom', duration: 0.4, ease: 'power3.inOut' });
    });
  });
});

// ====== PAGE TRANSITION OVERLAY ======
var trans = document.createElement('div');
trans.id = 'page-transition';
trans.style.cssText = 'position:fixed;inset:0;z-index:99998;background:var(--gradient-primary);transform:scaleY(0);transform-origin:top;pointer-events:none;';
document.body.appendChild(trans);

// ====== LOADING SCREEN REVEAL (2-Second Premium Entrance) ======
window.addEventListener('load', function() {
  var preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  var tl = gsap.timeline();
  // Fill progress bar smoothly over 1.6 seconds, then fade out preloader over 0.4 seconds (Total 2.0s duration)
  tl.to('.loader-progress-bar', { width: '100%', duration: 1.6, ease: 'power1.inOut' })
    .to(preloader, { opacity: 0, duration: 0.4, ease: 'power2.out', onComplete: function() {
      preloader.classList.add('hide');
    }})
    .from('.site-header', { y: -40, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' }, '-=0.1')
    .from('.hero-title', { y: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
    .from('.hero-desc', { y: 30, opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.25')
    .from('.hero-actions > *', { y: 20, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'back.out(1.5)' }, '-=0.2')
    .from('.hero-image-wrapper', { x: 50, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.35');
});

// ====== SCROLLTRIGGER: Register Plugin ======
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ====== SCROLL REVEAL: All sections ======
function initScrollReveal() {
  gsap.utils.toArray('[data-anim="up"]').forEach(function(el) {
    gsap.fromTo(el, { y: 60, opacity: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
    });
  });
  gsap.utils.toArray('[data-anim="left"]').forEach(function(el) {
    gsap.fromTo(el, { x: -80, opacity: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 85%' },
      x: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
    });
  });
  gsap.utils.toArray('[data-anim="right"]').forEach(function(el) {
    gsap.fromTo(el, { x: 80, opacity: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 85%' },
      x: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
    });
  });
  gsap.utils.toArray('[data-anim="zoom"]').forEach(function(el) {
    gsap.fromTo(el, { scale: 0.8, opacity: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 85%' },
      scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out'
    });
  });
  gsap.utils.toArray('[data-anim="scale"]').forEach(function(el) {
    gsap.fromTo(el, { scaleX: 0 }, {
      scrollTrigger: { trigger: el, start: 'top 80%' },
      scaleX: 1, transformOrigin: 'right', duration: 0.9, ease: 'power4.out'
    });
  });
}
initScrollReveal();

// ====== SECTION TITLE TEXT ANIMATION ======
function initTextAnimations() {
  gsap.utils.toArray('.section-title, .hero-title, .page-header h1').forEach(function(title) {
    if (title.querySelector('span, em, strong, a, br')) return;
    var text = title.textContent.trim();
    
    // Detect if the text contains Arabic characters to split by word instead of character.
    // This preserves Arabic cursive letters connection.
    var hasArabic = /[\u0600-\u06FF]/.test(text);
    
    if (hasArabic) {
      var words = text.split(/\s+/);
      title.innerHTML = '';
      words.forEach(function(word, idx) {
        var span = document.createElement('span');
        span.textContent = word;
        span.style.display = 'inline-block';
        // Add space after word if it is not the last word
        if (idx < words.length - 1) {
          span.style.marginLeft = '0.3em';
        }
        title.appendChild(span);
      });
      var childAnim = title.querySelectorAll('span');
      gsap.fromTo(childAnim, { y: 30, opacity: 0 }, {
        scrollTrigger: { trigger: title, start: 'top 85%' },
        y: 0, opacity: 1, duration: 0.6,
        stagger: 0.08, ease: 'power2.out'
      });
    } else {
      var chars = text.split('');
      title.innerHTML = '';
      chars.forEach(function(char) {
        var span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.display = 'inline-block';
        title.appendChild(span);
      });
      var childAnim = title.querySelectorAll('span');
      gsap.fromTo(childAnim, { y: 40, rotateX: -90, opacity: 0 }, {
        scrollTrigger: { trigger: title, start: 'top 80%' },
        y: 0, rotateX: 0, opacity: 1, duration: 0.5,
        stagger: 0.03, ease: 'back.out(1.7)'
      });
    }
  });
}
initTextAnimations();

// ====== HERO PARTICLES (Refined to Light Blue & White Cyber Stars) ======
function initHeroParticlesGSAP() {
  var hero = document.querySelector('#banner, .hero-section, .shop-hero, .page-header');
  if (!hero) return;
  var container = hero.querySelector('.hero-particles') || (function() {
    var c = document.createElement('div');
    c.className = 'hero-particles';
    c.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2;';
    hero.prepend(c);
    return c;
  })();
  container.innerHTML = ''; // clear any old particles
  
  // Cool light blue, cyan, and translucent white palette matching the primary tech colors
  var colors = ['rgba(165, 205, 215, 0.45)', 'rgba(32, 96, 136, 0.25)', 'rgba(255, 255, 255, 0.35)', 'rgba(135, 206, 235, 0.35)'];
  var shapes = ['circle', 'diamond'];
  
  for (var i = 0; i < 35; i++) {
    var p = document.createElement('div');
    var size = 4 + Math.random() * 8; // elegant small sizes
    var shape = shapes[Math.floor(Math.random() * shapes.length)];
    var color = colors[Math.floor(Math.random() * colors.length)];
    
    var shapeStyle = '';
    if (shape === 'circle') {
      shapeStyle = 'border-radius: 50%; background: ' + color + ';';
    } else if (shape === 'diamond') {
      shapeStyle = 'transform: rotate(45deg); border-radius: 1px; background: ' + color + ';';
    }
    
    var isBlurry = Math.random() > 0.6;
    var shadow = isBlurry ? 'box-shadow: 0 0 8px ' + color + ';' : '';
    var blurFilter = isBlurry ? 'filter: blur(1.5px);' : '';
    
    p.style.cssText = 'position:absolute;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + size + 'px;height:' + size + 'px;' + shapeStyle + shadow + blurFilter;
    container.appendChild(p);
    
    var rotationValue = (shape === 'diamond') ? (Math.random() > 0.5 ? 180 : -180) : 0;
    
    gsap.to(p, {
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200,
      rotation: rotationValue,
      opacity: 0.15 + Math.random() * 0.45,
      scale: 0.6 + Math.random() * 1.5,
      duration: 8 + Math.random() * 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: Math.random() * 4
    });
  }
}
initHeroParticlesGSAP();

// ====== COUNTER ANIMATION (reads data-target) ======
function initCounters() {
  gsap.utils.toArray('.counter-item .num').forEach(function(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    if (!target) return;
    el.textContent = '0';
    var obj = { val: 0 };
    gsap.to(obj, {
      val: target, duration: 2, ease: 'power3.out',
      scrollTrigger: { trigger: el.closest('.counter-item') || el, start: 'top 85%' },
      onUpdate: function() {
        el.textContent = Math.round(obj.val).toLocaleString() + '+';
      }
    });
  });
}
initCounters();

// ====== MOUSE INTERACTION: Magnetic Buttons ======
function initMagnetic() {
  gsap.utils.toArray('.btn-primary-custom, .btn-outline-custom, .btn-light-custom, .header-cta').forEach(function(btn) {
    btn.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      gsap.to(this, { x: x * 0.2, y: y * 0.2, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function() {
      gsap.to(this, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });
}
initMagnetic();

// ====== MOUSE INTERACTION: Spotlight ======
function initSpotlight() {
  var cards = gsap.utils.toArray('.flip-card, .service-card, .portfolio-page-item, .about-feat-item');
  cards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty('--spot-x', x + '%');
      this.style.setProperty('--spot-y', y + '%');
    });
  });
}
initSpotlight();

// ====== FLOATING ANIMATION ======
function initFloating() {
  gsap.utils.toArray('[data-float]').forEach(function(el) {
    var intensity = parseFloat(el.getAttribute('data-float')) || 1;
    gsap.to(el, {
      y: -15 * intensity,
      duration: 3 + Math.random() * 2,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
      delay: Math.random() * 2
    });
  });
  // Auto-float some elements
  gsap.utils.toArray('.hero-badge, .section-badge, .about-exp-badge').forEach(function(el) {
    gsap.to(el, {
      y: -8, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  });
}
initFloating();

// ====== PARALLAX ON SCROLL ======
function initParallax() {
  gsap.utils.toArray('[data-parallax]').forEach(function(el) {
    var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
    gsap.to(el, {
      y: function() { return -(el.getBoundingClientRect().top - window.innerHeight) * speed; },
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });
}
initParallax();

// ====== PARALLAX REVEAL ON SPOTLIGHTS ======
function initParallaxReveal() {
  // Reveal spotlight section images with a modern zoom & clip path
  gsap.utils.toArray('.spotlight').forEach(function(spot) {
    var imgWrapper = spot.querySelector('.image.fit.main');
    var img = spot.querySelector('.image.fit.main img');
    if (!imgWrapper || !img) return;
    
    // Scale and clip path reveal scrub
    gsap.fromTo(imgWrapper, {
      clipPath: 'polygon(10% 10%, 90% 10%, 90% 90%, 10% 90%)'
    }, {
      scrollTrigger: {
        trigger: spot,
        start: 'top bottom',
        end: 'top 30%',
        scrub: 1.2
      },
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      ease: 'power2.out'
    });
    
    // Parallax scrolling offset
    gsap.fromTo(img, {
      yPercent: -12,
      scale: 1.15
    }, {
      scrollTrigger: {
        trigger: spot,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      yPercent: 12,
      scale: 1.0,
      ease: 'none'
    });
  });
}
initParallaxReveal();

// ====== TIMELINE: Service Cards Stagger ======
function initServiceReveal() {
  var containers = document.querySelectorAll('.services-grid, .portfolio-grid, .row.g-4');
  containers.forEach(function(container) {
    if (container.classList.contains('dsw-staggered')) return;
    var cards = container.querySelectorAll(':scope > [data-anim]');
    if (cards.length > 1) {
      container.classList.add('dsw-staggered');
      gsap.fromTo(cards, { y: 60, opacity: 0 }, {
        scrollTrigger: { trigger: container, start: 'top 80%' },
        y: 0, opacity: 1, duration: 0.6,
        stagger: 0.12, ease: 'power3.out'
      });
    }
  });
}
initServiceReveal();

// ====== NAVBAR SCROLL HIDE - Moved to navigation.js ======

// ====== SCROLL PROGRESS BAR ======
function initScrollProgress() {
  var bar = document.querySelector('.scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.style.cssText = 'position:fixed;top:0;left:0;width:0%;height:3px;background:linear-gradient(90deg,var(--primary),var(--accent));z-index:99999;transition:width 0.1s linear;border-radius:0 3px 3px 0;';
    document.body.appendChild(bar);
  }
  window.addEventListener('scroll', function() {
    var h = document.documentElement;
    var pct = (h.scrollTop || document.body.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}
initScrollProgress();

// ====== SMOOTH SCROLL FOR ANCHOR LINKS ======
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var href = this.getAttribute('href');
    if (href === '#' || href.length < 2) return;
    e.preventDefault();
    var target = document.querySelector(href);
    if (target) {
      gsap.to(window, { scrollTo: { y: target, offsetY: 80 }, duration: 1, ease: 'power3.inOut' });
    }
  });
});

// ====== REVEAL ON RESIZE (Refresh ScrollTrigger) ======
window.addEventListener('resize', function() {
  ScrollTrigger.refresh();
});



