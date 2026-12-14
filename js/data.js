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
    { key: 'citizen', name: 'مواطن', desc: 'بلاغاتي والمشاريع التي أتابعها' },
    { key: 'contractor', name: 'مقاول', desc: 'تقارير الإنجاز وطلبات التمديد' },
    { key: 'inspector', name: 'مفتش', desc: 'مهام التفتيش والتقييم الميداني' },
    { key: 'municipality', name: 'بلدية', desc: 'متابعة مشاريع النطاق والبلاغات' },
    { key: 'ministry', name: 'وزارة', desc: 'المؤشرات الوطنية والتقارير' },
    { key: 'admin', name: 'مدير النظام', desc: 'المستخدمون والمشاريع والإعدادات' }
  ];

  /* ============================================================
     الشركات والأشخاص (ملفات عامة)
     kind: main = مقاول رئيسي، sub = مقاول باطن، consultant = استشاري مشرف
     comp: مكونات مؤشر الأداء العام (0–100) — الأوزان في SCORE.weights
     ============================================================ */
  var KINDS = {
    main:       { label: 'مقاول رئيسي', tone: 'primary' },
    sub:        { label: 'مقاول باطن', tone: 'info' },
    consultant: { label: 'استشاري مشرف', tone: 'warning' }
  };

  var SCORE = {
    min: 3, /* أقل عدد مشاريع مقيّمة لإظهار المؤشر */
    parts: [
      { key: 'schedule',  w: 35, label: 'الالتزام بالجدول الزمني', labelC: 'التزام المشاريع المشرف عليها بالجدول',
        how: 'متوسط (الإنجاز المعتمد ÷ المخطط) لكل مشروع جارٍ، ونسبة المشاريع المسلّمة في موعدها.' },
      { key: 'accuracy',  w: 20, label: 'دقة التصريح', labelC: 'دقة تقارير الإشراف',
        how: 'مدى تطابق النسب المرفوعة مع تقييم المفتش الميداني. كل نقطة فجوة متكررة تخصم من المكوّن.' },
      { key: 'quality',   w: 20, label: 'الجودة والسلامة', labelC: 'الجودة والسلامة في المواقع',
        how: 'نتائج قوائم التحقق في زيارات التفتيش، وعدد الملاحظات الحرجة، وحوادث السلامة المسجلة.' },
      { key: 'response',  w: 15, label: 'الاستجابة لبلاغات المواطنين', labelC: 'سرعة اعتماد الطلبات والرد',
        how: 'نسبة البلاغات المغلقة خلال المهلة المحددة، ومتوسط زمن الرد.' },
      { key: 'reporting', w: 10, label: 'الانتظام في التقارير', labelC: 'الانتظام في تقارير الإشراف',
        how: 'نسبة التقارير الأسبوعية المرفوعة في موعدها خلال آخر 12 أسبوعاً.' }
    ],
    grades: [
      { min: 85, label: 'ممتاز', tone: 'success' },
      { min: 70, label: 'جيد', tone: 'primary' },
      { min: 55, label: 'مقبول', tone: 'warning' },
      { min: 0,  label: 'يحتاج إلى تحسين', tone: 'danger' }
    ]
  };

  var companies = [
    { id: 'CMP-101', name: 'شركة الأفق للإنشاءات', kind: 'main', cls: 'الدرجة الأولى — مبانٍ وطرق', hq: 'الرياض', founded: 2004, cr: '1010XXXX21',
      about: 'شركة مقاولات عامة تنفذ مشاريع الطرق والجسور والمباني العامة في المنطقة الوسطى.',
      workforce: { total: 1240, saudi: 31, engineers: 86, onsite: 412 },
      stats: { total: 17, active: 5, done: 12, onTime: 10, delayed: 3 },
      comp: { schedule: 77, accuracy: 88, quality: 85, response: 90, reporting: 92 }, trend: [79, 82, 86, 84],
      regions: ['الرياض', 'القصيم'],
      certs: ['نظام إدارة الجودة ISO 9001', 'نظام السلامة المهنية ISO 45001'],
      achievements: [['2026', 'تسليم نفق تقاطع الملقا قبل موعده بـ 45 يوماً'], ['2025', 'صفر حوادث مسجلة في 1.2 مليون ساعة عمل'], ['2023', 'أفضل مقاول في الالتزام بتقارير الإنجاز على مستوى البلدية']],
      reply: { date: '2026-12-08', text: 'التأخر في محور الواحة الشمالي سببه نقل خطوط مرافق لم تكن في المخططات، وقدّمنا طلب تمديد موثقاً. نتوقع استعادة الجدول خلال الربع الأول من 2027.' } },
    { id: 'CMP-102', name: 'مؤسسة الروابي للمقاولات', kind: 'main', cls: 'الدرجة الثالثة — مبانٍ ومرافق', hq: 'الرياض', founded: 2012, cr: '1010XXXX58',
      about: 'مؤسسة متخصصة في الحدائق العامة والمرافق الصغيرة والمتوسطة.',
      workforce: { total: 210, saudi: 24, engineers: 14, onsite: 96 },
      stats: { total: 9, active: 2, done: 7, onTime: 7, delayed: 0 },
      comp: { schedule: 90, accuracy: 91, quality: 84, response: 86, reporting: 88 }, trend: [84, 86, 87, 88],
      regions: ['الرياض'], certs: ['نظام إدارة الجودة ISO 9001'],
      achievements: [['2025', 'تسليم 3 حدائق أحياء في موعدها تماماً']] },
    { id: 'CMP-103', name: 'شركة سواحل البناء', kind: 'main', cls: 'الدرجة الأولى — بنية تحتية', hq: 'جدة', founded: 1998, cr: '4030XXXX07',
      about: 'شركة بنية تحتية تعمل في شبكات المياه والتصريف والطرق في المنطقة الغربية.',
      workforce: { total: 1870, saudi: 22, engineers: 104, onsite: 380 },
      stats: { total: 23, active: 11, done: 12, onTime: 6, delayed: 9 },
      comp: { schedule: 44, accuracy: 59, quality: 68, response: 62, reporting: 78 }, trend: [66, 63, 61, 58],
      regions: ['مكة المكرمة', 'المدينة المنورة'], certs: ['نظام إدارة الجودة ISO 9001'],
      achievements: [['2021', 'تنفيذ شبكة تصريف بطول 40 كم']] },
    { id: 'CMP-104', name: 'مجموعة الخليج المتحدة', kind: 'main', cls: 'الدرجة الأولى — مبانٍ عامة', hq: 'الدمام', founded: 1991, cr: '2050XXXX33',
      about: 'مجموعة مقاولات للمباني التعليمية والصحية والأسواق العامة في عدة مناطق.',
      workforce: { total: 2950, saudi: 35, engineers: 172, onsite: 1180 },
      stats: { total: 31, active: 9, done: 22, onTime: 21, delayed: 2 },
      comp: { schedule: 93, accuracy: 95, quality: 91, response: 92, reporting: 96 }, trend: [90, 91, 92, 93],
      regions: ['المنطقة الشرقية', 'المدينة المنورة', 'الرياض'],
      certs: ['نظام إدارة الجودة ISO 9001', 'نظام السلامة المهنية ISO 45001', 'نظام الإدارة البيئية ISO 14001'],
      achievements: [['2026', 'تسليم مدرسة الشاطئ النموذجية في موعدها بنسبة رضا 96%'], ['2024', 'أعلى نسبة توطين وظائف هندسية بين مقاولي المنطقة']] },
    { id: 'CMP-105', name: 'شركة قمم الجنوب', kind: 'main', cls: 'الدرجة الثانية — مبانٍ', hq: 'أبها', founded: 2009, cr: '5850XXXX14',
      about: 'شركة مقاولات للمباني الصحية والخدمية في منطقة عسير والجنوب.',
      workforce: { total: 540, saudi: 29, engineers: 38, onsite: 140 },
      stats: { total: 12, active: 3, done: 9, onTime: 7, delayed: 1 },
      comp: { schedule: 80, accuracy: 84, quality: 80, response: 78, reporting: 84 }, trend: [76, 78, 80, 81],
      regions: ['عسير', 'الباحة'], certs: ['نظام إدارة الجودة ISO 9001'], achievements: [['2024', 'تنفيذ 4 مراكز صحية في المناطق الجبلية']] },
    { id: 'CMP-106', name: 'مؤسسة المرجان للمقاولات', kind: 'main', cls: 'الدرجة الثالثة — مرافق', hq: 'جازان', founded: 2014, cr: '5900XXXX40',
      about: 'مؤسسة متخصصة في الواجهات البحرية والممشيات والمرافق العامة.',
      workforce: { total: 260, saudi: 27, engineers: 16, onsite: 118 },
      stats: { total: 8, active: 2, done: 6, onTime: 6, delayed: 0 },
      comp: { schedule: 88, accuracy: 90, quality: 82, response: 84, reporting: 86 }, trend: [80, 83, 85, 86],
      regions: ['جازان'], certs: [], achievements: [['2025', 'تسليم ممشى صبيا البحري قبل موعده']] },
    { id: 'CMP-107', name: 'شركة النور للطاقة', kind: 'main', cls: 'الدرجة الثانية — أعمال كهربائية', hq: 'بريدة', founded: 2011, cr: '1131XXXX09',
      about: 'شركة متخصصة في إنارة الطرق ومحطات التوزيع الكهربائية.',
      workforce: { total: 380, saudi: 26, engineers: 22, onsite: 64 },
      stats: { total: 11, active: 5, done: 6, onTime: 4, delayed: 4 },
      comp: { schedule: 54, accuracy: 70, quality: 76, response: 68, reporting: 80 }, trend: [72, 70, 68, 66],
      regions: ['القصيم', 'حائل'], certs: ['نظام إدارة الجودة ISO 9001'], achievements: [] },
    { id: 'CMP-108', name: 'شركة الشمال للطرق', kind: 'main', cls: 'الدرجة الثانية — طرق', hq: 'تبوك', founded: 2006, cr: '3550XXXX26',
      about: 'شركة متخصصة في رصف وسفلتة الطرق الداخلية والسريعة في المنطقة الشمالية.',
      workforce: { total: 620, saudi: 30, engineers: 34, onsite: 210 },
      stats: { total: 14, active: 3, done: 11, onTime: 10, delayed: 0 },
      comp: { schedule: 89, accuracy: 92, quality: 86, response: 88, reporting: 90 }, trend: [85, 87, 88, 89],
      regions: ['تبوك', 'الجوف'], certs: ['نظام إدارة الجودة ISO 9001'], achievements: [['2026', 'رصف 60 كم من الطرق الداخلية خلال عام واحد']] },

    { id: 'CMP-201', name: 'مكتب المدار الهندسي', kind: 'consultant', cls: 'مكتب استشاري — إشراف وتصميم', hq: 'الرياض', founded: 2001, cr: '1010XXXX77',
      about: 'مكتب استشارات هندسية يتولى الإشراف على مشاريع الطرق والمباني والحدائق.',
      workforce: { total: 140, saudi: 46, engineers: 92, onsite: 38 },
      stats: { total: 26, active: 4, done: 22, onTime: 18, delayed: 1 },
      comp: { schedule: 82, accuracy: 92, quality: 88, response: 86, reporting: 94 }, trend: [84, 85, 86, 87],
      regions: ['الرياض', 'القصيم'], certs: ['نظام إدارة الجودة ISO 9001'], achievements: [['2025', 'اعتماد كل طلبات الاستلام خلال 5 أيام عمل كمتوسط']] },
    { id: 'CMP-202', name: 'دار الأسس للاستشارات', kind: 'consultant', cls: 'مكتب استشاري — بنية تحتية وجسور', hq: 'جدة', founded: 1996, cr: '4030XXXX65',
      about: 'دار استشارات هندسية متخصصة في الجسور وشبكات البنية التحتية والطرق.',
      workforce: { total: 230, saudi: 41, engineers: 150, onsite: 54 },
      stats: { total: 34, active: 4, done: 30, onTime: 23, delayed: 1 },
      comp: { schedule: 68, accuracy: 86, quality: 84, response: 80, reporting: 88 }, trend: [81, 80, 80, 79],
      regions: ['مكة المكرمة', 'الرياض', 'جازان', 'تبوك'], certs: ['نظام إدارة الجودة ISO 9001'],
      achievements: [['2024', 'الإشراف على أطول جسر معلّق في المنطقة الغربية'], ['2022', 'تدريب 60 مهندساً سعودياً حديث التخرج']] },
    { id: 'CMP-203', name: 'مكتب الرؤية الهندسي', kind: 'consultant', cls: 'مكتب استشاري — مبانٍ عامة', hq: 'الدمام', founded: 2008, cr: '2050XXXX90',
      about: 'مكتب إشراف هندسي على المباني التعليمية والصحية والأسواق.',
      workforce: { total: 96, saudi: 52, engineers: 64, onsite: 22 },
      stats: { total: 19, active: 3, done: 16, onTime: 15, delayed: 0 },
      comp: { schedule: 90, accuracy: 93, quality: 90, response: 88, reporting: 96 }, trend: [88, 89, 90, 91],
      regions: ['المنطقة الشرقية', 'عسير', 'المدينة المنورة'], certs: ['نظام إدارة الجودة ISO 9001'], achievements: [] },

    { id: 'CMP-301', name: 'مؤسسة الإتقان للأعمال الكهربائية', kind: 'sub', cls: 'الدرجة الرابعة — كهرباء', hq: 'الرياض', founded: 2015, cr: '1010XXXX12',
      about: 'مقاول باطن للإنارة والأنظمة الكهربائية الذكية.',
      workforce: { total: 120, saudi: 21, engineers: 9, onsite: 46 },
      stats: { total: 15, active: 2, done: 13, onTime: 11, delayed: 0 },
      comp: { schedule: 80, accuracy: 86, quality: 82, response: 78, reporting: 84 }, trend: [78, 80, 81, 82],
      regions: ['الرياض'], certs: [], achievements: [] },
    { id: 'CMP-302', name: 'مؤسسة متانة للهياكل المعدنية', kind: 'sub', cls: 'الدرجة الرابعة — هياكل معدنية', hq: 'الرياض', founded: 2022, cr: '1010XXXX03',
      about: 'مقاول باطن حديث للهياكل المعدنية وجسور المشاة.',
      workforce: { total: 64, saudi: 19, engineers: 5, onsite: 30 },
      stats: { total: 2, active: 2, done: 0, onTime: 0, delayed: 0 },
      comp: null, trend: null, regions: ['الرياض'], certs: [], achievements: [] },
    { id: 'CMP-303', name: 'مؤسسة الواحات للتشجير', kind: 'sub', cls: 'الدرجة الرابعة — تشجير وري', hq: 'الرياض', founded: 2010, cr: '1010XXXX44',
      about: 'مقاول باطن للتشجير وأنظمة الري والمسطحات الخضراء.',
      workforce: { total: 150, saudi: 18, engineers: 6, onsite: 70 },
      stats: { total: 10, active: 2, done: 8, onTime: 8, delayed: 0 },
      comp: { schedule: 92, accuracy: 90, quality: 88, response: 86, reporting: 90 }, trend: [86, 88, 89, 90],
      regions: ['الرياض', 'جازان'], certs: [], achievements: [] },
    { id: 'CMP-304', name: 'مؤسسة الأرض الصلبة للحفريات', kind: 'sub', cls: 'الدرجة الرابعة — حفريات', hq: 'جدة', founded: 2013, cr: '4030XXXX88',
      about: 'مقاول باطن لأعمال الحفر وتمديد الأنابيب.',
      workforce: { total: 180, saudi: 15, engineers: 7, onsite: 0 },
      stats: { total: 7, active: 1, done: 6, onTime: 4, delayed: 1 },
      comp: { schedule: 52, accuracy: 64, quality: 66, response: 60, reporting: 72 }, trend: [66, 64, 62, 60],
      regions: ['مكة المكرمة'], certs: [], achievements: [] }
  ];

  /* أطراف كل مشروع: مدير المشروع (من المقاول)، المهندس المشرف (من الاستشاري)، مقاولو الباطن */
  var PARTIES = {
    'PRJ-2F9A': { pm: 'PER-01', eng: 'PER-03', subs: [['CMP-301', 'الإنارة الذكية'], ['CMP-302', 'جسر المشاة المعدني']] },
    'PRJ-7C21': { pm: 'PER-07', eng: 'PER-03', subs: [['CMP-303', 'التشجير وأنظمة الري']] },
    'PRJ-5A42': { pm: 'PER-02', eng: 'PER-04', subs: [['CMP-302', 'الدرابزين والهياكل المعدنية']] },
    'PRJ-0R12': { pm: 'PER-01', eng: 'PER-03', subs: [['CMP-301', 'الأنظمة الكهربائية']] },
    'PRJ-4B10': { pm: 'PER-05', eng: 'PER-04', subs: [['CMP-304', 'الحفر وتمديد الأنابيب']] },
    'PRJ-9D03': { pm: 'PER-08', eng: 'PER-06', subs: [] },
    'PRJ-1E77': { pm: 'PER-09', eng: 'PER-06', subs: [] },
    'PRJ-3F58': { pm: 'PER-10', eng: 'PER-04', subs: [['CMP-303', 'التشجير والمظلات']] },
    'PRJ-8K66': { pm: 'PER-11', eng: 'PER-03', subs: [] },
    'PRJ-6M14': { pm: 'PER-08', eng: 'PER-06', subs: [] },
    'PRJ-2H90': { pm: 'PER-12', eng: 'PER-04', subs: [] }
  };

  /* الأشخاص: بيانات مهنية فقط، بلا جوال أو هوية */
  var people = [
    { id: 'PER-01', name: 'م. خالد الحربي', role: 'مدير مشروع', company: 'CMP-101', years: 14, done: 9, spec: 'هندسة مدنية — طرق', accredited: 'مهندس محترف' },
    { id: 'PER-02', name: 'م. ياسر العنزي', role: 'مدير مشروع', company: 'CMP-101', years: 11, done: 6, spec: 'هندسة إنشائية — جسور', accredited: 'مهندس محترف' },
    { id: 'PER-03', name: 'م. منى الغامدي', role: 'مهندسة مشرفة', company: 'CMP-201', years: 9, done: 14, spec: 'هندسة مدنية — إشراف', accredited: 'مهندس محترف' },
    { id: 'PER-04', name: 'م. عمر باوزير', role: 'مهندس مشرف', company: 'CMP-202', years: 17, done: 21, spec: 'هندسة إنشائية — بنية تحتية', accredited: 'مهندس استشاري' },
    { id: 'PER-05', name: 'م. سلطان الشمري', role: 'مدير مشروع', company: 'CMP-103', years: 8, done: 4, spec: 'هندسة مدنية — مياه', accredited: 'مهندس' },
    { id: 'PER-06', name: 'م. هيفاء الدوسري', role: 'مهندسة مشرفة', company: 'CMP-203', years: 12, done: 16, spec: 'هندسة معمارية — إشراف', accredited: 'مهندس محترف' },
    { id: 'PER-07', name: 'م. بدر السلمي', role: 'مدير مشروع', company: 'CMP-102', years: 7, done: 6, spec: 'هندسة مدنية', accredited: 'مهندس' },
    { id: 'PER-08', name: 'م. أحمد الجهني', role: 'مدير مشروع', company: 'CMP-104', years: 19, done: 17, spec: 'إدارة مشاريع — مبانٍ', accredited: 'مهندس استشاري' },
    { id: 'PER-09', name: 'م. علي عسيري', role: 'مدير مشروع', company: 'CMP-105', years: 10, done: 7, spec: 'هندسة مدنية — مبانٍ', accredited: 'مهندس محترف' },
    { id: 'PER-10', name: 'م. حسن مدخلي', role: 'مدير مشروع', company: 'CMP-106', years: 6, done: 5, spec: 'هندسة مدنية', accredited: 'مهندس' },
    { id: 'PER-11', name: 'م. تركي الرشيدي', role: 'مدير مشروع', company: 'CMP-107', years: 9, done: 4, spec: 'هندسة كهربائية', accredited: 'مهندس محترف' },
    { id: 'PER-12', name: 'م. فيصل البلوي', role: 'مدير مشروع', company: 'CMP-108', years: 13, done: 10, spec: 'هندسة طرق', accredited: 'مهندس محترف' }
  ];

  /* حساب المواطن التجريبي (خاص به وحده) */
  var citizen = {
    name: 'محمد', since: '2026-03-14',
    reports: ['BLG-1042', 'BLG-1024', 'BLG-1028'],
    follows: ['PRJ-2F9A', 'PRJ-7C21', 'PRJ-5A42'],
    alerts: [
      ['2026-12-11', 'PRJ-2F9A', 'استلمت الجهة المشرفة بلاغك BLG-1042 وأُسند للمقاول للمعالجة خلال 24 ساعة.'],
      ['2026-12-10', 'PRJ-2F9A', 'تقييم ميداني جديد: الإنجاز المعتمد 49%.'],
      ['2026-12-09', 'PRJ-7C21', 'تقييم ميداني جديد: الإنجاز المعتمد 86%.'],
      ['2026-11-30', 'PRJ-7C21', 'عولج بلاغك BLG-1028 عن تشققات البلاط، مع صور بعد الإصلاح.']
    ]
  };

  /* ---------- ترتيب المدن والمناطق ----------
     لكل مدينة: المنطقة، حصتها من مشاريع المنطقة وقيمة عقودها، ومستوى أدائها واتجاهه.
     تُولَّد من ذلك سلسلة شهرية (ديسمبر 2024 – نوفمبر 2026) بنقاط الإنجاز المخططة والفعلية
     موزونةً بقيمة العقود، فيُقارَن الالتزام بالخطة لا نسبة الإنجاز الخام. */
  var RANK = {
    min: 5,                 /* أقل عدد مشاريع لدخول جدول الترتيب */
    first: '2024-12',       /* أول شهر في السلسلة */
    months: 24,             /* حتى نوفمبر 2026 (آخر شهر مكتمل) */
    types: [                /* نوع المشروع: حصته الافتراضية ومعامل أدائه الوطني */
      { name: 'طرق وجسور', share: 0.30, mod: 0.90 },
      { name: 'بنية تحتية', share: 0.22, mod: 0.84 },
      { name: 'تعليم', share: 0.14, mod: 1.04 },
      { name: 'صحة', share: 0.12, mod: 1.00 },
      { name: 'حدائق ومرافق', share: 0.10, mod: 1.05 },
      { name: 'مبانٍ عامة', share: 0.12, mod: 0.95 }
    ]
  };
  /* [المدينة، المنطقة، حصة المشاريع من المنطقة، الأداء الأساسي، الاتجاه خلال الفترة] */
  var CITY_ROWS = [
    ['الرياض', 'الرياض', 0.72, 0.93, 0.06], ['الخرج', 'الرياض', 0.11, 0.86, 0.12], ['الدوادمي', 'الرياض', 0.06, 0.80, -0.04],
    ['المجمعة', 'الرياض', 0.06, 0.97, 0.03], ['وادي الدواسر', 'الرياض', 0.05, 0.78, 0.15],
    ['جدة', 'مكة المكرمة', 0.46, 0.84, 0.09], ['مكة المكرمة', 'مكة المكرمة', 0.34, 0.88, -0.02], ['الطائف', 'مكة المكرمة', 0.14, 0.83, 0.05],
    ['القنفذة', 'مكة المكرمة', 0.05, 0.76, 0.10], ['رابغ', 'مكة المكرمة', 0.01, 0.92, 0.00],
    ['الدمام', 'المنطقة الشرقية', 0.32, 1.02, 0.03], ['الأحساء', 'المنطقة الشرقية', 0.24, 0.98, 0.07], ['الخبر', 'المنطقة الشرقية', 0.16, 1.07, -0.03],
    ['الجبيل', 'المنطقة الشرقية', 0.12, 1.04, 0.02], ['حفر الباطن', 'المنطقة الشرقية', 0.10, 0.90, 0.11], ['القطيف', 'المنطقة الشرقية', 0.06, 0.95, 0.04],
    ['المدينة المنورة', 'المدينة المنورة', 0.735, 0.99, 0.02], ['ينبع', 'المدينة المنورة', 0.24, 1.01, 0.05], ['العلا', 'المدينة المنورة', 0.025, 1.10, -0.06],
    ['بريدة', 'القصيم', 0.55, 0.78, 0.14], ['عنيزة', 'القصيم', 0.30, 0.83, 0.06], ['الرس', 'القصيم', 0.15, 0.74, 0.02],
    ['أبها', 'عسير', 0.40, 0.97, 0.03], ['خميس مشيط', 'عسير', 0.42, 0.93, 0.06], ['بيشة', 'عسير', 0.18, 0.86, -0.05],
    ['تبوك', 'تبوك', 0.78, 1.00, 0.04], ['الوجه', 'تبوك', 0.12, 0.96, 0.08], ['أملج', 'تبوك', 0.10, 0.91, 0.02],
    ['حائل', 'حائل', 0.82, 0.83, 0.05], ['بقعاء', 'حائل', 0.18, 0.79, 0.09],
    ['جازان', 'جازان', 0.50, 1.01, 0.02], ['صبيا', 'جازان', 0.28, 1.04, 0.05], ['أبو عريش', 'جازان', 0.22, 0.94, -0.03],
    ['نجران', 'نجران', 0.80, 0.76, 0.08], ['شرورة', 'نجران', 0.20, 0.72, 0.12],
    ['سكاكا', 'الجوف', 0.66, 0.95, 0.03], ['القريات', 'الجوف', 0.34, 0.91, 0.06],
    ['عرعر', 'الحدود الشمالية', 0.72, 0.90, 0.04], ['رفحاء', 'الحدود الشمالية', 0.28, 0.85, 0.10],
    ['الباحة', 'الباحة', 0.82, 0.89, 0.05], ['بلجرشي', 'الباحة', 0.18, 0.87, 0.02]
  ];

  /* مولّد أرقام ثابت (نفس النتائج في كل فتح) */
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return function () { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
  }
  /* ثقل التخطيط الشهري: يقل في رمضان وفي ذروة الصيف */
  var SEASON = [1, 1, 0.82, 0.9, 1, 0.92, 0.85, 0.85, 1, 1.05, 1.05, 1]; /* يناير..ديسمبر */
  var RAMADAN = { '2025-03': 0.75, '2026-02': 0.8, '2026-03': 0.85 };

  function monthKey(i) {
    var y = Number(RANK.first.slice(0, 4)), m = Number(RANK.first.slice(5)) - 1 + i;
    y += Math.floor(m / 12); m = m % 12;
    return y + '-' + (m < 9 ? '0' : '') + (m + 1);
  }

  var cities = CITY_ROWS.map(function (row) {
    var region = null;
    for (var i = 0; i < regions.length; i++) if (regions[i].name === row[1]) region = regions[i];
    var rnd = seeded(row[0]);
    var count = Math.max(2, Math.round(region.projects * row[2]));
    var budget = Math.round(region.budget * row[2] * 1000) / 1000; /* مليار ريال */
    /* حصص الأنواع: الحصة الوطنية مع تفاوت بسيط لكل مدينة */
    var mix = RANK.types.map(function (t) { return t.share * (0.6 + rnd() * 0.8); });
    var mixSum = mix.reduce(function (a, b) { return a + b; }, 0);
    mix = mix.map(function (v) { return v / mixSum; });
    var months = [];
    for (var k = 0; k < RANK.months; k++) {
      var key = monthKey(k), mon = Number(key.slice(5)) - 1;
      var planned = (2.2 + rnd() * 0.9) * SEASON[mon] * (RAMADAN[key] || 1);
      var perf = row[3] + row[4] * (k / (RANK.months - 1)) + (rnd() - 0.5) * 0.24;
      perf = Math.max(0.45, Math.min(1.35, perf));
      months.push({ key: key, planned: planned, perf: perf });
    }
    return { name: row[0], region: row[1], projects: count, budget: budget, mix: mix, months: months };
  });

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


  /* ---------- الشركات والأشخاص ---------- */
  function findById(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function company(id) { return findById(companies, id); }
  function companyByName(name) { for (var i = 0; i < companies.length; i++) if (companies[i].name === name) return companies[i]; return null; }
  function person(id) { return findById(people, id); }
  /* مؤشر الأداء العام = مجموع (المكوّن × وزنه) ÷ 100، ولا يظهر قبل اكتمال الحد الأدنى من المشاريع */
  function score(c) {
    if (!c.comp || c.stats.total < SCORE.min) return null;
    var t = 0;
    SCORE.parts.forEach(function (pt) { t += c.comp[pt.key] * pt.w; });
    return Math.round(t / 100);
  }
  function grade(s) {
    if (s == null) return { label: "بيانات غير كافية", tone: "plain" };
    for (var i = 0; i < SCORE.grades.length; i++) if (s >= SCORE.grades[i].min) return SCORE.grades[i];
  }
  function parties(p) {
    var x = PARTIES[p.id] || { subs: [] };
    return {
      contractor: companyByName(p.contractor), consultant: companyByName(p.consultant),
      pm: x.pm ? person(x.pm) : null, eng: x.eng ? person(x.eng) : null,
      subs: x.subs.map(function (s) { return { company: company(s[0]), scope: s[1] }; })
    };
  }
  /* مشاريع الشركة في العينة مع دورها في كل مشروع */
  function companyProjects(c) {
    var out = [];
    projects.forEach(function (p) {
      if (p.contractor === c.name) out.push({ p: p, role: "مقاول رئيسي" });
      else if (p.consultant === c.name) out.push({ p: p, role: "استشاري مشرف" });
      else (PARTIES[p.id] || { subs: [] }).subs.forEach(function (s) { if (s[0] === c.id) out.push({ p: p, role: "مقاول باطن — " + s[1] }); });
    });
    return out;
  }
  function personProjects(per) {
    return projects.filter(function (p) { var x = PARTIES[p.id] || {}; return x.pm === per.id || x.eng === per.id; });
  }
  function companyPeople(c) { return people.filter(function (x) { return x.company === c.id; }); }

  return {
    TODAY: TODAY, STATUS: STATUS, REPORT_STATUS: REPORT_STATUS, ROLES: ROLES,
    projects: projects, regions: regions, reports: reports, inspections: inspections,
    contractorReports: contractorReports, users: users,
    project: project, byContractor: byContractor, byRegion: byRegion,
    date: date, daysLeft: daysLeft, daysBetween: daysBetween, money: money, gap: gap,
    milestones: milestones, curve: curve,
    KINDS: KINDS, SCORE: SCORE, companies: companies, people: people, citizen: citizen,
    company: company, companyByName: companyByName, person: person, score: score, grade: grade,
    parties: parties, companyProjects: companyProjects, personProjects: personProjects, companyPeople: companyPeople,
    RANK: RANK, cities: cities, monthKey: monthKey, MONTHS: MONTHS,
    CONTRACTOR: 'شركة الأفق للإنشاءات'
  };
})();
