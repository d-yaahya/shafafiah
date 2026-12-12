/* ============================================================
   مكونات العرض المشتركة: بطاقات، أشرطة، جداول، رسوم SVG، رمز QR
   تعتمد على DATA (data.js) و icon() (layout.js)
   ============================================================ */
window.UI = (function () {
  var D = window.DATA;
  var ROOT = document.body.getAttribute('data-root') || '';

  function $(sel) { return document.querySelector(sel); }
  function mount(sel, html) { var el = $(sel); if (el) el.innerHTML = html; return el; }
  function param(name) { return new URLSearchParams(location.search).get(name); }
  function ic(n, c) { return window.icon ? window.icon(n, c) : ''; }

  var FILL = { success: 'success', warning: 'warn', danger: 'danger', info: 'success' };

  function pill(status) {
    var s = D.STATUS[status];
    return '<span class="pill pill-' + s.tone + '">' + s.label + '</span>';
  }
  function reportPill(status) {
    var s = D.REPORT_STATUS[status];
    return '<span class="pill pill-' + s.tone + '">' + s.label + '</span>';
  }

  function progress(actual, planned, opts) {
    opts = opts || {};
    var tone = opts.tone || (actual >= planned ? 'success' : (planned - actual > 10 ? 'danger' : 'warning'));
    var label = 'الإنجاز الفعلي ' + actual + '% مقابل ' + planned + '% مخطط';
    return '<div class="progress' + (opts.lg ? ' progress-lg' : '') + '" role="img" aria-label="' + label + '">' +
      '<div class="progress-fill ' + FILL[tone] + '" style="width:' + actual + '%"></div>' +
      (planned != null ? '<div class="progress-plan" style="inset-inline-start:' + planned + '%"></div>' : '') +
      '</div>';
  }

  function projectCard(p, href) {
    return '<article class="card card-link project-card"><a href="' + href + '" style="text-decoration:none;display:grid;gap:12px">' +
      '<div class="cluster between"><span class="xs muted mono">' + p.id + '</span>' + pill(p.status) + '</div>' +
      '<h3>' + p.name + '</h3>' +
      '<div class="project-meta"><span>' + ic('pin', 'i-sm') + p.city + ' — ' + p.district + '</span><span>' + ic('building', 'i-sm') + p.contractor + '</span></div>' +
      '<div>' + progress(p.actual, p.planned) +
      '<div class="cluster between xs muted" style="margin-block-start:8px"><span>فعلي <b class="num">' + p.actual + '%</b> · مخطط <b class="num">' + p.planned + '%</b></span><span>التسليم ' + D.date(p.end) + '</span></div></div>' +
      '</a></article>';
  }

  function projectsTable(list, hrefFn, opts) {
    opts = opts || {};
    var rows = list.map(function (p) {
      return '<tr><td><a href="' + hrefFn(p) + '">' + p.name + '</a><div class="xs muted mono">' + p.id + '</div></td>' +
        '<td>' + p.city + '</td>' +
        (opts.noContractor ? '' : '<td>' + p.contractor + '</td>') +
        '<td>' + progress(p.actual, p.planned) + '<div class="xs muted num" style="margin-block-start:4px">' + p.actual + '% / ' + p.planned + '%</div></td>' +
        (opts.risk ? '<td class="num ' + (p.risk >= 60 ? 'text-danger' : p.risk >= 35 ? 'text-warning' : '') + '"><b>' + p.risk + '%</b></td>' : '') +
        '<td>' + pill(p.status) + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">المشروع</th><th scope="col">المدينة</th>' +
      (opts.noContractor ? '' : '<th scope="col">المقاول</th>') +
      '<th scope="col">الإنجاز (فعلي / مخطط)</th>' + (opts.risk ? '<th scope="col">احتمال التعثر</th>' : '') +
      '<th scope="col">الحالة</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  /* ---------- منحنى الإنجاز ---------- */
  function sCurve(p) {
    var c = D.curve(p), W = 640, H = 260, L = 36, R = 12, T = 12, B = 30;
    var w = W - L - R, h = H - T - B;
    function x(m) { return L + (c.total ? (m / c.total) * w : 0); }
    function y(v) { return T + h - (v / 100) * h; }
    var grid = '';
    [0, 25, 50, 75, 100].forEach(function (v) {
      grid += '<line class="grid-line" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>' +
        '<text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '%</text>';
    });
    var plan = c.points.map(function (pt, i) { return (i ? 'L' : 'M') + x(pt.m).toFixed(1) + ' ' + y(pt.plan).toFixed(1); }).join('');
    var act = c.points.filter(function (pt) { return pt.actual != null; });
    var actual = act.map(function (pt, i) { return (i ? 'L' : 'M') + x(pt.m).toFixed(1) + ' ' + y(pt.actual).toFixed(1); }).join('');
    var last = act[act.length - 1];
    var area = actual + 'L' + x(last.m).toFixed(1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z';
    var tx = x(c.elapsed);
    var startY = p.start.slice(0, 4), endY = p.end.slice(0, 4);
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="منحنى الإنجاز: المخطط حتى اليوم ' + p.planned + '% والفعلي ' + p.actual + '%">' +
      '<g direction="ltr">' + grid +
      '<path class="area-actual" d="' + area + '"/>' +
      '<path class="line-plan" d="' + plan + '"/>' +
      '<path class="line-actual" d="' + actual + '"/>' +
      '<line class="today" x1="' + tx + '" x2="' + tx + '" y1="' + T + '" y2="' + (T + h) + '"/>' +
      '<text x="' + tx + '" y="' + (H - 8) + '" text-anchor="middle" class="label-strong">اليوم</text>' +
      '<text x="' + L + '" y="' + (H - 8) + '" text-anchor="start">' + startY + '</text>' +
      '<text x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + endY + '</text>' +
      '<circle class="dot" cx="' + x(last.m) + '" cy="' + y(last.actual) + '" r="5"/>' +
      '</g></svg>' +
      '<div class="progress-legend"><span class="key" style="--k:var(--c-primary)">الإنجاز الفعلي</span><span class="key" style="--k:var(--c-muted)">الخطة (متقطع)</span><span class="key" style="--k:var(--c-danger)">تاريخ اليوم</span></div>';
  }

  /* ---------- خريطة المناطق ---------- */
  function heat(v) { return v >= 70 ? 1 : v >= 63 ? 2 : v >= 57 ? 3 : 4; }
  function tileMap(regions, selected) {
    var S = 78, G = 6, cols = 4, rows = 5;
    var W = cols * (S + G), H = rows * (S + G);
    var tiles = regions.map(function (r) {
      /* العمود 0 = الغرب: نرسم الخريطة جغرافياً (الغرب يساراً) */
      var x = r.col * (S + G), y = r.row * (S + G);
      var sel = selected === r.name;
      return '<g class="tile-g" tabindex="0" role="button" data-region="' + r.name + '" aria-pressed="' + sel + '" aria-label="' + r.name + ': متوسط الإنجاز ' + r.progress + '%، ' + r.delayed + ' مشروعاً متأخراً">' +
        '<rect class="tile heat-' + heat(r.progress) + '" x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" rx="12"' + (sel ? ' style="stroke:var(--c-ink);stroke-width:3"' : '') + '/>' +
        '<text x="' + (x + S / 2) + '" y="' + (y + 32) + '" text-anchor="middle">' + r.short + '</text>' +
        '<text class="val" x="' + (x + S / 2) + '" y="' + (y + 52) + '" text-anchor="middle">' + r.progress + '%</text></g>';
    }).join('');
    return '<svg class="tilemap" viewBox="-4 -4 ' + (W + 4) + ' ' + (H + 4) + '" role="group" aria-label="خريطة المناطق حسب متوسط الإنجاز">' + tiles + '</svg>' +
      '<div class="heat-legend"><span class="key" style="--k:var(--heat-1)">70% فأكثر</span><span class="key" style="--k:var(--heat-2)">63–69%</span><span class="key" style="--k:var(--heat-3)">57–62%</span><span class="key" style="--k:var(--heat-4)">أقل من 57%</span></div>';
  }

  /* ---------- خريطة المدينة (توضيحية) ---------- */
  function cityMap(list, hrefFn) {
    var blocks = '';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) {
      var x = 14 + c * 66, y = 14 + r * 62;
      blocks += '<rect class="' + ((r === 2 && c === 1) || (r === 0 && c === 5) ? 'park' : 'block') + '" x="' + x + '" y="' + y + '" width="54" height="50" rx="6"/>';
    }
    var roads = '<path class="road-main" d="M0 138 Q240 120 480 170"/><path class="road-main" d="M236 0 L250 330"/>';
    var tone = { success: 'success', warning: 'warning', danger: 'danger', info: 'info' };
    var pins = list.filter(function (p) { return p.map; }).map(function (p) {
      var t = tone[D.STATUS[p.status].tone];
      return '<a href="' + hrefFn(p) + '" class="pin" aria-label="' + p.name + ' — ' + D.STATUS[p.status].label + '">' +
        '<circle class="ring pin-' + t + '" cx="' + p.map.x + '" cy="' + p.map.y + '" r="17"/>' +
        '<circle class="pin-' + t + '" cx="' + p.map.x + '" cy="' + p.map.y + '" r="9"/>' +
        '<text x="' + p.map.x + '" y="' + (p.map.y + 30) + '" text-anchor="middle">' + p.id + '</text></a>';
    }).join('');
    return '<svg class="citymap" viewBox="0 0 480 330" role="group" aria-label="خريطة توضيحية لمواقع المشاريع">' + blocks + roads + pins + '</svg>';
  }

  /* ---------- رمز QR توضيحي (ليس رمزاً حقيقياً قابلاً للمسح) ---------- */
  function qr(seed) {
    var N = 25, h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    function rnd() { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }
    function inFinder(x, y) { return (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9); }
    var d = '';
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (inFinder(x, y)) continue;
      if (rnd() > 0.52) d += 'M' + x + ' ' + y + 'h1v1h-1z';
    }
    function finder(x, y) { return 'M' + x + ' ' + y + 'h7v7h-7zM' + (x + 1) + ' ' + (y + 1) + 'v5h5v-5zM' + (x + 2) + ' ' + (y + 2) + 'h3v3h-3z'; }
    return '<svg class="qr" viewBox="-1 -1 ' + (N + 2) + ' ' + (N + 2) + '" shape-rendering="crispEdges" role="img" aria-label="رمز QR توضيحي للمشروع ' + seed + '">' +
      '<rect class="qr-bg" x="-1" y="-1" width="' + (N + 2) + '" height="' + (N + 2) + '"/>' +
      '<path fill-rule="evenodd" d="' + finder(0, 0) + finder(N - 7, 0) + finder(0, N - 7) + '"/><path d="' + d + '"/></svg>';
  }

  /* ---------- الحلقة ---------- */
  function counts(list) {
    var c = { 'on-track': 0, 'at-risk': 0, 'delayed': 0, 'done': 0 };
    list.forEach(function (p) { c[p.status]++; });
    return c;
  }
  function donut(c, center, sub) {
    var total = c['on-track'] + c['at-risk'] + c['delayed'] + c['done'];
    function pc(v) { return total ? Math.round(v / total * 100) : 0; }
    return '<div class="donut-wrap"><div class="donut" role="img" aria-label="توزيع المشاريع حسب الحالة" style="--a:' + pc(c['on-track']) + ';--b:' + pc(c['at-risk']) + ';--c:' + pc(c['delayed']) + '">' +
      '<div class="donut-label"><strong class="num">' + center + '</strong><span>' + sub + '</span></div></div>' +
      '<ul class="legend">' +
      '<li><span class="key" style="--k:var(--c-success)">ضمن الخطة</span><b>' + c['on-track'] + '</b></li>' +
      '<li><span class="key" style="--k:var(--c-accent)">معرّض للتأخر</span><b>' + c['at-risk'] + '</b></li>' +
      '<li><span class="key" style="--k:var(--c-danger)">متأخر</span><b>' + c['delayed'] + '</b></li>' +
      '<li><span class="key" style="--k:var(--c-info)">مكتمل</span><b>' + c['done'] + '</b></li></ul></div>';
  }

  function photos(n, labels) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<figure class="photo p' + ((i % 3) + 1) + '">' + ic('image') + '<figcaption>' + (labels && labels[i] ? labels[i] : 'صورة من الموقع') + '</figcaption></figure>';
    }
    return out;
  }


  /* ---------- الشركات والأشخاص ---------- */
  var STOP = ["شركة", "مؤسسة", "مجموعة", "مكتب", "دار", "م."];
  function monogram(name, opts) {
    opts = opts || {};
    var w = name.split(" ").filter(function (x) { return STOP.indexOf(x) < 0; });
    var t = w.slice(0, 2).map(function (x) { return x.replace(/^ال/, "").charAt(0); }).join(" ");
    return "<span class=\"monogram" + (opts.round ? " round" : "") + (opts.lg ? " lg" : "") + "\" aria-hidden=\"true\">" + t + "</span>";
  }
  function scoreRing(sc, lg) {
    var g = D.grade(sc);
    var lbl = sc == null ? "مؤشر الأداء غير متاح: بيانات غير كافية" : "مؤشر الأداء العام " + sc + " من 100، " + g.label;
    return "<div class=\"score-ring tone-" + g.tone + (lg ? " lg" : "") + "\" style=\"--v:" + (sc || 0) + "\" role=\"img\" aria-label=\"" + lbl + "\"><b class=\"num\">" + (sc == null ? "—" : sc) + "</b>" + (lg ? "<span>من 100</span>" : "") + "</div>";
  }
  function gradePill(sc) {
    var g = D.grade(sc);
    return "<span class=\"pill " + (g.tone === "plain" ? "plain" : "pill-" + g.tone) + "\">" + g.label + "</span>";
  }
  function kindPill(kind) {
    var k = D.KINDS[kind];
    return "<span class=\"pill plain pill-" + k.tone + "\">" + k.label + "</span>";
  }
  function n(v) { return v.toLocaleString("en-US"); }

  function companyCard(c, href) {
    var sc = D.score(c);
    return "<article class=\"card card-link company-card\"><a href=\"" + href + "\">" +
      "<div class=\"cluster between\" style=\"align-items:flex-start;flex-wrap:nowrap\"><div class=\"cluster\" style=\"--gap:12px;flex-wrap:nowrap;min-width:0\">" + monogram(c.name) +
      "<div style=\"min-width:0\"><h3>" + c.name + "</h3><div class=\"xs muted\">" + c.cls + "</div></div></div>" + scoreRing(sc) + "</div>" +
      "<div class=\"cluster\" style=\"--gap:6px\">" + kindPill(c.kind) + gradePill(sc) + "</div>" +
      "<dl class=\"facts\"><div><dt>المشاريع</dt><dd class=\"num\">" + c.stats.total + "</dd></div><div><dt>في موعدها</dt><dd class=\"num\">" + (c.stats.done ? Math.round(c.stats.onTime / c.stats.done * 100) + "%" : "—") + "</dd></div><div><dt>العمالة</dt><dd class=\"num\">" + n(c.workforce.total) + "</dd></div></dl>" +
      "</a></article>";
  }

  /* أشرطة مكونات المؤشر (الأرقام ظاهرة كنص، والشريط زخرفي) */
  function compBars(c) {
    if (!c.comp) return "";
    return "<div class=\"hbars\">" + D.SCORE.parts.map(function (pt) {
      var v = c.comp[pt.key], t = v >= 85 ? "success" : v >= 65 ? "warn" : "danger";
      return "<div class=\"hbar comp-bar\"><span>" + (c.kind === "consultant" ? pt.labelC : pt.label) + " <span class=\"xs muted\">(" + pt.w + "%)</span></span>" +
        "<div class=\"progress\" aria-hidden=\"true\"><div class=\"progress-fill " + t + "\" style=\"width:" + v + "%\"></div></div><b class=\"num\">" + v + "</b></div>";
    }).join("") + "</div>";
  }

  /* خط صغير لاتجاه المؤشر في آخر 4 أرباع */
  function spark(values) {
    if (!values) return "";
    var W = 160, H = 44, min = Math.min.apply(null, values) - 4, max = Math.max.apply(null, values) + 4;
    function x(i) { return 6 + i * (W - 12) / (values.length - 1); }
    function y(v) { return H - 6 - (v - min) / (max - min) * (H - 12); }
    var d = values.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1); }).join("");
    var last = values.length - 1;
    return "<svg class=\"chart spark\" viewBox=\"0 0 " + W + " " + H + "\" role=\"img\" aria-label=\"اتجاه المؤشر في آخر 4 أرباع: " + values.join("، ") + "\"><g direction=\"ltr\"><path class=\"line-actual\" d=\"" + d + "\"/><circle class=\"dot\" cx=\"" + x(last) + "\" cy=\"" + y(values[last]) + "\" r=\"4\"/></g></svg>";
  }

  /* عنصر طرف في قائمة «الجهات المسؤولة» */
  function party(opts) {
    var inner = (opts.person ? monogram(opts.name, { round: true }) : monogram(opts.name)) +
      "<div class=\"party-body\"><span class=\"xs muted\">" + opts.role + "</span><strong>" + opts.name + "</strong>" + (opts.sub ? "<span class=\"xs muted\">" + opts.sub + "</span>" : "") + "</div>" +
      (opts.score !== undefined ? scoreRing(opts.score) : "");
    return "<li>" + (opts.href ? "<a class=\"party\" href=\"" + opts.href + "\">" + inner + "<span class=\"party-go\">" + ic("arrow", "i-sm") + "</span></a>" : "<div class=\"party\">" + inner + "</div>") + "</li>";
  }

  return {
    $: $, mount: mount, param: param, pill: pill, reportPill: reportPill, progress: progress,
    projectCard: projectCard, projectsTable: projectsTable, sCurve: sCurve, tileMap: tileMap, heat: heat,
    cityMap: cityMap, qr: qr, counts: counts, donut: donut, photos: photos, ROOT: ROOT,
    monogram: monogram, scoreRing: scoreRing, gradePill: gradePill, kindPill: kindPill, companyCard: companyCard,
    compBars: compBars, spark: spark, party: party, n: n
  };
})();
