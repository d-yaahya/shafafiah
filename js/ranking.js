/* ============================================================
   ترتيب المدن والمناطق: حساب الالتزام بالخطة لأي فترة
   الالتزام = نقاط الإنجاز الفعلية ÷ نقاط الإنجاز المخططة في الفترة × 100
   والمدينة تُوزن مشاريعها بقيمة العقود، والمنطقة = مجموع مدنها موزوناً.
   يعتمد على DATA (data.js)
   ============================================================ */
window.RANKING = (function () {
  var D = window.DATA, R = D.RANK;
  var KEYS = [];
  for (var i = 0; i < R.months; i++) KEYS.push(D.monthKey(i));

  function monthLabel(key) { return D.MONTHS[Number(key.slice(5)) - 1] + ' ' + key.slice(0, 4); }

  /* الفترات المكتملة، الأحدث أولاً */
  function periods(kind) {
    var out = [];
    if (kind === 'month') {
      KEYS.forEach(function (k) { out.push({ id: k, kind: kind, label: monthLabel(k), short: D.MONTHS[Number(k.slice(5)) - 1], keys: [k] }); });
    } else if (kind === 'quarter') {
      var NAMES = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
      var byQ = {};
      KEYS.forEach(function (k) { var q = k.slice(0, 4) + '-Q' + (Math.floor((Number(k.slice(5)) - 1) / 3) + 1); (byQ[q] = byQ[q] || []).push(k); });
      Object.keys(byQ).sort().forEach(function (q) {
        if (byQ[q].length < 3) return; /* ربع غير مكتمل */
        var n = Number(q.slice(-1)) - 1;
        out.push({ id: q, kind: kind, label: 'الربع ' + NAMES[n] + ' ' + q.slice(0, 4), short: 'ر' + (n + 1) + ' ' + q.slice(2, 4), keys: byQ[q] });
      });
    } else {
      var byY = {};
      KEYS.forEach(function (k) { (byY[k.slice(0, 4)] = byY[k.slice(0, 4)] || []).push(k); });
      Object.keys(byY).sort().forEach(function (y) {
        var ks = byY[y];
        if (ks.length < 6) return; /* سنة بها شهر واحد فقط */
        var partial = ks.length < 12;
        out.push({ id: y, kind: kind, label: 'عام ' + y + (partial ? ' (حتى ' + D.MONTHS[Number(ks[ks.length - 1].slice(5)) - 1] + ')' : ''), short: y, keys: ks });
      });
    }
    return out.reverse();
  }
  function find(kind, id) { var p = periods(kind); for (var i = 0; i < p.length; i++) if (p[i].id === id) return p[i]; return p[0]; }
  function previous(period) {
    var p = periods(period.kind);
    for (var i = 0; i < p.length; i++) if (p[i].id === period.id) return p[i + 1] || null;
    return null;
  }
  /* آخر n فترات تنتهي بالفترة المختارة (للخط الصغير والرسم) */
  function window_(period, n) {
    var p = periods(period.kind), i = 0;
    for (; i < p.length; i++) if (p[i].id === period.id) break;
    return p.slice(i, i + n).reverse();
  }

  /* معامل النوع مطبّعاً لكل مدينة حتى يبقى متوسطها = أداءها العام */
  function typeFactor(c, typeName) {
    var norm = 0, mod = 1, share = 1;
    R.types.forEach(function (t, i) { norm += c.mix[i] * t.mod; if (t.name === typeName) { mod = t.mod; share = c.mix[i]; } });
    return typeName ? { share: share, mod: mod / norm } : { share: 1, mod: 1 };
  }

  /* مجاميع مدينة واحدة في مجموعة أشهر: الوزن = قيمة العقود */
  function cityTotals(c, keys, typeName) {
    var f = typeFactor(c, typeName), pl = 0, ac = 0;
    c.months.forEach(function (m) {
      if (keys.indexOf(m.key) < 0) return;
      pl += m.planned;
      ac += m.planned * Math.min(1.45, m.perf * f.mod);
    });
    var w = c.budget * f.share;
    return { planned: pl * w, actual: ac * w, weight: w, projects: Math.max(typeName ? 1 : 0, Math.round(c.projects * f.share)) };
  }

  /* الكيانات حسب المستوى: مدن أو مناطق (مجموع مدنها) */
  function entities(level, opts) {
    opts = opts || {};
    var list = D.cities.filter(function (c) { return !opts.region || c.region === opts.region; });
    if (level === 'city') return list.map(function (c) { return { id: c.name, name: c.name, sub: c.region, cities: [c] }; });
    var by = {};
    list.forEach(function (c) { (by[c.region] = by[c.region] || { id: c.region, name: c.region, sub: '', cities: [] }).cities.push(c); });
    return Object.keys(by).map(function (k) { by[k].sub = by[k].cities.length + ' مدن'; return by[k]; });
  }

  function measure(ent, keys, typeName) {
    var pl = 0, ac = 0, w = 0, n = 0, budget = 0;
    ent.cities.forEach(function (c) { var t = cityTotals(c, keys, typeName); pl += t.planned; ac += t.actual; w += t.weight; n += t.projects; budget += c.budget; });
    return {
      adherence: pl ? Math.round(ac / pl * 100) : null,
      planned: w ? pl / w : 0, actual: w ? ac / w : 0, /* نقاط إنجاز متوسطة في الفترة */
      projects: n, budget: budget
    };
  }

  function sortRows(rows) {
    return rows.sort(function (a, b) {
      if (a.small !== b.small) return a.small ? 1 : -1;
      return b.adherence - a.adherence || b.projects - a.projects;
    });
  }

  /* جدول الترتيب الكامل لفترة */
  function table(level, period, opts) {
    opts = opts || {};
    var ents = entities(level, opts);
    function rank(keys) {
      var rows = ents.map(function (e) {
        var m = measure(e, keys, opts.type);
        m.id = e.id; m.name = e.name; m.sub = e.sub; m.ent = e;
        m.small = level === 'city' && m.projects < R.min;
        return m;
      });
      sortRows(rows);
      var r = 0;
      rows.forEach(function (x) { x.rank = x.small ? null : ++r; });
      return rows;
    }
    var rows = rank(period.keys);
    var prev = previous(period), prevRows = prev ? rank(prev.keys) : [];
    var prevBy = {};
    prevRows.forEach(function (x) { prevBy[x.id] = x; });
    var hist = window_(period, 6);
    rows.forEach(function (x) {
      var p = prevBy[x.id];
      x.prevRank = p ? p.rank : null;
      x.prevAdherence = p ? p.adherence : null;
      x.change = (x.rank && x.prevRank) ? x.prevRank - x.rank : null; /* موجب = تقدّم */
      x.delta = x.prevAdherence != null ? x.adherence - x.prevAdherence : null;
      x.trend = hist.map(function (h) { return measure(x.ent, h.keys, opts.type).adherence; });
    });
    rows.ranked = rows.filter(function (x) { return !x.small; }).length;
    rows.prev = prev;
    return rows;
  }

  /* المتوسط الوطني (أو متوسط المنطقة المختارة) */
  function overall(period, opts) {
    opts = opts || {};
    var all = { cities: D.cities.filter(function (c) { return !opts.region || c.region === opts.region; }) };
    return measure(all, period.keys, opts.type);
  }

  /* سلسلة الالتزام لكيان عبر آخر n فترات */
  function series(ent, period, n, typeName) {
    return window_(period, n).map(function (h) { return { label: h.short, full: h.label, v: measure(ent, h.keys, typeName).adherence }; });
  }

  /* أفضل وأضعف نوع مشروع لكيان في فترة */
  function typesFor(ent, period) {
    return R.types.map(function (t) { return { name: t.name, v: measure(ent, period.keys, t.name).adherence }; })
      .sort(function (a, b) { return b.v - a.v; });
  }

  function tone(v) { return v >= 100 ? 'success' : v >= 90 ? 'warning' : 'danger'; }
  function verdict(v) { return v >= 100 ? 'متقدمة على الخطة' : v >= 90 ? 'قريبة من الخطة' : 'متأخرة عن الخطة'; }

  return {
    periods: periods, find: find, previous: previous, recent: window_, entities: entities,
    table: table, overall: overall, measure: measure, series: series, typesFor: typesFor,
    tone: tone, verdict: verdict, monthLabel: monthLabel, MIN: R.min, TYPES: R.types
  };
})();
