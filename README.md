# موقع جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية — فرع المنارة مراكش (`A.C.E.E.C.D.S`)

موقع إلكتروني ثابت (HTML5 / CSS3 / JavaScript) باللغة العربية (`RTL`)، بألوان مستوحاة مباشرة من الشعار الرسمي للجمعية (`assets/logo.png`)، وجاهز للنشر المباشر على **GitHub Pages** أو **Netlify**.

## هيكلة الملفات

```text
aceecds-menara-website/
├── index.html          # الصفحة الرئيسية الكاملة بجميع الأقسام الـ 8
├── styles.css          # نظام الألوان والتصميم المستوحى من الشعار
├── script.js           # الفلترة، Lightbox، التحقق من نموذج التواصل، والتنقل المتجاوب
├── assets/
│   ├── logo.png        # شعار الجمعية الرسمي (PNG دائري بخلفية شفافة)
│   ├── favicon.png     # أيقونة التبويب (64×64)
│   ├── photos/         # الصور الميدانية الحقيقية لأنشطة فرع المنارة
│   └── docs/
│       └── manara-al-ibdaa-2026-2027.pdf   # كتاب الحصيلة الرسمي (34 صفحة)
└── README.md
```

## ربط نموذج التواصل بـ Formspree

افتح `index.html` وابحث عن السطر:

```html
<form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
```

واستبدل `YOUR_FORM_ID` بمعرّف النموذج الخاص ببريد الجمعية في Formspree، وسيعمل الإرسال فوراً.

## النشر السريع

- **Netlify Drop:** اسحب مجلد `aceecds-menara-website` وأفلته في لوحة Netlify Drop.
- **GitHub Pages:** ارفع ملفات المجلد إلى مستودع GitHub وفعّل GitHub Pages من `Settings → Pages`.
