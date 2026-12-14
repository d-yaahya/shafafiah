/* ============================================================
   الحركة: طبقة حركة واحدة لكل الصفحات
   - ظهور متتابع عند التمرير، وعدّاد للأرقام، وتعبئة أشرطة الإنجاز، ورسم الخطوط
   - عناوين الواجهة تظهر كلمةً كلمة، واللوحة الميدانية تطفو وتميل مع المؤشر ويمسحها شعاع
   - أي محتوى يُعاد رسمه (فلتر، تبويب) يتحرك من جديد تلقائياً
   - يتوقف كله إذا طلب المستخدم تقليل الحركة من نظامه
   تُحمَّل تلقائياً من layout.js
   ============================================================ */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var main = document.getElementById('main') || document.body;
  var api = { countTo: function () {}, refresh: function () {} };
  window.MOTION = api;
  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('m-on');

  var EASE = function (t) { return 1 - Math.pow(1 - t, 4); };

  /* ---------- الأرقام: عدّاد ---------- */
  var NUM_SEL = '.stat-value, .hero-stats strong, .big, .podium b, .movers b, .rank-no, .adh b, .versus .big, [data-count]';
  var NUM_RE = /^(\s*[^\d+\-−]*?)([+\-−]?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/;
  function countTo(el, from, dur) {
    if (el.childElementCount || el.getAttribute('data-counted') === '1') return;
    var m = NUM_RE.exec(el.textContent);
    if (!m) return;
    var raw = m[3], to = parseFloat(raw.replace(/,/g, ''));
    if (!isFinite(to)) return;
    var dec = (raw.split('.')[1] || '').length, comma = raw.indexOf(',') >= 0;
    var start = from != null ? from : (el.hasAttribute('data-from') ? parseFloat(el.getAttribute('data-from')) : 0);
    if (start === to) return;
    el.setAttribute('data-counted', '1');
    var t0 = performance.now(), d = dur || 1100;
    el.style.fontVariantNumeric = 'tabular-nums';
    function fmt(v) {
      var s = v.toFixed(dec);
      if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      return m[1] + m[2] + s + m[4];
    }
    (function step(now) {
      var p = Math.min(1, (now - t0) / d);
      el.textContent = fmt(start + (to - start) * EASE(p));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = m[1] + m[2] + raw + m[4];
    })(t0);
  }
  api.countTo = countTo;

  /* ---------- الخطوط: رسم ---------- */
  var LINE_SEL = 'svg path.line-actual, svg path.line-plan, svg path.s-line, svg path.avg-line, svg polyline';
  function draw(path, delay) {
    if (!path.getTotalLength) return;
    var len;
    try { len = path.getTotalLength(); } catch (e) { return; }
    if (!len) return;
    var dashed = getComputedStyle(path).strokeDasharray;
    if (dashed && dashed !== 'none') { /* الخطوط المتقطعة تظهر تدريجياً بدل رسمها */
      path.style.opacity = 0; path.style.transition = 'opacity .9s ease ' + (delay || 0) + 'ms';
      requestAnimationFrame(function () { path.style.opacity = ''; });
      return;
    }
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    path.getBoundingClientRect();
    path.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1) ' + (delay || 0) + 'ms';
    path.style.strokeDashoffset = 0;
    setTimeout(function () { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; path.style.transition = ''; }, 1500 + (delay || 0));
  }

  /* ---------- الأشرطة: تعبئة ---------- */
  function grow(fill, delay) {
    fill.style.setProperty('--d', (delay || 0) + 'ms');
    fill.classList.remove('m-grow');
    fill.getBoundingClientRect();
    fill.classList.add('m-grow');
  }

  /* ---------- تشغيل عنصر حين يظهر ---------- */
  function play(el, quick) {
    var list = [el].concat(Array.prototype.slice.call(el.querySelectorAll ? el.querySelectorAll(NUM_SEL) : []));
    list.forEach(function (n) { if (n.matches && n.matches(NUM_SEL)) countTo(n, null, quick ? 650 : 1100); });
    var lines = el.querySelectorAll ? el.querySelectorAll(LINE_SEL) : [];
    Array.prototype.forEach.call(lines, function (p, i) { draw(p, i * 140); });
    var tiles = el.querySelectorAll ? el.querySelectorAll('.tilemap .tile') : [];
    Array.prototype.forEach.call(tiles, function (t, i) { t.style.setProperty('--d', i * 45 + 'ms'); t.classList.add('m-tile'); });
  }

  /* ---------- الظهور عند التمرير ---------- */
  var REVEAL_SEL = [
    '.page-head', '.section-head', '.hero-stats > div', '.steps > li', '.feature', '.card', '.stat',
    '.hub-card', '.podium > li', '.movers > li', '.signboard', '.timeline > li', '.kv', '.facts',
    'table.table tbody tr'
  ].join(',');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target;
      el.classList.add('m-in');
      play(el, el.getAttribute('data-m') === 'row');
      var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
      setTimeout(function () { el.removeAttribute('data-m'); el.classList.remove('m-in'); el.style.removeProperty('--d'); }, 950 + d);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });

  function mark(scope, quick) {
    var nodes = [];
    if (scope.matches && scope.matches(REVEAL_SEL)) nodes.push(scope);
    Array.prototype.push.apply(nodes, scope.querySelectorAll ? scope.querySelectorAll(REVEAL_SEL) : []);
    var count = new Map();
    nodes.forEach(function (el) {
      if (el.closest('.sidebar, .site-header, .topbar, .site-footer, .toast-wrap, .demo-bar')) return;
      if (el.parentElement && el.parentElement.closest('[data-m]')) return; /* لا نحرك عنصراً داخل عنصر يتحرك */
      var isRow = el.tagName === 'TR';
      var i = count.get(el.parentElement) || 0;
      count.set(el.parentElement, i + 1);
      if (isRow && i > 30) return;
      el.setAttribute('data-m', isRow ? 'row' : (el.matches('.podium > li, .movers > li') ? 'side' : (el.matches('.stat, .hub-card') ? 'pop' : '')));
      el.style.setProperty('--d', Math.min(i, isRow ? 30 : 8) * (isRow ? (quick ? 18 : 35) : (quick ? 45 : 80)) + 'ms');
      io.observe(el);
    });
  }

  /* أشرطة الإنجاز تبدأ فارغة وتمتلئ حين تظهر على الشاشة */
  var fio = new IntersectionObserver(function (entries) {
    var i = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      fio.unobserve(e.target);
      grow(e.target, Math.min(i++, 14) * 45 + (parseFloat(e.target.getAttribute('data-wait')) || 0));
    });
  }, { threshold: 0.2 });
  function prepFills(scope, extra) {
    Array.prototype.forEach.call(scope.querySelectorAll('.progress-fill'), function (f) {
      if (f.classList.contains('m-grow') || f.classList.contains('m-wait')) return;
      f.classList.add('m-wait');
      if (extra) f.setAttribute('data-wait', extra);
      fio.observe(f);
    });
  }

  /* ---------- الواجهة الرئيسية ---------- */
  function hero() {
    var h1 = document.querySelector('.hero h1');
    if (h1 && !h1.getAttribute('data-split')) {
      h1.setAttribute('data-split', '1');
      h1.setAttribute('aria-label', h1.textContent.trim());
      var n = 0;
      (function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              var s = document.createElement('span');
              s.className = 'm-word'; s.setAttribute('aria-hidden', 'true');
              s.style.setProperty('--d', 120 + n++ * 85 + 'ms');
              s.textContent = w; frag.appendChild(s);
            });
            node.replaceChild(frag, c);
          } else if (c.nodeType === 1) split(c);
        });
      })(h1);
    }
    var lead = document.querySelector('.hero-lead'), cta = document.querySelector('.hero .cluster');
    [lead, cta].forEach(function (el, i) { if (el) { el.classList.add('m-hero'); el.style.setProperty('--d', 520 + i * 140 + 'ms'); } });
    var eb = document.querySelector('.hero .eyebrow'); if (eb) eb.classList.add('m-hero', 'm-shimmer');

    /* اللوحة الميدانية: تطفو، وتميل مع المؤشر، ويمسح شعاع رمزها */
    var board = document.getElementById('board'), sign = board && board.querySelector('.signboard');
    if (sign) {
      sign.classList.add('m-float');
      var qr = sign.querySelector('.qr');
      if (qr && !qr.parentElement.classList.contains('m-scan')) {
        var wrap = document.createElement('span'); wrap.className = 'm-scan';
        qr.parentNode.insertBefore(wrap, qr); wrap.appendChild(qr);
      }
      var tag = sign.querySelector('.signboard-head .mono');
      if (tag && !sign.querySelector('.m-live')) tag.insertAdjacentHTML('afterbegin', '<span class="m-live" aria-hidden="true"></span>');
      if (window.matchMedia('(hover: hover)').matches) {
        board.addEventListener('pointermove', function (e) {
          var r = board.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          board.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
          board.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
          board.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
          board.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
        });
        board.addEventListener('pointerleave', function () { board.style.setProperty('--rx', '0deg'); board.style.setProperty('--ry', '0deg'); });
      }
      board.classList.add('m-tilt');
    }
  }

  /* ---------- ضوء يتبع المؤشر على البطاقات ---------- */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card-link, .feature, .hub-card, .steps > li, .stat');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---------- شريط تقدم القراءة وظل الترويسة ---------- */
  var bar = document.createElement('div');
  bar.className = 'm-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var header = document.querySelector('.site-header, .topbar');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
      if (header) header.classList.toggle('m-scrolled', h.scrollTop > 8);
      var hero = document.querySelector('.hero');
      if (hero) hero.style.setProperty('--py', Math.min(h.scrollTop, 600) * 0.25 + 'px');
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- ما يُعاد رسمه: يتحرك من جديد ---------- */
  var pending = [], scheduled = false;
  var mo = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (n.nodeType !== 1 || n.classList.contains('m-progress') || n.classList.contains('m-word')) return;
        if (n.closest && n.closest('.sidebar, .site-header, .topbar, .site-footer, .toast-wrap, .demo-bar')) return;
        pending.push(n);
      });
    });
    if (pending.length && !scheduled) {
      scheduled = true;
      requestAnimationFrame(function () {
        var list = pending; pending = []; scheduled = false;
        var parents = new Set();
        list.forEach(function (n) { if (n.isConnected) parents.add(n.parentElement || n); });
        parents.forEach(function (p) {
          if (!p.isConnected) return;
          prepFills(p);
          mark(p, true);
          /* ما لم يُعلَّم للظهور يتحرك فوراً */
          if (!p.closest('[data-m]')) play(p, true);
        });
      });
    }
  });

  function init() {
    prepFills(main, 250);
    hero();
    mark(main, false);
    onScroll();
    mo.observe(main, { childList: true, subtree: true });
  }
  api.refresh = function (scope) { mark(scope || main, true); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
