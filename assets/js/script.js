'use strict';

(() => {
  const egyptSites = [
    {
      icon: '🏛️',
      link: 'https://cabinet.gov.eg',
      nameAr: 'رئاسة مجلس الوزراء',
      nameEn: 'Cabinet of Ministers',
      descAr: 'البوابة الرسمية لأخبار الحكومة والقرارات الوزارية.',
      descEn: 'The official portal for government news and ministerial decrees.'
    },
    {
      icon: '💻',
      link: 'https://digital.gov.eg',
      nameAr: 'بوابة مصر الرقمية',
      nameEn: 'Digital Egypt Portal',
      descAr: 'المنصة الموحدة لخدمات التموين، المرور، والتوثيق.',
      descEn: 'Unified platform for food subsidy, traffic, and notarization services.'
    },
    {
      icon: '🏥',
      link: 'https://mohp.gov.eg',
      nameAr: 'وزارة الصحة والسكان',
      nameEn: 'Ministry of Health',
      descAr: 'خدمات الرعاية الطبية والمبادرات الصحية الرئاسية.',
      descEn: 'Medical care services and health initiatives.'
    },
    {
      icon: '🎓',
      link: 'https://moe.gov.eg',
      nameAr: 'وزارة التربية والتعليم',
      nameEn: 'Ministry of Education',
      descAr: 'خدمات المدارس، المناهج، ونتائج الامتحانات.',
      descEn: 'School services, curricula, and exam results.'
    },
    {
      icon: '🏫',
      link: 'https://mohesr.gov.eg',
      nameAr: 'وزارة التعليم العالي',
      nameEn: 'Higher Education',
      descAr: 'شؤون الجامعات، التنسيق، والبحث العلمي.',
      descEn: 'University affairs and scientific research.'
    },
    {
      icon: '👮',
      link: 'https://moi.gov.eg',
      nameAr: 'وزارة الداخلية',
      nameEn: 'Ministry of Interior',
      descAr: 'خدمات الأحوال المدنية، المرور، وتصاريح العمل.',
      descEn: 'Civil status, traffic, and work permits.'
    },
    {
      icon: '🌍',
      link: 'https://mfa.gov.eg',
      nameAr: 'وزارة الخارجية',
      nameEn: 'Ministry of Foreign Affairs',
      descAr: 'الخدمات القنصلية والشؤون الخارجية.',
      descEn: 'Consular services and foreign affairs.'
    },
    {
      icon: '🤝',
      link: 'https://moss.gov.eg',
      nameAr: 'وزارة التضامن الاجتماعي',
      nameEn: 'Social Solidarity',
      descAr: 'خدمات تكافل وكرامة والمعاشات.',
      descEn: 'Takaful, Karama, and pension services.'
    },
    {
      icon: '🏗️',
      link: 'https://mhuc.gov.eg',
      nameAr: 'وزارة الإسكان',
      nameEn: 'Ministry of Housing',
      descAr: 'حجز شقق الإسكان وتطوير المدن.',
      descEn: 'Social housing and urban development.'
    },
    {
      icon: '👷',
      link: 'https://manpower.gov.eg',
      nameAr: 'وزارة القوى العاملة',
      nameEn: 'Ministry of Manpower',
      descAr: 'فرص العمل وحماية العمالة.',
      descEn: 'Job opportunities and labor protection.'
    },
    {
      icon: '⚖️',
      link: 'https://jp.gov.eg',
      nameAr: 'وزارة العدل',
      nameEn: 'Ministry of Justice',
      descAr: 'خدمات المحاكم والتوثيق العقاري.',
      descEn: 'Court services and real estate registration.'
    },
    {
      icon: '💰',
      link: 'https://mof.gov.eg',
      nameAr: 'وزارة المالية',
      nameEn: 'Ministry of Finance',
      descAr: 'الموازنة العامة والضرائب.',
      descEn: 'State budget and tax authority.'
    },
    {
      icon: '💼',
      link: 'https://caoa.gov.eg',
      nameAr: 'بوابة الوظائف الحكومية',
      nameEn: 'Gov Jobs Portal',
      descAr: 'التقديم على مسابقات التوظيف.',
      descEn: 'Applications for government jobs.'
    },
    {
      icon: '✍️',
      link: 'https://shakwa.eg',
      nameAr: 'بوابة الشكاوى الموحدة',
      nameEn: 'Complaints Portal',
      descAr: 'إرسال الشكاوى لمجلس الوزراء.',
      descEn: 'Submit complaints to the Cabinet.'
    }
  ];

  const state = {
    isEnglish: localStorage.getItem('siteLang') === 'en' || document.documentElement.lang === 'en',
    darkMode: localStorage.getItem('siteTheme') === 'dark',
    searchEntries: []
  };

  const els = {};

  function cacheElements() {
    els.menuBtn = document.getElementById('menuBtn');
    els.sidebarCloseBtns = document.querySelectorAll('[data-sidebar-close]');
    els.sidebar = document.getElementById('sidebar');
    els.overlay = document.getElementById('overlay');
    els.header = document.querySelector('[data-header]') || document.querySelector('.main-header');
    els.goTopBtn = document.querySelector('[data-go-top]');
    els.preloader = document.getElementById('preloader');
    els.darkModeToggle = document.getElementById('darkModeToggle');
    els.langToggle = document.getElementById('langToggle');
    els.searchInput = document.getElementById('searchInput');
    els.suggestions = document.getElementById('suggestions');
    els.usernameDisplay = document.getElementById('usernameDisplay');
    els.welcomeBox = document.getElementById('welcomeBox');
    els.sitesContainer = document.getElementById('sitesContainer');
    els.mapSearchInput = document.getElementById('mapSearchInput');
    els.mapSearchBtn = document.getElementById('mapSearchBtn');
    els.video = document.getElementById('egyptVideo');
    els.playBtn = document.getElementById('playBtn');
    els.seekSlider = document.getElementById('seekSlider');
    els.timeText = document.getElementById('timeText');
    els.muteBtn = document.getElementById('muteBtn');
    els.fsBtn = document.getElementById('fsBtn');
    els.hero = document.querySelector('.hero');
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function currentLang() {
    return state.isEnglish ? 'en' : 'ar';
  }

  function getText(el, lang = currentLang()) {
    if (!el) return '';
    const value = el.getAttribute(`data-lang-${lang}`);
    return value ? value.trim() : el.textContent.trim();
  }

  function setPageDirection() {
    document.documentElement.lang = currentLang();
    document.documentElement.dir = state.isEnglish ? 'ltr' : 'rtl';
    document.body.dir = state.isEnglish ? 'ltr' : 'rtl';
  }

  function updateTranslatableText() {
    document.querySelectorAll('[data-lang-ar][data-lang-en]').forEach((el) => {
      const value = getText(el);
      if (!value) return;

      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
        return;
      }

      if (el.tagName === 'TITLE') {
        document.title = value;
        return;
      }

      el.innerHTML = escapeHtml(value).replace(/\n/g, '<br>');
    });

    if (els.langToggle) {
      els.langToggle.textContent = state.isEnglish ? 'العربية' : 'English';
    }

    if (els.darkModeToggle) {
      els.darkModeToggle.textContent = state.darkMode ? '☀️' : '🌙';
    }

    if (els.searchInput) {
      els.searchInput.placeholder = state.isEnglish ? 'Search...' : 'بحث...';
    }

    if (els.mapSearchInput) {
      els.mapSearchInput.placeholder = state.isEnglish ? 'Search the map...' : 'ابحث في الخريطة...';
    }

    const savedUser = localStorage.getItem('user');
    if (els.usernameDisplay) {
      els.usernameDisplay.textContent = savedUser || (state.isEnglish ? 'Guest' : 'ضيف');
    }

    const titleEl = document.querySelector('title');
    if (titleEl && !titleEl.hasAttribute('data-lang-ar')) {
      titleEl.textContent = state.isEnglish ? "Egypt's historical landmarks" : 'معالم مصر التاريخية';
    }
  }

  function applyTheme() {
    document.body.classList.toggle('dark-mode', state.darkMode);
    localStorage.setItem('siteTheme', state.darkMode ? 'dark' : 'light');
  }

  function openSidebar() {
    if (!els.sidebar || !els.overlay) return;
    els.sidebar.classList.add('active');
    els.overlay.classList.add('active');
  }

  function closeSidebar() {
    if (!els.sidebar || !els.overlay) return;
    els.sidebar.classList.remove('active');
    els.overlay.classList.remove('active');
  }

  function renderSites() {
    if (!els.sitesContainer) return;

    els.sitesContainer.innerHTML = '';

    egyptSites.forEach((site) => {
      const card = document.createElement('div');
      card.className = 'trip-card';
      card.innerHTML = `
        <h3>${site.icon} ${state.isEnglish ? site.nameEn : site.nameAr}</h3>
        <p>${state.isEnglish ? site.descEn : site.descAr}</p>
        <a href="${site.link}" target="_blank" rel="noopener noreferrer" class="trip-btn">
          ${state.isEnglish ? 'Visit' : 'زيارة'}
        </a>
      `;
      els.sitesContainer.appendChild(card);
    });
  }

  function buildSearchCatalog() {
    const entries = [];

    document.querySelectorAll('[data-lang-ar][data-lang-en]').forEach((el) => {
      const text = getText(el);
      if (!text) return;
      entries.push({
        text,
        target: el.closest('section, article, .popular-card, .trip-card, .news-card, .gallery-item') || el
      });
    });

    egyptSites.forEach((site) => {
      entries.push({
        text: state.isEnglish ? `${site.nameEn} ${site.descEn}` : `${site.nameAr} ${site.descAr}`,
        target: document.getElementById('important-sites') || els.sitesContainer || document.body
      });
    });

    document.querySelectorAll('.gallery-image img').forEach((img) => {
      if (img.alt) {
        entries.push({
          text: img.alt,
          target: img.closest('.gallery-item') || img
        });
      }
    });

    state.searchEntries = entries;
  }

  function clearSuggestions() {
    if (els.suggestions) {
      els.suggestions.innerHTML = '';
    }
  }

  function flashTarget(target) {
    if (!target) return;
    target.classList.add('search-hit');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => target.classList.remove('search-hit'), 1400);
  }

  function updateSuggestions() {
    if (!els.searchInput || !els.suggestions) return;

    const query = els.searchInput.value.trim().toLowerCase();
    clearSuggestions();

    if (!query) return;

    const results = state.searchEntries
      .filter((entry) => entry.text.toLowerCase().includes(query))
      .slice(0, 6);

    results.forEach((entry) => {
      const item = document.createElement('div');
      item.textContent = entry.text;
      item.addEventListener('click', () => {
        els.searchInput.value = entry.text;
        clearSuggestions();
        flashTarget(entry.target);
      });
      els.suggestions.appendChild(item);
    });
  }

  function showWelcome(name) {
    if (!els.welcomeBox) return;
    els.welcomeBox.textContent = state.isEnglish
      ? `👋 Welcome ${name} to Egypt’s Historical Landmarks`
      : `👋 أهلاً بيك يا ${name} في موقع معالم مصر`;
    els.welcomeBox.style.display = 'block';

    window.setTimeout(() => {
      els.welcomeBox.style.display = 'none';
    }, 2200);
  }

  function login() {
    const name = prompt(state.isEnglish ? 'Enter your name:' : 'اكتب اسمك:');
    if (!name) return;

    localStorage.setItem('user', name.trim());
    updateTranslatableText();
    showWelcome(name.trim());
  }

  function logout() {
    localStorage.removeItem('user');
    updateTranslatableText();
  }

  function initVideo() {
    if (!els.video) return;

    const setPlayIcon = () => {
      if (els.playBtn) els.playBtn.textContent = els.video.paused ? '▶' : '⏸';
    };

    if (els.playBtn) {
      els.playBtn.addEventListener('click', () => {
        if (els.video.paused) {
          els.video.play().catch(() => {});
        } else {
          els.video.pause();
        }
        setPlayIcon();
      });
    }

    els.video.addEventListener('loadedmetadata', () => {
      if (els.seekSlider) els.seekSlider.value = '0';
      if (els.timeText) els.timeText.textContent = '0:00';
      setPlayIcon();
    });

    els.video.addEventListener('timeupdate', () => {
      if (els.seekSlider && els.video.duration && Number.isFinite(els.video.duration) && els.video.duration > 0) {
        els.seekSlider.value = String((els.video.currentTime / els.video.duration) * 100);
      }

      if (els.timeText) {
        const minutes = Math.floor(els.video.currentTime / 60);
        const seconds = Math.floor(els.video.currentTime % 60);
        els.timeText.textContent = `${minutes}:${String(seconds).padStart(2, '0')}`;
      }
    });

    if (els.seekSlider) {
      els.seekSlider.addEventListener('input', () => {
        if (els.video.duration && Number.isFinite(els.video.duration) && els.video.duration > 0) {
          els.video.currentTime = (Number(els.seekSlider.value) * els.video.duration) / 100;
        }
      });
    }

    if (els.muteBtn) {
      els.muteBtn.addEventListener('click', () => {
        els.video.muted = !els.video.muted;
        els.muteBtn.textContent = els.video.muted ? '🔇' : '🔊';
      });
    }

    if (els.fsBtn) {
      els.fsBtn.addEventListener('click', () => {
        const target = els.video.parentElement || els.video;
        const requestFullScreen =
          target.requestFullscreen ||
          target.webkitRequestFullscreen ||
          target.mozRequestFullScreen ||
          target.msRequestFullscreen;

        if (requestFullScreen) {
          try {
            requestFullScreen.call(target);
          } catch {
            // ignore
          }
        }
      });
    }
  }

  function initGallery() {
    document.querySelectorAll('.gallery-image img').forEach((img) => {
      const figure = img.closest('.gallery-image');
      if (!figure) return;

      let overlay = figure.querySelector('.img-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'img-overlay';
        overlay.textContent = img.alt || img.dataset.title || (state.isEnglish ? 'Image' : 'صورة');
        figure.appendChild(overlay);
      }

      img.addEventListener('load', () => {
        overlay.textContent = img.alt || img.dataset.title || (state.isEnglish ? 'Image' : 'صورة');
      });

      figure.addEventListener('mouseenter', () => figure.classList.add('show-overlay'));
      figure.addEventListener('mouseleave', () => figure.classList.remove('show-overlay'));

      figure.addEventListener('click', () => {
        const existing = figure.querySelector('.img-desc');
        if (existing) {
          existing.remove();
          return;
        }

        const desc = document.createElement('div');
        desc.className = 'img-desc';
        desc.textContent = img.dataset.description || img.alt || (state.isEnglish ? 'Description unavailable' : 'الوصف غير متوفر');
        figure.appendChild(desc);
      });
    });
  }

  function initMapSearch() {
    const openMapSearch = () => {
      const query = (els.mapSearchInput?.value || '').trim();
      if (!query) return;

      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    if (els.mapSearchBtn) {
      els.mapSearchBtn.addEventListener('click', openMapSearch);
    }

    if (els.mapSearchInput) {
      els.mapSearchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          openMapSearch();
        }
      });
    }
  }

  function initSidebarNavigation() {
    document.querySelectorAll('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', closeSidebar);
    });
  }

  function initScrollButtons() {
    window.addEventListener('scroll', () => {
      if (!els.header || !els.goTopBtn) return;

      if (window.scrollY >= 200) {
        els.header.classList.add('active');
        els.goTopBtn.classList.add('active');
      } else {
        els.header.classList.remove('active');
        els.goTopBtn.classList.remove('active');
      }
    });
  }

  function initPreloader() {
    window.addEventListener('load', () => {
      if (!els.preloader) return;
      els.preloader.style.opacity = '0';
      window.setTimeout(() => {
        els.preloader.style.display = 'none';
      }, 300);
    });
  }

  function initThemeToggle() {
    if (!els.darkModeToggle) return;
    els.darkModeToggle.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      applyTheme();
      updateTranslatableText();
    });
  }

  function initLanguageToggle() {
    if (!els.langToggle) return;
    els.langToggle.addEventListener('click', () => {
      state.isEnglish = !state.isEnglish;
      localStorage.setItem('siteLang', currentLang());
      setPageDirection();
      updateTranslatableText();
      renderSites();
      buildSearchCatalog();
      clearSuggestions();
    });
  }

  function initSearch() {
    if (!els.searchInput) return;
    els.searchInput.addEventListener('input', updateSuggestions);
    els.searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        clearSuggestions();
      }
    });

    document.addEventListener('click', (event) => {
      if (!els.suggestions) return;
      if (els.searchInput.contains(event.target) || els.suggestions.contains(event.target)) return;
      clearSuggestions();
    });
  }

  function initLinks() {
    document.querySelectorAll('.article-link, .news-link').forEach((link) => {
      link.addEventListener('click', () => {
        // keep default navigation, just avoid accidental console noise
      });
    });
  }

  function initVisitorCounter() {
    const visits = Number(localStorage.getItem('visits') || '0') + 1;
    localStorage.setItem('visits', String(visits));

    const badge = document.createElement('div');
    badge.id = 'visitorCountBadge';
    badge.textContent = state.isEnglish ? `Visitors: ${visits}` : `عدد الزوار: ${visits}`;
    document.body.appendChild(badge);
  }

  function initHeroSlideshow() {
    if (!els.hero) return;

    const images = [
      'assets/images/bg1.jpg',
      'assets/images/bg2.jpg',
      'assets/images/bg3.jpg',
      'assets/images/bg4.jpg',
      'assets/images/bg5.jpg',
      'assets/images/bg6.jpg',
      'assets/images/bg7.jpg'
    ];

    let index = 0;

    window.setInterval(() => {
      if (!els.hero) return;
      els.hero.style.backgroundImage = `url(${images[index]})`;
      index = (index + 1) % images.length;
    }, 5000);
  }

  function exposeGlobals() {
    window.login = login;
    window.logout = logout;
    window.tryDemo = function tryDemo() {
      const name = prompt(state.isEnglish ? 'Enter your name:' : 'اكتب اسمك:');
      const place = prompt(state.isEnglish ? 'Which place in Egypt do you want to visit?' : 'تحب تزور مكان فين في مصر؟');

      if (name && place) {
        if (els.welcomeBox) {
          els.welcomeBox.textContent = state.isEnglish
            ? `Welcome ${name}! You chose ${place}`
            : `👋 يا ${name} اختيارك رائع: ${place}`;
          els.welcomeBox.style.display = 'block';
          window.setTimeout(() => {
            els.welcomeBox.style.display = 'none';
          }, 2500);
        }
      }
    };
  }

  function bootstrap() {
    cacheElements();
    setPageDirection();
    applyTheme();
    updateTranslatableText();
    renderSites();
    buildSearchCatalog();

    if (els.menuBtn) els.menuBtn.addEventListener('click', openSidebar);
    if (els.overlay) els.overlay.addEventListener('click', closeSidebar);
    els.sidebarCloseBtns.forEach((btn) => btn.addEventListener('click', closeSidebar));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeSidebar();
      }
    });

    initPreloader();
    initThemeToggle();
    initLanguageToggle();
    initSearch();
    initSidebarNavigation();
    initScrollButtons();
    initVideo();
    initGallery();
    initMapSearch();
    initLinks();
    initVisitorCounter();
    initHeroSlideshow();
    exposeGlobals();
  }

  bootstrap();
})();
