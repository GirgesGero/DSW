/* ============================================================
   DSW Products - Central Product Data
   All products rendered from this file only (no HTML duplication)
   ============================================================ */
var DSW = DSW || {};

function formatPrice(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

DSW.products = [
  {
    id: 'fb-bronze', name: 'الباقة البرونزية', nameEn: 'Bronze Package',
    category: 'facebook', price: 1000, originalPrice: 1200,
    badge: '🥉', color: '#CD7F32',
    image: 'images/product-bronze.jpg',
    features: ['انشاء اعلان لمدة 10 ايام', 'انشاء منشور الاعلان', 'انشاء استوري احترافي'],
    delivery: '3-5 أيام', featured: false, label: '', sortOrder: 1,
    description: 'باقة مثالية للبدء في الإعلان على فيسبوك'
  },
  {
    id: 'fb-silver', name: 'الباقة الفضية', nameEn: 'Silver Package',
    category: 'facebook', price: 1400, originalPrice: 1750,
    badge: '🥈', color: '#A8A9AD',
    image: 'images/product-silver.jpg',
    features: ['انشاء اعلان لمدة 10 ايام', 'انشاء منشور الاعلان', 'انشاء استوري احترافي', 'فيديو موشن احترافي بالمونتاج'],
    delivery: '5-7 أيام', featured: false, label: '', sortOrder: 2,
    description: 'باقة متطورة مع فيديو موشن احترافي'
  },
  {
    id: 'fb-gold', name: 'الباقة الذهبية', nameEn: 'Gold Package',
    category: 'facebook', price: 2400, originalPrice: 2800,
    badge: '🥇', color: '#FFD700',
    image: 'images/product-gold.jpg',
    features: ['انشاء عدد 2 اعلان لمدة 10 ايام', 'انشاء منشور الاعلان', 'انشاء عدد 2 استوري احترافي', 'عدد 1 فيديو موشن احترافي'],
    delivery: '7-10 أيام', featured: true, label: 'الأكثر طلباً', sortOrder: 3,
    description: 'الباقة الأكثر شعبية مع إعلانين وفيديو موشن'
  },
  {
    id: 'fb-diamond', name: 'الباقة الماسية', nameEn: 'Diamond Package',
    category: 'facebook', price: 3400, originalPrice: 4000,
    badge: '💎', color: '#4DE8F4',
    image: 'images/product-diamond.jpg',
    features: ['انشاء عدد 3 اعلانات مدة كل 10 ايام', 'انشاء منشور الاعلانات', 'انشاء عدد 3 استوري احترافي', 'عدد 1 فيديو موشن احترافي'],
    delivery: '7-10 أيام', featured: false, label: '', sortOrder: 4,
    description: 'باقة متكاملة مع 3 إعلانات ومحتوى غني'
  },
  {
    id: 'fb-platinum', name: 'الباقة البلاتينية', nameEn: 'Platinum Package',
    category: 'facebook', price: 5500, originalPrice: 7000,
    badge: '🏆', color: '#E5E4E2',
    image: 'images/product-platinum.jpg',
    features: ['انشاء عدد 3 اعلانات لمدة 10 ايام', 'انشاء 15 منشور مجدول', 'انشاء 15 استوري احترافي مجدول', 'عدد 3 فيديو موشن احترافي'],
    delivery: '10-14 أيام', featured: false, label: '', sortOrder: 5,
    description: 'الباقة الشاملة لإدارة متكاملة للحملات الإعلانية'
  },
  {
    id: 'fb-page-design', name: 'تصميم صفحة فيس بوك', nameEn: 'Facebook Page Design',
    category: 'facebook', price: 500, originalPrice: 1000,
    badge: '📄', color: '#1877F2',
    image: 'images/product-page-design.jpg',
    features: ['انشاء الصفحة بالكامل', 'اضافة 8 بوستات احترافية', 'انشاء 3 ريلز احترافي', 'هوية بصرية كاملة', 'تصميم لوجو', 'تصميم غلاف احترافي', 'كتابة السيرة الذاتية'],
    delivery: '3-5 أيام', featured: false, label: 'أفضل سعر', sortOrder: 6,
    description: 'تصميم احترافي كامل لصفحة فيسبوك بهوية بصرية مميزة'
  },
  {
    id: 'ig-motion', name: 'فيديو موشن احترافي', nameEn: 'Motion Video',
    category: 'instagram', price: 350, originalPrice: 400,
    badge: '🎬', color: '#E4405F',
    image: 'images/product-motion.jpg',
    features: ['صناعة وكتابة الاسكريبت', 'اضافة الفويس اوفر', 'اضافة مؤثرات صوتية', 'اضافة وانتاج المشاهد'],
    delivery: '2-4 أيام', featured: false, label: '', sortOrder: 1,
    description: 'فيديو موشن احترافي للحملات الإعلانية', note: 'فيديو Veo3 بتكلفة 750 ج.م'
  },
  {
    id: 'ig-management', name: 'ادارة ونشر علي الصفحة', nameEn: 'Page Management',
    category: 'instagram', price: 1500, originalPrice: null,
    badge: '📊', color: '#833AB4',
    image: 'images/product-management.jpg',
    features: ['نشر 30 منشور مجدول', 'نشر 30 استوري احترافي مجدول', 'تصميم كامل للمحتوي'],
    delivery: 'شهري', featured: false, label: '', sortOrder: 2,
    description: 'إدارة كاملة لصفحة الانستجرام مع نشر مؤتمت'
  },
  {
    id: 'ig-replies', name: 'ادارة الردود علي الرسائل', nameEn: 'Message Management',
    category: 'instagram', price: 1500, originalPrice: null,
    badge: '💬', color: '#25D366',
    image: 'images/product-replies.jpg',
    features: ['ادارة الردود علي الرسائل', 'متابعة الطلبات', 'تقرير مفصل شهري'],
    delivery: 'شهري', featured: false, label: '', sortOrder: 3,
    description: 'خدمة الرد على رسائل العملاء بشكل احترافي'
  },
  {
    id: 'tt-motion', name: 'فيديو موشن احترافي - تيك توك', nameEn: 'TikTok Motion',
    category: 'tiktok', price: 350, originalPrice: 400,
    badge: '🎬', color: '#010101',
    image: 'images/product-motion.jpg',
    features: ['صناعة وكتابة الاسكريبت', 'اضافة الفويس اوفر', 'اضافة مؤثرات صوتية', 'اضافة وانتاج المشاهد'],
    delivery: '2-4 أيام', featured: false, label: '', sortOrder: 1,
    description: 'فيديو موشن احترافي لتيك توك', note: 'فيديو Veo3 بتكلفة 750 ج.م'
  }
];

DSW.categories = [
  { id: 'all', name: 'الكل', icon: 'fas fa-th-large' },
  { id: 'facebook', name: 'فيس بوك', icon: 'fab fa-facebook' },
  { id: 'instagram', name: 'انستجرام', icon: 'fab fa-instagram' },
  { id: 'tiktok', name: 'تيك توك', icon: 'fab fa-tiktok' }
];

DSW.compareList = [];
DSW.discountCode = '';
DSW.discountPercent = 0;
DSW.vatRate = 0.14;
DSW.discountCodes = { 'DSW10': 10, 'DSW20': 20, 'WELCOME': 15 };

DSW.showToast = function(msg, icon) {
  if (icon === undefined) icon = 'fa-check-circle';
  var $c = $('.toast-container');
  var $t = $('<div class="toast-notification"><i class="fas ' + icon + '"></i> ' + msg + '</div>');
  $c.append($t);
  setTimeout(function() { $t.remove(); }, 3200);
};