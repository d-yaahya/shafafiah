/* ============================================================
   الأجزاء المشتركة: الترويسة، القائمة الجانبية، التذييل، شريط العرض، الأيقونات
   كل صفحة تحدد في <body>:
     data-layout = hub | site | study | app
     data-root   = المسار النسبي إلى جذر المشروع ("" أو "../")
     data-page   = مفتاح الصفحة الحالية لتمييزها في القائمة
     data-role   = (لصفحات app) contractor | inspector | municipality | ministry | admin
   ============================================================ */
(function () {
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var LAYOUT = body.getAttribute('data-layout') || 'site';
  var PAGE = body.getAttribute('data-page') || '';
  var ROLE = body.getAttribute('data-role') || '';

  /* ---------- الأيقونات ---------- */
  var ICONS = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
    file: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    alert: 'M12 3 2 20h20L12 3zM12 10v4M12 17h.01',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6',
    plus: 'M12 5v14M5 12h14',
    settings: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
    qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2M18 18h2v2',
    camera: 'M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    check: 'M5 12.5 10 17l9-10',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
    chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3',
    menu: 'M4 7h16M4 12h16M4 17h16',
    x: 'M6 6l12 12M18 6 6 18',
    arrow: 'M19 12H5M11 6l-6 6 6 6',
    back: 'M5 12h14M13 6l6 6-6 6',
    wifiOff: 'M2 8.5a15 15 0 0 1 5-3M22 8.5a15 15 0 0 0-11-4M5 12a10 10 0 0 1 4-2.4M19 12a10 10 0 0 0-3-2M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M3 3l18 18',
    pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    layers: 'M12 3 2 8l10 5 10-5-10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
    logout: 'M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M14 16l4-4-4-4M18 12H8',
    building: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3',
    shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3zM9 12l2 2 4-4',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    bell: 'M6 9a6 6 0 1 1 12 0c0 6 2 8 2 8H4s2-2 2-8zM10 21h4',
    send: 'M21 3 3 10l7 3 3 7 8-17zM10 13l5-5',
    spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
    route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h2M18 9v6a4 4 0 0 1-4 4h-2',
    database: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    palette: 'M12 3a9 9 0 0 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5 0-.8.7-1.5 1.5-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
    phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
    image: 'M4 5h16v14H4zM4 15l4-4 5 5M14 13l2-2 4 4M15 9h.01',
    printer: 'M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z'
  };
  function icon(name, cls) {
    return '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + (ICONS[name] || '') + '"/></svg>';
  }
  window.icon = icon;

  var MARK = '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9"/><path d="M10 22v-3M14 22v-6M18 22v-9M22 22V10"/></svg>';
  function brand(href, sub) {
    return '<a class="brand" href="' + ROOT + href + '">' + MARK +
      '<span>شفافية<small>' + (sub || 'منظومة متابعة المشاريع') + '</small></span></a>';
  }
  function link(href, label, key, extra) {
    var cur = key && key === PAGE ? ' aria-current="page"' : '';
    return '<a href="' + ROOT + href + '"' + cur + (extra || '') + '>' + label + '</a>';
  }

  /* ---------- القوائم ---------- */
  var SITE_NAV = [
    ['site/home.html', 'الرئيسية', 'home'],
    ['site/projects.html', 'دليل المشاريع', 'projects'],
    ['site/companies.html', 'الشركات والجهات', 'companies'],
    ['site/report.html', 'رفع بلاغ', 'report'],
    ['site/account.html', 'حسابي', 'account']
  ];
  var STUDY_NAV = [
    ['study/sitemap.html', 'خريطة الصفحات', 'sitemap'],
    ['study/design-system.html', 'نظام التصميم', 'design'],
    ['study/architecture.html', 'المسارات والبيانات', 'architecture'],
    ['study/roadmap.html', 'المراحل والمخاطر', 'roadmap']
  ];
  var ROLES = {
    contractor: {
      name: 'المقاول', user: 'خالد الحربي', org: 'شركة الأفق للإنشاءات', theme: 'light',
      nav: [
        ['contractor/index.html', 'لوحة مشاريعي', 'c-dash', 'grid'],
        ['contractor/report.html', 'تقرير الإنجاز الأسبوعي', 'c-report', 'file'],
        ['contractor/extension.html', 'طلب تمديد', 'c-ext', 'clock'],
        ['site/company.html?id=CMP-101', 'ملف شركتي العام', 'c-profile', 'eye']
      ]
    },
    inspector: {
      name: 'المفتش', user: 'م. سارة القحطاني', org: 'بلدية القطاع الشمالي', theme: 'light',
      nav: [
        ['inspector/index.html', 'مهام اليوم', 'i-tasks', 'calendar'],
        ['inspector/inspection.html', 'تقييم ميداني', 'i-form', 'camera']
      ]
    },
    municipality: {
      name: 'البلدية', user: 'نورة الشهري', org: 'إدارة المشاريع — مدينة الرياض', theme: 'dark',
      nav: [
        ['municipality/index.html', 'لوحة المؤشرات', 'm-dash', 'chart'],
        ['municipality/project.html', 'ملف مشروع', 'm-project', 'layers'],
        ['municipality/reports.html', 'بلاغات المواطنين', 'm-reports', 'flag']
      ]
    },
    ministry: {
      name: 'الوزارة', user: 'عبدالله المطيري', org: 'وكالة المشاريع', theme: 'dark',
      nav: [
        ['ministry/index.html', 'المؤشرات الوطنية', 'n-dash', 'map'],
        ['ministry/ranking.html', 'ترتيب المدن والمناطق', 'n-rank', 'chart'],
        ['ministry/reports.html', 'التقارير', 'n-reports', 'download']
      ]
    },
    admin: {
      name: 'مدير النظام', user: 'هند السبيعي', org: 'إدارة المنصة', theme: 'dark',
      nav: [
        ['admin/users.html', 'المستخدمون والصلاحيات', 'a-users', 'users'],
        ['admin/new-project.html', 'مشروع جديد ولوحة QR', 'a-new', 'qr'],
        ['admin/settings.html', 'الإعدادات', 'a-settings', 'settings']
      ]
    }
  };
  window.ROLE_NAV = ROLES;

  /* ---------- شريط العرض ---------- */
  var demoBar = '<div class="demo-bar no-print" role="note">' + icon('eye', 'i-sm') +
    '<span>نسخة عرض تجريبية — كل البيانات افتراضية.</span>' +
    '<a href="' + ROOT + 'index.html">دليل العرض</a></div>';

  var main = document.getElementById('main');
  var skip = '<a class="skip" href="#main">تخطَّ إلى المحتوى</a>';

  /* ---------- ترويسة الموقع العام / الدراسة / الدليل ---------- */
  function siteHeader(items, cta) {
    var lis = items.map(function (it) { return '<li>' + link(it[0], it[1], it[2]) + '</li>'; }).join('');
    if (cta) lis += '<li>' + cta + '</li>';
    return '<header class="site-header"><div class="container header-inner">' +
      brand(LAYOUT === 'study' ? 'index.html' : 'site/home.html', LAYOUT === 'study' ? 'دراسة الفكرة' : null) +
      '<button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="القائمة">' + icon('menu') + '</button>' +
      '<nav class="site-nav" id="site-nav" aria-label="القائمة الرئيسية"><ul>' + lis + '</ul></nav>' +
      '</div></header>';
  }

  function siteFooter() {
    return '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div>' + brand('site/home.html') + '<p style="margin-block-start:12px;max-width:360px">منظومة تربط كل مشروع على الأرض بصفحة حيّة يتابعها المواطن والجهات المعنية بالأرقام نفسها.</p></div>' +
        '<nav aria-label="للمواطن"><h2>للمواطن</h2><ul>' +
          '<li>' + link('site/projects.html', 'دليل المشاريع') + '</li>' +
          '<li>' + link('site/project.html?id=PRJ-2F9A', 'مثال: صفحة مشروع') + '</li>' +
          '<li>' + link('site/companies.html', 'الشركات والجهات') + '</li>' +
          '<li>' + link('site/report.html', 'رفع بلاغ') + '</li>' +
          '<li>' + link('site/account.html', 'حسابي') + '</li></ul></nav>' +
        '<nav aria-label="للجهات"><h2>للجهات</h2><ul>' +
          '<li>' + link('site/login.html', 'تسجيل الدخول') + '</li>' +
          '<li>' + link('municipality/index.html', 'لوحة البلدية') + '</li>' +
          '<li>' + link('ministry/index.html', 'لوحة الوزارة') + '</li></ul></nav>' +
        '<nav aria-label="عن النموذج"><h2>عن النموذج</h2><ul>' +
          '<li>' + link('index.html', 'دليل العرض') + '</li>' +
          '<li>' + link('study/sitemap.html', 'خريطة الصفحات') + '</li>' +
          '<li>' + link('site/score.html', 'منهجية مؤشر الأداء') + '</li>' +
          '<li>' + link('study/roadmap.html', 'المراحل والمخاطر') + '</li></ul></nav>' +
      '</div>' +
      '<p class="footer-note">نسخة تجريبية للعرض والنقاش. الأسماء والأرقام والجهات الظاهرة افتراضية ولا تمثل جهات حقيقية.</p>' +
      '</div></footer>';
  }

  /* ---------- واجهة التطبيق ---------- */
  function appShell() {
    var r = ROLES[ROLE];
    if (!r) return;
    if (r.theme === 'dark') body.classList.add('theme-dark');

    var nav = r.nav.map(function (it) {
      return '<li>' + link(it[0], icon(it[3]) + '<span>' + it[1] + '</span>', it[2]) + '</li>';
    }).join('');
    var switcher = '<li>' + link('site/account.html', icon('users') + '<span>المواطن</span>') + '</li>' + Object.keys(ROLES).filter(function (k) { return k !== ROLE; }).map(function (k) {
      var o = ROLES[k];
      return '<li>' + link(o.nav[0][0], icon('users') + '<span>' + o.name + '</span>') + '</li>';
    }).join('');

    var sidebar = '<aside class="sidebar" id="sidebar" aria-label="قائمة ' + r.name + '">' +
      brand(r.nav[0][0], 'واجهة ' + r.name) +
      '<div class="side-role"><span>تعمل الآن بصفة</span>' + r.name + ' — ' + r.org + '</div>' +
      '<nav class="side-nav" aria-label="صفحات ' + r.name + '"><ul>' + nav + '</ul>' +
      '<h2>عرض واجهة دور آخر</h2><ul>' + switcher + '</ul></nav>' +
      '<div class="side-foot"><nav class="side-nav" aria-label="روابط عامة"><ul>' +
        '<li>' + link('index.html', icon('grid') + '<span>دليل العرض</span>') + '</li>' +
        '<li>' + link('site/login.html', icon('logout') + '<span>تسجيل الخروج</span>') + '</li>' +
      '</ul></nav></div></aside>';

    var title = (main.querySelector('h1') || {}).textContent || r.name;
    var initials = r.user.replace('م. ', '').split(' ').map(function (w) { return w.charAt(0); }).slice(0, 2).join(' ');
    var topbar = '<header class="topbar">' +
      '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="sidebar" aria-label="فتح القائمة">' + icon('menu') + '</button>' +
      '<div class="topbar-title">' + title + '</div>' +
      '<button class="icon-btn" type="button" aria-label="الإشعارات (3 جديدة)">' + icon('bell') + '</button>' +
      '<div class="user-chip"><div class="avatar" aria-hidden="true">' + initials + '</div><div>' + r.user + '<span>' + r.org + '</span></div></div>' +
      '</header>';

    var wrap = document.createElement('div');
    wrap.className = 'app';
    wrap.innerHTML = sidebar + '<div class="scrim" hidden></div><div class="app-body">' + demoBar + topbar + '</div>';
    body.insertBefore(wrap, main);
    wrap.querySelector('.app-body').appendChild(main);
    main.classList.add('app-main');
    body.insertAdjacentHTML('afterbegin', skip);

    var sb = wrap.querySelector('.sidebar'), btn = wrap.querySelector('.menu-btn'), scrim = wrap.querySelector('.scrim');
    function setOpen(open) {
      sb.classList.toggle('open', open);
      scrim.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) { var f = sb.querySelector('a'); if (f) f.focus(); }
    }
    btn.addEventListener('click', function () { setOpen(!sb.classList.contains('open')); });
    scrim.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sb.classList.contains('open')) { setOpen(false); btn.focus(); } });
  }

  /* ---------- البناء ---------- */
  if (LAYOUT === 'app') {
    appShell();
  } else if (LAYOUT !== 'bare') {
    var header;
    if (LAYOUT === 'study') header = siteHeader(STUDY_NAV.concat([['index.html', 'دليل العرض', 'hub']]));
    else if (LAYOUT === 'hub') header = siteHeader([['site/home.html', 'الموقع العام', ''], ['study/sitemap.html', 'دراسة الفكرة', '']], link('site/login.html', 'تسجيل الدخول', '', ' class="btn btn-primary"'));
    else header = siteHeader(SITE_NAV, link('site/login.html', 'تسجيل الدخول', '', ' class="btn btn-primary"'));

    body.insertAdjacentHTML('afterbegin', skip + (LAYOUT === 'hub' ? '' : demoBar) + header);
    body.insertAdjacentHTML('beforeend', siteFooter());

    var toggle = document.querySelector('.nav-toggle'), navEl = document.getElementById('site-nav');
    if (toggle) toggle.addEventListener('click', function () {
      var open = navEl.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  } else {
    body.insertAdjacentHTML('afterbegin', skip + demoBar);
  }

  /* ---------- النماذج التجريبية: لا ترسل شيئاً، تعرض رسالة فقط ---------- */
  function toast(msg) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status');
    t.innerHTML = icon('check') + '<span>' + msg + '</span>';
    body.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }
  window.toast = toast;
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.hasAttribute('data-demo')) return;
    e.preventDefault();
    toast(f.getAttribute('data-demo') || 'تم الحفظ (تجريبي)');
    var next = f.getAttribute('data-next');
    if (next) setTimeout(function () { location.href = ROOT + next; }, 1200);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-toast]');
    if (b) { e.preventDefault(); toast(b.getAttribute('data-toast')); }
  });

  /* طبقة الحركة: تُحمَّل بعد أن ترسم الصفحة محتواها */
  var ms = document.createElement('script');
  ms.src = ROOT + 'js/motion.js';
  document.body.appendChild(ms);

  /* استبدال <i data-icon="name"> بأيقونات */
  Array.prototype.forEach.call(document.querySelectorAll('[data-icon]'), function (el) {
    el.outerHTML = icon(el.getAttribute('data-icon'), el.className);
  });
})();
