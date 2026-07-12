# PRD V2.0: المتجر الإلكتروني - Digital Systems World

## 1. المنتجات (الباقات) — 10 منتجات

### فيس بوك (6)

| الباقة | السعر | الأصلي | الخصم | الميزات |
|--------|-------|--------|-------|---------|
| البرونزية 🥉 | 1,000 ج.م | 1,200 ج.م | 17% | اعلان 10 أيام، منشور، استوري |
| الفضية 🥈 | 1,400 ج.م | 1,750 ج.م | 20% | برونزية + فيديو موشن |
| الذهبية 🥇 | 2,400 ج.م | 2,800 ج.م | 14% | 2 إعلان، 2 استوري، 1 فيديو |
| الماسية 💎 | 3,400 ج.م | 4,000 ج.م | 15% | 3 إعلانات، 3 استوري، 1 فيديو |
| البلاتينية 🏆 | 5,500 ج.م | 7,000 ج.م | 21% | 3 إعلانات، 15 منشور، 15 استوري، 3 فيديو |
| تصميم صفحة FB 📄 | 500 ج.م | 1,000 ج.م | 50% | صفحة كاملة، 8 بوستات، 3 ريلز، هوية، لوجو |

### انستجرام (3)

| الباقة | السعر | الميزات |
|--------|-------|---------|
| فيديو موشن 🎬 | 350 ج.م | اسكريبت، فويس اوفر، مؤثرات، مشاهد |
| إدارة ونشر 📊 | 1,500 ج.م | 30 منشور، 30 استوري، تصميم |
| إدارة ردود 💬 | 1,500 ج.م | ردود، متابعة، تقرير شهري |

### تيك توك (1)

| الباقة | السعر | الميزات |
|--------|-------|---------|
| فيديو موشن 🎬 | 350 ج.م | نفس مواصفات موشن انستجرام |

ملحوظة: فيديو Veo3 بتكلفة 750 ج.م

## 2. التقنيات

| التقنية | الاستخدام |
|---------|-----------|
| HTML5 + CSS3 | الهيكل والتنسيق (بدون React/Next.js) |
| JavaScript (jQuery) | التفاعلات (Frontend فقط) |
| Bootstrap 5.3 RTL | الشبكة والنماذج |
| GSAP 3.12.5 | جميع الأنيميشن (ScrollTrigger, TextPlugin, ScrollToPlugin) |
| Font Awesome 6 | الأيقونات |
| Google Fonts | Cairo (عربي) + Inter + Space Grotesk + Poppins |
| localStorage | حفظ السلة، كود الخصم، السمة (Dark Mode) |
| EmailJS | إرسال الطلب إلى البريد (مع fallback mailto) |
| Python http.server | السيرفر المحلي |

## 3. نظام الألوان V2

| اللون | الاستخدام | Hex/RGB |
|-------|-----------|---------|
| Dark Blue (أساسي) | خلفيات، عناوين | `#0a1929` |
| Royal Blue | تدرجات، توهج | `#1a5a8a` |
| Tech Blue | أزرار، عناصر تفاعلية | `#206088` |
| Light Blue | توهج، خلفيات فاتحة | `#A5CDD7` |
| Red (Accent) | أزرار CTA، تنبيهات | `#E63946` |
| White | نصوص على داكن | `#FFFFFF` |
| Glass | بطاقات شفافة | `rgba(255,255,255,0.08)` |

## 4. هيكل الموقع V2 (Modular)

```
DSW/
├── index.html, about.html, services.html,
│   portfolio.html, shop.html, contact.html
├── css/
│   ├── variables.css      // المتغيرات + Dark Mode + Glass
│   ├── reset.css          // RTL + unicode-bidi + Base
│   ├── layout.css         // Header, Navbar, Hero, Footer
│   ├── components.css     // Buttons, Cards, Glass, Glow, Testimonials, FAQ
│   ├── shop.css           // 3D Flip, Compare, Cart, Checkout
│   ├── animations.css     // Keyframes + GSAP helpers
│   └── responsive.css     // 5 Media Queries
├── js/
│   ├── products.js        // بيانات 10 منتجات (لا تكرار HTML)
│   ├── cart.js            // سلة + LocalStorage + CRUD
│   ├── checkout.js        // Checkout + خصم + VAT + إيميل
│   ├── navigation.js      // Header, Scroll, Theme, FAQ
│   ├── animations.js      // GSAP: ScrollTrigger, Text, Particles
│   ├── shop.js            // Render, Filter, Sort, Compare
│   └── main.js            // Init فقط
├── images/                // 24 صورة
├── assets/ icons/ fonts/ videos/ animations/
├── sitemap.xml
└── PRD.md
```

## 5. تدفق الشراء

1. تصفح ← تصفية (فيس/انستجرام/تيك توك) ← فرز (سعر/شهرة) ← بحث
2. Flip card ← معاينة سريعة ← مقارنة (2+ منتجات)
3. إضافة إلى السلة ← Fly-to-cart animation ← Toast
4. فتح السلة الجانبية ← تعديل الكمية ← حذف
5. إتمام الطلب ← النموذج: اسم، شركة، هاتف، إيميل، دولة، مدينة، عنوان، ملاحظات
6. كود خصم (اختياري): `DSW10`=10%, `DSW20`=20%, `WELCOME`=15%
7. حساب VAT 14% تلقائي ← عرض الإجمالي
8. إرسال ← EmailJS (أو mailto fallback) ← Success screen + Confetti + رقم طلب

## 6. الميزات التفاعلية V2

- **3D Flip Cards** (أمام: أيقونة+اسم+سعر، خلف: مميزات+مدة+زر)
- **Quick View Modal**
- **مقارنة المنتجات** (جدول مقارنة يصل لـ 2+ منتج)
- **بحث فوري** + **تصفيف** + **فرز**
- **Fly-to-cart Animation**
- **GSAP:** ScrollTrigger reveal, Text Split, Particles, Magnetic, Parallax, Floating
- **Page Transition** (exit animation قبل التنقل)
- **Loading Screen** (شعار + progress bar)
- **Scroll Progress Bar**
- **Dark Mode** (زر في النافبار + localStorage)
- **واتساب عائم** (pulse animation)
- **Back to Top**
- **Toast Notifications**
- **Glass morphism** (.glass-card)
- **Glow Effects** (.glow-text, .glow-border)
- **RTL** كامل (`unicode-bidi: plaintext`)
- **SEO:** OG/Twitter Cards، JSON-LD، Sitemap XML
- **Testimonials Carousel** (4 شهادات، auto-rotate 5ث)
- **Clients Marquee** (شريط متحرك)
- **FAQ Accordion** (5 أسئلة في صفحة الخدمات)

## 7. كوبونات الخصم

| الكود | الخصم |
|-------|-------|
| `DSW10` | 10% |
| `DSW20` | 20% |
| `WELCOME` | 15% |

## 8. بيانات التواصل

- **الهاتف:** 01555545531
- **الإيميل:** Info@DigitalSystemsWorld.com
- **العنوان:** السواح – القاهرة - 54 شارع ترعة الاسماعيلية
- **واتساب:** wa.me/201555545531
- **فيسبوك:** /Digital.Systems.World
- **انستجرام:** /Digital.Systems.ADS

## 9. قائمة المهام المتبقية

- [ ] تفعيل EmailJS (استبدال `YOUR_USER_ID` في shop.html:40 + checkout.js:73)
- [ ] رفع الموقع إلى استضافة حقيقية
- [ ] إضافة صور حقيقية للعملاء (testimonial-1.jpg)
- [ ] تحويل الصور إلى WebP
- [ ] اختبار على أجهزة حقيقية (iPhone، Android، iPad)
