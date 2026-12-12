/* ============================================================
   بيانات تجريبية مشتركة لكل الصفحات.
   كل الأسماء والأرقام افتراضية لأغراض العرض فقط.
   ============================================================ */
window.DATA = (function () {
  var TODAY = '2026-12-12';

  var STATUS = {
    'on-track': { label: 'ضمن الخطة', tone: 'success' },
    'at-risk':  { label: 'معرّض للتأخر', tone: 'warning' },
    'delayed':  { label: 'متأخر', tone: 'danger' },
    'done':     { label: 'مكتمل', tone: 'info' }
  };

  var projects = [
    { id: 'PRJ-2F9A', name: 'تطوير محور الواحة الشمالي', type: 'طرق', region: 'الرياض', city: 'الرياض', district: 'حي الواحة',
      owner: 'بلدية القطاع الشمالي', contractor: 'شركة الأفق للإنشاءات', consultant: 'مكتب المدار الهندسي',
      budget: 148.5, spent: 71.2, start: '2025-09-01', end: '2027-06-30', actual: 52, planned: 70, inspected: 49, risk: 68,
      status: 'at-risk', updated: '2026-12-10', map: { x: 250, y: 92 },
      summary: 'توسعة المحور إلى ثلاثة مسارات في كل اتجاه مع جسر مشاة وإنارة ذكية ومسارات للدراجات.' },
    { id: 'PRJ-7C21', name: 'حديقة حي النخيل', type: 'حدائق ومرافق', region: 'الرياض', city: 'الرياض', district: 'حي النخيل',
      owner: 'بلدية القطاع الشمالي', contractor: 'مؤسسة الروابي للمقاولات', consultant: 'مكتب المدار الهندسي',
      budget: 12.8, spent: 10.9, start: '2025-11-15', end: '2027-01-31', actual: 88, planned: 85, inspected: 86, risk: 12,
      status: 'on-track', updated: '2026-12-09', map: { x: 120, y: 150 },
      summary: 'حديقة عامة بمساحة 18 ألف متر مربع تضم ممشى وملاعب أطفال ومناطق مظللة.' },
    { id: 'PRJ-5A42', name: 'جسر تقاطع الربوة', type: 'جسور', region: 'الرياض', city: 'الرياض', district: 'حي الربوة',
      owner: 'بلدية القطاع الشرقي', contractor: 'شركة الأفق للإنشاءات', consultant: 'دار الأسس للاستشارات',
      budget: 96.0, spent: 40.3, start: '2026-01-10', end: '2027-10-31', actual: 41, planned: 48, inspected: 38, risk: 46,
      status: 'at-risk', updated: '2026-12-08', map: { x: 360, y: 210 },
      summary: 'جسر علوي بطول 640 متراً لفك الاختناق المروري في التقاطع.' },
    { id: 'PRJ-0R12', name: 'مكتبة عامة ومركز ثقافي', type: 'مبانٍ عامة', region: 'الرياض', city: 'الرياض', district: 'حي الياقوت',
      owner: 'بلدية القطاع الغربي', contractor: 'شركة الأفق للإنشاءات', consultant: 'مكتب المدار الهندسي',
      budget: 34.2, spent: 9.1, start: '2026-05-01', end: '2028-02-28', actual: 26, planned: 30, inspected: 25, risk: 30,
      status: 'on-track', updated: '2026-12-11', map: { x: 90, y: 262 },
      summary: 'مبنى من ثلاثة طوابق يضم مكتبة وقاعات تعلّم ومسرحاً صغيراً.' },
    { id: 'PRJ-4B10', name: 'شبكة تصريف مياه الأمطار', type: 'بنية تحتية', region: 'مكة المكرمة', city: 'جدة', district: 'حي السلامة',
      owner: 'بلدية جدة الوسطى', contractor: 'شركة سواحل البناء', consultant: 'دار الأسس للاستشارات',
      budget: 210.0, spent: 88.4, start: '2025-04-01', end: '2027-03-31', actual: 31, planned: 55, inspected: 27, risk: 84,
      status: 'delayed', updated: '2026-11-28', map: null,
      summary: 'شبكة أنابيب ومحطات ضخ لتصريف مياه الأمطار عن الأحياء المنخفضة.' },
    { id: 'PRJ-9D03', name: 'مدرسة ابتدائية نموذجية', type: 'تعليم', region: 'المنطقة الشرقية', city: 'الدمام', district: 'حي الشاطئ',
      owner: 'بلدية الدمام', contractor: 'مجموعة الخليج المتحدة', consultant: 'مكتب الرؤية الهندسي',
      budget: 27.4, spent: 27.1, start: '2025-02-01', end: '2026-09-30', actual: 100, planned: 100, inspected: 100, risk: 0,
      status: 'done', updated: '2026-10-02', map: null,
      summary: 'مدرسة بسعة 720 طالباً مع ملاعب ومختبرات.' },
    { id: 'PRJ-1E77', name: 'مركز رعاية صحية أولية', type: 'صحة', region: 'عسير', city: 'أبها', district: 'حي المنسك',
      owner: 'بلدية أبها', contractor: 'شركة قمم الجنوب', consultant: 'مكتب الرؤية الهندسي',
      budget: 18.9, spent: 11.6, start: '2025-12-01', end: '2027-05-31', actual: 64, planned: 66, inspected: 62, risk: 22,
      status: 'on-track', updated: '2026-12-07', map: null,
      summary: 'مركز صحي يخدم 40 ألف نسمة مع عيادات وصيدلية وقسم طوارئ.' },
    { id: 'PRJ-3F58', name: 'ممشى الواجهة البحرية', type: 'حدائق ومرافق', region: 'جازان', city: 'جازان', district: 'الكورنيش',
      owner: 'بلدية جازان', contractor: 'مؤسسة المرجان للمقاولات', consultant: 'دار الأسس للاستشارات',
      budget: 22.6, spent: 16.0, start: '2025-10-01', end: '2027-02-28', actual: 73, planned: 70, inspected: 74, risk: 9,
      status: 'on-track', updated: '2026-12-10', map: null,
      summary: 'ممشى بطول 3.2 كم على الواجهة البحرية مع مظلات وإنارة ومواقف.' },
    { id: 'PRJ-8K66', name: 'إنارة الطرق الداخلية', type: 'طرق', region: 'القصيم', city: 'بريدة', district: 'حي الريان',
      owner: 'بلدية بريدة', contractor: 'شركة النور للطاقة', consultant: 'مكتب المدار الهندسي',
      budget: 15.3, spent: 4.4, start: '2026-02-01', end: '2027-01-31', actual: 18, planned: 35, inspected: 16, risk: 77,
      status: 'delayed', updated: '2026-11-20', map: null,
      summary: 'تركيب 2,400 عمود إنارة موفرة للطاقة في الشوارع الداخلية.' },
    { id: 'PRJ-6M14', name: 'سوق الخضار المركزي', type: 'مبانٍ عامة', region: 'المدينة المنورة', city: 'المدينة المنورة', district: 'حي العزيزية',
      owner: 'بلدية المدينة', contractor: 'مجموعة الخليج المتحدة', consultant: 'مكتب الرؤية الهندسي',
      budget: 41.7, spent: 24.9, start: '2025-08-01', end: '2027-04-30', actual: 57, planned: 60, inspected: 55, risk: 25,
      status: 'on-track', updated: '2026-12-06', map: null,
      summary: 'سوق مغطى يضم 180 محلاً مع ساحات تحميل ومواقف.' },
    { id: 'PRJ-2H90', name: 'رصف وسفلتة حي الصفا', type: 'طرق', region: 'تبوك', city: 'تبوك', district: 'حي الصفا',
      owner: 'بلدية تبوك', contractor: 'شركة الشمال للطرق', consultant: 'دار الأسس للاستشارات',
      budget: 9.6, spent: 8.7, start: '2026-01-15', end: '2027-01-15', actual: 92, planned: 90, inspected: 91, risk: 8,
      status: 'on-track', updated: '2026-12-11', map: null,
      summary: 'رصف وسفلتة 14 كم من الشوارع مع الأرصفة وتصريف الأمطار.' }
  ];

  /* المناطق الـ13 لخريطة الوزارة (موقع المربع: عمود، صف) */
  var regions = [
    { name: 'الحدود الشمالية', short: 'الشمالية', col: 2, row: 0, projects: 48,  progress: 63, delayed: 6,  budget: 1.9 },
    { name: 'الجوف',           short: 'الجوف',    col: 1, row: 0, projects: 61,  progress: 67, delayed: 7,  budget: 2.2 },
    { name: 'تبوك',            short: 'تبوك',     col: 0, row: 1, projects: 94,  progress: 71, delayed: 9,  budget: 4.1 },
    { name: 'حائل',            short: 'حائل',     col: 1, row: 1, projects: 72,  progress: 58, delayed: 14, budget: 2.6 },
    { name: 'القصيم',          short: 'القصيم',   col: 1, row: 2, projects: 118, progress: 55, delayed: 22, budget: 3.8 },
    { name: 'المدينة المنورة', short: 'المدينة',  col: 0, row: 2, projects: 156, progress: 69, delayed: 15, budget: 6.4 },
    { name: 'الرياض',          short: 'الرياض',   col: 2, row: 2, projects: 412, progress: 64, delayed: 51, budget: 21.7 },
    { name: 'المنطقة الشرقية', short: 'الشرقية',  col: 3, row: 2, projects: 287, progress: 72, delayed: 24, budget: 14.9 },
    { name: 'مكة المكرمة',     short: 'مكة',      col: 0, row: 3, projects: 389, progress: 59, delayed: 63, budget: 19.2 },
    { name: 'الباحة',          short: 'الباحة',   col: 1, row: 3, projects: 39,  progress: 61, delayed: 5,  budget: 1.3 },
    { name: 'عسير',            short: 'عسير',     col: 1, row: 4, projects: 133, progress: 66, delayed: 13, budget: 4.9 },
    { name: 'جازان',           short: 'جازان',    col: 0, row: 4, projects: 101, progress: 70, delayed: 8,  budget: 3.6 },
    { name: 'نجران',           short: 'نجران',    col: 2, row: 4, projects: 57,  progress: 52, delayed: 12, budget: 2.0 }
  ];

  var reports = [
    { id: 'BLG-1042', project: 'PRJ-2F9A', type: 'خطر على السلامة', text: 'حفرة غير مسوّرة بجانب ممر المشاة قرب المدخل الشرقي.', date: '2026-12-11', status: 'new', channel: 'رمز QR' },
    { id: 'BLG-1039', project: 'PRJ-4B10', type: 'توقف الأعمال', text: 'لا يوجد عمال في الموقع منذ أسبوعين.', date: '2026-12-09', status: 'review', channel: 'رمز QR' },
    { id: 'BLG-1035', project: 'PRJ-8K66', type: 'توقف الأعمال', text: 'الأعمدة مركبة بلا توصيل كهربائي منذ شهر.', date: '2026-12-06', status: 'review', channel: 'التطبيق' },
    { id: 'BLG-1031', project: 'PRJ-5A42', type: 'إزعاج أو غبار', text: 'أعمال صب خرسانة بعد منتصف الليل.', date: '2026-12-03', status: 'resolved', channel: 'رمز QR' },
    { id: 'BLG-1028', project: 'PRJ-7C21', type: 'جودة التنفيذ', text: 'تشققات في بلاط الممشى الجديد.', date: '2026-11-30', status: 'resolved', channel: 'رمز QR' },
    { id: 'BLG-1024', project: 'PRJ-2F9A', type: 'تحويلة مرورية', text: 'لوحات التحويلة غير واضحة ليلاً.', date: '2026-11-27', status: 'review', channel: 'التطبيق' },
    { id: 'BLG-1019', project: 'PRJ-4B10', type: 'خطر على السلامة', text: 'مياه راكدة في موقع الحفر.', date: '2026-11-22', status: 'resolved', channel: 'رمز QR' }
  ];

  var REPORT_STATUS = {
    'new':      { label: 'جديد', tone: 'danger' },
    'review':   { label: 'قيد المعالجة', tone: 'warning' },
    'resolved': { label: 'تمت المعالجة', tone: 'success' }
  };

  var inspections = [
    { id: 'TSK-311', project: 'PRJ-2F9A', time: '08:30', kind: 'تقييم دوري', priority: 'عالية', reason: 'فجوة 3% بين تصريح المقاول والتقييم السابق', status: 'todo', distance: 4.2 },
    { id: 'TSK-312', project: 'PRJ-5A42', time: '10:15', kind: 'بلاغ مواطن', priority: 'متوسطة', reason: 'بلاغ BLG-1031 عن أعمال ليلية', status: 'todo', distance: 7.8 },
    { id: 'TSK-313', project: 'PRJ-0R12', time: '12:00', kind: 'استلام مرحلة', priority: 'متوسطة', reason: 'طلب استلام أعمال الأساسات', status: 'todo', distance: 11.5 },
    { id: 'TSK-309', project: 'PRJ-7C21', time: '07:45', kind: 'تقييم دوري', priority: 'منخفضة', reason: 'زيارة أسبوعية', status: 'done', distance: 2.1 }
  ];

  var contractorReports = [
    { week: 'الأسبوع 49', date: '2026-12-07', project: 'PRJ-2F9A', declared: 52, inspected: 49, status: 'gap' },
    { week: 'الأسبوع 49', date: '2026-12-07', project: 'PRJ-5A42', declared: 41, inspected: 38, status: 'gap' },
    { week: 'الأسبوع 48', date: '2026-11-30', project: 'PRJ-0R12', declared: 26, inspected: 25, status: 'match' },
    { week: 'الأسبوع 48', date: '2026-11-30', project: 'PRJ-2F9A', declared: 50, inspected: 48, status: 'match' }
  ];

  var users = [
    { name: 'عبدالله المطيري', email: 'a.mutairi@example.sa', role: 'وزارة', org: 'وكالة المشاريع', status: 'active', last: 'اليوم 09:12' },
    { name: 'نورة الشهري', email: 'n.shehri@example.sa', role: 'بلدية', org: 'بلدية القطاع الشمالي', status: 'active', last: 'اليوم 08:40' },
    { name: 'م. سارة القحطاني', email: 's.qahtani@example.sa', role: 'مفتش', org: 'بلدية القطاع الشمالي', status: 'active', last: 'اليوم 07:45' },
    { name: 'م. فهد الدوسري', email: 'f.dosari@example.sa', role: 'مفتش', org: 'بلدية القطاع الشرقي', status: 'active', last: 'أمس' },
    { name: 'خالد الحربي', email: 'k.harbi@alofuq.example', role: 'مقاول', org: 'شركة الأفق للإنشاءات', status: 'active', last: 'أمس' },
    { name: 'ريم العتيبي', email: 'r.otaibi@sawahel.example', role: 'مقاول', org: 'شركة سواحل البناء', status: 'pending', last: '—' },
    { name: 'ماجد الزهراني', email: 'm.zahrani@example.sa', role: 'بلدية', org: 'بلدية جدة الوسطى', status: 'suspended', last: 'قبل 40 يوماً' },
    { name: 'هند السبيعي', email: 'h.subaie@example.sa', role: 'مدير نظام', org: 'المنصة', status: 'active', last: 'اليوم 10:02' }
  ];

  var ROLES = [
    { key: 'citizen', name: 'مواطن', desc: 'استعراض المشاريع ورفع البلاغات' },
    { key: 'contractor', name: 'مقاول', desc: 'تقارير الإنجاز وطلبات التمديد' },
    { key: 'inspector', name: 'مفتش', desc: 'مهام التفتيش والتقييم الميداني' },
    { key: 'municipality', name: 'بلدية', desc: 'متابعة مشاريع النطاق والبلاغات' },
    { key: 'ministry', name: 'وزارة', desc: 'المؤشرات الوطنية والتقارير' },
    { key: 'admin', name: 'مدير النظام', desc: 'المستخدمون والمشاريع والإعدادات' }
  ];

  /* ---------- دوال مساعدة ---------- */
  function project(id) {
    for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return projects[i];
    return null;
  }
  function byContractor(name) { return projects.filter(function (p) { return p.contractor === name; }); }
  function byRegion(name) { return projects.filter(function (p) { return p.region === name; }); }

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function date(iso) {
    var p = iso.split('-');
    return Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }
  function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
  function daysLeft(p) { return daysBetween(TODAY, p.end); }
  function money(m) { return m.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' مليون ريال'; }
  function gap(p) { return p.actual - p.inspected; }

  /* مراحل المشروع حسب نسبة الإنجاز */
  function milestones(p) {
    var list = [
      { name: 'التمهيد وتجهيز الموقع', at: 10 },
      { name: 'أعمال الحفر والبنية التحتية', at: 35 },
      { name: 'الأعمال الإنشائية الرئيسية', at: 70 },
      { name: 'التشطيبات والتركيبات', at: 92 },
      { name: 'الاختبار والتسليم', at: 100 }
    ];
    var prev = 0;
    return list.map(function (m) {
      var state = p.actual >= m.at ? 'done' : (p.actual > prev ? (p.planned >= m.at ? 'late' : 'current') : 'todo');
      prev = m.at;
      return { name: m.name, at: m.at, state: state };
    });
  }

  /* منحنى الإنجاز الشهري (مخطط / فعلي) */
  function curve(p) {
    var start = new Date(p.start), end = new Date(p.end), today = new Date(TODAY);
    var total = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
    var elapsed = Math.min(total, (today.getFullYear() - start.getFullYear()) * 12 + today.getMonth() - start.getMonth());
    function s(t) { return 3 * t * t - 2 * t * t * t; } /* منحنى S */
    function ease(t) { return s(t) * 0.5 + t * 0.5; }
    var pts = [];
    for (var m = 0; m <= total; m++) {
      var plan, actual = null;
      if (m <= elapsed) {
        var f = elapsed === 0 ? 1 : m / elapsed;
        plan = Math.round(p.planned * ease(f));
        actual = Math.round(p.actual * ease(f));
      } else {
        var g = (m - elapsed) / (total - elapsed);
        plan = Math.round(p.planned + (100 - p.planned) * ease(g));
      }
      pts.push({ m: m, plan: plan, actual: actual });
    }
    return { points: pts, total: total, elapsed: elapsed };
  }

  return {
    TODAY: TODAY, STATUS: STATUS, REPORT_STATUS: REPORT_STATUS, ROLES: ROLES,
    projects: projects, regions: regions, reports: reports, inspections: inspections,
    contractorReports: contractorReports, users: users,
    project: project, byContractor: byContractor, byRegion: byRegion,
    date: date, daysLeft: daysLeft, daysBetween: daysBetween, money: money, gap: gap,
    milestones: milestones, curve: curve,
    CONTRACTOR: 'شركة الأفق للإنشاءات'
  };
})();
