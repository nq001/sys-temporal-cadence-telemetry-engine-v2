/**
 * Bilingual (AR/EN) Habit Tracking Dashboard
 * Full 9-Color Aquatic Blue Palette (#03045E -> #CAF0F8)
 * Side-by-Side Responsive Multi-Column Layout + JSON File Persistence
 */

const DATA_FILE_URL = './habits_data.json';
const STORAGE_KEY = 'aqua_habit_dash_cache_v3';
const BASE_HASH_KEY = 'aqua_habit_dash_base_hash_v3';

const I18N = {
  ar: {
    dir: 'rtl',
    appTitle: 'لوحة تحكم تتبع العادات الشهرية',
    appSubtitle: 'متابعة الأداء الشهري والأسبوعي واليومي بدقة',
    year: 'السنة:',
    month: 'الشهر:',
    daysUnit: 'يوماً',
    langToggle: 'English',
    focusMode: 'وضع التركيز',
    exitFocusMode: 'إظهار التحليلات',
    localSaved: 'تعديلات محلية',
    jsonLoaded: 'habits_data.json',
    offlineMode: 'غير متصل بالملف',
    syncedWith: 'متصل:',
    writingFile: 'جاري الحفظ...',
    reloadJsonTitle: 'إعادة التحميل من habits_data.json',
    bannerText: 'تعذر تحميل habits_data.json تلقائياً (قد يكون الملف مفتوحاً عبر file://). اختر habits_data.json للربط المباشر أو شغّل المشروع عبر خادم HTTP / GitHub Pages.',
    bannerOpenBtn: 'فتح habits_data.json',
    allCategories: 'الكل',
    generalCategory: 'عام',
    addCategory: 'تصنيف جديد',
    catArLabel: 'اسم التصنيف (عربي)',
    catEnLabel: 'اسم التصنيف (إنجليزي)',
    saveCategory: 'حفظ التصنيف',
    kpi1Title: 'نسبة الالتزام الشهرية',
    kpi2Title: 'المهام المكتملة',
    kpi2Sub: (done, total) => `من أصل ${total} مهمة مستهدفة`,
    kpi3Title: 'المهام غير المكتملة',
    kpi3Sub: (pct) => `${pct}% متبقي للإنجاز`,
    kpi4Title: 'العادات النشطة وأطول سلسلة',
    kpi4Sub: 'عادة نشطة',
    kpi4StreakLbl: 'أطول سلسلة',
    weeksTitle: 'توضيح الأسابيع وتوزيع الإنجاز الأسبوعي',
    weeksSub: (n) => `${n} أسابيع في الشهر`,
    weekNames: ['الأسبوع الأول', 'الأسبوع الثاني', 'الأسبوع الثالث', 'الأسبوع الرابع', 'الأسبوع الخامس'],
    daysRange: (s, e) => `الأيام ${s}–${e}`,
    chart1Title: '1. التقدم الشهري (مكتمل / غير مكتمل)',
    chart1Sub: 'النسبة الإجمالية للمنجز مقابل المتبقي',
    completed: 'مكتمل',
    incomplete: 'غير مكتمل',
    chart2Title: '2. التقدم الشهري حسب الأسابيع',
    chart2Sub: 'مقارنة المكتمل وغير المكتمل في كل أسبوع',
    chart3Title: '3. التقدم اليومي خلال الشهر',
    chart3Sub: 'نسبة وعدد العادات المنجزة يومياً',
    bestDay: (d, p) => p > 0 ? `أفضل يوم: يوم ${d} (${p}%)` : 'أفضل يوم: --',
    chart4Title: '4. تحليل أيام الأسبوع (الأحد – السبت)',
    chart4Sub: 'متوسط الالتزام في كل يوم من أيام الأسبوع',
    bestWeekday: (name, p) => p > 0 ? `الأفضل: ${name} (${p}%)` : '--',
    panelTopTitle: '5. العادات الأكثر تطبيقاً',
    panelTopSub: 'ترتيب العادات حسب تحقيق الهدف الشهري',
    panelTopBadge: 'الأعلى التزاماً',
    chart5Title: '6. تقدم كل عادة: مكتمل مقابل غير مكتمل',
    chart5Sub: 'مقارنة الأيام المكتملة وغير المكتملة لكل عادة',
    tableTitle: 'جدول العادات اليومية وتقسيم الأسابيع',
    tableSub: 'انقر على اسم العادة أو الهدف للتعديل المباشر، أو اسحب الصف (⋮⋮) لإعادة الترتيب',
    completeToday: 'إنجاز عادات اليوم',
    addHabit: 'إضافة عادة يومية',
    newHName: 'اسم العادة اليومية',
    newHCat: 'التصنيف',
    newHTarget: 'الهدف الشهري (يوم)',
    save: 'حفظ',
    thHabit: 'العادة اليومية والتصنيف',
    thTarget: 'الهدف',
    thProgress: 'التقدم (مكتمل / متبقي)',
    emptyHabits: 'لا توجد عادات حالياً. أضف عادة جديدة أو حدّث ملف habits_data.json.',
    months: {
      '01': 'يناير', '02': 'فبراير', '03': 'مارس', '04': 'أبريل',
      '05': 'مايو', '06': 'يونيو', '07': 'يوليو', '08': 'أغسطس',
      '09': 'سبتمبر', '10': 'أكتوبر', '11': 'نوفمبر', '12': 'ديسمبر'
    },
    weekdaysShort: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
    weekdaysFull: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    modalSub: 'قاعدة بيانات التطبيق',
    copyJson: 'نسخ JSON',
    dlJson: 'تنزيل الملف',
    modalNote: 'مصدر البيانات الأساسي هو habits_data.json؛ اربط الملف للحفظ المباشر أو نزّله لتحديث المستودع',
    importJson: 'استيراد ملف .json',
    toastLang: 'تم التحويل إلى اللغة العربية',
    toastTodayDone: (d) => `تم إنجاز جميع عادات يوم ${d}!`,
    toastHabitAdded: (n) => `تمت إضافة "${n}" بنجاح`,
    toastHabitDeleted: 'تم حذف العادة',
    toastCatAdded: (n) => `تمت إضافة تصنيف "${n}"`,
    toastReloaded: 'تم التحديث من habits_data.json',
    toastReloadFailed: 'تعذر تحميل habits_data.json تلقائياً — استخدم زر الفتح 📂'
  },
  en: {
    dir: 'ltr',
    appTitle: 'Monthly Habit Tracker Dashboard',
    appSubtitle: 'Track monthly, weekly & daily consistency with precision',
    year: 'Year:',
    month: 'Month:',
    daysUnit: 'days',
    langToggle: 'عربي',
    focusMode: 'Focus Mode',
    exitFocusMode: 'Show Analytics',
    localSaved: 'Unsaved edits',
    jsonLoaded: 'habits_data.json',
    offlineMode: 'No JSON linked',
    syncedWith: 'Synced:',
    writingFile: 'Saving...',
    reloadJsonTitle: 'Reload from habits_data.json',
    bannerText: 'Could not auto-load habits_data.json (likely opened via file://). Click Open to link habits_data.json directly, or serve over HTTP / GitHub Pages.',
    bannerOpenBtn: 'Open habits_data.json',
    allCategories: 'All',
    generalCategory: 'General',
    addCategory: 'Add Category',
    catArLabel: 'Category Name (Arabic)',
    catEnLabel: 'Category Name (English)',
    saveCategory: 'Save Category',
    kpi1Title: 'Monthly Adherence',
    kpi2Title: 'Completed Tasks',
    kpi2Sub: (done, total) => `out of ${total} target check-ins`,
    kpi3Title: 'Incomplete Tasks',
    kpi3Sub: (pct) => `${pct}% remaining to complete`,
    kpi4Title: 'Active Habits & Best Streak',
    kpi4Sub: 'active habits',
    kpi4StreakLbl: 'best streak',
    weeksTitle: 'Weekly Breakdown & Consistency Distribution',
    weeksSub: (n) => `${n} weeks in month`,
    weekNames: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    daysRange: (s, e) => `Days ${s}–${e}`,
    chart1Title: '1. Monthly Progress (Completed vs Incomplete)',
    chart1Sub: 'Overall completion ratio across the month',
    completed: 'Completed',
    incomplete: 'Incomplete',
    chart2Title: '2. Weekly Monthly Progress',
    chart2Sub: 'Completed vs incomplete tasks per week',
    chart3Title: '3. Daily Progress Across Month',
    chart3Sub: 'Daily completion rate and task count',
    bestDay: (d, p) => p > 0 ? `Best Day: Day ${d} (${p}%)` : 'Best Day: --',
    chart4Title: '4. Day-of-Week Insights (Sun – Sat)',
    chart4Sub: 'Average adherence per day of the week',
    bestWeekday: (name, p) => p > 0 ? `Top: ${name} (${p}%)` : '--',
    panelTopTitle: '5. Most Applied Habits',
    panelTopSub: 'Ranked by monthly target attainment',
    panelTopBadge: 'Top Consistency',
    chart5Title: '6. Habit Breakdown: Completed vs Incomplete',
    chart5Sub: 'Completed vs remaining days for each habit',
    tableTitle: 'Daily Habits Matrix & Weekly Schedule',
    tableSub: 'Click any habit name or target to edit inline, or drag rows (⋮⋮) to reorder',
    completeToday: "Complete Today's Habits",
    addHabit: 'Add Daily Habit',
    newHName: 'Daily Habit Name',
    newHCat: 'Category',
    newHTarget: 'Monthly Target (days)',
    save: 'Save',
    thHabit: 'Daily Habit & Category',
    thTarget: 'Target',
    thProgress: 'Progress (Done / Left)',
    emptyHabits: 'No habits yet. Add a new habit or update habits_data.json.',
    months: {
      '01': 'January', '02': 'February', '03': 'March', '04': 'April',
      '05': 'May', '06': 'June', '07': 'July', '08': 'August',
      '09': 'September', '10': 'October', '11': 'November', '12': 'December'
    },
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekdaysFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    modalSub: 'Application Database',
    copyJson: 'Copy JSON',
    dlJson: 'Download File',
    modalNote: 'Primary data source is habits_data.json; link the file for direct saving or download to commit',
    importJson: 'Import .json file',
    toastLang: 'Switched to English (LTR)',
    toastTodayDone: (d) => `Completed all habits for Day ${d}!`,
    toastHabitAdded: (n) => `Added "${n}" successfully`,
    toastHabitDeleted: 'Habit deleted',
    toastCatAdded: (n) => `Added category "${n}"`,
    toastReloaded: 'Reloaded from habits_data.json',
    toastReloadFailed: 'Could not fetch habits_data.json — use Open 📂'
  }
};

// 9-Color Aquatic Blue Palette Assignment for Weeks & Categories
const WEEK_PALETTE = [
  { bg: '#03045E', border: '#00B4D8', text: '#FFFFFF', sub: '#90E0EF', bar: '#00B4D8' },
  { bg: '#023E8A', border: '#48CAE4', text: '#FFFFFF', sub: '#ADE8F4', bar: '#48CAE4' },
  { bg: '#0077B6', border: '#90E0EF', text: '#FFFFFF', sub: '#CAF0F8', bar: '#90E0EF' },
  { bg: '#0096C7', border: '#ADE8F4', text: '#FFFFFF', sub: '#CAF0F8', bar: '#CAF0F8' },
  { bg: '#00B4D8', border: '#03045E', text: '#03045E', sub: '#023E8A', bar: '#03045E' }
];

const CAT_BADGE_STYLES = [
  'bg-[#03045E] text-[#CAF0F8] border-[#00B4D8]',
  'bg-[#023E8A] text-[#ADE8F4] border-[#48CAE4]',
  'bg-[#0077B6] text-white border-[#90E0EF]',
  'bg-[#0096C7] text-white border-[#CAF0F8]',
  'bg-[#00B4D8] text-[#03045E] border-[#03045E]',
  'bg-[#48CAE4] text-[#03045E] border-[#023E8A]'
];

let fileHandle = null;
let isWritingFile = false;
let pendingWrite = false;
let focusMode = false;
let draggedHabitId = null;
let dataSourceState = 'loading'; // 'loading' | 'json' | 'linked' | 'cached-edits' | 'offline'
let hasUnsavedChanges = false;

let appData = createEmptyState();

// Chart instances
let donutChart = null;
let weeksBarChart = null;
let dailyLineChart = null;
let weekdayChart = null;
let habitsStackedChart = null;

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function computeSimpleHash(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function getDaysInMonth(yearStr, monthStr) {
  return new Date(parseInt(yearStr, 10), parseInt(monthStr, 10), 0).getDate();
}

function getMonthWeeks(daysCount, lang) {
  const names = I18N[lang].weekNames;
  const weeks = [
    { index: 0, title: names[0], start: 1, end: Math.min(7, daysCount) },
    { index: 1, title: names[1], start: 8, end: Math.min(14, daysCount) },
    { index: 2, title: names[2], start: 15, end: Math.min(21, daysCount) },
    { index: 3, title: names[3], start: 22, end: Math.min(28, daysCount) }
  ];
  if (daysCount > 28) {
    weeks.push({ index: 4, title: names[4], start: 29, end: daysCount });
  }
  return weeks;
}

function createEmptyState() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  return {
    meta: {
      version: 1,
      defaultYear: y,
      defaultMonth: m,
      language: 'ar',
      selectedCategory: 'all',
      updatedAt: ''
    },
    lang: 'ar',
    selectedYear: String(y),
    selectedMonth: String(m).padStart(2, '0'),
    selectedCategory: 'all',
    allCategoryMeta: { id: 'all', nameAr: 'الكل', nameEn: 'All' },
    categories: [],
    habits: [],
    monthlyRecords: {},
    extraRootFields: {}
  };
}

function addDayRecord(targetRecords, periodKey, habitId, dayNum) {
  const d = parseInt(dayNum, 10);
  if (!Number.isFinite(d) || d < 1 || d > 31) return;
  if (!targetRecords[periodKey]) targetRecords[periodKey] = {};
  if (!Array.isArray(targetRecords[periodKey][habitId])) targetRecords[periodKey][habitId] = [];
  if (!targetRecords[periodKey][habitId].includes(d)) {
    targetRecords[periodKey][habitId].push(d);
  }
}

function normalizeRecords(rawRecords, rawHabits) {
  const out = {};
  if (rawRecords && typeof rawRecords === 'object') {
    Object.entries(rawRecords).forEach(([key, val]) => {
      if (!val || typeof val !== 'object') return;

      // Case 1: ISO Date key ("YYYY-MM-DD") -> ["h_1", ...] or { "h_1": true }
      const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(key);
      if (isoMatch) {
        const periodKey = `${isoMatch[1]}-${isoMatch[2].padStart(2, '0')}`;
        const dayNum = parseInt(isoMatch[3], 10);
        if (Array.isArray(val)) {
          val.forEach(hid => addDayRecord(out, periodKey, String(hid), dayNum));
        } else {
          Object.entries(val).forEach(([hid, done]) => {
            if (done) addDayRecord(out, periodKey, String(hid), dayNum);
          });
        }
        return;
      }

      // Case 2: Month key ("YYYY-MM") -> { habitId: [1,2,3] | { "1": true } }
      const monthMatch = /^(\d{4})-(\d{1,2})$/.exec(key);
      if (monthMatch) {
        const periodKey = `${monthMatch[1]}-${monthMatch[2].padStart(2, '0')}`;
        Object.entries(val).forEach(([hid, daysVal]) => {
          if (Array.isArray(daysVal)) {
            daysVal.forEach(d => addDayRecord(out, periodKey, String(hid), d));
          } else if (daysVal && typeof daysVal === 'object') {
            Object.entries(daysVal).forEach(([dKey, done]) => {
              if (done) addDayRecord(out, periodKey, String(hid), dKey);
            });
          }
        });
      }
    });
  }

  // Case 3: Embedded records on habit objects (optional flexible schema)
  if (Array.isArray(rawHabits)) {
    rawHabits.forEach((h, idx) => {
      if (!h || !h.records) return;
      const hid = String(h.id || `h_${idx + 1}`);
      if (Array.isArray(h.records)) {
        h.records.forEach(iso => {
          const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(iso));
          if (m) addDayRecord(out, `${m[1]}-${m[2].padStart(2, '0')}`, hid, m[3]);
        });
      } else if (typeof h.records === 'object') {
        Object.entries(h.records).forEach(([period, daysVal]) => {
          const m = /^(\d{4})-(\d{1,2})$/.exec(period);
          if (!m) return;
          const periodKey = `${m[1]}-${m[2].padStart(2, '0')}`;
          if (Array.isArray(daysVal)) {
            daysVal.forEach(d => addDayRecord(out, periodKey, hid, d));
          }
        });
      }
    });
  }

  // Sort all day arrays ascending
  Object.values(out).forEach(monthObj => {
    Object.keys(monthObj).forEach(hid => {
      monthObj[hid].sort((a, b) => a - b);
    });
  });

  return out;
}

function normalizeJsonData(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('JSON root must be an object');
  }

  const knownRootKeys = new Set([
    'meta', 'lang', 'language', 'selectedYear', 'selectedMonth',
    'selectedCategory', 'categories', 'habits', 'records', 'monthlyRecords',
    'app', 'lastUpdated'
  ]);
  const extraRootFields = {};
  Object.keys(raw).forEach(k => {
    if (!knownRootKeys.has(k)) extraRootFields[k] = raw[k];
  });

  const meta = (raw.meta && typeof raw.meta === 'object') ? { ...raw.meta } : {};
  const now = new Date();
  const rawLang = meta.language || raw.lang || raw.language || 'ar';
  const lang = String(rawLang).toLowerCase() === 'en' ? 'en' : 'ar';

  const rawYear = raw.selectedYear ?? meta.selectedYear ?? meta.defaultYear ?? now.getFullYear();
  const selectedYear = String(parseInt(rawYear, 10) || now.getFullYear());

  const rawMonth = raw.selectedMonth ?? meta.selectedMonth ?? meta.defaultMonth ?? (now.getMonth() + 1);
  const parsedMonth = Math.min(12, Math.max(1, parseInt(rawMonth, 10) || (now.getMonth() + 1)));
  const selectedMonth = String(parsedMonth).padStart(2, '0');

  const rawSelCat = raw.selectedCategory ?? meta.selectedCategory ?? 'all';
  let selectedCategory = String(rawSelCat).toLowerCase() === 'all' ? 'all' : String(rawSelCat);

  let allCategoryMeta = { id: 'all', nameAr: 'الكل', nameEn: 'All' };
  const categories = [];
  const seenCatIds = new Set();

  if (Array.isArray(raw.categories)) {
    raw.categories.forEach((cat, idx) => {
      if (!cat || typeof cat !== 'object') return;
      const id = String(cat.id ?? `cat_${idx + 1}`);
      const nameAr = String(cat.nameAr ?? cat.ar ?? cat.name ?? cat.label ?? id);
      const nameEn = String(cat.nameEn ?? cat.en ?? cat.name ?? cat.label ?? id);
      if (id.toLowerCase() === 'all') {
        allCategoryMeta = { ...cat, id: 'all', nameAr, nameEn };
        return;
      }
      if (seenCatIds.has(id)) return;
      seenCatIds.add(id);
      const { ar, en, ...rest } = cat;
      categories.push({ ...rest, id, nameAr, nameEn });
    });
  }

  const rawHabits = Array.isArray(raw.habits) ? raw.habits : [];
  const habits = rawHabits
    .filter(h => h && typeof h === 'object')
    .map((h, idx) => {
      const { records: _embeddedRecords, ...rest } = h;
      const id = String(h.id ?? `h_${idx + 1}`);
      const nameAr = String(h.nameAr ?? h.titleAr ?? h.name ?? h.title ?? h.nameEn ?? h.titleEn ?? '');
      const nameEn = String(h.nameEn ?? h.titleEn ?? h.name ?? h.title ?? h.nameAr ?? h.titleAr ?? '');
      const categoryId = String(h.categoryId ?? h.category ?? '');
      const rawTarget = h.target ?? h.monthlyTarget;
      const parsedTarget = (rawTarget !== undefined && rawTarget !== null && rawTarget !== '')
        ? Math.min(31, Math.max(1, parseInt(rawTarget, 10)))
        : null;
      const target = Number.isFinite(parsedTarget) ? parsedTarget : null;

      // Auto-register any referenced categoryId not yet listed in categories
      if (categoryId && categoryId.toLowerCase() !== 'all' && !seenCatIds.has(categoryId)) {
        seenCatIds.add(categoryId);
        categories.push({ id: categoryId, nameAr: categoryId, nameEn: categoryId });
      }

      return {
        ...rest,
        id,
        nameAr,
        nameEn,
        categoryId,
        target
      };
    });

  // Ensure selectedCategory exists or fall back to 'all'
  if (selectedCategory !== 'all' && !seenCatIds.has(selectedCategory)) {
    selectedCategory = 'all';
  }

  const monthlyRecords = normalizeRecords(raw.records || raw.monthlyRecords || {}, rawHabits);

  return {
    meta: {
      version: meta.version || 1,
      ...meta,
      defaultYear: parseInt(selectedYear, 10),
      defaultMonth: parseInt(selectedMonth, 10),
      language: lang,
      selectedCategory
    },
    lang,
    selectedYear,
    selectedMonth,
    selectedCategory,
    allCategoryMeta,
    categories,
    habits,
    monthlyRecords,
    extraRootFields
  };
}

function buildExportObject() {
  const categoriesOut = [
    {
      ...appData.allCategoryMeta,
      id: 'all',
      nameAr: appData.allCategoryMeta?.nameAr || 'الكل',
      nameEn: appData.allCategoryMeta?.nameEn || 'All'
    },
    ...appData.categories.map(c => {
      const { ar, en, ...rest } = c;
      return {
        ...rest,
        id: c.id,
        nameAr: c.nameAr || ar || c.name || c.id,
        nameEn: c.nameEn || en || c.name || c.id
      };
    })
  ];

  const habitsOut = appData.habits.map(h => {
    const out = {
      ...h,
      id: h.id,
      nameAr: h.nameAr || h.nameEn || '',
      nameEn: h.nameEn || h.nameAr || '',
      categoryId: h.categoryId || ''
    };
    if (h.target == null || !Number.isFinite(Number(h.target))) {
      delete out.target;
    } else {
      out.target = Number(h.target);
    }
    return out;
  });

  return {
    ...appData.extraRootFields,
    meta: {
      ...appData.meta,
      version: appData.meta?.version || 1,
      defaultYear: parseInt(appData.selectedYear, 10),
      defaultMonth: parseInt(appData.selectedMonth, 10),
      language: appData.lang,
      selectedCategory: appData.selectedCategory,
      updatedAt: new Date().toISOString()
    },
    categories: categoriesOut,
    habits: habitsOut,
    records: appData.monthlyRecords
  };
}

function getFormattedJsonString() {
  return JSON.stringify(buildExportObject(), null, 2);
}

function showFileProtocolBanner() {
  const banner = document.getElementById('json-load-banner');
  if (banner) banner.classList.remove('hidden');
}

function hideFileProtocolBanner() {
  const banner = document.getElementById('json-load-banner');
  if (banner) banner.classList.add('hidden');
}

async function loadDataFromJsonSource({ forceRemote = false } = {}) {
  try {
    const res = await fetch(`${DATA_FILE_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rawText = await res.text();
    const parsed = JSON.parse(rawText);
    const remoteHash = computeSimpleHash(rawText);
    const storedHash = localStorage.getItem(BASE_HASH_KEY);
    const cachedRaw = localStorage.getItem(STORAGE_KEY);

    if (forceRemote || !cachedRaw || storedHash !== remoteHash) {
      appData = normalizeJsonData(parsed);
      localStorage.setItem(BASE_HASH_KEY, remoteHash);
      localStorage.removeItem(STORAGE_KEY);
      dataSourceState = 'json';
      hasUnsavedChanges = false;
    } else {
      appData = normalizeJsonData(JSON.parse(cachedRaw));
      dataSourceState = 'cached-edits';
      hasUnsavedChanges = true;
    }

    hideFileProtocolBanner();
    return true;
  } catch (err) {
    console.warn('Could not fetch ./habits_data.json:', err);
    const cachedRaw = localStorage.getItem(STORAGE_KEY);
    if (cachedRaw && !forceRemote) {
      try {
        appData = normalizeJsonData(JSON.parse(cachedRaw));
        dataSourceState = 'cached-edits';
        hasUnsavedChanges = true;
        showFileProtocolBanner();
        return false;
      } catch (_) {
        // Fall through to empty state
      }
    }
    appData = createEmptyState();
    dataSourceState = 'offline';
    hasUnsavedChanges = false;
    showFileProtocolBanner();
    return false;
  }
}

function getCurrentPeriodKey() {
  return `${appData.selectedYear}-${appData.selectedMonth}`;
}

function getCurrentMonthRecords() {
  const key = getCurrentPeriodKey();
  if (!appData.monthlyRecords[key]) {
    appData.monthlyRecords[key] = {};
  }
  return appData.monthlyRecords[key];
}

function getPreviousPeriodKey() {
  let y = parseInt(appData.selectedYear, 10);
  let m = parseInt(appData.selectedMonth, 10) - 1;
  if (m < 1) { m = 12; y -= 1; }
  return `${y}-${String(m).padStart(2, '0')}`;
}

function getHabitDisplayName(h) {
  if (appData.lang === 'ar') return h.nameAr || h.nameEn || 'عادة';
  return h.nameEn || h.nameAr || 'Habit';
}

function getHabitDisplayDescription(h) {
  if (appData.lang === 'ar') return h.descriptionAr || h.description || h.notes || '';
  return h.descriptionEn || h.description || h.notes || '';
}

function getCategoryDisplayName(catId) {
  const cat = appData.categories.find(c => c.id === catId);
  if (!cat) return I18N[appData.lang].generalCategory;
  return appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
}

function saveData() {
  try {
    const serialized = getFormattedJsonString();
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (e) {
    console.error('Local cache save error:', e);
  }
  if (fileHandle) {
    writeToLinkedJsonFile();
  } else {
    hasUnsavedChanges = true;
    dataSourceState = 'cached-edits';
    updateSyncStatusUI();
  }
}

function updateSyncStatusUI(overrideMode) {
  const t = I18N[appData.lang];
  const dot = document.getElementById('json-sync-dot');
  const status = document.getElementById('json-sync-status');
  if (!dot || !status) return;

  const mode = overrideMode || (
    fileHandle ? 'synced' :
    hasUnsavedChanges ? 'unsaved' :
    dataSourceState === 'json' ? 'json' : 'offline'
  );

  if (mode === 'synced') {
    dot.className = 'w-2.5 h-2.5 rounded-full bg-[#48CAE4]';
    status.textContent = `${t.syncedWith} ${fileHandle ? fileHandle.name : 'habits_data.json'}`;
  } else if (mode === 'saving') {
    dot.className = 'w-2.5 h-2.5 rounded-full bg-[#CAF0F8] animate-ping';
    status.textContent = t.writingFile;
  } else if (mode === 'json') {
    dot.className = 'w-2.5 h-2.5 rounded-full bg-[#00B4D8]';
    status.textContent = t.jsonLoaded;
  } else if (mode === 'unsaved') {
    dot.className = 'w-2.5 h-2.5 rounded-full bg-amber-300';
    status.textContent = t.localSaved;
  } else {
    dot.className = 'w-2.5 h-2.5 rounded-full bg-[#90E0EF]/60';
    status.textContent = t.offlineMode;
  }
}

async function writeToLinkedJsonFile() {
  if (!fileHandle) return;
  if (isWritingFile) { pendingWrite = true; return; }
  isWritingFile = true;
  updateSyncStatusUI('saving');
  try {
    const content = getFormattedJsonString();
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
    localStorage.setItem(BASE_HASH_KEY, computeSimpleHash(content));
    localStorage.removeItem(STORAGE_KEY);
    hasUnsavedChanges = false;
    dataSourceState = 'linked';
    updateSyncStatusUI('synced');
  } catch (err) {
    fileHandle = null;
    hasUnsavedChanges = true;
    dataSourceState = 'cached-edits';
    updateSyncStatusUI('unsaved');
  } finally {
    isWritingFile = false;
    if (pendingWrite) { pendingWrite = false; writeToLinkedJsonFile(); }
  }
}

async function linkOrCreateJsonFile() {
  if (typeof window.showSaveFilePicker === 'function') {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: 'habits_data.json',
        types: [{ description: 'JSON File', accept: { 'application/json': ['.json'] } }]
      });
      fileHandle = handle;
      await writeToLinkedJsonFile();
      hideFileProtocolBanner();
      showToast(`Linked ${handle.name}`, 'dark');
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  downloadJsonFile();
}

async function openJsonFile() {
  if (typeof window.showOpenFilePicker === 'function') {
    try {
      const [handle] = await window.showOpenFilePicker({
        multiple: false,
        types: [{ description: 'JSON File', accept: { 'application/json': ['.json'] } }]
      });
      const file = await handle.getFile();
      const text = await file.text();
      if (importJsonContent(text, { fromLinkedFile: true })) {
        fileHandle = handle;
        dataSourceState = 'linked';
        hasUnsavedChanges = false;
        hideFileProtocolBanner();
        updateSyncStatusUI('synced');
        showToast(`Loaded ${file.name}`, 'dark');
      }
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  document.getElementById('fallback-json-input').click();
}

function importJsonContent(rawText, { fromLinkedFile = false } = {}) {
  try {
    const parsed = JSON.parse(rawText);
    appData = normalizeJsonData(parsed);
    if (fromLinkedFile) {
      localStorage.setItem(BASE_HASH_KEY, computeSimpleHash(rawText));
      localStorage.removeItem(STORAGE_KEY);
      hasUnsavedChanges = false;
    } else {
      saveData();
    }
    renderAll();
    return true;
  } catch (e) {
    console.error('Import JSON error:', e);
    showToast('Invalid JSON format', 'warn');
    return false;
  }
}

function downloadJsonFile() {
  const content = getFormattedJsonString();
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'habits_data.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function showToast(msg, tone = 'dark') {
  const container = document.getElementById('toast-container');
  const cls = tone === 'warn'
    ? 'bg-[#023E8A] border-[#48CAE4] text-white'
    : 'bg-[#03045E] border-[#00B4D8] text-[#CAF0F8]';
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-2.5 rounded-xl border-2 text-xs font-extrabold shadow-xl transition-all duration-300 transform translate-y-2 opacity-0 ${cls}`;
  el.textContent = msg;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
  setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => el.remove(), 300);
  }, 2600);
}

// Calculate Longest Streak inside a given month
function computeBestStreak(daysSet, daysCount) {
  let best = 0, curr = 0;
  for (let d = 1; d <= daysCount; d++) {
    if (daysSet.has(d)) {
      curr++;
      if (curr > best) best = curr;
    } else {
      curr = 0;
    }
  }
  return best;
}

// Compute all metrics for the active category & month
function computeMetrics() {
  const lang = appData.lang;
  const daysCount = getDaysInMonth(appData.selectedYear, appData.selectedMonth);
  const weeks = getMonthWeeks(daysCount, lang);
  const records = getCurrentMonthRecords();
  const prevRecords = appData.monthlyRecords[getPreviousPeriodKey()] || {};

  const filteredHabits = appData.selectedCategory === 'all'
    ? appData.habits
    : appData.habits.filter(h => h.categoryId === appData.selectedCategory);

  let totalTarget = 0;
  let totalCompleted = 0;
  let prevCompleted = 0;
  let maxStreakOverall = 0;

  const habitStats = filteredHabits.map(h => {
    const defaultTarget = h.frequency === 'weekly' ? 4 : daysCount;
    const target = Math.min(daysCount, Math.max(1, parseInt(h.target ?? defaultTarget, 10) || defaultTarget));
    const rawDays = Array.isArray(records[h.id]) ? records[h.id].filter(d => d >= 1 && d <= daysCount) : [];
    const uniqueDays = [...new Set(rawDays)];
    const checkedSet = new Set(uniqueDays);
    const completed = uniqueDays.length;
    const incomplete = Math.max(0, target - completed);
    const pct = target > 0 ? Math.min(100, Math.round((completed / target) * 100)) : 0;
    const streak = computeBestStreak(checkedSet, daysCount);
    if (streak > maxStreakOverall) maxStreakOverall = streak;

    const prevDays = Array.isArray(prevRecords[h.id]) ? prevRecords[h.id] : [];
    prevCompleted += prevDays.length;

    totalTarget += target;
    totalCompleted += completed;

    return {
      ...h,
      displayName: getHabitDisplayName(h),
      displayDescription: getHabitDisplayDescription(h),
      categoryName: getCategoryDisplayName(h.categoryId),
      target,
      checkedSet,
      completed,
      incomplete,
      pct,
      streak
    };
  });

  const totalIncomplete = Math.max(0, totalTarget - totalCompleted);
  const adherenceRate = totalTarget > 0 ? Math.min(100, Math.round((totalCompleted / totalTarget) * 100)) : 0;
  const prevRate = totalTarget > 0 ? Math.min(100, Math.round((prevCompleted / totalTarget) * 100)) : 0;
  const momDiff = adherenceRate - prevRate;

  // Daily stats (1..daysCount)
  const totalHabitsCount = filteredHabits.length;
  const dailyStats = [];
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];

  const yNum = parseInt(appData.selectedYear, 10);
  const mIdx = parseInt(appData.selectedMonth, 10) - 1;

  for (let d = 1; d <= daysCount; d++) {
    let doneCount = 0;
    habitStats.forEach(hs => { if (hs.checkedSet.has(d)) doneCount++; });
    const pct = totalHabitsCount > 0 ? Math.round((doneCount / totalHabitsCount) * 100) : 0;
    dailyStats.push({ day: d, completed: doneCount, pct });

    const dow = new Date(yNum, mIdx, d).getDay();
    weekdayTotals[dow] += pct;
    weekdayCounts[dow] += 1;
  }

  const weekdayAvg = weekdayTotals.map((sum, idx) =>
    weekdayCounts[idx] > 0 ? Math.round(sum / weekdayCounts[idx]) : 0
  );

  // Weekly stats
  const weeklyStats = weeks.map(w => {
    const wDays = w.end - w.start + 1;
    const wPossible = totalHabitsCount * wDays;
    let wCompleted = 0;
    for (let d = w.start; d <= w.end; d++) {
      wCompleted += dailyStats[d - 1].completed;
    }
    const wIncomplete = Math.max(0, wPossible - wCompleted);
    const wPct = wPossible > 0 ? Math.round((wCompleted / wPossible) * 100) : 0;
    return { ...w, possible: wPossible, completed: wCompleted, incomplete: wIncomplete, pct: wPct };
  });

  const topHabits = [...habitStats].sort((a, b) => b.pct - a.pct || b.completed - a.completed);

  return {
    daysCount,
    weeks,
    totalHabitsCount,
    totalTarget,
    totalCompleted,
    totalIncomplete,
    adherenceRate,
    momDiff,
    maxStreakOverall,
    habitStats,
    dailyStats,
    weekdayAvg,
    weeklyStats,
    topHabits
  };
}

// Apply Static & Dynamic Translations
function applyLanguageTexts(daysCount) {
  const t = I18N[appData.lang];
  document.documentElement.lang = appData.lang;
  document.documentElement.dir = t.dir;

  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.getElementById('lbl-year').textContent = t.year;
  document.getElementById('lbl-month').textContent = t.month;
  document.getElementById('days-badge').textContent = `${daysCount} ${t.daysUnit}`;
  document.getElementById('lang-toggle-label').textContent = t.langToggle;
  document.getElementById('focus-mode-label').textContent = focusMode ? t.exitFocusMode : t.focusMode;

  // Populate Year Select dynamically (includes selectedYear + any years in records)
  const yearSel = document.getElementById('year-select');
  const nowYear = new Date().getFullYear();
  const yearsSet = new Set([nowYear - 1, nowYear, nowYear + 1, nowYear + 2, parseInt(appData.selectedYear, 10)]);
  Object.keys(appData.monthlyRecords || {}).forEach(k => {
    const yPart = parseInt(k.slice(0, 4), 10);
    if (Number.isFinite(yPart)) yearsSet.add(yPart);
  });
  const sortedYears = [...yearsSet].filter(Number.isFinite).sort((a, b) => a - b);
  yearSel.innerHTML = '';
  sortedYears.forEach(y => {
    const opt = document.createElement('option');
    opt.value = String(y);
    opt.textContent = String(y);
    if (String(y) === appData.selectedYear) opt.selected = true;
    yearSel.appendChild(opt);
  });

  // Populate Month Select Options in active language
  const monthSel = document.getElementById('month-select');
  const currentM = appData.selectedMonth;
  monthSel.innerHTML = '';
  Object.keys(t.months).forEach(mKey => {
    const opt = document.createElement('option');
    opt.value = mKey;
    opt.textContent = `${t.months[mKey]} (${mKey})`;
    if (mKey === currentM) opt.selected = true;
    monthSel.appendChild(opt);
  });

  const reloadBtn = document.getElementById('reload-json-btn');
  if (reloadBtn) reloadBtn.title = t.reloadJsonTitle;
  const bannerTextEl = document.getElementById('json-banner-text');
  if (bannerTextEl) bannerTextEl.textContent = t.bannerText;
  const bannerOpenEl = document.getElementById('lbl-banner-open');
  if (bannerOpenEl) bannerOpenEl.textContent = t.bannerOpenBtn;

  document.getElementById('lbl-add-cat').textContent = t.addCategory;
  document.getElementById('lbl-cat-ar').textContent = t.catArLabel;
  document.getElementById('lbl-cat-en').textContent = t.catEnLabel;
  document.getElementById('btn-save-cat').textContent = t.saveCategory;

  document.getElementById('kpi1-title').textContent = t.kpi1Title;
  document.getElementById('kpi2-title').textContent = t.kpi2Title;
  document.getElementById('kpi3-title').textContent = t.kpi3Title;
  document.getElementById('kpi4-title').textContent = t.kpi4Title;
  document.getElementById('kpi4-sub').textContent = t.kpi4Sub;
  document.getElementById('kpi4-streak-lbl').textContent = t.kpi4StreakLbl;

  document.getElementById('sec-weeks-title').textContent = t.weeksTitle;
  document.getElementById('chart1-title').textContent = t.chart1Title;
  document.getElementById('chart1-sub').textContent = t.chart1Sub;
  document.getElementById('lbl-c1-done').textContent = t.completed;
  document.getElementById('lbl-c1-undone').textContent = t.incomplete;

  document.getElementById('chart2-title').textContent = t.chart2Title;
  document.getElementById('chart2-sub').textContent = t.chart2Sub;
  document.getElementById('leg-c2-done').textContent = t.completed;
  document.getElementById('leg-c2-undone').textContent = t.incomplete;

  document.getElementById('chart3-title').textContent = t.chart3Title;
  document.getElementById('chart3-sub').textContent = t.chart3Sub;

  document.getElementById('chart4-title').textContent = t.chart4Title;
  document.getElementById('chart4-sub').textContent = t.chart4Sub;

  document.getElementById('panel-top-title').textContent = t.panelTopTitle;
  document.getElementById('panel-top-sub').textContent = t.panelTopSub;
  document.getElementById('panel-top-badge').textContent = t.panelTopBadge;

  document.getElementById('chart5-title').textContent = t.chart5Title;
  document.getElementById('chart5-sub').textContent = t.chart5Sub;
  document.getElementById('leg-c5-done').textContent = t.completed;
  document.getElementById('leg-c5-undone').textContent = t.incomplete;

  document.getElementById('table-sec-title').textContent = t.tableTitle;
  document.getElementById('table-sec-sub').textContent = t.tableSub;
  document.getElementById('lbl-complete-today').textContent = t.completeToday;
  document.getElementById('lbl-add-habit').textContent = t.addHabit;

  document.getElementById('lbl-new-h-name').textContent = t.newHName;
  document.getElementById('lbl-new-h-cat').textContent = t.newHCat;
  document.getElementById('lbl-new-h-target').textContent = t.newHTarget;
  document.getElementById('btn-save-habit').textContent = t.save;

  document.getElementById('modal-json-sub').textContent = t.modalSub;
  document.getElementById('lbl-copy-json').textContent = t.copyJson;
  document.getElementById('lbl-dl-json').textContent = t.dlJson;
  document.getElementById('modal-json-note').textContent = t.modalNote;
  document.getElementById('lbl-import-json').textContent = t.importJson;

  updateSyncStatusUI();
}

// Render Category Pills + Category Select Dropdown
function renderCategories() {
  const t = I18N[appData.lang];
  const container = document.getElementById('category-pills-container');
  const catSelect = document.getElementById('new-habit-category');
  container.innerHTML = '';
  catSelect.innerHTML = '';

  // "All" pill (uses label from habits_data.json if present)
  const allLabel = appData.lang === 'ar'
    ? (appData.allCategoryMeta?.nameAr || t.allCategories)
    : (appData.allCategoryMeta?.nameEn || t.allCategories);
  const allActive = appData.selectedCategory === 'all';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = allActive
    ? 'px-3.5 py-1.5 rounded-xl bg-[#03045E] text-[#CAF0F8] border-2 border-[#00B4D8] text-xs font-extrabold shadow-sm cursor-pointer'
    : 'px-3.5 py-1.5 rounded-xl bg-[#CAF0F8] hover:bg-[#ADE8F4] text-[#03045E] border border-[#0096C7] text-xs font-bold cursor-pointer';
  allBtn.textContent = `${allLabel} (${appData.habits.length})`;
  allBtn.addEventListener('click', () => {
    appData.selectedCategory = 'all';
    saveData();
    renderAll();
  });
  container.appendChild(allBtn);

  if (appData.categories.length === 0) {
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = t.generalCategory;
    catSelect.appendChild(defaultOpt);
  }

  appData.categories.forEach(cat => {
    const count = appData.habits.filter(h => h.categoryId === cat.id).length;
    const label = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
    const isActive = appData.selectedCategory === cat.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isActive
      ? 'px-3.5 py-1.5 rounded-xl bg-[#0077B6] text-white border-2 border-[#03045E] text-xs font-extrabold shadow-sm cursor-pointer'
      : 'px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#CAF0F8] text-[#023E8A] border border-[#90E0EF] text-xs font-bold cursor-pointer';
    btn.textContent = `${label} (${count})`;
    btn.addEventListener('click', () => {
      appData.selectedCategory = cat.id;
      saveData();
      renderAll();
    });
    container.appendChild(btn);

    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = label;
    catSelect.appendChild(opt);
  });
}

// Render KPI Strip (Row 3)
function renderKPIs(m) {
  const t = I18N[appData.lang];
  const sign = m.momDiff > 0 ? '+' : '';
  document.getElementById('kpi1-mom-badge').textContent = `${sign}${m.momDiff}% MoM`;
  document.getElementById('kpi1-val').textContent = `${m.adherenceRate}%`;
  document.getElementById('kpi1-bar').style.width = `${m.adherenceRate}%`;

  document.getElementById('kpi2-val').textContent = m.totalCompleted;
  document.getElementById('kpi2-sub').textContent = t.kpi2Sub(m.totalCompleted, m.totalTarget);

  document.getElementById('kpi3-val').textContent = m.totalIncomplete;
  const remPct = m.totalTarget > 0 ? Math.max(0, 100 - m.adherenceRate) : 0;
  document.getElementById('kpi3-sub').textContent = t.kpi3Sub(remPct);

  document.getElementById('kpi4-val').textContent = m.totalHabitsCount;
  document.getElementById('kpi4-streak').textContent = `${m.maxStreakOverall} 🔥`;
}

// Render 5 Weekly Cards Side-by-Side (Row 4)
function renderWeeklyCards(m) {
  const t = I18N[appData.lang];
  document.getElementById('sec-weeks-sub').textContent = t.weeksSub(m.weeklyStats.length);
  const grid = document.getElementById('weeks-cards-grid');
  grid.innerHTML = '';

  m.weeklyStats.forEach((w, idx) => {
    const pal = WEEK_PALETTE[idx % WEEK_PALETTE.length];
    const card = document.createElement('div');
    card.style.backgroundColor = pal.bg;
    card.style.borderColor = pal.border;
    card.style.color = pal.text;
    card.className = 'rounded-xl border-2 p-3.5 shadow-md flex flex-col justify-between';
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold">${w.title}</span>
        <span style="color:${pal.sub}" class="text-[11px] font-bold">${t.daysRange(w.start, w.end)}</span>
      </div>
      <div class="my-2 flex items-baseline justify-between">
        <span class="text-2xl font-extrabold">${w.pct}%</span>
        <span style="color:${pal.sub}" class="text-[11px] font-bold">${w.completed} / ${w.possible}</span>
      </div>
      <div class="w-full h-1.5 rounded-full overflow-hidden bg-black/25">
        <div style="width:${w.pct}%; background-color:${pal.bar}" class="h-full transition-all duration-300"></div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Render All 5 Charts (Rows 5, 6, 7)
function renderCharts(m) {
  const t = I18N[appData.lang];
  Chart.defaults.font.family = appData.lang === 'ar' ? "'Cairo', sans-serif" : "'Inter', sans-serif";
  Chart.defaults.color = '#03045E';

  // Chart 1: Monthly Doughnut (#0077B6 & #ADE8F4)
  document.getElementById('chart1-badge').textContent = `${m.adherenceRate}%`;
  document.getElementById('val-c1-done').textContent = m.totalCompleted;
  document.getElementById('val-c1-undone').textContent = m.totalIncomplete;

  const c1Ctx = document.getElementById('monthlyDonutChart').getContext('2d');
  if (donutChart) donutChart.destroy();
  const hasDonutData = (m.totalCompleted + m.totalIncomplete) > 0;
  donutChart = new Chart(c1Ctx, {
    type: 'doughnut',
    data: {
      labels: hasDonutData ? [t.completed, t.incomplete] : [t.incomplete],
      datasets: [{
        data: hasDonutData ? [m.totalCompleted, m.totalIncomplete] : [1],
        backgroundColor: hasDonutData ? ['#0077B6', '#ADE8F4'] : ['#CAF0F8'],
        borderColor: '#FFFFFF',
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '66%',
      plugins: {
        tooltip: { enabled: hasDonutData },
        legend: { position: 'bottom', labels: { font: { weight: 'bold', size: 11 } } }
      }
    }
  });

  // Chart 2: Weekly Grouped Bar (#023E8A & #48CAE4)
  const c2Ctx = document.getElementById('monthlyWeeksBarChart').getContext('2d');
  if (weeksBarChart) weeksBarChart.destroy();
  weeksBarChart = new Chart(c2Ctx, {
    type: 'bar',
    data: {
      labels: m.weeklyStats.map(w => w.title),
      datasets: [
        { label: t.completed, data: m.weeklyStats.map(w => w.completed), backgroundColor: '#023E8A', borderRadius: 6 },
        { label: t.incomplete, data: m.weeklyStats.map(w => w.incomplete), backgroundColor: '#48CAE4', borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } },
        y: { beginAtZero: true, grid: { color: '#CAF0F8' }, ticks: { precision: 0 } }
      }
    }
  });

  // Chart 3: Daily Progress Line/Area (#00B4D8 gradient)
  let bestDay = { day: 1, pct: -1 };
  m.dailyStats.forEach(d => { if (d.pct > bestDay.pct) bestDay = d; });
  document.getElementById('best-day-badge').textContent = t.bestDay(bestDay.day, bestDay.pct);

  const c3Ctx = document.getElementById('dailyProgressChart').getContext('2d');
  const grad = c3Ctx.createLinearGradient(0, 0, 0, 230);
  grad.addColorStop(0, 'rgba(0, 180, 216, 0.45)');
  grad.addColorStop(1, 'rgba(202, 240, 248, 0.05)');

  if (dailyLineChart) dailyLineChart.destroy();
  dailyLineChart = new Chart(c3Ctx, {
    data: {
      labels: m.dailyStats.map(d => `${d.day}`),
      datasets: [
        {
          type: 'line',
          label: '%',
          data: m.dailyStats.map(d => d.pct),
          borderColor: '#0077B6',
          backgroundColor: grad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.32,
          pointRadius: 3,
          pointBackgroundColor: '#03045E'
        },
        {
          type: 'bar',
          label: t.completed,
          data: m.dailyStats.map(d => d.completed),
          backgroundColor: '#48CAE4',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 10, weight: 'bold' } } },
        y: { beginAtZero: true, grid: { color: '#CAF0F8' }, ticks: { precision: 0 } }
      }
    }
  });

  // Chart 4: Day-of-Week Consistency Bar (#0096C7 & #90E0EF)
  let bestDow = 0;
  m.weekdayAvg.forEach((val, idx) => { if (val > m.weekdayAvg[bestDow]) bestDow = idx; });
  document.getElementById('best-weekday-badge').textContent = t.bestWeekday(t.weekdaysFull[bestDow], m.weekdayAvg[bestDow]);

  const c4Ctx = document.getElementById('weekdayRadarChart').getContext('2d');
  if (weekdayChart) weekdayChart.destroy();
  weekdayChart = new Chart(c4Ctx, {
    type: 'bar',
    data: {
      labels: t.weekdaysShort,
      datasets: [{
        label: '%',
        data: m.weekdayAvg,
        backgroundColor: ['#03045E', '#023E8A', '#0077B6', '#0096C7', '#00B4D8', '#48CAE4', '#90E0EF'],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 11 } } },
        y: { min: 0, max: 100, grid: { color: '#CAF0F8' }, ticks: { callback: v => `${v}%` } }
      }
    }
  });

  // Chart 5: Habit Breakdown Stacked Bar (#03045E vs #90E0EF)
  const c5Ctx = document.getElementById('habitsStackedChart').getContext('2d');
  if (habitsStackedChart) habitsStackedChart.destroy();
  habitsStackedChart = new Chart(c5Ctx, {
    type: 'bar',
    data: {
      labels: m.topHabits.map(h => h.displayName),
      datasets: [
        { label: t.completed, data: m.topHabits.map(h => h.completed), backgroundColor: '#03045E', borderRadius: 4 },
        { label: t.incomplete, data: m.topHabits.map(h => h.incomplete), backgroundColor: '#90E0EF', borderRadius: 4 }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { stacked: true, grid: { color: '#CAF0F8' }, ticks: { precision: 0 } },
        y: { stacked: true, grid: { display: false }, ticks: { font: { weight: 'bold', size: 11 } } }
      }
    }
  });
}

// Render Most Applied Habits Leaderboard (Row 7 Left)
function renderTopHabits(m) {
  const t = I18N[appData.lang];
  const list = document.getElementById('top-habits-list');
  list.innerHTML = '';

  if (m.topHabits.length === 0) {
    list.innerHTML = `<p class="text-xs text-[#023E8A] py-6 text-center font-bold">${t.emptyHabits}</p>`;
    return;
  }

  const medals = ['🥇', '🥈', '🥉'];
  m.topHabits.forEach((h, idx) => {
    const icon = medals[idx] || `#${idx + 1}`;
    const row = document.createElement('div');
    row.className = 'p-3 rounded-xl bg-[#CAF0F8]/55 border border-[#90E0EF] hover:border-[#00B4D8] transition';
    row.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-1">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-sm shrink-0">${icon}</span>
          <span class="text-xs font-extrabold text-[#03045E] truncate">${escapeHtml(h.displayName)}</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-[11px] font-bold text-[#0077B6]">${h.streak}🔥</span>
          <span class="text-xs font-extrabold px-2 py-0.5 rounded-md bg-[#03045E] text-[#CAF0F8]">${h.pct}%</span>
        </div>
      </div>
      <div class="w-full h-1.5 bg-[#ADE8F4] rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-[#023E8A] to-[#00B4D8]" style="width:${h.pct}%"></div>
      </div>
    `;
    list.appendChild(row);
  });
}

// Render Interactive Matrix Table (Row 8)
function renderMatrixTable(m) {
  const t = I18N[appData.lang];
  const thead = document.getElementById('habits-matrix-thead');
  const tbody = document.getElementById('habits-matrix-tbody');

  const yNum = parseInt(appData.selectedYear, 10);
  const mIdx = parseInt(appData.selectedMonth, 10) - 1;
  const now = new Date();
  const isCurrentYearMonth = (now.getFullYear() === yNum && now.getMonth() === mIdx);
  const todayDate = isCurrentYearMonth ? now.getDate() : -1;

  const stickySide = appData.lang === 'ar' ? 'right-0 border-l' : 'left-0 border-r';

  // Row 1 of Header: Week Spans
  let r1 = `
    <tr class="bg-[#03045E] text-white text-xs font-extrabold">
      <th rowspan="2" class="sticky ${stickySide} z-20 bg-[#03045E] py-3 px-3 min-w-[240px] border-[#0096C7] text-start">
        ${t.thHabit}
      </th>
      <th rowspan="2" class="py-2 px-2 text-center min-w-[65px] border-x border-[#0096C7] bg-[#023E8A]">
        ${t.thTarget}
      </th>
  `;

  m.weeks.forEach((w, idx) => {
    const span = w.end - w.start + 1;
    const pal = WEEK_PALETTE[idx % WEEK_PALETTE.length];
    r1 += `
      <th colspan="${span}" style="background-color:${pal.bg}; color:${pal.text}" class="py-2 px-1 text-center border-x border-[#0096C7]">
        ${w.title} (${w.start}–${w.end})
      </th>
    `;
  });

  r1 += `
      <th rowspan="2" class="py-2 px-3 text-center min-w-[125px] bg-[#023E8A]">
        ${t.thProgress}
      </th>
    </tr>
  `;

  // Row 2 of Header: Day Numbers + Short Weekday Names
  let r2 = `<tr class="bg-[#023E8A] text-[#CAF0F8] text-[10px]">`;
  for (let d = 1; d <= m.daysCount; d++) {
    const dow = new Date(yNum, mIdx, d).getDay();
    const isToday = d === todayDate;
    const todayHdr = isToday ? 'bg-[#00B4D8] text-[#03045E] ring-2 ring-inset ring-white' : '';
    r2 += `
      <th class="py-1.5 px-1 text-center min-w-[33px] border-x border-[#0077B6] ${todayHdr}">
        <div class="font-extrabold">${d}</div>
        <div class="text-[9px] opacity-85">${t.weekdaysShort[dow]}</div>
      </th>
    `;
  }
  r2 += `</tr>`;
  thead.innerHTML = r1 + r2;

  // Table Body Rows
  tbody.innerHTML = '';
  if (m.habitStats.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${m.daysCount + 3}" class="py-8 text-center font-bold text-[#023E8A]">
          ${t.emptyHabits}
        </td>
      </tr>
    `;
    return;
  }

  m.habitStats.forEach((habit, idx) => {
    const catIdx = appData.categories.findIndex(c => c.id === habit.categoryId);
    const badgeClass = CAT_BADGE_STYLES[(catIdx >= 0 ? catIdx : idx) % CAT_BADGE_STYLES.length];

    const tr = document.createElement('tr');
    tr.draggable = true;
    tr.dataset.habitId = habit.id;
    tr.className = 'group bg-white hover:bg-[#CAF0F8]/50 transition';

    // Drag and drop reordering
    tr.addEventListener('dragstart', () => {
      draggedHabitId = habit.id;
      tr.classList.add('dragging-row');
    });
    tr.addEventListener('dragend', () => {
      draggedHabitId = null;
      tr.classList.remove('dragging-row');
      tbody.querySelectorAll('tr').forEach(r => r.classList.remove('drag-over-row'));
    });
    tr.addEventListener('dragover', e => {
      e.preventDefault();
      tr.classList.add('drag-over-row');
    });
    tr.addEventListener('dragleave', () => tr.classList.remove('drag-over-row'));
    tr.addEventListener('drop', e => {
      e.preventDefault();
      tr.classList.remove('drag-over-row');
      if (!draggedHabitId || draggedHabitId === habit.id) return;
      const fromIdx = appData.habits.findIndex(h => h.id === draggedHabitId);
      const toIdx = appData.habits.findIndex(h => h.id === habit.id);
      if (fromIdx > -1 && toIdx > -1) {
        const [moved] = appData.habits.splice(fromIdx, 1);
        appData.habits.splice(toIdx, 0, moved);
        saveData();
        renderAll();
      }
    });

    // Sticky Habit Name + Inline Edit + Drag Handle + Delete
    const nameTd = document.createElement('td');
    nameTd.className = `sticky ${stickySide} z-10 bg-white group-hover:bg-[#CAF0F8] py-2.5 px-3 border-[#90E0EF] transition`;
    const descHtml = habit.displayDescription
      ? `<div class="text-[10px] text-[#0077B6] truncate mt-0.5" title="${escapeHtml(habit.displayDescription)}">${escapeHtml(habit.displayDescription)}</div>`
      : '';
    nameTd.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="cursor-grab text-[#0096C7] font-extrabold select-none" title="Drag to reorder">⋮⋮</span>
          <div class="min-w-0">
            <div data-edit-name="${escapeHtml(habit.id)}" class="font-extrabold text-[#03045E] text-xs truncate cursor-pointer hover:underline" title="Click to edit">${escapeHtml(habit.displayName)}</div>
            ${descHtml}
            <span class="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded border ${badgeClass}">${escapeHtml(habit.categoryName)}</span>
          </div>
        </div>
        <button data-del-habit="${escapeHtml(habit.id)}" class="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-[#0077B6] hover:text-[#03045E] hover:bg-[#90E0EF] transition cursor-pointer">🗑️</button>
      </div>
    `;
    tr.appendChild(nameTd);

    // Flexible Target Cell (Inline Editable)
    const targetTd = document.createElement('td');
    targetTd.className = 'py-2 px-2 text-center border-x border-[#90E0EF] font-extrabold text-[#023E8A]';
    targetTd.innerHTML = `
      <button data-edit-target="${habit.id}" class="px-2 py-0.5 rounded-lg bg-[#CAF0F8] hover:bg-[#90E0EF] text-[#03045E] font-extrabold cursor-pointer" title="Click to edit target">
        ${habit.target}d
      </button>
    `;
    tr.appendChild(targetTd);

    // Day Checkboxes (1..daysCount)
    for (let d = 1; d <= m.daysCount; d++) {
      const isChecked = habit.checkedSet.has(d);
      const isToday = d === todayDate;
      const td = document.createElement('td');
      td.className = `p-1 text-center border-x border-[#ADE8F4] ${isToday ? 'bg-[#CAF0F8]' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isChecked
        ? 'habit-check-btn w-6 h-6 rounded-md bg-[#0077B6] border-2 border-[#03045E] text-white flex items-center justify-center mx-auto font-extrabold text-xs shadow-sm cursor-pointer'
        : 'habit-check-btn w-6 h-6 rounded-md bg-[#CAF0F8]/50 hover:bg-[#90E0EF] border border-[#0096C7] flex items-center justify-center mx-auto cursor-pointer';
      if (isChecked) btn.textContent = '✓';
      btn.addEventListener('click', () => toggleHabitDay(habit.id, d));

      td.appendChild(btn);
      tr.appendChild(td);
    }

    // Summary Cell
    const sumTd = document.createElement('td');
    sumTd.className = 'py-2 px-2 text-center font-extrabold text-[#03045E] bg-[#CAF0F8]/35';
    sumTd.innerHTML = `
      <div class="text-xs font-extrabold text-[#03045E]">${habit.pct}%</div>
      <div class="text-[10px] text-[#0077B6]">${habit.completed} / ${habit.target}</div>
    `;
    tr.appendChild(sumTd);

    tbody.appendChild(tr);
  });

  // Bind inline editing & delete events
  tbody.querySelectorAll('[data-edit-name]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-edit-name');
      const habit = appData.habits.find(h => h.id === id);
      if (!habit) return;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = getHabitDisplayName(habit);
      input.className = 'w-full px-2 py-0.5 rounded bg-[#CAF0F8] border border-[#03045E] text-xs font-extrabold text-[#03045E]';
      el.replaceWith(input);
      input.focus();
      const commit = () => {
        const val = input.value.trim();
        if (val) {
          if (appData.lang === 'ar') habit.nameAr = val;
          else habit.nameEn = val;
          saveData();
        }
        renderAll();
      };
      input.addEventListener('blur', commit);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });
    });
  });

  tbody.querySelectorAll('[data-edit-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-edit-target');
      const habit = appData.habits.find(h => h.id === id);
      if (!habit) return;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '1';
      input.max = '31';
      input.value = habit.target || 30;
      input.className = 'w-14 px-1 py-0.5 rounded bg-white border border-[#03045E] text-xs font-extrabold text-center text-[#03045E]';
      btn.replaceWith(input);
      input.focus();
      const commit = () => {
        const num = Math.min(31, Math.max(1, parseInt(input.value, 10) || 30));
        habit.target = num;
        saveData();
        renderAll();
      };
      input.addEventListener('blur', commit);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });
    });
  });

  tbody.querySelectorAll('[data-del-habit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-del-habit');
      appData.habits = appData.habits.filter(h => h.id !== id);
      Object.keys(appData.monthlyRecords).forEach(k => delete appData.monthlyRecords[k][id]);
      saveData();
      renderAll();
      showToast(I18N[appData.lang].toastHabitDeleted, 'warn');
    });
  });
}

function toggleHabitDay(habitId, day) {
  const records = getCurrentMonthRecords();
  if (!Array.isArray(records[habitId])) records[habitId] = [];
  const idx = records[habitId].indexOf(day);
  if (idx > -1) records[habitId].splice(idx, 1);
  else {
    records[habitId].push(day);
    records[habitId].sort((a, b) => a - b);
  }
  saveData();
  renderAll();
}

function renderAll() {
  const daysCount = getDaysInMonth(appData.selectedYear, appData.selectedMonth);
  applyLanguageTexts(daysCount);
  renderCategories();
  const metrics = computeMetrics();
  renderKPIs(metrics);
  renderWeeklyCards(metrics);
  renderCharts(metrics);
  renderTopHabits(metrics);
  renderMatrixTable(metrics);

  const modal = document.getElementById('json-modal-backdrop');
  if (modal && !modal.classList.contains('hidden')) {
    document.getElementById('json-inspector-code').textContent = getFormattedJsonString();
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadDataFromJsonSource();
  renderAll();

  // Banner Actions
  document.getElementById('banner-open-json-btn').addEventListener('click', openJsonFile);
  document.getElementById('banner-dismiss-btn').addEventListener('click', hideFileProtocolBanner);

  // Reload directly from ./habits_data.json
  document.getElementById('reload-json-btn').addEventListener('click', async () => {
    fileHandle = null;
    const ok = await loadDataFromJsonSource({ forceRemote: true });
    renderAll();
    const t = I18N[appData.lang];
    showToast(ok ? t.toastReloaded : t.toastReloadFailed, ok ? 'dark' : 'warn');
  });

  // Bilingual Switcher
  document.getElementById('lang-toggle-btn').addEventListener('click', () => {
    appData.lang = appData.lang === 'ar' ? 'en' : 'ar';
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastLang, 'dark');
  });

  // Focus Mode Switcher
  document.getElementById('focus-mode-btn').addEventListener('click', () => {
    focusMode = !focusMode;
    const analytics = document.getElementById('analytics-section');
    analytics.classList.toggle('hidden', focusMode);
    const t = I18N[appData.lang];
    document.getElementById('focus-mode-label').textContent = focusMode ? t.exitFocusMode : t.focusMode;
  });

  // Year & Month selectors
  document.getElementById('year-select').addEventListener('change', e => {
    appData.selectedYear = e.target.value;
    saveData();
    renderAll();
  });

  document.getElementById('month-select').addEventListener('change', e => {
    appData.selectedMonth = e.target.value;
    saveData();
    renderAll();
  });

  // Add Category Drawer
  const catDrawer = document.getElementById('add-category-drawer');
  document.getElementById('open-add-cat-btn').addEventListener('click', () => {
    catDrawer.classList.toggle('hidden');
  });
  document.getElementById('cancel-add-cat-btn').addEventListener('click', () => {
    catDrawer.classList.add('hidden');
  });
  document.getElementById('add-category-form').addEventListener('submit', e => {
    e.preventDefault();
    const nameAr = document.getElementById('new-cat-ar').value.trim();
    const nameEn = document.getElementById('new-cat-en').value.trim();
    if (!nameAr || !nameEn) return;
    const newCat = { id: 'cat_' + Date.now(), nameAr, nameEn };
    appData.categories.push(newCat);
    appData.selectedCategory = newCat.id;
    document.getElementById('new-cat-ar').value = '';
    document.getElementById('new-cat-en').value = '';
    catDrawer.classList.add('hidden');
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastCatAdded(appData.lang === 'ar' ? nameAr : nameEn), 'dark');
  });

  // Add Habit Drawer
  const habitPanel = document.getElementById('add-habit-panel');
  document.getElementById('toggle-add-habit-btn').addEventListener('click', () => {
    habitPanel.classList.toggle('hidden');
  });
  document.getElementById('cancel-add-habit-btn').addEventListener('click', () => {
    habitPanel.classList.add('hidden');
  });
  document.getElementById('add-habit-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('new-habit-name').value.trim();
    const catId = document.getElementById('new-habit-category').value;
    const target = Math.min(31, Math.max(1, parseInt(document.getElementById('new-habit-target').value, 10) || 30));
    if (!name) return;

    appData.habits.push({
      id: 'h_' + Date.now(),
      nameAr: name,
      nameEn: name,
      categoryId: catId,
      target
    });
    document.getElementById('new-habit-name').value = '';
    habitPanel.classList.add('hidden');
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastHabitAdded(name), 'dark');
  });

  // One-Click Complete Today's Habits
  document.getElementById('complete-today-btn').addEventListener('click', () => {
    const now = new Date();
    const isCurrent = now.getFullYear() === parseInt(appData.selectedYear, 10) && (now.getMonth() + 1) === parseInt(appData.selectedMonth, 10);
    const targetDay = isCurrent ? now.getDate() : 1;
    const records = getCurrentMonthRecords();

    const targetHabits = appData.selectedCategory === 'all'
      ? appData.habits
      : appData.habits.filter(h => h.categoryId === appData.selectedCategory);

    if (targetHabits.length === 0) return;

    targetHabits.forEach(h => {
      if (!Array.isArray(records[h.id])) records[h.id] = [];
      if (!records[h.id].includes(targetDay)) {
        records[h.id].push(targetDay);
        records[h.id].sort((a, b) => a - b);
      }
    });
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastTodayDone(targetDay), 'dark');
  });

  // JSON Sync Buttons
  document.getElementById('link-json-btn').addEventListener('click', linkOrCreateJsonFile);
  document.getElementById('open-json-btn').addEventListener('click', openJsonFile);
  document.getElementById('modal-open-json-btn').addEventListener('click', openJsonFile);

  document.getElementById('view-json-btn').addEventListener('click', () => {
    document.getElementById('json-inspector-code').textContent = getFormattedJsonString();
    document.getElementById('json-modal-backdrop').classList.remove('hidden');
  });
  document.getElementById('close-json-modal-btn').addEventListener('click', () => {
    document.getElementById('json-modal-backdrop').classList.add('hidden');
  });
  document.getElementById('download-json-btn').addEventListener('click', downloadJsonFile);
  document.getElementById('copy-json-btn').addEventListener('click', () => {
    const ta = document.createElement('textarea');
    ta.value = getFormattedJsonString();
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast('JSON Copied!', 'dark');
  });
  document.getElementById('fallback-json-input').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const text = await file.text();
    if (importJsonContent(text, { fromLinkedFile: true })) {
      hideFileProtocolBanner();
      showToast(`Loaded ${file.name}`, 'dark');
    }
    e.target.value = '';
  });
});
