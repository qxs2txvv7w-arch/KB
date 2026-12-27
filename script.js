/* ==========================================================================
   Kahlaoui Bashir — Portfolio Interactions, Theme & Bilingual (EN/AR) i18n
   ========================================================================== */

(() => {
  /* ---------- 1. TRANSLATION DICTIONARY (ENGLISH & ARABIC) ---------- */
  /* Maps every data-i18n / data-i18n-html key in index.html to English and Arabic copy */
  const translations = {
    en: {
      pageTitle: 'Kahlaoui Bashir — Apple Platform Developer & English Educator',
      skipLink: 'Skip to main content',
      brandShort: 'Kahlaoui Bashir',
      navAbout: 'About',
      navWork: 'Work',
      navToolkit: 'Toolkit',
      navContact: 'Contact',
      heroBadge: 'Algeria · iOS, iPadOS & macOS Developer',
      heroTitle: 'Crafting thoughtful <span class="text-swift">Swift</span> apps &amp; teaching <span class="text-sky">English</span>.',
      heroSubtitle: 'I design and build clean native experiences for iPhone, iPad, and Mac — combining software craft, curiosity for new tools, and a love for helping others learn and grow.',
      heroCtaWork: 'Explore Work',
      heroCtaContact: 'Get in Touch',
      heroPreviewSub: '16-bit Bayer-dithered SwiftUI Weather',
      aboutEyebrow: 'ABOUT',
      aboutTitle: 'Where code meets clarity and curiosity.',
      storyKicker: 'My Story',
      storyLead: 'Hello, I\'m Bashir. I\'m passionate about coding — especially with <span class="text-swift">Swift</span> — and excited to build apps for <strong>iOS, iPadOS, and macOS</strong> that feel crisp, warm, and genuinely useful.',
      storyBody: 'Technology has always fascinated me, keeping me constantly learning and experimenting with new tools and ideas. Alongside programming, I also love <span class="text-sky">teaching English</span> — sharing knowledge, breaking down ideas clearly, and helping others grow. By uniting technology and education, I strive to build meaningful projects that inspire people around me.',
      appleCardTitle: 'Apple Platforms',
      appleCardDesc: 'Focused on native Swift & SwiftUI craft across iOS, iPadOS, and macOS — prioritizing responsive UI, smooth animations, and clean architecture.',
      eduCardTitle: 'English Education',
      eduCardDesc: 'Teaching English shapes how I think about design and software: clear communication, patience, empathy, and making complex ideas approachable.',
      pillTeaching: 'Teaching',
      pillMentoring: 'Mentoring',
      pillBilingual: 'EN / AR',
      lifeCardTitle: 'Beyond the Screen',
      lifeCardDesc: 'Always powered by a good cup of coffee. Outside of Xcode and classrooms, I\'m a big fan of cats and games — both keep me inspired and balanced.',
      pillCoffee: 'Coffee',
      pillCats: 'Cats',
      pillGames: 'Games',
      workEyebrow: 'SELECTED WORK',
      workTitle: 'Projects & experiments.',
      workSubtitle: 'Real apps, web craft, and ongoing ideas across the Apple ecosystem.',
      moodSunny: 'Sunny',
      moodGolden: 'Golden',
      moodNight: 'Night',
      moodRain: 'Rain',
      featuredBadge: 'Featured iOS App',
      pixelSkySummary: 'A cozy, zero-dependency native SwiftUI weather app featuring hand-crafted 16×16 animated pixel sprites, 4×4 Bayer ordered-dither dynamic skies, an integer-scaled 5×7 bitmap pixel font, and retro stepped-corner forecast cards.',
      psFeat1: 'Live forecasts & city search via Open-Meteo API with offline caching',
      psFeat2: '24-hour temperature sparkline, 7-day range bars & sun-arc horizon',
      psFeat3: 'Built-in Sky Demo Switcher, °C/°F toggle & optional CRT scanlines',
      viewArchitecture: 'View Architecture',
      statusLive: 'Live',
      statusExploring: 'In the Lab',
      kbSiteTitle: 'KB Personal Portfolio',
      kbSiteDesc: 'A fast, responsive bilingual (English & Arabic RTL) personal website hosted on GitHub Pages — built with semantic HTML, modern CSS, dark/light themes, and my custom handwritten signature mark.',
      viewSource: 'Source on GitHub',
      labTitle: 'iPadOS, macOS & Learning Tools',
      labDesc: 'Ongoing SwiftUI experiments, interactive prototypes in Figma, and visual icon studies in Affinity — exploring how thoughtful apps can make everyday workflows and English learning more enjoyable.',
      followGithub: 'Follow on GitHub',
      toolkitEyebrow: 'TOOLKIT',
      toolkitTitle: 'My creative workflow.',
      toolkitSubtitle: 'The tools I spend most of my creative time surrounded by — always paired with a good cup of coffee.',
      toolFigmaRole: 'Prototyping',
      toolFigmaDesc: 'Exploring layouts, interactive flows, and UI systems before writing a single line of code.',
      toolAffinityRole: 'Design',
      toolAffinityDesc: 'Crafting crisp vector graphics, custom icons, typography marks, and visual assets.',
      toolXcodeRole: 'Building',
      toolXcodeDesc: 'Bringing ideas to life natively with Swift and SwiftUI for iOS, iPadOS, and macOS.',
      toolCoffeeName: 'Coffee & Ideas',
      toolCoffeeRole: 'Ritual',
      toolCoffeeDesc: 'A good cup of coffee fuels patient debugging, lesson planning, and fresh creative sparks.',
      wfPrototype: 'Prototype',
      wfDesign: 'Design',
      wfBuild: 'Build',
      wfShare: 'Teach & Share',
      contactEyebrow: 'CONNECT',
      contactTitle: 'Let\'s build or learn something together.',
      contactSubtitle: 'Whether you want to talk Swift, Apple apps, design, games, cats, or English teaching — my inbox is always open.',
      emailMe: 'Email Me',
      copyEmail: 'Copy Email',
      copiedEmail: 'Email Copied!',
      footerNote: '© 2026 Kahlaoui Bashir. Built with care & coffee.',
      backToTop: 'Back to top ↑',
      modalSubtitle: 'Native SwiftUI 16-Bit Weather App · Zero Dependencies',
      modalHighlights: 'Key Highlights',
      modalStructure: 'Project Structure',
      modH1: 'Dynamic 16-bit animated skies: Dawn, Clear Day, Golden Hour, Starry Night, Overcast, Misty Fog, Drizzle, Rain, Thunderstorm & Snowfall.',
      modH2: 'Custom 5×7 integer-scaled bitmap pixel font and 16×16 weather sprites drawn directly on SwiftUI Canvas.',
      modH3: 'Open-Meteo live weather & geocoding actor, CoreLocation GPS support, and offline UserDefaults caching.',
      modH4: 'Requires Xcode 15+ and iOS 17+ — no CocoaPods, SPM packages, or API keys needed.',
    },
    ar: {
      pageTitle: 'كحلاوي بشير — مطوّر تطبيقات Apple ومعلم لغة إنجليزية',
      skipLink: 'الانتقال إلى المحتوى الرئيسي',
      brandShort: 'كحلاوي بشير',
      navAbout: 'نبذة عني',
      navWork: 'أعمالي',
      navToolkit: 'أدواتي',
      navContact: 'تواصل',
      heroBadge: 'الجزائر · مطوّر iOS و iPadOS و macOS',
      heroTitle: 'أصمم تطبيقات <span class="text-swift">Swift</span> بعناية وأعلّم <span class="text-sky">الإنجليزية</span> بشغف.',
      heroSubtitle: 'أبني تجارب أصلية أنيقة لأجهزة iPhone و iPad و Mac، أجمع فيها بين إتقان البرمجة والفضول لتعلّم الأدوات الجديدة وحبّ مشاركة المعرفة ومساعدة الآخرين على التطور.',
      heroCtaWork: 'استعرض أعمالي',
      heroCtaContact: 'تواصل معي',
      heroPreviewSub: 'تطبيق طقس بكسلي 16-بت مبني بـ SwiftUI',
      aboutEyebrow: 'نبذة عني',
      aboutTitle: 'حيث يلتقي الكود بالوضوح والفضول.',
      storyKicker: 'قصتي',
      storyLead: 'مرحباً، أنا بشير. شغوف بالبرمجة — وخصوصاً بلغة <span class="text-swift">Swift</span> — ومتحمّس لبناء تطبيقات لـ <strong>iOS و iPadOS و macOS</strong> تجمع بين السلاسة والفائدة الحقيقية.',
      storyBody: 'لطالما أثارت التكنولوجيا فضولي ودفعتني للتعلّم المستمر وتجربة أفكار وأدوات جديدة. وإلى جانب البرمجة، أستمتع بـ <span class="text-sky">تعليم اللغة الإنجليزية</span> ومشاركة المعرفة ومساعدة الآخرين على النمو. بالجمع بين التقنية والتعليم، أسعى لصناعة مشاريع هادفة تُلهم من حولي.',
      appleCardTitle: 'منصات Apple',
      appleCardDesc: 'تركيز على بناء تطبيقات أصلية باستخدام Swift و SwiftUI لأجهزة iOS و iPadOS و macOS مع عناية خاصة بالواجهات والرسوم المتحركة والأداء.',
      eduCardTitle: 'تعليم الإنجليزية',
      eduCardDesc: 'تدريس الإنجليزية يصقل طريقتي في التصميم والبرمجة: تواصل واضح، وصبر، وقدرة على تبسيط الأفكار المعقدة لتصبح في متناول الجميع.',
      pillTeaching: 'تعليم',
      pillMentoring: 'إرشاد',
      pillBilingual: 'عربي / إنجليزي',
      lifeCardTitle: 'بعيداً عن الشاشة',
      lifeCardDesc: 'أرافق يومي دائماً بفنجان قهوة جيّد. وخارج أوقات Xcode والفصول الدراسية، أحب القطط والألعاب لأنها تبقيني ملهماً ومتوازناً.',
      pillCoffee: 'قهوة',
      pillCats: 'قطط',
      pillGames: 'ألعاب',
      workEyebrow: 'أعمال مختارة',
      workTitle: 'مشاريع وتجارب.',
      workSubtitle: 'تطبيقات حقيقية، وأعمال ويب، وتجارب مستمرة ضمن منظومة Apple.',
      moodSunny: 'مشمس',
      moodGolden: 'ذهبي',
      moodNight: 'ليل',
      moodRain: 'مطر',
      featuredBadge: 'تطبيق iOS مميّز',
      pixelSkySummary: 'تطبيق طقس دافئ وأصلي بـ SwiftUI بدون أي مكتبات خارجية، يضم رسومات بكسل متحركة 16×16، وسموات ديناميكية بتقنية Bayer dither، وخط بكسل رقمي 5×7، وبطاقات توقعات بلمسة ريترو.',
      psFeat1: 'توقعات حيّة وبحث عن المدن عبر Open-Meteo مع حفظ محلي للعمل دون إنترنت',
      psFeat2: 'مخطط 24 ساعة، وتوقعات 7 أيام، وقوس شروق وغروب الشمس البكسلي',
      psFeat3: 'مبدّل مدمج لتجربة السموات، وتبديل °C/°F، وخيار خطوط CRT اختيارية',
      viewArchitecture: 'عرض البنية التقنية',
      statusLive: 'مباشر',
      statusExploring: 'في المختبر',
      kbSiteTitle: 'موقع كحلاوي بشير الشخصي',
      kbSiteDesc: 'موقع شخصي سريع ومتجاوب ثنائي اللغة (العربية RTL والإنجليزية) مستضاف على GitHub Pages، يدعم الوضع الداكن والفاتح ويحمل توقيعي الخاص.',
      viewSource: 'الكود على GitHub',
      labTitle: 'تجارب iPadOS و macOS وأدوات التعلّم',
      labDesc: 'تجارب مستمرة بـ SwiftUI، ونماذج تفاعلية في Figma، وتصاميم أيقونات في Affinity لاستكشاف طرق جعل التطبيقات اليومية وتعلّم الإنجليزية أكثر متعة.',
      followGithub: 'تابعني على GitHub',
      toolkitEyebrow: 'الأدوات',
      toolkitTitle: 'سير عملي الإبداعي.',
      toolkitSubtitle: 'الأدوات التي أقضي معها معظم وقتي الإبداعي — دائماً بصحبة فنجان قهوة جيّد.',
      toolFigmaRole: 'نماذج أولية',
      toolFigmaDesc: 'استكشاف التخطيطات والتدفقات التفاعلية وأنظمة الواجهات قبل كتابة الكود.',
      toolAffinityRole: 'تصميم',
      toolAffinityDesc: 'إنشاء الرسومات المتجهية والأيقونات المخصصة والشعارات والأصول البصرية.',
      toolXcodeRole: 'بناء التطبيقات',
      toolXcodeDesc: 'تحويل الأفكار إلى تطبيقات أصلية باستخدام Swift و SwiftUI لـ iOS و iPadOS و macOS.',
      toolCoffeeName: 'القهوة والأفكار',
      toolCoffeeRole: 'طقس يومي',
      toolCoffeeDesc: 'فنجان قهوة جيد يمنحني التركيز في تصحيح الأخطاء والتخطيط للدروس وتوليد أفكار جديدة.',
      wfPrototype: 'نموذج أولي',
      wfDesign: 'تصميم',
      wfBuild: 'تطوير',
      wfShare: 'تعليم ومشاركة',
      contactEyebrow: 'تواصل',
      contactTitle: 'لنبني أو نتعلّم شيئاً معاً.',
      contactSubtitle: 'سواء كنت ترغب في الحديث عن Swift أو تطبيقات Apple أو التصميم أو الألعاب أو القطط أو تعليم الإنجليزية — بريدي مفتوح دائماً.',
      emailMe: 'راسلني',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ!',
      footerNote: '© 2026 كحلاوي بشير. صُنع بعناية وفنجان قهوة.',
      backToTop: 'العودة للأعلى ↑',
      modalSubtitle: 'تطبيق طقس بكسلي 16-بت بـ SwiftUI · بدون مكتبات خارجية',
      modalHighlights: 'أبرز المميّزات',
      modalStructure: 'هيكلة المشروع',
      modH1: 'سموات بكسل متحركة ديناميكياً: الفجر، يوم صافٍ، الساعة الذهبية، ليل مرصّع بالنجوم، غائم، ضباب، رذاذ، مطر، عاصفة، وثلوج.',
      modH2: 'خط بكسل 5×7 ورسومات طقس 16×16 مرسومة مباشرة عبر SwiftUI Canvas.',
      modH3: 'خدمة Open-Meteo لجلب الطقس والمدن مع دعم CoreLocation GPS والتخزين المحلي.',
      modH4: 'يتطلب Xcode 15+ و iOS 17+ — بدون أي مكتبات خارجية أو مفاتيح API.',
    },
  };

  /* ---------- 2. DOM REFERENCES ---------- */
  /* Caches elements used for theme, language, and favicon swapping */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const langBtn = document.getElementById('lang-toggle');
  const brandIcon = document.getElementById('brand-icon');
  const favApple = document.getElementById('favicon-apple');
  const fav32 = document.getElementById('favicon-32');
  const fav16 = document.getElementById('favicon-16');
  const favIco = document.getElementById('favicon-ico');

  /* ---------- 3. THEME & LANGUAGE HELPERS ---------- */
  /* Updates data-theme, browser address bar theme color, and saves choice in localStorage */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b0c10' : '#f7f5fa');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    try { localStorage.setItem('kb-theme', theme); } catch (e) {}
  }

  /* Switches language (EN/AR), text direction (LTR/RTL), page copy, title, and favicon set */
  function applyLang(lang) {
    const dict = translations[lang] || translations.en;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = dict.pageTitle;

    // Replace plain text content for elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // Replace formatted HTML content (keeping colored accent spans) for elements with data-i18n-html
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    // Update the language toggle button label to show the opposite language code
    if (langBtn) {
      const label = langBtn.querySelector('.lang-label');
      if (label) label.textContent = lang === 'ar' ? 'EN' : 'AR';
      langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    }

    // Swap favicon and brand mark between English 'B' and Arabic 'ب'
    const favDir = lang === 'ar' ? 'arabic-favicon' : 'favicon';
    if (brandIcon) brandIcon.src = `${favDir}/favicon-32x32.png`;
    if (favApple) favApple.href = `${favDir}/apple-touch-icon.png`;
    if (fav32) fav32.href = `${favDir}/favicon-32x32.png`;
    if (fav16) fav16.href = `${favDir}/favicon-16x16.png`;
    if (favIco) favIco.href = `${favDir}/favicon.ico`;

    try { localStorage.setItem('kb-lang', lang); } catch (e) {}
  }

  // Apply saved theme and language on startup and wire up toggle button clicks
  applyTheme(root.getAttribute('data-theme') || 'dark');
  applyLang(root.getAttribute('lang') === 'ar' ? 'ar' : 'en');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = root.getAttribute('lang') === 'ar' ? 'en' : 'ar';
      applyLang(next);
    });
  }

  /* ---------- 4. MOBILE NAVIGATION MENU ---------- */
  /* Toggles dropdown menu on small screens and closes it on link click or Escape key */
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    };
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      mobileMenu.classList.toggle('open', !open);
      mobileMenu.setAttribute('aria-hidden', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
  }

  /* ---------- 5. HERO STUDIO WINDOW TABS ---------- */
  /* Switches between the Profile.swift code snippet tab and the PixelSky mini preview tab */
  const tabs = document.querySelectorAll('.window-tab');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        const active = p.id === targetId;
        p.classList.toggle('active', active);
        p.hidden = !active;
      });
    });
  });

  /* ---------- 6. HERO MINI PIXELSKY MOOD SWITCHER ---------- */
  /* Changes the mini preview card's sky gradient (sunny / golden / night / rain) and label */
  const miniCard = document.getElementById('mini-sky-card');
  const miniLabel = document.getElementById('mini-sky-label');
  document.querySelectorAll('.sky-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.sky-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (miniCard) miniCard.setAttribute('data-sky', chip.dataset.skyTarget || 'sunny');
      if (miniLabel) miniLabel.textContent = chip.dataset.label || 'SUNNY DAY';
    });
  });

  /* ---------- 7. FEATURED PIXELSKY MOOD SWITCHER ---------- */
  /* Updates the large PixelSky showcase backdrop, stars/rain layers, and caption text */
  const featuredCard = document.getElementById('pixelsky-card');
  const featuredLabel = document.getElementById('featured-mood-label');
  document.querySelectorAll('.mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (featuredCard) featuredCard.setAttribute('data-mood', btn.dataset.moodTarget || 'sunny');
      if (featuredLabel) featuredLabel.textContent = btn.dataset.moodText || 'SUNNY DAY';
    });
  });

  /* ---------- 8. PIXELSKY ARCHITECTURE MODAL ---------- */
  /* Opens/closes the project structure modal, locks background scroll, and restores keyboard focus */
  const modal = document.getElementById('pixelsky-modal');
  const openModalBtn = document.getElementById('open-pixelsky-modal');
  const closeModalBtn = document.getElementById('close-pixelsky-modal');
  let lastFocused = null;

  function openModal() {
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (openModalBtn) openModalBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  /* ---------- 9. COPY EMAIL TO CLIPBOARD ---------- */
  /* Copies email using Clipboard API (with textarea fallback) and shows temporary checkmark feedback */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  let copyTimer = null;

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'bachirkahlaoui@icloud.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      const lang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
      copyBtn.classList.add('copied');
      copyLabel.textContent = translations[lang].copiedEmail;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove('copied');
        const curLang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
        copyLabel.textContent = translations[curLang].copyEmail;
      }, 2200);
    });
  }

  /* ---------- 10. SCROLL REVEAL ANIMATIONS ---------- */
  /* Uses IntersectionObserver to fade elements in once they enter the viewport */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- 11. ACTIVE NAV LINK SCROLL-SPY ---------- */
  /* Highlights the matching link in the floating navigation bar as the user scrolls through sections */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }
})();
