/* ==========================================================================
   الوظائف التفاعلية لموقع جمعية الإبداعات — فرع المنارة مراكش (A.C.E.E.C.D.S)
   بدون مكتبات خارجية ثقيلة | جاهز للنشر المباشر على GitHub Pages / Netlify
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. بيانات برنامج موسم 2026/2027 مصنّفة حسب الفئات الخمس المطلوبة
     ------------------------------------------------------------------------ */
  const CATEGORY_META = {
    art: { label: "أنشطة فنية وتربوية", badge: "badge-art" },
    kids: { label: "صباحيات الأطفال والألعاب", badge: "badge-kids" },
    national: { label: "وطنية وتضامنية", badge: "badge-national" },
    science: { label: "علمية وتمكين", badge: "badge-science" },
    camp: { label: "مخيم القرب", badge: "badge-camp" }
  };

  const PROGRAM_ITEMS = [
    // أنشطة فنية وتربوية
    {
      category: "art",
      title: "افتتاح الموسم التربوي 2026/2027",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act01_opening_stage.jpg",
      desc: "الانطلاقة الرسمية لأنشطة الموسم وسط حضور وازن للأسر والأطفال وأطر الفرع وفقرات تعريفية وحفل ضيافة."
    },
    {
      category: "art",
      title: "ورشة «العقيق» والأعمال اليدوية",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act02_beads_workshop.jpg",
      desc: "تنمية المهارات الدقيقة والحس الجمالي لدى الأطفال عبر صناعة أساور وإبداعات يدوية متناسقة الألوان."
    },
    {
      category: "art",
      title: "ورشة الأوريغامي (فن طيّ الورق)",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act14_origami_hall.jpg",
      desc: "تحويل الورق البسيط إلى مجسمات فنية متقنة تجمع بين الدقة والصبر والتعلم الممتع."
    },
    {
      category: "art",
      title: "ورشة المطالعة «دار الشباب تقرأ»",
      date: "أكتوبر 2026",
      location: "مكتبة دار الشباب الضحى",
      image: "assets/photos/act05_reading_room.jpg",
      desc: "ترسيخ الصلة بالكتاب وتوسيع المدارك المعرفية واللغوية عبر تشكيلة متنوعة من القصص والكتب."
    },
    {
      category: "art",
      title: "ورشة التعبير بالألوان",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act07_coloring.jpg",
      desc: "فضاء فني حر للتعبير البصري وإطلاق الخيال الإبداعي عبر الرسم والتلوين."
    },
    {
      category: "art",
      title: "لعبة «القصة التي لا تنتهي»",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/education.jpg",
      desc: "نشاط تفاعلي للسرد القصصي الجماعي ينقل الطفل من موقع المتلقي إلى موقع المؤلف المشارك."
    },
    {
      category: "art",
      title: "ورشة أناشيد عيد الاستقلال (الذكرى 71)",
      date: "18 نونبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/culture.jpg",
      desc: "تنمية المواهب الصوتية والفنية وترسيخ قيم المواطنة وحب الوطن والذاكرة الوطنية."
    },

    // أيام وصباحيات الأطفال والألعاب
    {
      category: "kids",
      title: "صبيحة للأطفال والتنشيط التربوي",
      date: "11 أكتوبر و22 نونبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act03_fun_morning_group.jpg",
      desc: "محطتان مليئتان بالبهجة والألعاب الجماعية والهواء الطلق لتعزيز الاندماج وروح الفريق."
    },
    {
      category: "kids",
      title: "لعبة «الحلزون» التفاعلية",
      date: "18 أكتوبر 2026",
      location: "الساحة الخارجية لدار الشباب",
      image: "assets/photos/act06_snail_game.jpg",
      desc: "لعبة حركية ومعرفية بخانات مرقمة وتحديات تربوية تنمي التركيز والتعاون واحترام القواعد."
    },
    {
      category: "kids",
      title: "عرض فيلم تربوي وألعاب داخلية",
      date: "2 نونبر 2026",
      location: "قاعة العروض بدار الشباب",
      image: "assets/photos/act10_indoor_games.jpg",
      desc: "جمع بين التربية على الصورة والنقاش التفاعلي، وتحديات الألعاب الداخلية لتنمية الذكاء الجماعي والتوازن."
    },
    {
      category: "kids",
      title: "صبحية الألعاب الشعبية",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act09_cinema_evening.jpg",
      desc: "إحياء الموروث الثقافي غير المادي وتعزيز الصداقة والتعاون واللعب النظيف بين الأطفال."
    },

    // مبادرات ومناسبات وطنية وتضامنية
    {
      category: "national",
      title: "شراكة مدرسة «المنظر الجميل»",
      date: "أكتوبر 2026",
      location: "مدرسة المنظر الجميل – مراكش",
      image: "assets/photos/act04_school_courtyard.jpg",
      desc: "أمسية تربوية وترفيهية للانفتاح على المحيط المدرسي جمعت التنشيط الجماعي وورشات التلوين."
    },
    {
      category: "national",
      title: "مسابقة ثقافية بمناسبة عيد الوحدة",
      date: "25 أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act08_unity_quiz_jury.jpg",
      desc: "تعميق الوعي الوطني وتنمية روح البحث والتنافس الإيجابي بين الفرق المشاركة تحت إشراف لجنة التحكيم."
    },
    {
      category: "national",
      title: "حملة نظافة بمناسبة المسيرة الخضراء (51)",
      date: "نونبر 2026",
      location: "مرافق وقاعات دار الشباب الضحى",
      image: "assets/photos/act11_clean_group.jpg",
      desc: "حملة شاملة بشراكة مع إدارة دار الشباب لترسيخ ثقافة النظافة والمحافظة على الممتلكات العمومية."
    },
    {
      category: "national",
      title: "حملة تضامنية لفائدة المشردين",
      date: "موسم 2026/2027",
      location: "مقاطعة المنارة – مراكش",
      image: "assets/photos/act13_solidarity_meals.jpg",
      desc: "تجهيز وتوزيع وجبات غذائية وأكياس تضامنية لترسيخ قيم الرحمة والتكافل وحفظ الكرامة الإنسانية."
    },
    {
      category: "national",
      title: "زيارة تضامنية إلى دار الأطفال باب أغمات",
      date: "موسم 2026/2027",
      location: "دار الأطفال باب أغمات – مراكش",
      image: "assets/photos/solidarity.jpg",
      desc: "فقرات تربوية وترفيهية وإبداعية لرسم البسمة على وجوه الأطفال وترسيخ قيم التآخي."
    },

    // مبادرات علمية وتمكين
    {
      category: "science",
      title: "مختبر العلماء الصغار",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act12_science_lab.jpg",
      desc: "تجارب علمية تطبيقية في السوائل والمحاليل لتنمية الفضول والاستكشاف والعمل الجماعي."
    },
    {
      category: "science",
      title: "نشاط «المهندس الصغير»",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/hero.jpg",
      desc: "تحديات بناء وتصميم مصغّرة تنمي التفكير الهندسي والتخطيط وتحويل الأفكار إلى منجزات ملموسة."
    },
    {
      category: "science",
      title: "برلمان طفل الإبداعات",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act08_unity_quiz_hall.jpg",
      desc: "محاكاة برلمانية وديمقراطية تدرب الأطفال على الحوار والتصويت والقيادة وتحمل المسؤولية."
    },
    {
      category: "science",
      title: "الأيام التكوينية للأطر والمنشطين",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/training.jpg",
      desc: "عروض وورشات تطبيقية في تقنيات التنشيط التربوي وبيداغوجية الأناشيد لتأهيل الأطر الشابة."
    },

    // مخيم القرب
    {
      category: "camp",
      title: "مخيم القرب المختلط (3 أيام)",
      date: "برنامج 3 أيام",
      location: "دار الشباب الضحى – أبواب مراكش",
      image: "assets/photos/menara.jpg",
      desc: "تجربة تخييم تربوية داخل الحي تشمل ورشات الرسم، المسرح، الإعلاميات، السوروبان، الأوريغامي والرياضة."
    }
  ];

  /* ------------------------------------------------------------------------
     2. بيانات معرض الصور (صور حقيقية مستخرجة من كتاب الجمعية)
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    { category: "art", title: "افتتاح الموسم التربوي 2026/2027", date: "أكتوبر 2026", src: "assets/photos/act01_opening_stage.jpg", desc: "الجلسة الافتتاحية أمام لافتة جمعية الإبداعات فرع المنارة مراكش." },
    { category: "art", title: "حضور الأسر والأطفال", date: "أكتوبر 2026", src: "assets/photos/act01_opening_audience.jpg", desc: "أجواء أسرية دافئة خلال حفل الافتتاح بدار الشباب الضحى." },
    { category: "art", title: "ورشة العقيق", date: "أكتوبر 2026", src: "assets/photos/act02_beads_workshop.jpg", desc: "إبداعات يدوية متميزة وتناسق للألوان بإشراف مؤطرات الفرع." },
    { category: "kids", title: "الصبيحة الترفيهية للأطفال", date: "11 أكتوبر 2026", src: "assets/photos/act03_fun_morning_group.jpg", desc: "لقطة جماعية مع الأطفال والأطر والشخصيات الكرتونية." },
    { category: "national", title: "شراكة مدرسة المنظر الجميل", date: "أكتوبر 2026", src: "assets/photos/act04_school_courtyard.jpg", desc: "تنشيط جماعي حماسي بساحة المدرسة بمراكش." },
    { category: "national", title: "ورشات التلوين بالمدرسة", date: "أكتوبر 2026", src: "assets/photos/act04_school_smiles.jpg", desc: "مواكبة تربوية وإدماج إيجابي للتلاميذ داخل الأقسام." },
    { category: "art", title: "«دار الشباب تقرأ»", date: "أكتوبر 2026", src: "assets/photos/act05_reading_room.jpg", desc: "باقة متنوعة من القصص والكتب لتحبيب القراءة للناشئة." },
    { category: "kids", title: "لعبة الحلزون", date: "18 أكتوبر 2026", src: "assets/photos/act06_snail_game.jpg", desc: "نشاط تفاعلي وحركي بالساحة الخارجية لدار الشباب." },
    { category: "art", title: "التعبير بالألوان", date: "أكتوبر 2026", src: "assets/photos/act07_coloring.jpg", desc: "أجواء هادئة وإبداع بصري حر للأطفال." },
    { category: "national", title: "مسابقة عيد الوحدة", date: "25 أكتوبر 2026", src: "assets/photos/act08_unity_quiz_jury.jpg", desc: "لجنة التحكيم والتنقيط بإشراف أطر فرع المنارة." },
    { category: "kids", title: "أمسية الفيلم التربوي", date: "أكتوبر 2026", src: "assets/photos/act09_cinema_evening.jpg", desc: "اندماج الأطفال في متابعة العرض السينمائي التربوي." },
    { category: "kids", title: "ورشة الألعاب الداخلية", date: "2 نونبر 2026", src: "assets/photos/act10_indoor_games.jpg", desc: "تحديات جماعية داخل الحلقات الملونة لتنمية التعاون." },
    { category: "national", title: "حملة نظافة المسيرة الخضراء", date: "نونبر 2026", src: "assets/photos/act11_clean_group.jpg", desc: "صورة جماعية للمشاركين بمدخل دار الشباب الضحى." },
    { category: "science", title: "مختبر العلماء الصغار", date: "موسم 2026/2027", src: "assets/photos/act12_science_lab.jpg", desc: "تجارب علمية تطبيقية في السوائل والمحاليل." },
    { category: "national", title: "الحملة التضامنية للمشردين", date: "موسم 2026/2027", src: "assets/photos/act13_solidarity_meals.jpg", desc: "تجهيز علب الوجبات الغذائية والأكياس التضامنية." },
    { category: "art", title: "ورشة الأوريغامي", date: "موسم 2026/2027", src: "assets/photos/act14_origami_hall.jpg", desc: "تطبيق جماعي لفن طيّ الورق وتشكيل المجسمات." }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     3. الشريط العلوي المتجاوب وتمييز الرابط النشط عند التمرير
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-cta)');
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((sec) => spy.observe(sec));
  }

  /* تأثير الظهور الخفيف عند التمرير */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     4. عرض وفلترة برنامج موسم 2026/2027
     ------------------------------------------------------------------------ */
  const programGrid = document.getElementById("program-grid");
  const programCount = document.getElementById("program-count");
  let activeProgramFilter = "all";

  function renderProgram() {
    if (!programGrid) return;
    const list = PROGRAM_ITEMS.filter(
      (item) => activeProgramFilter === "all" || item.category === activeProgramFilter
    );
    if (programCount) {
      programCount.textContent = `عرض ${list.length} من أصل ${PROGRAM_ITEMS.length} نشاطاً`;
    }
    programGrid.innerHTML = list.map((item) => {
      const meta = CATEGORY_META[item.category] || { label: "", badge: "badge-science" };
      return `
        <article class="program-card">
          <div class="program-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
          </div>
          <div class="program-body">
            <div class="program-meta">
              <span class="badge ${meta.badge}">${escapeHtml(meta.label)}</span>
              <span>📅 ${escapeHtml(item.date)}</span>
            </div>
            <h3 class="program-title">${escapeHtml(item.title)}</h3>
            <p class="program-text">${escapeHtml(item.desc)}</p>
            <div class="program-footer">
              <span>📍 ${escapeHtml(item.location)}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  document.querySelectorAll("[data-program-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-program-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProgramFilter = btn.dataset.programFilter;
      renderProgram();
    });
  });

  renderProgram();

  /* ------------------------------------------------------------------------
     5. معرض الصور القابل للفلترة والتكبير (Lightbox)
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activeGalleryFilter = "all";
  let visibleGallery = [];
  let currentIndex = 0;

  function renderGallery() {
    if (!galleryGrid) return;
    visibleGallery = GALLERY_ITEMS.filter(
      (g) => activeGalleryFilter === "all" || g.category === activeGalleryFilter
    );
    galleryGrid.innerHTML = visibleGallery.map((g, idx) => `
      <button type="button" class="gallery-item" data-idx="${idx}" aria-label="تكبير صورة: ${escapeHtml(g.title)}">
        <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.title)}" />
        <div class="gallery-caption">
          <strong>${escapeHtml(g.title)}</strong>
          <span>${escapeHtml(g.date)}</span>
        </div>
      </button>
    `).join("");

    galleryGrid.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.idx)));
    });
  }

  function showLightboxItem(idx) {
    if (!visibleGallery.length) return;
    currentIndex = (idx + visibleGallery.length) % visibleGallery.length;
    const item = visibleGallery[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = `${item.desc} (${item.date})`;
  }

  function openLightbox(idx) {
    if (!lightbox) return;
    showLightboxItem(idx);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => showLightboxItem(currentIndex - 1));
  lightboxNext?.addEventListener("click", () => showLightboxItem(currentIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showLightboxItem(currentIndex - 1);
    if (e.key === "ArrowLeft") showLightboxItem(currentIndex + 1);
  });

  document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeGalleryFilter = btn.dataset.galleryFilter;
      renderGallery();
    });
  });

  renderGallery();

  /* ------------------------------------------------------------------------
     6. التحقق من نموذج التواصل الجاهز للربط بـ Formspree
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFieldValidity(input, valid) {
    const group = input.closest(".form-group");
    if (group) group.classList.toggle("invalid", !valid);
    return valid;
  }

  function isValidEmailOrPhone(val) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = val.replace(/[^\d]/g, "");
    return emailRe.test(val) || phoneDigits.length >= 9;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const reachInput = document.getElementById("contact-reach");
      const subjectInput = document.getElementById("contact-subject");
      const msgInput = document.getElementById("contact-message");

      const okName = setFieldValidity(nameInput, nameInput.value.trim().length >= 3);
      const okReach = setFieldValidity(reachInput, isValidEmailOrPhone(reachInput.value.trim()));
      const okSubject = setFieldValidity(subjectInput, subjectInput.value.trim() !== "");
      const okMsg = setFieldValidity(msgInput, msgInput.value.trim().length >= 10);

      if (!(okName && okReach && okSubject && okMsg)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "يرجى تصحيح الحقول المحددة باللون الأحمر قبل الإرسال.";
        return;
      }

      const endpoint = contactForm.getAttribute("action") || "";
      if (endpoint.includes("YOUR_FORM_ID")) {
        // وضع المعاينة قبل ربط معرّف Formspree الخاص بالجمعية
        formStatus.className = "form-status success";
        formStatus.textContent = `شكراً لك ${nameInput.value.trim()}! تم التحقق من بيانات رسالتك بنجاح. لتفعيل الإرسال المباشر للبريد الإلكتروني، استبدل YOUR_FORM_ID بمعرّف Formspree الخاص بالجمعية داخل index.html.`;
        contactForm.reset();
        return;
      }

      try {
        formStatus.className = "form-status";
        formStatus.textContent = "";
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          formStatus.className = "form-status success";
          formStatus.textContent = "تم إرسال رسالتك بنجاح! سيتواصل معك فريق فرع المنارة مراكش قريباً.";
          contactForm.reset();
        } else {
          throw new Error("submit_error");
        }
      } catch {
        formStatus.className = "form-status error";
        formStatus.textContent = "تعذر إرسال الرسالة حالياً. يرجى المحاولة لاحقاً أو مراسلتنا عبر صفحة فيسبوك ACEECDSMarrakech.";
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. سنة الحقوق التلقائية
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
