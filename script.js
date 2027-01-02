/* ==========================================================================
   محرك الموقع التفاعلي — جمعية الإبداعات فرع المنارة مراكش (A.C.E.E.C.D.S)
   التقنيات: JavaScript ES2024 + Fetch JSON (data/content.json) + Canvas API
             + ثنائية اللغة (AR/FR) مع تبديل اتجاه RTL/LTR تلقائياً
   ========================================================================== */

(async function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. قاموس الترجمة المؤسساتي (العربية <-> الفرنسية)
     ------------------------------------------------------------------------ */
  const I18N = {
    ar: {
      util_kingdom: "المملكة المغربية • مراكش",
      util_hq: "📍 دار الشباب الضحى (أبواب مراكش)",
      util_reg: "رقم التسجيل: 22515",
      util_framework: "العرض الوطني لتنشيط مؤسسات الشباب • 2026/2027",
      brand_name: "جمعية الإبداعات",
      brand_sub: "فرع المنارة مراكش • A.C.E.E.C.D.S",
      nav_home: "الرئيسية",
      nav_about: "عن الجمعية",
      nav_program: "برنامج 2026/2027",
      nav_clubs: "الأندية والتكوين",
      nav_gallery: "معرض الصور",
      nav_contact: "تواصل معنا",
      nav_cta: "انضم إلينا",
      hero_eyebrow: "A.C.E.E.C.D.S • فرع المنارة مراكش — موسم 2026/2027",
      hero_title: "نبني الإنسان، نرعى الإبداع، ونصنع أثراً مجتمعياً مستداماً",
      hero_lead: "في إطار العرض الوطني لتنشيط مؤسسات الشباب، وبشراكة وثيقة مع مؤسسة دار الشباب الضحى (أبواب مراكش)، تقود جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية مبادرات تربوية وفنية وعلمية وتضامنية تخدم الطفولة والشباب بمراكش.",
      hero_btn_program: "اكتشف برنامج الموسم",
      hero_btn_pdf: "تصفح كتاب الحصيلة (PDF)",
      emblem_title: "جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية",
      emblem_branch: "فرع المنارة — مراكش",
      emblem_pres: "برئاسة: عبد الفتاح نكاحي • رقم التسجيل: 22515",
      gov_eyebrow: "الحكامة والقيادة",
      gov_title: "المكتب المسير لفرع المنارة مراكش",
      gov_desc: "فريق عمل متكامل مكون من 5 أعضاء يسهر على تخطيط وتنفيذ وتوثيق جميع الأنشطة والمبادرات وفق مبادئ الشفافية والمسؤولية.",
      pres_role: "رئيس فرع المنارة — مراكش",
      pres_name: "عبد الفتاح نكاحي",
      pres_bio: "يشرف رئيس الفرع والمكتب المسير على تنزيل البرنامج السنوي للموسم الدراسي 2026/2027 وتطوير الشراكات التربوية والمؤسساتية بمدينة مراكش.",
      meta_hq_lbl: "المقر المحتضن",
      meta_hq_val: "دار الشباب الضحى — أبواب مراكش",
      meta_reg_lbl: "رقم التسجيل الرسمي",
      meta_comp_lbl: "التركيبة",
      meta_comp_val: "مكتب مسير من 5 أعضاء",
      meta_code_lbl: "الرمز الجمعوي",
      mem2_num: "العضو 02",
      mem2_role: "نائب(ة) الرئيس",
      mem2_desc: "مواكبة تنزيل البرنامج السنوي وتعزيز التواصل مع الشركاء والمؤسسات المحلية.",
      mem3_num: "العضو 03",
      mem3_role: "الكاتب(ة) العام(ة)",
      mem3_desc: "تحرير المحاضر الرسمية والتقارير الأدبية وتوثيق الأنشطة والأرشيف.",
      mem4_num: "العضو 04",
      mem4_role: "أمين(ة) المال",
      mem4_desc: "التدبير المالي الشفاف وضبط ميزانيات المبادرات التربوية والتضامنية.",
      mem5_num: "العضو 05",
      mem5_role: "مستشار(ة) ومنسق(ة) الأنشطة",
      mem5_desc: "تنشيط اللجان الوظيفية ومواكبة الأندية والورشات الأسبوعية.",
      partners_lbl: "الشركاء والمؤسسات المتعاونة",
      partners_eyebrow: "الثقة والتعاون المؤسساتي",
      partners_title: "الشركاء والمؤسسات الداعمة",
      partners_desc: "نعتز بشراكتنا مع المؤسسات الوطنية والجمعوية الرائدة في مجالات الشباب والتربية والتخييم والتنمية الاجتماعية.",
      fam_title: "صورة جماعية لمنخرطي وأعضاء وأطر الجمعية",
      fam_desc: "أسرة جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية (A.C.E.E.C.D.S) — فرع المنارة مراكش بمقر دار الشباب الضحى.",
      fam_badge: "موسم 2026 / 2027",
      pl1_t: "وزارة الشباب والثقافة والرياضة",
      pl1_s: "المملكة المغربية • قطاع الشباب",
      pl2_t: "وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل",
      pl2_s: "المملكة المغربية • التعاون التربوي",
      pl3_t: "الجامعة الوطنية للتخييم",
      pl3_s: "F.N.C.V • التخييم والتأطير التربوي",
      partner1: "<strong>مؤسسة دار الشباب الضحى</strong><span>أبواب مراكش • المدير: السيد يوسف عامر</span>",
      partner2: "<strong>العرض الوطني لتنشيط مؤسسات الشباب</strong><span>المملكة المغربية</span>",
      partner3: "<strong>مدرسة المنظر الجميل</strong><span>شراكة تربوية وتنشيطية — مراكش</span>",
      partner4: "<strong>دار الأطفال باب أغمات</strong><span>مبادرة وتضامن اجتماعي — مراكش</span>",
      prog_eyebrow: "الحصيلة والبرمجة الميدانية",
      prog_title: "برنامج موسم 2026/2027",
      prog_desc: "استعرض جميع محطات الموسم مصنفة حسب المجالات، مع إمكانية البحث الفوري وفتح تفاصيل كل نشاط.",
      cat_all: "الكل",
      cat_art: "أنشطة فنية وتربوية",
      cat_kids: "صباحيات الأطفال والألعاب",
      cat_national: "وطنية وتضامنية",
      cat_science: "علمية وتمكين",
      cat_camp: "مخيم القرب",
      search_ph: "ابحث عن نشاط أو تاريخ...",
      details_btn: "التفاصيل ←",
      empty_search: "لا توجد أنشطة مطابقة لعبارة البحث. جرّب كلمة أخرى أو اختر «الكل».",
      stat_1: "نشاطاً موثقاً بالصور في موسم 2026/2027",
      stat_2: "أندية وورشات أسبوعية منتظمة",
      stat_3: "صفحة في كتاب «منارة الإبداع» الرسمي",
      stat_4: "أعضاء بالمكتب المسير لفرع المنارة",
      about_eyebrow: "من نحن ورسالتنا",
      about_title: "تحويل دار الشباب إلى منارة حية للتربية والإبداع والمواطنة",
      about_quote: "«معاً من أجل طفولة مبدعة، شباب فاعل، ووطن يزدهر بقيم المواطنة والعطاء.»",
      about_desc: "تنشط جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية – فرع المنارة مراكش بمقرها بـ دار الشباب الضحى (أبواب مراكش) برئاسة عبد الفتاح نكاحي، حيث نعمل على مدار السنة عبر برامج تشاركية تجمع بين المتعة والتعلم والالتزام الإنساني.",
      p1_t: "التأطير التربوي والفني",
      p1_d: "مسرح، أنشودة تربوية، ورشات الأوريغامي والعقيق، القراءة الهادفة والتعبير بالألوان.",
      p2_t: "المواطنة والعمل الإنساني",
      p2_d: "مناسبات وطنية، حملات نظافة، قوافل تضامنية وزيارات إنسانية لدور الرعاية الاجتماعية.",
      p3_t: "العلوم والتمكين الرقمي",
      p3_d: "مختبر العلماء الصغار، المهندس الصغير، المعلوميات وتطبيقات الذكاء الاصطناعي.",
      p4_t: "التكوين وتأهيل الأطر",
      p4_d: "أيام تكوينية وحصص أسبوعية لإعداد مربين ومنشطين مبدعين وفاعلين.",
      about_btn: "تعرّف على المكتب المسير والشركاء ←",
      collage_cap: "<strong>دار الشباب الضحى — أبواب مراكش</strong>حياة ميدانية حقيقية موثقة بالصور في موسم 2026/2027",
      book_eyebrow: "الإصدار التوثيقي الرسمي",
      book_title: "كتاب «منارة الإبداع: فصول من التربية والعطاء»",
      book_desc: "وثيقة مرجعية مصوّرة من 34 صفحة تجمع تسعة وعشرين نشاطاً ميدانياً تربوياً، وثقافياً، وفنياً، وعلمياً، وتضامنياً، وتكوينياً لفرع المنارة مراكش برسم الموسم الدراسي 2026/2027.",
      book_btn_dl: "تحميل الكتاب الكامل (PDF)",
      book_btn_gal: "تصفح معرض الصور",
      book_cover_t: "منارة الإبداع",
      book_cover_s: "فصول من التربية والعطاء",
      book_cover_f: "فرع المنارة — مراكش • 34 صفحة",
      clubs_eyebrow: "المسار التدريبي المنتظم",
      clubs_title: "الأندية والورشات الأسبوعية",
      clubs_desc: "خمسة أندية قارة بدار الشباب الضحى (أبواب مراكش) تضمن الاستمرارية التربوية وتصقل مواهب الأطفال والشباب أسبوعياً.",
      c1_t: "المعلوميات", c1_d: "أساسيات الحاسوب، البحث الآمن، والمهارات الرقمية الداعمة للتعلم الذاتي والتميز الدراسي.",
      c2_t: "المسرح", c2_d: "تدريب أسبوعي على التعبير الجسدي والصوتي والارتجال لتعزيز الثقة بالنفس ومواجهة الجمهور.",
      c3_t: "الذكاء الاصطناعي", c3_d: "استكشاف مبسط وهادف لتطبيقات الذكاء الاصطناعي وأدوات الإبداع الرقمي لمستقبل الجيل الصاعد.",
      c4_t: "تحفيظ القرآن الكريم", c4_d: "حصص تربوية للحفظ والتلاوة والتدبر وغرس القيم الإسلامية والأخلاق الحميدة لدى الناشئة.",
      c5_t: "التكوين الأسبوعي", c5_d: "تأطير مستمر في الأنشودة التربوية وتقنيات التنشيط وتأهيل الأطر الشابة لرعاية المواهب.",
      club_btn: "سجّل في النادي ←",
      gal_eyebrow: "ذاكرة الميدان", gal_title: "معرض الصور", gal_desc: "صور حقيقية توثق أنشطة ومبادرات فرع المنارة مراكش. اضغط على أي صورة للتكبير والتنقل بينها.",
      g_all: "الكل", g_art: "فنية وتربوية", g_kids: "الأطفال والألعاب", g_nat: "وطنية وتضامنية", g_sci: "علمية",
      ct_eyebrow: "انضم إلينا أو راسلنا", ct_title: "تواصل معنا", ct_desc: "نسعد بتلقي رسائلكم واستفساراتكم حول الانخراط، التطوع، التسجيل في الأندية الأسبوعية، أو بناء شراكات جديدة.",
      f_name: "الاسم الكامل *", f_reach: "البريد الإلكتروني أو رقم الهاتف *", f_subj: "الموضوع *", f_msg: "الرسالة *", f_send: "إرسال الرسالة",
      opt_0: "اختر موضوع الرسالة...", opt_1: "الانخراط والتطوع في الجمعية", opt_2: "التسجيل في الأندية والورشات الأسبوعية", opt_3: "اقتراح شراكة أو مبادرة مشتركة", opt_4: "استفسار عام",
      err_name: "يرجى إدخال الاسم الكامل (3 أحرف على الأقل).", err_reach: "يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.", err_subj: "يرجى اختيار موضوع الرسالة.", err_msg: "يرجى كتابة رسالة لا تقل عن 10 أحرف.",
      info_title: "معلومات الفرع والتواصل", info_sub: "جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية – فرع المنارة مراكش.",
      info_hq_l: "المقر الرسمي", info_hq_v: "دار الشباب الضحى، أبواب مراكش — مقاطعة المنارة، مراكش",
      info_pr_l: "رئاسة الفرع", info_pr_v: "عبد الفتاح نكاحي — مكتب مسير من 5 أعضاء",
      info_rg_l: "الموسم ورقم التسجيل", info_rg_v: "2026/2027 • رقم التسجيل: 22515",
      fb_lbl: "صفحتنا على فيسبوك (ACEECDSMarrakech)", map_lbl: "📍 أبواب مراكش — مقاطعة المنارة", map_btn: "فتح الخريطة ←",
      ft_name: "جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية", ft_sub: "فرع المنارة مراكش • A.C.E.E.C.D.S",
      ft_desc: "منصة رسمية توثّق رسالتنا التربوية والثقافية والتضامنية بمقر دار الشباب الضحى (أبواب مراكش)، تحت رئاسة عبد الفتاح نكاحي.",
      ft_c1: "التنقل", ft_c2: "الأندية والوثائق", ft_c3: "بيانات رسمية", ft_pdf: "كتاب «منارة الإبداع» (PDF)", ft_pres: "الرئيس: عبد الفتاح نكاحي",
      ft_copy: "© <span id=\"current-year\">2027</span> جمعية الإبداعات للتأطير التربوي والثقافي والتنمية الاجتماعية – فرع المنارة مراكش. جميع الحقوق محفوظة.",
      count_fmt: (shown, total) => `${shown} من أصل ${total} نشاطاً`,
      lightbox_fmt: (i, t) => `الصورة ${i} من ${t}`,
      switch_lbl: "FR"
    },
    fr: {
      util_kingdom: "Royaume du Maroc • Marrakech",
      util_hq: "📍 Dar Chabab Doha (Abwab Marrakech)",
      util_reg: "N° d'enregistrement : 22515",
      util_framework: "Offre Nationale d'Animation des Maisons de Jeunes • 2026/2027",
      brand_name: "ACEECDS",
      brand_sub: "Section Ménara Marrakech • جمعية الإبداعات",
      nav_home: "Accueil",
      nav_about: "À propos",
      nav_program: "Programme 2026/2027",
      nav_clubs: "Clubs & Formation",
      nav_gallery: "Galerie",
      nav_contact: "Contact",
      nav_cta: "Nous rejoindre",
      hero_eyebrow: "A.C.E.E.C.D.S • Section Ménara Marrakech — Saison 2026/2027",
      hero_title: "Former les jeunes, cultiver la créativité et bâtir un impact social durable",
      hero_lead: "Dans le cadre de l'Offre Nationale d'Animation des Maisons de Jeunes et en partenariat avec Dar Chabab Doha (Abwab Marrakech), l'Association de Créations, de l'Éducation, de l'Encadrement Culturel et le Développement Social mène des actions éducatives, artistiques, scientifiques et solidaires à Marrakech.",
      hero_btn_program: "Découvrir le programme",
      hero_btn_pdf: "Livre bilan (PDF)",
      emblem_title: "Association de Créations, de l'Éducation, de l'Encadrement Culturel et le Développement Social",
      emblem_branch: "Section Ménara — Marrakech",
      emblem_pres: "Président : Abdel Fattah Nakahi • N° 22515",
      gov_eyebrow: "Gouvernance & Direction",
      gov_title: "Bureau dirigeant — Section Ménara Marrakech",
      gov_desc: "Une équipe engagée de 5 membres veillant à la planification, la mise en œuvre et la documentation transparente de chaque action.",
      pres_role: "Président de la section Ménara — Marrakech",
      pres_name: "Abdel Fattah Nakahi",
      pres_bio: "Le président et le bureau assurent la mise en œuvre du programme annuel 2026/2027 et le développement des partenariats éducatifs et institutionnels à Marrakech.",
      meta_hq_lbl: "Siège partenaire",
      meta_hq_val: "Dar Chabab Doha — Abwab Marrakech",
      meta_reg_lbl: "Numéro d'enregistrement",
      meta_comp_lbl: "Composition",
      meta_comp_val: "Bureau de 5 membres",
      meta_code_lbl: "Sigle officiel",
      mem2_num: "Membre 02",
      mem2_role: "Vice-président(e)",
      mem2_desc: "Suivi du programme annuel et coordination avec les partenaires locaux.",
      mem3_num: "Membre 03",
      mem3_role: "Secrétaire général(e)",
      mem3_desc: "Rédaction des procès-verbaux, rapports moraux et archivage.",
      mem4_num: "Membre 04",
      mem4_role: "Trésorier(ère)",
      mem4_desc: "Gestion financière transparente et suivi des budgets d'activités.",
      mem5_num: "Membre 05",
      mem5_role: "Conseiller(ère) & Coordinateur(trice)",
      mem5_desc: "Animation des commissions et suivi des clubs hebdomadaires.",
      partners_lbl: "Partenaires & Institutions associées",
      partners_eyebrow: "Confiance & coopération institutionnelle",
      partners_title: "Partenaires & Institutions partenaires",
      partners_desc: "Nous sommes fiers de collaborer avec des institutions nationales et associatives engagées pour la jeunesse, l'éducation et le camping éducatif.",
      fam_title: "Photo collective des adhérents, membres et cadres",
      fam_desc: "La famille de l'ACEECDS — Section Ménara Marrakech à Dar Chabab Doha (Abwab Marrakech).",
      fam_badge: "Saison 2026 / 2027",
      pl1_t: "Ministère de la Jeunesse, de la Culture et des Sports",
      pl1_s: "Royaume du Maroc • Département Jeunesse",
      pl2_t: "Ministère de l'Éducation Nationale, du Préscolaire et de la Formation Professionnelle",
      pl2_s: "Royaume du Maroc • Coopération éducative",
      pl3_t: "Fédération Nationale des Colonies de Vacances",
      pl3_s: "F.N.C.V • Colonies & encadrement éducatif",
      partner1: "<strong>Dar Chabab Doha</strong><span>Abwab Marrakech • Directeur : M. Youssef Amer</span>",
      partner2: "<strong>Offre Nationale d'Animation</strong><span>Royaume du Maroc</span>",
      partner3: "<strong>École Al Mandar Al Jamil</strong><span>Partenariat éducatif — Marrakech</span>",
      partner4: "<strong>Dar Al Atfal Bab Aghmat</strong><span>Action solidaire — Marrakech</span>",
      prog_eyebrow: "Bilan & Programmation terrain",
      prog_title: "Programme saison 2026/2027",
      prog_desc: "Explorez toutes les activités par thématique avec recherche instantanée et fiche détaillée.",
      cat_all: "Tout",
      cat_art: "Arts & Éducation",
      cat_kids: "Enfants & Jeux",
      cat_national: "Citoyenneté & Solidarité",
      cat_science: "Sciences & Leadership",
      cat_camp: "Camp de proximité",
      search_ph: "Rechercher une activité ou une date...",
      details_btn: "Détails →",
      empty_search: "Aucune activité ne correspond à votre recherche.",
      stat_1: "activités documentées en 2026/2027",
      stat_2: "clubs et ateliers hebdomadaires",
      stat_3: "pages dans le livre officiel « Manarat Al-Ibdaa »",
      stat_4: "membres du bureau dirigeant",
      about_eyebrow: "Qui sommes-nous",
      about_title: "Faire de Dar Chabab un phare d'éducation, de créativité et de citoyenneté",
      about_quote: "« Ensemble pour une enfance créative, une jeunesse engagée et une nation épanouie. »",
      about_desc: "Active à Dar Chabab Doha (Abwab Marrakech) sous la présidence d'Abdel Fattah Nakahi, la section Ménara de l'ACEECDS développe tout au long de l'année des programmes participatifs alliant apprentissage, culture et solidarité.",
      p1_t: "Encadrement éducatif & artistique", p1_d: "Théâtre, chant éducatif, origami, perles, lecture et expression par les couleurs.",
      p2_t: "Citoyenneté & action solidaire", p2_d: "Fêtes nationales, propreté, campagnes solidaires et visites humanitaires.",
      p3_t: "Sciences & numérique", p3_d: "Petits scientifiques, petit ingénieur, informatique et intelligence artificielle.",
      p4_t: "Formation des cadres", p4_d: "Journées de formation et ateliers continus pour préparer de jeunes animateurs.",
      about_btn: "Découvrir le bureau & partenaires →",
      collage_cap: "<strong>Dar Chabab Doha — Abwab Marrakech</strong>Une dynamique terrain documentée en 2026/2027",
      book_eyebrow: "Publication officielle",
      book_title: "Livre « Manarat Al-Ibdaa : Chapitres d'éducation et de don »",
      book_desc: "Un recueil illustré de 34 pages retraçant 29 activités éducatives, culturelles, artistiques, scientifiques, solidaires et de formation pour la saison 2026/2027.",
      book_btn_dl: "Télécharger le livre (PDF)",
      book_btn_gal: "Voir la galerie",
      book_cover_t: "Manarat Al-Ibdaa",
      book_cover_s: "Éducation & Engagement",
      book_cover_f: "Section Ménara — Marrakech • 34 pages",
      clubs_eyebrow: "Parcours hebdomadaire",
      clubs_title: "Clubs & ateliers hebdomadaires",
      clubs_desc: "Cinq clubs permanents à Dar Chabab Doha (Abwab Marrakech) pour révéler et accompagner les talents chaque semaine.",
      c1_t: "Informatique", c1_d: "Bases de l'ordinateur, recherche sécurisée et compétences numériques au service des études.",
      c2_t: "Théâtre", c2_d: "Expression corporelle et vocale, improvisation et confiance en soi face au public.",
      c3_t: "Intelligence artificielle", c3_d: "Découverte pratique et responsable des outils d'IA et de création numérique.",
      c4_t: "Mémorisation du Coran", c4_d: "Séances éducatives de récitation, mémorisation et valeurs morales.",
      c5_t: "Formation hebdomadaire", c5_d: "Encadrement continu en chant éducatif et techniques d'animation.",
      club_btn: "S'inscrire →",
      gal_eyebrow: "Mémoire de terrain", gal_title: "Galerie photos", gal_desc: "Photos authentiques des activités de la section Ménara Marrakech. Cliquez pour agrandir.",
      g_all: "Tout", g_art: "Arts & Éducation", g_kids: "Enfants & Jeux", g_nat: "Citoyenneté & Solidarité", g_sci: "Sciences",
      ct_eyebrow: "Rejoignez-nous", ct_title: "Contact", ct_desc: "Contactez-nous pour adhérer, devenir bénévole, s'inscrire aux clubs ou proposer un partenariat.",
      f_name: "Nom complet *", f_reach: "E-mail ou téléphone *", f_subj: "Objet *", f_msg: "Message *", f_send: "Envoyer le message",
      opt_0: "Choisissez un objet...", opt_1: "Adhésion & bénévolat", opt_2: "Inscription aux clubs hebdomadaires", opt_3: "Proposition de partenariat", opt_4: "Renseignement général",
      err_name: "Veuillez saisir votre nom complet (min. 3 caractères).", err_reach: "Veuillez saisir un e-mail ou téléphone valide.", err_subj: "Veuillez choisir un objet.", err_msg: "Veuillez écrire au moins 10 caractères.",
      info_title: "Coordonnées & siège", info_sub: "Association de Créations, de l'Éducation, de l'Encadrement Culturel et le Développement Social – Section Ménara.",
      info_hq_l: "Siège officiel", info_hq_v: "Dar Chabab Doha, Abwab Marrakech — Ménara",
      info_pr_l: "Présidence", info_pr_v: "Abdel Fattah Nakahi — Bureau de 5 membres",
      info_rg_l: "Saison & enregistrement", info_rg_v: "2026/2027 • N° 22515",
      fb_lbl: "Page Facebook (ACEECDSMarrakech)", map_lbl: "📍 Abwab Marrakech — Ménara", map_btn: "Ouvrir la carte →",
      ft_name: "ACEECDS — Section Ménara Marrakech", ft_sub: "Association de Créations, d'Éducation & Développement Social",
      ft_desc: "Plateforme officielle documentant notre mission éducative, culturelle et solidaire à Dar Chabab Doha (Abwab Marrakech).",
      ft_c1: "Navigation", ft_c2: "Clubs & documents", ft_c3: "Infos officielles", ft_pdf: "Livre « Manarat Al-Ibdaa » (PDF)", ft_pres: "Président : Abdel Fattah Nakahi",
      ft_copy: "© <span id=\"current-year\">2027</span> ACEECDS — Section Ménara Marrakech. Tous droits réservés.",
      count_fmt: (shown, total) => `${shown} sur ${total} activités`,
      lightbox_fmt: (i, t) => `Photo ${i} sur ${t}`,
      switch_lbl: "AR"
    }
  };

  const CAT_COLORS = {
    art: { badge: "badge-art", color: "#ef7b16" },
    kids: { badge: "badge-kids", color: "#0088b8" },
    national: { badge: "badge-national", color: "#1d9a48" },
    science: { badge: "badge-science", color: "#0d4ea6" },
    camp: { badge: "badge-camp", color: "#6f1d8c" }
  };

  /* ------------------------------------------------------------------------
     2. تحميل البيانات من JSON (data/content.json) مع حفظ احتياطي تلقائي
     ------------------------------------------------------------------------ */
  let DATA = { program: [], gallery: [] };
  try {
    const res = await fetch("data/content.json", { cache: "no-cache" });
    if (res.ok) DATA = await res.json();
  } catch {
    console.warn("Unable to fetch data/content.json (file:// mode).");
  }

  let lang = localStorage.getItem("aceecds_lang") === "fr" ? "fr" : "ar";
  let activeProgramFilter = "all";
  let programQuery = "";
  let activeGalleryFilter = "all";
  let visibleGallery = [];
  let currentIndex = 0;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function catLabel(cat) {
    const t = I18N[lang];
    return t[`cat_${cat}`] || cat;
  }

  /* ------------------------------------------------------------------------
     3. تطبيق اللغة (AR/FR) واتجاه الصفحة (RTL/LTR)
     ------------------------------------------------------------------------ */
  const langToggle = document.getElementById("lang-toggle");

  function applyLanguage() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (langToggle) langToggle.textContent = t.switch_lbl;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (typeof t[k] === "string") el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (typeof t[k] === "string") el.innerHTML = t[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.dataset.i18nPlaceholder;
      if (typeof t[k] === "string") el.setAttribute("placeholder", t[k]);
    });

    renderChart();
    renderProgram();
    renderGallery();
  }

  langToggle?.addEventListener("click", () => {
    lang = lang === "ar" ? "fr" : "ar";
    localStorage.setItem("aceecds_lang", lang);
    applyLanguage();
  });

  /* ------------------------------------------------------------------------
     4. الشريط العلوي المتجاوب، التمرير، والعودة للأعلى
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const backTop = document.getElementById("back-top");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    backTop?.classList.toggle("show", y > 520);
  }, { passive: true });

  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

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

  /* عداد الأرقام في شريط الأثر */
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count) || 0;
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / 850);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach((c) => countObs.observe(c));
  }

  /* ------------------------------------------------------------------------
     5. مخطط تفاعلي لتوزيع أنشطة الموسم
     ------------------------------------------------------------------------ */
  const chartEl = document.getElementById("program-chart");
  function renderChart() {
    if (!chartEl || !DATA.program.length) return;
    const keys = ["art", "kids", "national", "science", "camp"];
    const counts = keys.map((k) => ({ key: k, count: DATA.program.filter((x) => x.category === k).length }));
    const maxC = Math.max(1, ...counts.map((x) => x.count));

    chartEl.innerHTML = counts.map(({ key, count }) => {
      const pct = Math.round((count / maxC) * 100);
      const active = activeProgramFilter === key ? " active" : "";
      return `
        <button type="button" class="chart-bar-btn${active}" data-chart-cat="${key}">
          <div class="chart-bar-top">
            <span>${escapeHtml(catLabel(key))}</span>
            <span style="color:${CAT_COLORS[key].color}">${count}</span>
          </div>
          <div class="chart-track">
            <div class="chart-fill" style="width:${pct}%;background:${CAT_COLORS[key].color}"></div>
          </div>
        </button>
      `;
    }).join("");

    chartEl.querySelectorAll("[data-chart-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.chartCat;
        activeProgramFilter = activeProgramFilter === next ? "all" : next;
        document.querySelectorAll("[data-program-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.programFilter === activeProgramFilter);
        });
        renderChart();
        renderProgram();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. عرض برنامج 2026/2027 + البحث + نافذة التفاصيل
     ------------------------------------------------------------------------ */
  const programGrid = document.getElementById("program-grid");
  const programCount = document.getElementById("program-count");
  const programSearch = document.getElementById("program-search");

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
    const loc = item[lang] || item.ar;
    actModalImg.src = item.image;
    actModalImg.alt = loc.title;
    actModalBadge.className = `badge ${CAT_COLORS[item.category].badge}`;
    actModalBadge.textContent = catLabel(item.category);
    actModalTitle.textContent = loc.title;
    actModalMeta.textContent = `📅 ${loc.date}  •  📍 ${loc.location}`;
    actModalDesc.textContent = loc.details || loc.desc;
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
    const t = I18N[lang];
    const q = programQuery.trim().toLowerCase();
    const list = DATA.program.filter((item) => {
      if (activeProgramFilter !== "all" && item.category !== activeProgramFilter) return false;
      const loc = item[lang] || item.ar;
      if (q && !`${loc.title} ${loc.desc} ${loc.date} ${loc.location}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (programCount) programCount.textContent = t.count_fmt(list.length, DATA.program.length);

    if (!list.length) {
      programGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;border:1px dashed var(--border-strong);border-radius:var(--radius-md);color:var(--text-muted);background:var(--white);">${escapeHtml(t.empty_search)}</div>`;
      return;
    }

    const useFeatured = activeProgramFilter === "all" && !q;
    programGrid.innerHTML = list.map((item, idx) => {
      const loc = item[lang] || item.ar;
      const realIndex = DATA.program.indexOf(item);
      const isFeatured = useFeatured && idx === 0;
      return `
        <article class="program-card${isFeatured ? " featured" : ""}">
          <div class="program-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(loc.title)}" />
          </div>
          <div class="program-body">
            <div class="program-meta">
              <span class="badge ${CAT_COLORS[item.category].badge}">${escapeHtml(catLabel(item.category))}</span>
              <span>📅 ${escapeHtml(loc.date)}</span>
            </div>
            <h3 class="program-title">${escapeHtml(loc.title)}</h3>
            <p class="program-text">${escapeHtml(loc.desc)}</p>
            <div class="program-footer">
              <span>📍 ${escapeHtml(loc.location)}</span>
              <button type="button" class="text-link-btn" data-open-act="${realIndex}">${escapeHtml(t.details_btn)}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    programGrid.querySelectorAll("[data-open-act]").forEach((btn) => {
      btn.addEventListener("click", () => openActivityModal(DATA.program[Number(btn.dataset.openAct)]));
    });
  }

  document.querySelectorAll("[data-program-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProgramFilter = btn.dataset.programFilter;
      document.querySelectorAll("[data-program-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.programFilter === activeProgramFilter);
      });
      renderChart();
      renderProgram();
    });
  });

  programSearch?.addEventListener("input", (e) => {
    programQuery = e.target.value;
    renderProgram();
  });

  /* زر التسجيل في الأندية الأسبوعية */
  document.querySelectorAll("[data-club-register]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const club = btn.dataset.clubRegister;
      const subject = document.getElementById("contact-subject");
      const msg = document.getElementById("contact-message");
      if (subject) subject.value = "التسجيل في الأندية والورشات الأسبوعية";
      if (msg) {
        msg.value = lang === "fr"
          ? `Je souhaite m'inscrire au club : ${club}. Merci de me communiquer les horaires et modalités.`
          : `أرغب في التسجيل في نادي/ورشة: ${club}. المرجو موافاتي بأوقات الحصص وشروط المشاركة.`;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("contact-name")?.focus(), 450);
    });
  });

  /* ------------------------------------------------------------------------
     7. معرض الصور + Lightbox بعدّاد الصور ولوحة المفاتيح
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  function renderGallery() {
    if (!galleryGrid) return;
    visibleGallery = DATA.gallery.filter(
      (g) => activeGalleryFilter === "all" || g.category === activeGalleryFilter
    );
    galleryGrid.innerHTML = visibleGallery.map((g, idx) => {
      const loc = g[lang] || g.ar;
      return `
        <button type="button" class="gallery-item${activeGalleryFilter === "all" && g.wide ? " wide" : ""}" data-idx="${idx}" aria-label="${escapeHtml(loc.title)}">
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(loc.title)}" />
          <div class="gallery-caption">
            <strong>${escapeHtml(loc.title)}</strong>
            <span>${escapeHtml(loc.date)}</span>
          </div>
        </button>
      `;
    }).join("");

    galleryGrid.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.idx)));
    });
  }

  function showLightboxItem(idx) {
    if (!visibleGallery.length) return;
    currentIndex = (idx + visibleGallery.length) % visibleGallery.length;
    const item = visibleGallery[currentIndex];
    const loc = item[lang] || item.ar;
    lightboxImg.src = item.src;
    lightboxImg.alt = loc.title;
    lightboxTitle.textContent = loc.title;
    lightboxDesc.textContent = `${loc.desc} (${loc.date})`;
    if (lightboxCounter) lightboxCounter.textContent = I18N[lang].lightbox_fmt(currentIndex + 1, visibleGallery.length);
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
  document.getElementById("open-family-photo")?.addEventListener("click", () => {
    activeGalleryFilter = "all";
    document.querySelectorAll("[data-gallery-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.galleryFilter === "all");
    });
    renderGallery();
    openLightbox(0);
  });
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

  /* ------------------------------------------------------------------------
     8. خلفية Canvas شبكية خفيفة لقسم الحكامة (تحترم prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("gov-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let pts = [];
    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      pts = Array.from({ length: Math.min(34, Math.floor(rect.width / 42)) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      }));
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.fillStyle = "rgba(232, 196, 116, 0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - d / 130) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     9. التحقق من نموذج التواصل (جاهز للربط بـ Formspree أو backend/api.php أو server.py)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFieldValidity(input, valid) {
    input.closest(".form-group")?.classList.toggle("invalid", !valid);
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

      const ok =
        setFieldValidity(nameInput, nameInput.value.trim().length >= 3) &
        setFieldValidity(reachInput, isValidEmailOrPhone(reachInput.value.trim())) &
        setFieldValidity(subjectInput, subjectInput.value.trim() !== "") &
        setFieldValidity(msgInput, msgInput.value.trim().length >= 10);

      if (!ok) {
        formStatus.className = "form-status error";
        formStatus.textContent = lang === "fr"
          ? "Veuillez corriger les champs indiqués en rouge."
          : "يرجى تصحيح الحقول المحددة باللون الأحمر قبل الإرسال.";
        return;
      }

      const endpoint = contactForm.getAttribute("action") || "";
      if (endpoint.includes("YOUR_FORM_ID")) {
        formStatus.className = "form-status success";
        formStatus.textContent = lang === "fr"
          ? `Merci ${nameInput.value.trim()} ! Formulaire validé. Remplacez YOUR_FORM_ID par votre identifiant Formspree (ou backend/api.php).`
          : `شكراً لك ${nameInput.value.trim()}! تم التحقق من بيانات رسالتك بنجاح. لتفعيل الإرسال المباشر، استبدل YOUR_FORM_ID بمعرّف Formspree أو اربطه بـ backend/api.php.`;
        contactForm.reset();
        return;
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("submit_error");
        formStatus.className = "form-status success";
        formStatus.textContent = lang === "fr"
          ? "Votre message a été envoyé avec succès !"
          : "تم إرسال رسالتك بنجاح! سيتواصل معك فريق فرع المنارة مراكش قريباً.";
        contactForm.reset();
      } catch {
        formStatus.className = "form-status error";
        formStatus.textContent = lang === "fr"
          ? "Impossible d'envoyer le message actuellement. Contactez-nous via Facebook ACEECDSMarrakech."
          : "تعذر إرسال الرسالة حالياً. يرجى المحاولة لاحقاً أو مراسلتنا عبر صفحة فيسبوك ACEECDSMarrakech.";
      }
    });
  }

  /* سنة الحقوق + التشغيل الأولي */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyLanguage();
})();
