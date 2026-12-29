/* ==========================================================================
   الوظائف التفاعلية لموقع جمعية الإبداعات — فرع المنارة مراكش (A.C.E.E.C.D.S)
   بدون مكتبات ثقيلة | جاهز لـ GitHub Pages / Netlify
   ========================================================================== */

(function () {
  "use strict";

  const CATEGORY_META = {
    art: { label: "أنشطة فنية وتربوية", badge: "badge-art" },
    kids: { label: "صباحيات الأطفال والألعاب", badge: "badge-kids" },
    national: { label: "وطنية وتضامنية", badge: "badge-national" },
    science: { label: "علمية وتمكين", badge: "badge-science" },
    camp: { label: "مخيم القرب", badge: "badge-camp" }
  };

  /* برنامج موسم 2026/2027 (بنفس معطيات وصور الجمعية الرسمية) */
  const PROGRAM_ITEMS = [
    {
      category: "art",
      title: "افتتاح الموسم التربوي 2026/2027",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى (أبواب مراكش)",
      image: "assets/photos/act01_opening_stage.jpg",
      desc: "الانطلاقة الرسمية لأنشطة الموسم وسط حضور وازن للأسر والأطفال وأطر الفرع وفقرات تعريفية وحفل ضيافة.",
      details: "شكّل حفل الافتتاح الانطلاقة الرسمية لبرنامج الموسم التربوي بدار الشباب الضحى (أبواب مراكش)، في إطار تنزيل العرض الوطني لتنشيط مؤسسات الشباب، بحضور الأسر والأطفال وأطر الفرع وتقديم فقرات تعريفية بالبرنامج السنوي واختتام اللقاء بحفل ضيافة في أجواء أسرية دافئة."
    },
    {
      category: "art",
      title: "ورشة «العقيق» والأعمال اليدوية",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act02_beads_workshop.jpg",
      desc: "تنمية المهارات الدقيقة والحس الجمالي لدى الأطفال عبر صناعة أساور وإبداعات يدوية متناسقة الألوان.",
      details: "ورشة يدوية وفنية هدفت إلى تنمية المهارات الدقيقة والحس الجمالي لدى الأطفال، حيث تعلّم المشاركون تقنيات نظم العقيق وتناسق الألوان لصناعة أساور وإبداعات يدوية متميزة بإشراف مؤطرات الفرع."
    },
    {
      category: "art",
      title: "ورشة الأوريغامي (فن طيّ الورق)",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act14_origami_hall.jpg",
      desc: "تحويل الورق البسيط إلى مجسمات فنية متقنة تجمع بين الدقة والصبر والتعلم الممتع.",
      details: "برهن فن طيّ الورق على أن الإبداع لا يشترط دائماً وسائل باهظة؛ إذ أطلق الأطفال العنان لخيالهم ومواهبهم لتحويل الورق البسيط إلى مجسمات وأشكال فنية متقنة."
    },
    {
      category: "art",
      title: "ورشة المطالعة «دار الشباب تقرأ»",
      date: "أكتوبر 2026",
      location: "مكتبة دار الشباب الضحى",
      image: "assets/photos/act05_reading_room.jpg",
      desc: "ترسيخ الصلة بالكتاب وتوسيع المدارك المعرفية واللغوية عبر تشكيلة متنوعة من القصص والكتب.",
      details: "نشاط ثقافي يرسّخ الصلة بالكتاب ويوسّع المدارك اللغوية والمعرفية لدى الأطفال واليافعين، عبر إتاحة باقة متنوعة من القصص والكتب في أجواء هادئة ومحفّزة على القراءة."
    },
    {
      category: "art",
      title: "ورشة التعبير بالألوان",
      date: "أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act07_coloring.jpg",
      desc: "فضاء فني حر للتعبير البصري وإطلاق الخيال الإبداعي عبر الرسم والتلوين.",
      details: "مساحة فنية حرة للتعبير البصري وإطلاق الخيال الإبداعي لدى الأطفال، عبر تلوين رسومات متنوعة وتبادل الأفكار حول تناسق الألوان في أجواء يسودها الهدوء والانسجام."
    },
    {
      category: "art",
      title: "لعبة «القصة التي لا تنتهي»",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/education.jpg",
      desc: "نشاط تفاعلي للسرد القصصي الجماعي ينقل الطفل من موقع المتلقي إلى موقع المؤلف المشارك.",
      details: "نقلت هذه اللعبة الطفل إلى موقع المؤلف المشارك؛ حيث ساهم كل طفل في كتابة فصل جديد من الحكاية لتنمية الخيال والتعبير الشفهي والتواصل وصياغة الأفكار."
    },
    {
      category: "art",
      title: "ورشة أناشيد عيد الاستقلال (الذكرى 71)",
      date: "18 نونبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/culture.jpg",
      desc: "تنمية المواهب الصوتية والفنية وترسيخ قيم المواطنة وحب الوطن والذاكرة الوطنية.",
      details: "جمعت هذه الورشة، بإشراف لجنة التنشيط التربوي والثقافي، بين صفاء الأداء الصوتي وعمق الذاكرة الوطنية، لتقريب دلالات الاستقلال والسيادة من إدراك الناشئة."
    },
    {
      category: "kids",
      title: "صبيحة للأطفال والتنشيط التربوي",
      date: "11 أكتوبر و22 نونبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act03_fun_morning_group.jpg",
      desc: "محطتان مليئتان بالبهجة والألعاب الجماعية والهواء الطلق لتعزيز الاندماج وروح الفريق.",
      details: "صبيحتان ترفيهيتان مفعَمتان بالبهجة والتنشيط التربوي، تخللتهما فقرات الشخصيات الكرتونية والألعاب الحركية الجماعية داخل الفضاء المفتوح التي عززت اندماج الأطفال وتعلقهم بدار الشباب."
    },
    {
      category: "kids",
      title: "لعبة «الحلزون» التفاعلية",
      date: "18 أكتوبر 2026",
      location: "الساحة الخارجية لدار الشباب",
      image: "assets/photos/act06_snail_game.jpg",
      desc: "لعبة حركية ومعرفية بخانات مرقمة وتحديات تربوية تنمي التركيز والتعاون واحترام القواعد.",
      details: "نشاط تفاعلي وحركي بالساحة الخارجية يجمع بين اللعب والتعلم من خلال لوحة «لعبة الحلزون» بخاناتها المرقمة وتحدياتها المعرفية التي تعزز التركيز والتعاون."
    },
    {
      category: "kids",
      title: "عرض فيلم تربوي وألعاب داخلية",
      date: "2 نونبر 2026",
      location: "قاعة العروض بدار الشباب",
      image: "assets/photos/act10_indoor_games.jpg",
      desc: "جمع بين التربية على الصورة والنقاش التفاعلي، وتحديات الألعاب الداخلية لتنمية الذكاء الجماعي والتوازن.",
      details: "أمسية تربوية على الصورة احتضنتها قاعة العروض، تبعتها ورشة حركية داخل القاعة المغلقة ركزت على تنمية الذكاء الجماعي والتوازن والسرعة عبر ألعاب الحلقات والكرة وتحديات الفرق."
    },
    {
      category: "kids",
      title: "صبحية الألعاب الشعبية",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act09_cinema_evening.jpg",
      desc: "إحياء الموروث الثقافي غير المادي وتعزيز الصداقة والتعاون واللعب النظيف بين الأطفال.",
      details: "أعادت الصبحية إلى الواجهة أحد أكثر أشكال التراث غير المادي قرباً من وجدان المغاربة، في أجواء مفعمة بالحيوية والتفاعل وتعزيز الصداقة والتنافس الإيجابي."
    },
    {
      category: "national",
      title: "شراكة مدرسة «المنظر الجميل»",
      date: "أكتوبر 2026",
      location: "مدرسة المنظر الجميل – مراكش",
      image: "assets/photos/act04_school_courtyard.jpg",
      desc: "أمسية تربوية وترفيهية للانفتاح على المحيط المدرسي جمعت التنشيط الجماعي وورشات التلوين.",
      details: "مبادرة للانفتاح على المحيط المدرسي وتعزيز الشراكة مع المؤسسات التعليمية، جمعت بين التنشيط التربوي الجماعي بالساحة وورشات الرسم والتلوين داخل الأقسام بمواكبة أطر الجمعية."
    },
    {
      category: "national",
      title: "مسابقة ثقافية بمناسبة عيد الوحدة",
      date: "25 أكتوبر 2026",
      location: "دار الشباب الضحى",
      image: "assets/photos/act08_unity_quiz_jury.jpg",
      desc: "تعميق الوعي الوطني وتنمية روح البحث والتنافس الإيجابي بين الفرق المشاركة تحت إشراف لجنة التحكيم.",
      details: "مسابقة ثقافية وطنية هدفت إلى تعميق الوعي الوطني وتنمية روح البحث والتنافس الإيجابي بين الفرق المشاركة (من بينها فريق أسود الأطلس) بإشراف لجنة تحكيم من أطر فرع المنارة."
    },
    {
      category: "national",
      title: "حملة نظافة بمناسبة المسيرة الخضراء (51)",
      date: "نونبر 2026",
      location: "مرافق وقاعات دار الشباب الضحى",
      image: "assets/photos/act11_clean_group.jpg",
      desc: "حملة شاملة بشراكة مع إدارة دار الشباب لترسيخ ثقافة النظافة والمحافظة على الممتلكات العمومية.",
      details: "حملة شاملة همّت جميع قاعات ومرافق المؤسسة بمشاركة الأطفال واليافعين والأطر والمتطوعين بشراكة مع إدارة دار الشباب الضحى، لترسيخ ثقافة المواطنة والمحافظة على البيئة."
    },
    {
      category: "national",
      title: "حملة تضامنية لفائدة المشردين",
      date: "موسم 2026/2027",
      location: "مقاطعة المنارة – مراكش",
      image: "assets/photos/act13_solidarity_meals.jpg",
      desc: "تجهيز وتوزيع وجبات غذائية وأكياس تضامنية لترسيخ قيم الرحمة والتكافل وحفظ الكرامة الإنسانية.",
      details: "مبادرة إنسانية وتضامنية شارك فيها اليافعون واليافعات بروح من التنظيم والمسؤولية لتجهيز وتعبئة وتوزيع الوجبات الغذائية والأكياس التضامنية بما يحفظ الكرامة الإنسانية."
    },
    {
      category: "national",
      title: "زيارة تضامنية إلى دار الأطفال باب أغمات",
      date: "موسم 2026/2027",
      location: "دار الأطفال باب أغمات – مراكش",
      image: "assets/photos/solidarity.jpg",
      desc: "فقرات تربوية وترفيهية وإبداعية لرسم البسمة على وجوه الأطفال وترسيخ قيم التآخي.",
      details: "نقلت المبادرة روح التنشيط التربوي إلى فضاء الرعاية الاجتماعية بدار الأطفال باب أغمات، لتزرع أجواء المحبة والتآخي بفضل تضافر جهود الأطر والمتطوعين والمحسنين والشركاء."
    },
    {
      category: "science",
      title: "مختبر العلماء الصغار",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act12_science_lab.jpg",
      desc: "تجارب علمية تطبيقية في السوائل والمحاليل لتنمية الفضول والاستكشاف والعمل الجماعي.",
      details: "أدخل «مختبر العلماء الصغار» الثقافة العلمية والتجريبية إلى صلب الفعل الجمعوي المحلي، موفّراً للأطفال بيئة عملية لطرح الأسئلة وإنجاز تجارب تطبيقية ضمن مجموعات تعاونية."
    },
    {
      category: "science",
      title: "نشاط «المهندس الصغير»",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/hero.jpg",
      desc: "تحديات بناء وتصميم مصغّرة تنمي التفكير الهندسي والتخطيط وتحويل الأفكار إلى منجزات ملموسة.",
      details: "أكمل هذا النشاط المسار العلمي لـ«مختبر العلماء الصغار» عبر وضع الأطفال أمام تحديات بناء وتصميم مصغّرة تدفعهم للتخطيط والتجريب وتحويل الأفكار إلى إنجازات ملموسة."
    },
    {
      category: "science",
      title: "برلمان طفل الإبداعات",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/act08_unity_quiz_hall.jpg",
      desc: "محاكاة برلمانية وديمقراطية تدرب الأطفال على الحوار والتصويت والقيادة وتحمل المسؤولية.",
      details: "أتاح هذا الفضاء الديمقراطي للأطفال التعبير عن آرائهم والانخراط في الحوار والتعرف عملياً على مبادئ الديمقراطية والانتخابات والتصويت وتحمل المسؤولية في مناخ يسوده الاحترام المتبادل."
    },
    {
      category: "science",
      title: "الأيام التكوينية للأطر والمنشطين",
      date: "موسم 2026/2027",
      location: "دار الشباب الضحى",
      image: "assets/photos/training.jpg",
      desc: "عروض وورشات تطبيقية في تقنيات التنشيط التربوي وبيداغوجية الأناشيد لتأهيل الأطر الشابة.",
      details: "تحت شعار «معاً من أجل تأطير تربوي هادف وأطر مبدعة وفعالة»، شملت الأيام التكوينية عروضاً نظرية وورشات تطبيقية حول تقنيات التنشيط التربوي وبيداغوجية تسيير الأناشيد التربوية."
    },
    {
      category: "camp",
      title: "مخيم القرب المختلط (3 أيام)",
      date: "برنامج 3 أيام",
      location: "دار الشباب الضحى – أبواب مراكش",
      image: "assets/photos/menara.jpg",
      desc: "تجربة تخييم تربوية داخل الحي تشمل ورشات الرسم، المسرح، الإعلاميات، السوروبان، الأوريغامي والرياضة.",
      details: "قرّب مخيم القرب تجربة التخييم التربوي إلى الأطفال داخل أحيائهم طيلة ثلاثة أيام حافلة بالورشات الفنية، الموسيقية، الرقمية، الرياضية، المسرح، الإعلاميات، السوروبان والحساب الذهني والأوريغامي."
    }
  ];

  /* معرض الصور الميدانية الحقيقية */
  const GALLERY_ITEMS = [
    { category: "art", title: "افتتاح الموسم التربوي 2026/2027", date: "أكتوبر 2026", src: "assets/photos/act01_opening_stage.jpg", desc: "الجلسة الافتتاحية أمام لافتة جمعية الإبداعات فرع المنارة مراكش.", wide: true },
    { category: "art", title: "حضور الأسر والأطفال", date: "أكتوبر 2026", src: "assets/photos/act01_opening_audience.jpg", desc: "أجواء أسرية دافئة خلال حفل الافتتاح بدار الشباب الضحى." },
    { category: "art", title: "ورشة العقيق", date: "أكتوبر 2026", src: "assets/photos/act02_beads_workshop.jpg", desc: "إبداعات يدوية متميزة وتناسق للألوان بإشراف مؤطرات الفرع." },
    { category: "kids", title: "الصبيحة الترفيهية للأطفال", date: "11 أكتوبر 2026", src: "assets/photos/act03_fun_morning_group.jpg", desc: "لقطة جماعية مع الأطفال والأطر والشخصيات الكرتونية.", wide: true },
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
    { category: "national", title: "الحملة التضامنية للمشردين", date: "موسم 2026/2027", src: "assets/photos/act13_solidarity_meals.jpg", desc: "تجهيز علب الوجبات الغذائية والأكياس التضامنية.", wide: true },
    { category: "art", title: "ورشة الأوريغامي", date: "موسم 2026/2027", src: "assets/photos/act14_origami_hall.jpg", desc: "تطبيق جماعي لفن طيّ الورق وتشكيل المجسمات.", wide: true }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* الشريط العلوي المتجاوب وزر العودة للأعلى */
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const backTop = document.getElementById("back-top");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    backTop?.classList.toggle("show", y > 520);
  }, { passive: true });

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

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

  /* Scroll-spy للرابط النشط */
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

  /* تأثير الظهور السلس عند التمرير */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04 });
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* عداد تصاعدي سلس للأرقام في شريط الأثر */
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count) || 0;
        const duration = 900;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach((c) => countObs.observe(c));
  }

  /* برنامج 2026/2027 (بطاقة رئيسية مميزة + فلترة + بحث + نافذة تفاصيل) */
  const programGrid = document.getElementById("program-grid");
  const programCount = document.getElementById("program-count");
  const programSearch = document.getElementById("program-search");
  let activeProgramFilter = "all";
  let programQuery = "";

  const actModal = document.getElementById("activity-modal");
  const actModalClose = document.getElementById("activity-modal-close");
  const actModalImg = document.getElementById("act-modal-img");
  const actModalBadge = document.getElementById("act-modal-badge");
  const actModalTitle = document.getElementById("act-modal-title");
  const actModalMeta = document.getElementById("act-modal-meta");
  const actModalDesc = document.getElementById("act-modal-desc");
  const actModalJoin = document.getElementById("act-modal-join");

  function openActivityModal(item) {
    if (!actModal) return;
    const meta = CATEGORY_META[item.category] || { label: "", badge: "badge-science" };
    actModalImg.src = item.image;
    actModalImg.alt = item.title;
    actModalBadge.className = `badge ${meta.badge}`;
    actModalBadge.textContent = meta.label;
    actModalTitle.textContent = item.title;
    actModalMeta.textContent = `📅 ${item.date}  •  📍 ${item.location}`;
    actModalDesc.textContent = item.details || item.desc;
    actModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeActivityModal() {
    if (!actModal) return;
    actModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  actModalClose?.addEventListener("click", closeActivityModal);
  actModalJoin?.addEventListener("click", closeActivityModal);
  actModal?.addEventListener("click", (e) => {
    if (e.target === actModal) closeActivityModal();
  });

  function renderProgram() {
    if (!programGrid) return;
    const q = programQuery.trim().toLowerCase();
    const list = PROGRAM_ITEMS.filter((item) => {
      if (activeProgramFilter !== "all" && item.category !== activeProgramFilter) return false;
      if (q && !`${item.title} ${item.desc} ${item.date} ${item.location}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (programCount) {
      programCount.textContent = `${list.length} من أصل ${PROGRAM_ITEMS.length} نشاطاً`;
    }

    if (!list.length) {
      programGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;border:1px dashed var(--border-strong);border-radius:var(--radius-md);color:var(--text-muted);background:var(--white);">لا توجد أنشطة مطابقة لعبارة البحث. جرّب كلمة أخرى أو اختر «الكل».</div>`;
      return;
    }

    const useFeatured = activeProgramFilter === "all" && !q;
    programGrid.innerHTML = list.map((item, idx) => {
      const meta = CATEGORY_META[item.category] || { label: "", badge: "badge-science" };
      const realIndex = PROGRAM_ITEMS.indexOf(item);
      const isFeatured = useFeatured && idx === 0;
      return `
        <article class="program-card${isFeatured ? " featured" : ""}">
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
              <button type="button" class="text-link-btn" data-open-act="${realIndex}">التفاصيل ←</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    programGrid.querySelectorAll("[data-open-act]").forEach((btn) => {
      btn.addEventListener("click", () => openActivityModal(PROGRAM_ITEMS[Number(btn.dataset.openAct)]));
    });
  }

  document.querySelectorAll("[data-program-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-program-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProgramFilter = btn.dataset.programFilter;
      renderProgram();
    });
  });

  programSearch?.addEventListener("input", (e) => {
    programQuery = e.target.value;
    renderProgram();
  });

  renderProgram();

  /* ربط زر "سجّل في النادي" بنموذج التواصل تلقائياً */
  document.querySelectorAll("[data-club-register]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const club = btn.dataset.clubRegister;
      const subject = document.getElementById("contact-subject");
      const msg = document.getElementById("contact-message");
      if (subject) subject.value = "التسجيل في الأندية والورشات الأسبوعية";
      if (msg) msg.value = `أرغب في التسجيل في نادي/ورشة: ${club}. المرجو موافاتي بأوقات الحصص وشروط المشاركة.`;
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("contact-name")?.focus(), 450);
    });
  });

  /* معرض الصور القابل للفلترة + Lightbox متقدم بعدّاد الصور */
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxCounter = document.getElementById("lightbox-counter");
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
      <button type="button" class="gallery-item${activeGalleryFilter === "all" && g.wide ? " wide" : ""}" data-idx="${idx}" aria-label="تكبير صورة: ${escapeHtml(g.title)}">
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
    if (lightboxCounter) lightboxCounter.textContent = `الصورة ${currentIndex + 1} من ${visibleGallery.length}`;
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
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("open")) closeLightbox();
      if (actModal?.classList.contains("open")) closeActivityModal();
    }
    if (lightbox?.classList.contains("open")) {
      if (e.key === "ArrowRight") showLightboxItem(currentIndex - 1);
      if (e.key === "ArrowLeft") showLightboxItem(currentIndex + 1);
    }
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

  /* التحقق من نموذج التواصل الجاهز لـ Formspree */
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
        formStatus.className = "form-status success";
        formStatus.textContent = `شكراً لك ${nameInput.value.trim()}! تم التحقق من بيانات رسالتك بنجاح. لتفعيل الإرسال المباشر لبريد الجمعية، استبدل YOUR_FORM_ID بمعرّف Formspree الخاص بكم في ملف index.html.`;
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

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
