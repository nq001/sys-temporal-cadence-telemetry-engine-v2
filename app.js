/**
 * Bilingual (AR/EN) Monthly Habit Tracker Dashboard
 * Executive SaaS Design System (Slate #F8FAFC + Indigo #4F46E5)
 * JSON File Persistence + Daily Recommended & Active Now Engine
 */

const DATA_FILE_URL = './habits_data.json';
const STORAGE_KEY = 'aqua_habit_dash_cache_v4';
const BASE_HASH_KEY = 'aqua_habit_dash_base_hash_v4';
const RECOMMENDED_CACHE_KEY = 'aqua_habit_dash_recommended_v2';
const TOMBSTONES_KEY = 'aqua_habit_dash_deleted_v1';
const RECOMMENDED_DEFAULT_COUNT = 10;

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
    focusBannerText: 'وضع التركيز نشط — تم إخفاء التحليلات للتركيز على جدول العادات اليومية.',
    localSaved: 'تعديلات محلية',
    jsonLoaded: 'habits_data.json',
    offlineMode: 'غير متصل بالملف',
    syncedWith: 'متصل:',
    writingFile: 'جاري الحفظ...',
    reloadJsonTitle: 'إعادة التحميل من habits_data.json',
    linkJsonTitle: 'ربط وحفظ ملف habits_data.json',
    openJsonTitle: 'فتح ملف habits_data.json',
    viewJsonTitle: 'عرض بيانات JSON',
    bannerText: 'تعذر تحميل habits_data.json تلقائياً (قد يكون الملف مفتوحاً عبر file://). اختر habits_data.json للربط المباشر أو شغّل المشروع عبر خادم HTTP / GitHub Pages.',
    bannerOpenBtn: 'فتح habits_data.json',
    allCategories: 'الكل',
    recommendedCategory: 'مقترح اليوم',
    activeNowBadge: 'نشط الآن',
    markActiveTitle: 'تحديد كنشط الآن (يبقى في الأعلى ولا يُستبدل غداً)',
    unmarkActiveTitle: 'إلغاء حالة نشط الآن',
    shuffleRecTitle: 'تحديث المهام المقترحة غير النشطة',
    generalCategory: 'عام',
    addCategory: 'تصنيف أساسي جديد',
    catArLabel: 'اسم التصنيف (عربي)',
    catEnLabel: 'اسم التصنيف (إنجليزي)',
    saveCategory: 'حفظ التصنيف',
    popupCatsTitle: 'التصنيفات الفرعية',
    popupCatsSub: 'اختر تصنيفاً فرعياً للعرض، أو انقر بالزر الأيمن للحذف',
    popupAddCat: 'إضافة تصنيف',
    popupViewAll: 'عرض جميع التصنيفات الفرعية',
    popupCatsHint: 'تلميح: انقر بزر الفأرة الأيمن على أي تصنيف لحذفه مع جميع مهامه',
    popupEmptySubcats: 'لا توجد تصنيفات فرعية بعد. انقر على إضافة تصنيف أعلاه لإنشاء تصنيف جديد.',
    optgroupSub: 'التصنيفات الفرعية (الكل)',
    optgroupBasic: 'التصنيفات الأساسية',
    ctxDeleteCat: 'حذف التصنيف',
    delCatTitle: 'تأكيد حذف التصنيف',
    delCatDesc: (name, count) => `هل أنت متأكد من حذف التصنيف "${name}"؟ سيؤدي هذا الحذف إلى إزالة التصنيف نهائياً مع جميع المهام المرتبطة به (${count} مهمة) وكافة السجلات والبيانات المتعلقة به.`,
    cancel: 'إلغاء',
    confirmDelCat: 'حذف التصنيف والمهام',
    catTasksSub: (a, c) => `${a} نشطة · ${c} مكتملة`,
    catTasksAddTitle: 'إضافة مهمة لهذا التصنيف',
    catTasksBackTitle: 'العودة إلى التصنيفات الفرعية',
    catTaskNameLabel: 'اسم المهمة',
    catTaskTargetLabel: 'الهدف الشهري',
    catActiveHeading: 'المهام النشطة',
    catCompletedHeading: 'المهام المكتملة / المنتهية',
    showCompletedDrawer: 'إظهار المهام المكتملة',
    hideCompletedDrawer: 'إخفاء المهام المكتملة',
    catEmptyActive: 'لا توجد مهام نشطة في هذا التصنيف حالياً.',
    catEmptyCompleted: 'لا توجد مهام مكتملة بعد.',
    catTasksFooterNote: 'المهام المكتملة لا تظهر في "مقترح اليوم" ويمكنك استعادتها في أي وقت',
    editTaskTitle: 'تعديل المهمة',
    completeTaskTitle: 'تحديد كمكتملة / منتهية',
    restoreTaskTitle: 'استعادة إلى المهام النشطة',
    deleteTaskTitle: 'حذف المهمة',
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
    cancelToday: 'إلغاء عادات اليوم',
    addHabit: 'إضافة عادة يومية',
    newHName: 'اسم المهمة / العادة',
    newHDesc: 'الوصف (اختياري)',
    addHabitModalTitle: 'إضافة مهمة جديدة',
    addHabitModalSub: 'اختر التصنيف وحدد الهدف الشهري للمهمة الجديدة',
    newHCat: 'التصنيف',
    newHTarget: 'الهدف الشهري (يوم)',
    save: 'حفظ',
    thHabit: 'العادة اليومية والتصنيف',
    thTarget: 'الهدف',
    thProgress: 'التقدم (مكتمل / متبقي)',
    emptyHabits: 'لا توجد عادات حالياً. أضف عادة جديدة أو حدّث ملف habits_data.json.',
    pageInfo: (s, e, total) => `عرض ${s}–${e} من ${total}`,
    prevPage: 'السابق',
    nextPage: 'التالي',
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
    toastTodayCanceled: (d) => `تم إلغاء إنجاز جميع عادات يوم ${d}`,
    toastHabitAdded: (n) => `تمت إضافة "${n}" بنجاح`,
    toastHabitDeleted: 'تم حذف العادة',
    toastCatAdded: (n) => `تمت إضافة تصنيف "${n}"`,
    toastCatDeleted: (n, c) => `تم حذف "${n}" و ${c} مهمة مرتبطة`,
    toastTaskCompleted: (n) => `تم نقل "${n}" إلى المهام المكتملة`,
    toastTaskRestored: (n) => `تمت استعادة "${n}" إلى المهام النشطة`,
    toastTaskUpdated: (n) => `تم تحديث "${n}"`,
    toastReloaded: 'تم التحديث من habits_data.json',
    toastReloadFailed: 'تعذر تحميل habits_data.json تلقائياً — استخدم زر الفتح 📂',
    toastActiveMarked: (n) => `تم تثبيت "${n}" كنشط الآن بالأعلى`,
    toastActiveRemoved: (n) => `تم إلغاء تثبيت "${n}" من النشط الآن`,
    toastRecShuffled: 'تم تجديد المهام المقترحة (مع الحفاظ على المهام النشطة)',
    mobileKpiSectionTitle: 'ملخص المؤشرات',
    mobileChartsSectionTitle: 'التحليلات والرسوم البيانية',
    mobileCatsSectionTitle: 'التصنيفات',
    mobileScrollWeeksPrev: 'التمرير للأسابيع السابقة',
    mobileScrollWeeksNext: 'التمرير للأسابيع التالية',
    toggleSectionLabel: 'إظهار أو إخفاء القسم',
    mobileWeeksDrawerTitle: 'الأسابيع',
    mobileWeeksDrawerHint: 'انقر على أي أسبوع لفتحه في نافذة منبثقة',
    mobileHideWeeksDrawer: 'إخفاء',
    mobileToggleWeeksDrawer: 'إظهار أو إخفاء درج الأسابيع',
    weekPopupDone: 'تم',
    weekPopupSummary: (done, total) => `${done} / ${total} مكتمل في هذا الأسبوع`,
    weekPopupPrev: 'الأسبوع السابق',
    weekPopupNext: 'الأسبوع التالي'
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
    focusBannerText: 'Focus Mode active — analytics hidden so you can concentrate on your daily habits.',
    localSaved: 'Unsaved edits',
    jsonLoaded: 'habits_data.json',
    offlineMode: 'No JSON linked',
    syncedWith: 'Synced:',
    writingFile: 'Saving...',
    reloadJsonTitle: 'Reload from habits_data.json',
    linkJsonTitle: 'Link & save habits_data.json',
    openJsonTitle: 'Open habits_data.json',
    viewJsonTitle: 'Inspect JSON',
    bannerText: 'Could not auto-load habits_data.json (likely opened via file://). Click Open to link habits_data.json directly, or serve over HTTP / GitHub Pages.',
    bannerOpenBtn: 'Open habits_data.json',
    allCategories: 'All',
    recommendedCategory: 'Recommended',
    activeNowBadge: 'Active Now',
    markActiveTitle: 'Mark as Active Now (stays on top & never replaced tomorrow)',
    unmarkActiveTitle: 'Unmark Active Now',
    shuffleRecTitle: 'Refresh non-active recommended tasks',
    generalCategory: 'General',
    addCategory: 'Add Basic Category',
    catArLabel: 'Category Name (Arabic)',
    catEnLabel: 'Category Name (English)',
    saveCategory: 'Save Category',
    popupCatsTitle: 'All Sub-Categories',
    popupCatsSub: 'Select a sub-category to filter, or right-click any category to delete',
    popupAddCat: 'Add Category',
    popupViewAll: 'Show All Sub-Categories',
    popupCatsHint: 'Tip: Right-click any category to delete it and all its tasks',
    popupEmptySubcats: 'No sub-categories yet. Click Add Category above to create one.',
    optgroupSub: 'Sub-Categories (All)',
    optgroupBasic: 'Basic Categories',
    ctxDeleteCat: 'Delete Category',
    delCatTitle: 'Delete Category?',
    delCatDesc: (name, count) => `Are you sure you want to delete "${name}"? This will permanently delete this category, all ${count} task(s) in it, and all related tracking records and active/recommended data.`,
    cancel: 'Cancel',
    confirmDelCat: 'Delete Category & Tasks',
    catTasksSub: (a, c) => `${a} Active · ${c} Completed`,
    catTasksAddTitle: 'Add Task to Category',
    catTasksBackTitle: 'Back to Sub-Categories',
    catTaskNameLabel: 'Task Name',
    catTaskTargetLabel: 'Monthly Target',
    catActiveHeading: 'Active Tasks',
    catCompletedHeading: 'Completed / Finished Tasks',
    showCompletedDrawer: 'Show Completed Tasks',
    hideCompletedDrawer: 'Hide Completed Tasks',
    catEmptyActive: 'No active tasks in this category yet.',
    catEmptyCompleted: 'No completed tasks yet.',
    catTasksFooterNote: 'Completed tasks are excluded from Recommended and can be restored anytime',
    editTaskTitle: 'Edit Task',
    completeTaskTitle: 'Mark as Completed / Finished',
    restoreTaskTitle: 'Return to Active Tasks',
    deleteTaskTitle: 'Delete Task',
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
    cancelToday: "Cancel Today's Habits",
    addHabit: 'Add Daily Habit',
    newHName: 'Task Name',
    newHDesc: 'Description (Optional)',
    addHabitModalTitle: 'Add New Task',
    addHabitModalSub: 'Assign the task to an existing category and set its monthly target',
    newHCat: 'Category',
    newHTarget: 'Monthly Target (days)',
    save: 'Save',
    thHabit: 'Daily Habit & Category',
    thTarget: 'Target',
    thProgress: 'Progress (Done / Left)',
    emptyHabits: 'No habits yet. Add a new habit or update habits_data.json.',
    pageInfo: (s, e, total) => `Showing ${s}–${e} of ${total}`,
    prevPage: 'Previous',
    nextPage: 'Next',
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
    toastTodayCanceled: (d) => `Canceled all habits for Day ${d}`,
    toastHabitAdded: (n) => `Added "${n}" successfully`,
    toastHabitDeleted: 'Habit deleted',
    toastCatAdded: (n) => `Added category "${n}"`,
    toastCatDeleted: (n, c) => `Deleted "${n}" and ${c} related task(s)`,
    toastTaskCompleted: (n) => `Moved "${n}" to Completed Tasks`,
    toastTaskRestored: (n) => `Restored "${n}" back to Active Tasks`,
    toastTaskUpdated: (n) => `Updated "${n}"`,
    toastReloaded: 'Reloaded from habits_data.json',
    toastReloadFailed: 'Could not fetch habits_data.json — use Open 📂',
    toastActiveMarked: (n) => `Pinned "${n}" as Active Now at the top`,
    toastActiveRemoved: (n) => `Removed "${n}" from Active Now`,
    toastRecShuffled: 'Refreshed non-active recommended tasks',
    mobileKpiSectionTitle: 'KPI Summary',
    mobileChartsSectionTitle: 'Analytics & Charts',
    mobileCatsSectionTitle: 'Categories',
    mobileScrollWeeksPrev: 'Scroll to previous weeks',
    mobileScrollWeeksNext: 'Scroll to next weeks',
    toggleSectionLabel: 'Show or hide section',
    mobileWeeksDrawerTitle: 'Weeks',
    mobileWeeksDrawerHint: 'Tap any week to open it in a popup',
    mobileHideWeeksDrawer: 'Hide',
    mobileToggleWeeksDrawer: 'Show or hide weeks drawer',
    weekPopupDone: 'Done',
    weekPopupSummary: (done, total) => `${done} / ${total} completed this week`,
    weekPopupPrev: 'Previous week',
    weekPopupNext: 'Next week'
  }
};

// Executive SaaS Category Badge Color Mapping
const CAT_BADGE_BY_ID = {
  cat_learning: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  cat_projects: 'bg-sky-50 text-sky-700 border-sky-200/80',
  cat_architecture: 'bg-violet-50 text-violet-700 border-violet-200/80',
  cat_production: 'bg-amber-50 text-amber-800 border-amber-200/80',
  cat_business: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  cat_worship: 'bg-rose-50 text-rose-700 border-rose-200/80',
  cat_programming_advice: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
  cat_freecodecamp: 'bg-teal-50 text-teal-700 border-teal-200/80',
  cat_edx_python_ai: 'bg-purple-50 text-purple-700 border-purple-200/80'
};

const CAT_BADGE_STYLES = [
  'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  'bg-sky-50 text-sky-700 border-sky-200/80',
  'bg-violet-50 text-violet-700 border-violet-200/80',
  'bg-amber-50 text-amber-800 border-amber-200/80',
  'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  'bg-slate-100 text-slate-700 border-slate-200/80'
];

function getCategoryBadgeClass(catId, fallbackIdx) {
  if (catId && CAT_BADGE_BY_ID[catId]) return CAT_BADGE_BY_ID[catId];
  const catIdx = appData.categories.findIndex(c => c.id === catId);
  return CAT_BADGE_STYLES[(catIdx >= 0 ? catIdx : fallbackIdx) % CAT_BADGE_STYLES.length];
}

let fileHandle = null;
let isWritingFile = false;
let pendingWrite = false;
let focusMode = false;
let draggedHabitId = null;
let contextMenuCatId = null;
let pendingDeleteCatId = null;
let activeTasksModalCatId = null;
let editingPopupHabitId = null;
let completedDrawerOpen = false;
const POPUP_PAGE_SIZE = 10;
let popupActivePage = 1;
let popupCompletedPage = 1;
const MATRIX_PAGE_SIZE = 10;
let matrixCurrentPage = 1;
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

// Each week starts on Sunday: Day 1 = Sun, Day 2 = Mon, ..., Day 7 = Sat, Day 8 = Sun, ...
function getDayOfWeekSundayStart(dayNum) {
  return (dayNum - 1) % 7;
}

// Compute active day (1..daysCount, or -1 if before/outside cycle) respecting meta.cycleStartDate
function getActiveDayForSelectedMonth(daysCount, nowDate = new Date()) {
  const yNum = parseInt(appData.selectedYear, 10);
  const mNum = parseInt(appData.selectedMonth, 10);
  const cycleStart = appData.meta?.cycleStartDate;

  if (cycleStart && /^\d{4}-\d{2}-\d{2}$/.test(cycleStart)) {
    const [sy, sm, sd] = cycleStart.split('-').map(n => parseInt(n, 10));
    if (sy === yNum && sm === mNum) {
      const startMid = new Date(sy, sm - 1, sd);
      const todayMid = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
      const diffDays = Math.floor((todayMid - startMid) / 86400000) + 1;
      if (diffDays >= 1 && diffDays <= daysCount) return diffDays;
      return -1;
    }
  }

  if (nowDate.getFullYear() === yNum && (nowDate.getMonth() + 1) === mNum) {
    return Math.min(daysCount, nowDate.getDate());
  }
  return -1;
}

// Order weeks so the active week always appears FIRST
function getOrderedWeeksActiveFirst(weeks, activeDay) {
  if (!Array.isArray(weeks) || weeks.length === 0) {
    return { orderedWeeks: [], activeWeekIndex: 0 };
  }
  let activePos = 0;
  if (activeDay >= 1) {
    const found = weeks.findIndex(w => activeDay >= w.start && activeDay <= w.end);
    if (found >= 0) activePos = found;
  }
  const orderedWeeks = [
    weeks[activePos],
    ...weeks.slice(activePos + 1),
    ...weeks.slice(0, activePos)
  ];
  return { orderedWeeks, activeWeekIndex: weeks[activePos].index };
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
      language: 'en',
      selectedCategory: 'all',
      updatedAt: ''
    },
    lang: 'en',
    selectedYear: String(y),
    selectedMonth: String(m).padStart(2, '0'),
    selectedCategory: 'all',
    allCategoryMeta: { id: 'all', nameAr: 'الكل', nameEn: 'All' },
    categories: [],
    habits: [],
    recommended: {
      date: '',
      count: RECOMMENDED_DEFAULT_COUNT,
      activeTaskIds: [],
      taskIds: []
    },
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
    'selectedCategory', 'categories', 'habits', 'recommended', 'records', 'monthlyRecords',
    'app', 'lastUpdated'
  ]);
  const extraRootFields = {};
  Object.keys(raw).forEach(k => {
    if (!knownRootKeys.has(k)) extraRootFields[k] = raw[k];
  });

  const meta = (raw.meta && typeof raw.meta === 'object') ? { ...raw.meta } : {};
  const now = new Date();
  const rawLang = meta.language || raw.lang || raw.language || 'en';
  const lang = String(rawLang).toLowerCase() === 'ar' ? 'ar' : 'en';

  const rawYear = raw.selectedYear ?? meta.selectedYear ?? meta.defaultYear ?? now.getFullYear();
  const selectedYear = String(parseInt(rawYear, 10) || now.getFullYear());

  const rawMonth = raw.selectedMonth ?? meta.selectedMonth ?? meta.defaultMonth ?? (now.getMonth() + 1);
  const parsedMonth = Math.min(12, Math.max(1, parseInt(rawMonth, 10) || (now.getMonth() + 1)));
  const selectedMonth = String(parsedMonth).padStart(2, '0');

  const rawSelCat = raw.selectedCategory ?? meta.selectedCategory ?? 'all';
  const lowSelCat = String(rawSelCat).toLowerCase();
  let selectedCategory = lowSelCat === 'all' ? 'all' : (lowSelCat === 'recommended' ? 'recommended' : String(rawSelCat));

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
      const group = (cat.group === 'basic' || cat.excludeFromAll || id === 'cat_worship') ? 'basic' : 'sub';
      const normalizedCat = { ...rest, id, nameAr, nameEn, group };
      if (group === 'basic') normalizedCat.excludeFromAll = true;
      else delete normalizedCat.excludeFromAll;
      categories.push(normalizedCat);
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
        const inferredGroup = categoryId === 'cat_worship' ? 'basic' : 'sub';
        categories.push({
          id: categoryId,
          nameAr: categoryId,
          nameEn: categoryId,
          group: inferredGroup,
          ...(inferredGroup === 'basic' ? { excludeFromAll: true } : {})
        });
      }

      return {
        ...rest,
        id,
        nameAr,
        nameEn,
        categoryId,
        target,
        completed: Boolean(h.completed)
      };
    });

  // Ensure selectedCategory exists or fall back to 'all'
  if (selectedCategory !== 'all' && selectedCategory !== 'recommended' && !seenCatIds.has(selectedCategory)) {
    selectedCategory = 'all';
  }

  const rawRec = (raw.recommended && typeof raw.recommended === 'object') ? raw.recommended : {};
  const recCount = Math.max(1, parseInt(rawRec.count, 10) || RECOMMENDED_DEFAULT_COUNT);
  const recommended = {
    date: typeof rawRec.date === 'string' ? rawRec.date : '',
    count: recCount,
    activeTaskIds: Array.isArray(rawRec.activeTaskIds) ? [...new Set(rawRec.activeTaskIds.map(String))] : [],
    taskIds: Array.isArray(rawRec.taskIds) ? [...new Set(rawRec.taskIds.map(String))] : []
  };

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
    recommended,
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
    if (h.completed) {
      out.completed = true;
    } else {
      delete out.completed;
      delete out.completedAt;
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
    recommended: {
      date: appData.recommended?.date || '',
      count: appData.recommended?.count || RECOMMENDED_DEFAULT_COUNT,
      activeTaskIds: Array.isArray(appData.recommended?.activeTaskIds) ? appData.recommended.activeTaskIds : [],
      taskIds: Array.isArray(appData.recommended?.taskIds) ? appData.recommended.taskIds : []
    },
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

function getTodayDateKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isBasicCategory(cat) {
  if (!cat) return false;
  return cat.group === 'basic' || Boolean(cat.excludeFromAll) || cat.id === 'cat_worship';
}

function getBasicCategories() {
  return appData.categories.filter(c => isBasicCategory(c));
}

function getSubCategories() {
  return appData.categories.filter(c => !isBasicCategory(c));
}

function isExcludedFromAll(catId) {
  if (!catId) return false;
  const cat = appData.categories.find(c => c.id === catId);
  if (cat) return isBasicCategory(cat);
  return catId === 'cat_worship';
}

function getAllEligibleHabits() {
  return appData.habits.filter(h => !h.completed && !isExcludedFromAll(h.categoryId));
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pick random tasks balanced across all eligible categories (round-robin)
function pickBalancedRandomTasks(pool, neededCount) {
  if (neededCount <= 0 || pool.length === 0) return [];
  const byCategory = new Map();
  pool.forEach(h => {
    const key = h.categoryId || '__general__';
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key).push(h);
  });

  const catKeys = shuffleArray([...byCategory.keys()]);
  catKeys.forEach(k => byCategory.set(k, shuffleArray(byCategory.get(k))));

  const picked = [];
  let progressed = true;
  while (picked.length < neededCount && progressed) {
    progressed = false;
    for (const k of catKeys) {
      if (picked.length >= neededCount) break;
      const bucket = byCategory.get(k);
      if (bucket && bucket.length > 0) {
        picked.push(bucket.pop().id);
        progressed = true;
      }
    }
  }
  return picked;
}

function persistRecommendedCache() {
  try {
    localStorage.setItem(RECOMMENDED_CACHE_KEY, JSON.stringify(appData.recommended));
  } catch (e) {
    console.warn('Recommended cache save error:', e);
  }
}

function syncRecommendedForToday({ forceShuffle = false, todayKey = getTodayDateKey(), hydrateFromCache = true } = {}) {
  const eligible = getAllEligibleHabits();
  const eligibleIdSet = new Set(eligible.map(h => h.id));

  if (!appData.recommended || typeof appData.recommended !== 'object') {
    appData.recommended = { date: '', count: RECOMMENDED_DEFAULT_COUNT, activeTaskIds: [], taskIds: [] };
  }

  // Hydrate daily recommended state from browser cache if JSON has no date or an older date
  if (hydrateFromCache && !forceShuffle) {
    try {
      const cachedRecRaw = localStorage.getItem(RECOMMENDED_CACHE_KEY);
      if (cachedRecRaw) {
        const cachedRec = JSON.parse(cachedRecRaw);
        if (cachedRec && typeof cachedRec === 'object') {
          const jsonDate = appData.recommended.date || '';
          const cacheDate = cachedRec.date || '';
          if (!jsonDate || (cacheDate && cacheDate > jsonDate)) {
            appData.recommended = {
              date: cacheDate,
              count: appData.recommended.count || cachedRec.count || RECOMMENDED_DEFAULT_COUNT,
              activeTaskIds: Array.isArray(cachedRec.activeTaskIds) ? cachedRec.activeTaskIds : [],
              taskIds: Array.isArray(cachedRec.taskIds) ? cachedRec.taskIds : []
            };
          }
        }
      }
    } catch (_) {}
  }

  const rec = appData.recommended;
  const limit = Math.max(1, parseInt(rec.count, 10) || RECOMMENDED_DEFAULT_COUNT);
  rec.count = limit;

  // Keep only valid eligible active tasks (pinned at the top, never replaced on next day)
  const activeIds = [...new Set((rec.activeTaskIds || []).map(String))].filter(id => eligibleIdSet.has(id));
  const activeSet = new Set(activeIds);
  rec.activeTaskIds = activeIds;

  const prevTaskIds = [...new Set((rec.taskIds || []).map(String))].filter(id => eligibleIdSet.has(id));
  const prevNonActiveIds = prevTaskIds.filter(id => !activeSet.has(id));

  const needsRotation = forceShuffle || rec.date !== todayKey || prevTaskIds.length === 0;

  if (needsRotation) {
    const remainingSlots = Math.max(0, limit - activeIds.length);
    const prevNonActiveSet = new Set(prevNonActiveIds);

    // First prefer tasks that were NOT in the previous day's non-active list so unfinished tasks are replaced
    const freshPool = eligible.filter(h => !activeSet.has(h.id) && !prevNonActiveSet.has(h.id));
    let picked = pickBalancedRandomTasks(freshPool, remainingSlots);

    // If not enough fresh tasks exist, fill any leftover slots from remaining eligible tasks
    if (picked.length < remainingSlots) {
      const usedSet = new Set([...activeIds, ...picked]);
      const fallbackPool = eligible.filter(h => !usedSet.has(h.id));
      picked = picked.concat(pickBalancedRandomTasks(fallbackPool, remainingSlots - picked.length));
    }

    rec.date = todayKey;
    rec.taskIds = [...activeIds, ...picked];
  } else {
    // Same day: keep active tasks pinned at top, keep existing non-active tasks, top up if habits were deleted
    const remainingSlots = Math.max(0, limit - activeIds.length);
    let keptNonActive = prevNonActiveIds.slice(0, remainingSlots);
    if (keptNonActive.length < remainingSlots) {
      const usedSet = new Set([...activeIds, ...keptNonActive]);
      const fillPool = eligible.filter(h => !usedSet.has(h.id));
      keptNonActive = keptNonActive.concat(pickBalancedRandomTasks(fillPool, remainingSlots - keptNonActive.length));
    }
    rec.taskIds = [...activeIds, ...keptNonActive];
  }

  persistRecommendedCache();
}

function getRecommendedHabits() {
  const byId = new Map(getAllEligibleHabits().map(h => [h.id, h]));
  const activeIds = appData.recommended?.activeTaskIds || [];
  const taskIds = appData.recommended?.taskIds || [];
  const orderedIds = [...new Set([...activeIds, ...taskIds])];
  return orderedIds.map(id => byId.get(id)).filter(Boolean);
}

function getFilteredHabits() {
  if (appData.selectedCategory === 'all') {
    return getAllEligibleHabits();
  }
  if (appData.selectedCategory === 'recommended') {
    return getRecommendedHabits();
  }
  return appData.habits.filter(h => !h.completed && h.categoryId === appData.selectedCategory);
}

function toggleHabitCompleted(habitId) {
  const habit = appData.habits.find(h => h.id === habitId);
  if (!habit) return;
  const t = I18N[appData.lang];
  const name = getHabitDisplayName(habit);

  if (habit.completed) {
    habit.completed = false;
    delete habit.completedAt;
    showToast(t.toastTaskRestored(name), 'dark');
  } else {
    habit.completed = true;
    habit.completedAt = new Date().toISOString();
    if (appData.recommended) {
      appData.recommended.activeTaskIds = (appData.recommended.activeTaskIds || []).filter(id => id !== habitId);
      appData.recommended.taskIds = (appData.recommended.taskIds || []).filter(id => id !== habitId);
      syncRecommendedForToday({ hydrateFromCache: false });
    }
    showToast(t.toastTaskCompleted(name), 'dark');
  }

  saveData();
  renderAll();
  if (activeTasksModalCatId) renderCategoryTasksPopup();
}

function deleteHabitById(habitId) {
  recordDeletedHabitIds([habitId]);
  appData.habits = appData.habits.filter(h => h.id !== habitId);
  Object.keys(appData.monthlyRecords).forEach(k => delete appData.monthlyRecords[k][habitId]);
  if (appData.recommended) {
    appData.recommended.activeTaskIds = (appData.recommended.activeTaskIds || []).filter(tid => tid !== habitId);
    appData.recommended.taskIds = (appData.recommended.taskIds || []).filter(tid => tid !== habitId);
    syncRecommendedForToday({ hydrateFromCache: false });
  }
  if (editingPopupHabitId === habitId) editingPopupHabitId = null;
  saveData();
  renderAll();
  if (activeTasksModalCatId) renderCategoryTasksPopup();
  showToast(I18N[appData.lang].toastHabitDeleted, 'warn');
}

function toggleActiveTask(habitId) {
  const habit = appData.habits.find(h => h.id === habitId);
  if (!habit || isExcludedFromAll(habit.categoryId)) return;

  if (!appData.recommended) {
    syncRecommendedForToday();
  }

  const rec = appData.recommended;
  const activeIds = Array.isArray(rec.activeTaskIds) ? [...rec.activeTaskIds] : [];
  const idx = activeIds.indexOf(habitId);
  const t = I18N[appData.lang];
  const displayName = getHabitDisplayName(habit);

  if (idx > -1) {
    activeIds.splice(idx, 1);
    rec.activeTaskIds = activeIds;
    showToast(t.toastActiveRemoved(displayName), 'warn');
  } else {
    // Pin to top of active tasks & top of recommended list
    activeIds.unshift(habitId);
    rec.activeTaskIds = [...new Set(activeIds)];

    const activeSet = new Set(rec.activeTaskIds);
    const nonActive = (rec.taskIds || []).filter(id => !activeSet.has(id));
    const limit = Math.max(1, parseInt(rec.count, 10) || RECOMMENDED_DEFAULT_COUNT);
    const allowedNonActive = Math.max(0, limit - rec.activeTaskIds.length);
    rec.taskIds = [...rec.activeTaskIds, ...nonActive.slice(0, allowedNonActive)];
    if (!rec.date) rec.date = getTodayDateKey();
    showToast(t.toastActiveMarked(displayName), 'dark');
  }

  persistRecommendedCache();
  saveData();
  renderAll();
}

function getDeletedTombstones() {
  try {
    const raw = localStorage.getItem(TOMBSTONES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        habitIds: Array.isArray(parsed.habitIds) ? parsed.habitIds.map(String) : [],
        categoryIds: Array.isArray(parsed.categoryIds) ? parsed.categoryIds.map(String) : []
      };
    }
  } catch (_) {}
  return { habitIds: [], categoryIds: [] };
}

function saveDeletedTombstones(tombstones) {
  try {
    localStorage.setItem(TOMBSTONES_KEY, JSON.stringify({
      habitIds: [...new Set(tombstones.habitIds || [])],
      categoryIds: [...new Set(tombstones.categoryIds || [])]
    }));
  } catch (_) {}
}

function recordDeletedHabitIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return;
  const tomb = getDeletedTombstones();
  tomb.habitIds = [...new Set([...tomb.habitIds, ...ids.map(String)])];
  saveDeletedTombstones(tomb);
}

function recordDeletedCategoryId(catId) {
  if (!catId) return;
  const tomb = getDeletedTombstones();
  tomb.categoryIds = [...new Set([...tomb.categoryIds, String(catId)])];
  saveDeletedTombstones(tomb);
}

function clearDeletedTombstones() {
  try {
    localStorage.removeItem(TOMBSTONES_KEY);
  } catch (_) {}
}

function mergeRemoteAndLocalData(remoteData, localData) {
  const tomb = getDeletedTombstones();
  const delCatSet = new Set(tomb.categoryIds);
  const delHabitSet = new Set(tomb.habitIds);

  // 1. Merge Categories: remote (minus deleted) + local updates + newly added local categories
  const localCatById = new Map((localData.categories || []).map(c => [c.id, c]));
  const mergedCategories = [];
  const seenCatIds = new Set();

  (remoteData.categories || []).forEach(rc => {
    if (delCatSet.has(rc.id)) return;
    const lc = localCatById.get(rc.id);
    mergedCategories.push(lc ? { ...rc, ...lc } : { ...rc });
    seenCatIds.add(rc.id);
  });

  (localData.categories || []).forEach(lc => {
    if (delCatSet.has(lc.id) || seenCatIds.has(lc.id)) return;
    mergedCategories.push({ ...lc });
    seenCatIds.add(lc.id);
  });

  // 2. Merge Habits: remote (minus deleted) + local edits/completions + newly added local habits
  const localHabitById = new Map((localData.habits || []).map(h => [h.id, h]));
  const mergedHabits = [];
  const seenHabitIds = new Set();

  (remoteData.habits || []).forEach(rh => {
    if (delHabitSet.has(rh.id) || delCatSet.has(rh.categoryId)) return;
    const lh = localHabitById.get(rh.id);
    mergedHabits.push(lh ? { ...rh, ...lh } : { ...rh });
    seenHabitIds.add(rh.id);
  });

  (localData.habits || []).forEach(lh => {
    if (delHabitSet.has(lh.id) || delCatSet.has(lh.categoryId) || seenHabitIds.has(lh.id)) return;
    mergedHabits.push({ ...lh });
    seenHabitIds.add(lh.id);
  });

  // 3. Merge Monthly Records: keep local check-ins/edits while importing any new remote period/habit records
  const mergedRecords = {};
  const allPeriods = new Set([
    ...Object.keys(remoteData.monthlyRecords || {}),
    ...Object.keys(localData.monthlyRecords || {})
  ]);

  allPeriods.forEach(period => {
    const rMonth = (remoteData.monthlyRecords && remoteData.monthlyRecords[period]) || {};
    const lMonth = (localData.monthlyRecords && localData.monthlyRecords[period]) || {};
    const outMonth = {};

    Object.entries(rMonth).forEach(([hid, days]) => {
      if (seenHabitIds.has(hid) && Array.isArray(days) && days.length > 0) {
        outMonth[hid] = [...days];
      }
    });
    Object.entries(lMonth).forEach(([hid, days]) => {
      if (!seenHabitIds.has(hid)) return;
      if (Array.isArray(days) && days.length > 0) {
        outMonth[hid] = [...days];
      } else {
        delete outMonth[hid];
      }
    });

    if (Object.keys(outMonth).length > 0) {
      mergedRecords[period] = outMonth;
    }
  });

  // 4. Preserve user's active view & preferences while picking up updated meta (like cycleStartDate / version)
  let selectedCategory = localData.selectedCategory || remoteData.selectedCategory || 'all';
  if (selectedCategory !== 'all' && selectedCategory !== 'recommended' && !seenCatIds.has(selectedCategory)) {
    selectedCategory = 'all';
  }

  return {
    meta: {
      ...remoteData.meta,
      ...localData.meta,
      version: Math.max(remoteData.meta?.version || 1, localData.meta?.version || 1),
      cycleStartDate: remoteData.meta?.cycleStartDate || localData.meta?.cycleStartDate,
      defaultYear: parseInt(localData.selectedYear || remoteData.selectedYear, 10),
      defaultMonth: parseInt(localData.selectedMonth || remoteData.selectedMonth, 10),
      language: localData.lang || remoteData.lang,
      selectedCategory
    },
    lang: localData.lang || remoteData.lang,
    selectedYear: localData.selectedYear || remoteData.selectedYear,
    selectedMonth: localData.selectedMonth || remoteData.selectedMonth,
    selectedCategory,
    allCategoryMeta: localData.allCategoryMeta || remoteData.allCategoryMeta,
    categories: mergedCategories,
    habits: mergedHabits,
    recommended: localData.recommended || remoteData.recommended,
    monthlyRecords: mergedRecords,
    extraRootFields: { ...(remoteData.extraRootFields || {}), ...(localData.extraRootFields || {}) }
  };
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
    const remoteData = normalizeJsonData(parsed);

    const hasLocalState = Boolean(cachedRaw) || (hasUnsavedChanges && appData && (appData.habits.length > 0 || appData.categories.length > 0));

    if (hasLocalState) {
      try {
        const localData = cachedRaw ? normalizeJsonData(JSON.parse(cachedRaw)) : appData;
        if (forceRemote || storedHash !== remoteHash) {
          // Merge fresh habits_data.json WITH all locally added/edited tasks, categories, and check-ins
          appData = mergeRemoteAndLocalData(remoteData, localData);
          localStorage.setItem(BASE_HASH_KEY, remoteHash);
          localStorage.setItem(STORAGE_KEY, getFormattedJsonString());
        } else {
          // Same base JSON: keep all locally saved tasks & edits intact
          appData = localData;
        }
        dataSourceState = 'cached-edits';
        hasUnsavedChanges = true;
      } catch (_) {
        appData = remoteData;
        localStorage.setItem(BASE_HASH_KEY, remoteHash);
        localStorage.removeItem(STORAGE_KEY);
        dataSourceState = 'json';
        hasUnsavedChanges = false;
      }
    } else {
      appData = remoteData;
      localStorage.setItem(BASE_HASH_KEY, remoteHash);
      if (storedHash !== remoteHash) {
        localStorage.removeItem(RECOMMENDED_CACHE_KEY);
      }
      dataSourceState = 'json';
      hasUnsavedChanges = false;
    }

    syncRecommendedForToday({ hydrateFromCache: hasUnsavedChanges || storedHash === remoteHash });
    hideFileProtocolBanner();
    return true;
  } catch (err) {
    console.warn('Could not fetch ./habits_data.json:', err);
    const cachedRaw = localStorage.getItem(STORAGE_KEY);
    if (cachedRaw) {
      try {
        appData = normalizeJsonData(JSON.parse(cachedRaw));
        dataSourceState = 'cached-edits';
        hasUnsavedChanges = true;
        syncRecommendedForToday();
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
  persistRecommendedCache();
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
  const indicator = document.getElementById('json-sync-indicator');
  if (!dot || !status) return;

  const mode = overrideMode || (
    fileHandle ? 'synced' :
    hasUnsavedChanges ? 'unsaved' :
    dataSourceState === 'json' ? 'json' : 'offline'
  );

  if (mode === 'synced') {
    dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
    status.textContent = `${t.syncedWith} ${fileHandle ? fileHandle.name : 'habits_data.json'}`;
  } else if (mode === 'saving') {
    dot.className = 'w-2 h-2 rounded-full bg-indigo-500 animate-ping';
    status.textContent = t.writingFile;
  } else if (mode === 'json') {
    dot.className = 'w-2 h-2 rounded-full bg-indigo-600';
    status.textContent = t.jsonLoaded;
  } else if (mode === 'unsaved') {
    dot.className = 'w-2 h-2 rounded-full bg-amber-500';
    status.textContent = t.localSaved;
  } else {
    dot.className = 'w-2 h-2 rounded-full bg-slate-300';
    status.textContent = t.offlineMode;
  }

  if (indicator) {
    indicator.title = status.textContent;
    indicator.setAttribute('aria-label', status.textContent);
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
    clearDeletedTombstones();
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
    syncRecommendedForToday({ hydrateFromCache: false });
    if (fromLinkedFile) {
      localStorage.setItem(BASE_HASH_KEY, computeSimpleHash(rawText));
      localStorage.removeItem(STORAGE_KEY);
      clearDeletedTombstones();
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
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-slate-900 border-slate-800 text-white';
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-3.5 py-2.5 rounded-lg border text-xs font-medium shadow-lg transition-all duration-300 transform translate-y-2 opacity-0 ${cls}`;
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

// Return ALL habits across every category for global analytics (active habits + any completed habit with check-ins this month)
function getAllAnalyticsHabits(records) {
  const rec = records || getCurrentMonthRecords();
  return appData.habits.filter(h => {
    if (!h.completed) return true;
    return Array.isArray(rec[h.id]) && rec[h.id].length > 0;
  });
}

// Compute all metrics for either global analytics ('all') or the active category filter ('filtered')
function computeMetrics(options = {}) {
  const scope = options.scope || 'all';
  const lang = appData.lang;
  const daysCount = getDaysInMonth(appData.selectedYear, appData.selectedMonth);
  const weeks = getMonthWeeks(daysCount, lang);
  const records = getCurrentMonthRecords();
  const prevRecords = appData.monthlyRecords[getPreviousPeriodKey()] || {};

  const targetHabits = scope === 'filtered' ? getFilteredHabits() : getAllAnalyticsHabits(records);
  const activeTaskSet = new Set(appData.recommended?.activeTaskIds || []);

  let totalTarget = 0;
  let totalCompleted = 0;
  let prevCompleted = 0;
  let maxStreakOverall = 0;

  const habitStats = targetHabits.map(h => {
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
      isActiveNow: activeTaskSet.has(h.id),
      canMarkActive: !isExcludedFromAll(h.categoryId),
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
  const totalHabitsCount = targetHabits.length;
  const activeHabitsCount = targetHabits.filter(h => !h.completed).length;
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

    const dow = getDayOfWeekSundayStart(d);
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
    activeHabitsCount,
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

  const yearWrap = document.getElementById('year-label-wrap');
  if (yearWrap) yearWrap.title = t.year.replace(':', '');
  const monthWrap = document.getElementById('month-label-wrap');
  if (monthWrap) monthWrap.title = t.month.replace(':', '');

  const daysBadge = document.getElementById('days-badge');
  daysBadge.textContent = `${daysCount}`;
  daysBadge.title = `${daysCount} ${t.daysUnit}`;

  document.getElementById('lang-toggle-label').textContent = t.langToggle;
  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.title = t.langToggle;
    langBtn.setAttribute('aria-label', t.langToggle);
  }

  const focusText = focusMode ? t.exitFocusMode : t.focusMode;
  document.getElementById('focus-mode-label').textContent = focusText;
  const focusBtn = document.getElementById('focus-mode-btn');
  if (focusBtn) {
    focusBtn.title = focusText;
    focusBtn.setAttribute('aria-label', focusText);
  }
  const focusEnterIcon = document.getElementById('icon-focus-enter');
  const focusExitIcon = document.getElementById('icon-focus-exit');
  if (focusEnterIcon && focusExitIcon) {
    focusEnterIcon.classList.toggle('hidden', focusMode);
    focusExitIcon.classList.toggle('hidden', !focusMode);
  }
  const focusBannerText = document.getElementById('focus-banner-text');
  if (focusBannerText) focusBannerText.textContent = t.focusBannerText;
  const lblExitFocus = document.getElementById('lbl-exit-focus');
  if (lblExitFocus) lblExitFocus.textContent = t.exitFocusMode;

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
  if (reloadBtn) {
    reloadBtn.title = t.reloadJsonTitle;
    reloadBtn.setAttribute('aria-label', t.reloadJsonTitle);
  }
  const linkBtn = document.getElementById('link-json-btn');
  if (linkBtn) {
    linkBtn.title = t.linkJsonTitle;
    linkBtn.setAttribute('aria-label', t.linkJsonTitle);
  }
  const openBtn = document.getElementById('open-json-btn');
  if (openBtn) {
    openBtn.title = t.openJsonTitle;
    openBtn.setAttribute('aria-label', t.openJsonTitle);
  }
  const viewBtn = document.getElementById('view-json-btn');
  if (viewBtn) {
    viewBtn.title = t.viewJsonTitle;
    viewBtn.setAttribute('aria-label', t.viewJsonTitle);
  }
  const bannerTextEl = document.getElementById('json-banner-text');
  if (bannerTextEl) bannerTextEl.textContent = t.bannerText;
  const bannerOpenEl = document.getElementById('lbl-banner-open');
  if (bannerOpenEl) bannerOpenEl.textContent = t.bannerOpenBtn;

  document.getElementById('lbl-add-cat').textContent = t.addCategory;
  const openAddCatBtn = document.getElementById('open-add-cat-btn');
  if (openAddCatBtn) {
    openAddCatBtn.title = t.addCategory;
    openAddCatBtn.setAttribute('aria-label', t.addCategory);
  }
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
  document.getElementById('lbl-cancel-today').textContent = t.cancelToday;
  document.getElementById('lbl-add-habit').textContent = t.addHabit;

  const completeBtn = document.getElementById('complete-today-btn');
  if (completeBtn) { completeBtn.title = t.completeToday; completeBtn.setAttribute('aria-label', t.completeToday); }
  const cancelBtn = document.getElementById('cancel-today-btn');
  if (cancelBtn) { cancelBtn.title = t.cancelToday; cancelBtn.setAttribute('aria-label', t.cancelToday); }
  const addHabitBtn = document.getElementById('toggle-add-habit-btn');
  if (addHabitBtn) { addHabitBtn.title = t.addHabit; addHabitBtn.setAttribute('aria-label', t.addHabit); }
  const shuffleRecBtn = document.getElementById('shuffle-recommended-btn');
  if (shuffleRecBtn) { shuffleRecBtn.title = t.shuffleRecTitle; shuffleRecBtn.setAttribute('aria-label', t.shuffleRecTitle); }
  const lblShuffleRec = document.getElementById('lbl-shuffle-rec');
  if (lblShuffleRec) lblShuffleRec.textContent = t.shuffleRecTitle;

  document.getElementById('lbl-new-h-name').textContent = t.newHName;
  const lblDesc = document.getElementById('lbl-new-h-desc');
  if (lblDesc) lblDesc.textContent = t.newHDesc;
  const lblModalTitle = document.getElementById('lbl-add-habit-modal-title');
  if (lblModalTitle) lblModalTitle.textContent = t.addHabitModalTitle;
  const lblModalSub = document.getElementById('lbl-add-habit-modal-sub');
  if (lblModalSub) lblModalSub.textContent = t.addHabitModalSub;
  const lblCancelAdd = document.getElementById('lbl-cancel-add-habit');
  if (lblCancelAdd) lblCancelAdd.textContent = t.cancel;
  document.getElementById('lbl-new-h-cat').textContent = t.newHCat;
  document.getElementById('lbl-new-h-target').textContent = t.newHTarget;
  document.getElementById('btn-save-habit').textContent = t.save;

  document.getElementById('modal-json-sub').textContent = t.modalSub;
  document.getElementById('lbl-copy-json').textContent = t.copyJson;
  document.getElementById('lbl-dl-json').textContent = t.dlJson;
  document.getElementById('modal-json-note').textContent = t.modalNote;
  document.getElementById('lbl-import-json').textContent = t.importJson;

  // All Sub-Categories Popup, Context Menu & Delete Confirm Modal texts
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('mobile-kpi-sec-title', t.mobileKpiSectionTitle);
  setTxt('mobile-charts-sec-title', t.mobileChartsSectionTitle);
  setTxt('mobile-cats-sec-title', t.mobileCatsSectionTitle);
  setTxt('mobile-weeks-drawer-title', t.mobileWeeksDrawerTitle);
  setTxt('mobile-weeks-drawer-hint', t.mobileWeeksDrawerHint);
  setTxt('lbl-hide-weeks-drawer', t.mobileHideWeeksDrawer);
  setTxt('lbl-week-popup-done', t.weekPopupDone);

  const weekPopupPrevBtn = document.getElementById('week-popup-prev-btn');
  if (weekPopupPrevBtn) { weekPopupPrevBtn.title = t.weekPopupPrev; weekPopupPrevBtn.setAttribute('aria-label', t.weekPopupPrev); }
  const weekPopupNextBtn = document.getElementById('week-popup-next-btn');
  if (weekPopupNextBtn) { weekPopupNextBtn.title = t.weekPopupNext; weekPopupNextBtn.setAttribute('aria-label', t.weekPopupNext); }
  const drawerChevronBtn = document.getElementById('mobile-weeks-drawer-chevron-btn');
  if (drawerChevronBtn) { drawerChevronBtn.title = t.mobileToggleWeeksDrawer; drawerChevronBtn.setAttribute('aria-label', t.mobileToggleWeeksDrawer); }
  ['mobile-toggle-kpi-btn', 'mobile-toggle-weeks-btn', 'mobile-toggle-charts-btn', 'mobile-toggle-cats-btn', 'mobile-toggle-matrix-btn'].forEach(btnId => {
    const b = document.getElementById(btnId);
    if (b) b.setAttribute('aria-label', t.toggleSectionLabel);
  });

  setTxt('popup-cats-title', t.popupCatsTitle);
  setTxt('popup-cats-sub', t.popupCatsSub);
  setTxt('lbl-popup-add-cat', t.popupAddCat);
  const popupAddBtn = document.getElementById('popup-open-add-subcat-btn');
  if (popupAddBtn) {
    popupAddBtn.title = t.popupAddCat;
    popupAddBtn.setAttribute('aria-label', t.popupAddCat);
  }
  setTxt('lbl-subcat-ar', t.catArLabel);
  setTxt('lbl-subcat-en', t.catEnLabel);
  setTxt('btn-save-subcat', t.save);
  setTxt('lbl-popup-view-all', t.popupViewAll);
  setTxt('popup-cats-hint', t.popupCatsHint);
  setTxt('lbl-ctx-delete-cat', t.ctxDeleteCat);
  setTxt('del-cat-modal-title', t.delCatTitle);
  setTxt('lbl-cancel-del', t.cancel);
  setTxt('lbl-confirm-del', t.confirmDelCat);

  // Category Tasks Popup texts
  setTxt('lbl-cat-tasks-add', t.catTasksAddTitle);
  setTxt('lbl-cat-active-heading', t.catActiveHeading);
  setTxt('lbl-cat-completed-text', t.catCompletedHeading);
  setTxt('cat-tasks-footer-note', t.catTasksFooterNote);
  const catTasksAddBtn = document.getElementById('cat-tasks-add-btn');
  if (catTasksAddBtn) {
    catTasksAddBtn.title = t.catTasksAddTitle;
    catTasksAddBtn.setAttribute('aria-label', t.catTasksAddTitle);
  }
  const catTasksBackBtn = document.getElementById('cat-tasks-back-btn');
  if (catTasksBackBtn) {
    catTasksBackBtn.title = t.catTasksBackTitle;
    catTasksBackBtn.setAttribute('aria-label', t.catTasksBackTitle);
  }
  const closeDrawerBtn = document.getElementById('close-completed-drawer-btn');
  if (closeDrawerBtn) {
    closeDrawerBtn.title = t.hideCompletedDrawer;
    closeDrawerBtn.setAttribute('aria-label', t.hideCompletedDrawer);
  }
  setCompletedDrawerOpen(completedDrawerOpen);

  updateSyncStatusUI();
}

function openCategoryContextMenu(event, catId) {
  event.preventDefault();
  event.stopPropagation();
  const menu = document.getElementById('cat-context-menu');
  if (!menu) return;
  contextMenuCatId = catId;
  menu.classList.remove('hidden');

  const menuWidth = menu.offsetWidth || 180;
  const menuHeight = menu.offsetHeight || 44;
  const x = Math.min(event.clientX, Math.max(8, window.innerWidth - menuWidth - 8));
  const y = Math.min(event.clientY, Math.max(8, window.innerHeight - menuHeight - 8));
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
}

function closeCategoryContextMenu() {
  const menu = document.getElementById('cat-context-menu');
  if (menu) menu.classList.add('hidden');
  contextMenuCatId = null;
}

function openDeleteCategoryModal(catId) {
  const cat = appData.categories.find(c => c.id === catId);
  if (!cat) return;
  pendingDeleteCatId = catId;
  const t = I18N[appData.lang];
  const catName = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
  const taskCount = appData.habits.filter(h => h.categoryId === catId).length;
  const descEl = document.getElementById('del-cat-modal-desc');
  if (descEl) descEl.textContent = t.delCatDesc(catName, taskCount);
  const modal = document.getElementById('delete-cat-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeDeleteCategoryModal() {
  const modal = document.getElementById('delete-cat-modal');
  if (modal) modal.classList.add('hidden');
  pendingDeleteCatId = null;
}

function deleteCategoryCascade(catId) {
  const cat = appData.categories.find(c => c.id === catId);
  if (!cat) return;
  const t = I18N[appData.lang];
  const catName = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);

  const removedHabitIds = appData.habits
    .filter(h => h.categoryId === catId)
    .map(h => h.id);
  const removedSet = new Set(removedHabitIds);
  recordDeletedCategoryId(catId);
  recordDeletedHabitIds(removedHabitIds);

  // Remove category & all tasks belonging to it
  appData.categories = appData.categories.filter(c => c.id !== catId);
  appData.habits = appData.habits.filter(h => h.categoryId !== catId);

  // Remove all monthly tracking records for those tasks across all periods
  Object.keys(appData.monthlyRecords).forEach(periodKey => {
    const monthObj = appData.monthlyRecords[periodKey];
    if (!monthObj || typeof monthObj !== 'object') return;
    removedHabitIds.forEach(hid => { delete monthObj[hid]; });
  });

  // Clean up recommended & activeTaskIds references
  if (appData.recommended) {
    appData.recommended.activeTaskIds = (appData.recommended.activeTaskIds || []).filter(id => !removedSet.has(id));
    appData.recommended.taskIds = (appData.recommended.taskIds || []).filter(id => !removedSet.has(id));
    syncRecommendedForToday({ hydrateFromCache: false });
  }

  // If the deleted category was active, fall back to 'all'
  if (appData.selectedCategory === catId) {
    appData.selectedCategory = 'all';
    matrixCurrentPage = 1;
  }

  saveData();
  renderAll();

  const allModal = document.getElementById('all-categories-modal');
  if (allModal && !allModal.classList.contains('hidden')) {
    renderAllCategoriesPopup();
  }
  if (activeTasksModalCatId === catId) {
    closeCategoryTasksModal();
  }

  showToast(t.toastCatDeleted(catName, removedHabitIds.length), 'warn');
}

function setCompletedDrawerOpen(open) {
  completedDrawerOpen = Boolean(open);
  const drawer = document.getElementById('cat-completed-section');
  const backdrop = document.getElementById('cat-completed-drawer-backdrop');
  const toggleBtn = document.getElementById('toggle-completed-drawer-btn');
  const t = I18N[appData.lang];
  if (drawer) drawer.classList.toggle('drawer-closed', !completedDrawerOpen);
  if (backdrop) backdrop.classList.toggle('hidden', !completedDrawerOpen);
  if (toggleBtn) {
    const label = completedDrawerOpen ? t.hideCompletedDrawer : t.showCompletedDrawer;
    toggleBtn.title = label;
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.classList.toggle('bg-emerald-50', completedDrawerOpen);
    toggleBtn.classList.toggle('border-emerald-300', completedDrawerOpen);
    toggleBtn.classList.toggle('text-emerald-700', completedDrawerOpen);
    toggleBtn.classList.toggle('bg-white', !completedDrawerOpen);
    toggleBtn.classList.toggle('border-slate-200', !completedDrawerOpen);
    toggleBtn.classList.toggle('text-slate-600', !completedDrawerOpen);
  }
}

function openCategoryTasksModal(catId) {
  const cat = appData.categories.find(c => c.id === catId);
  if (!cat) return;
  activeTasksModalCatId = catId;
  editingPopupHabitId = null;
  popupActivePage = 1;
  popupCompletedPage = 1;
  setCompletedDrawerOpen(false);
  renderCategoryTasksPopup();
  const modal = document.getElementById('category-tasks-modal');
  if (modal) modal.classList.remove('hidden');
}

function renderPopupPanelPagination({ wrapperId, infoId, controlsId, totalItems, startIdx, endIdx, currentPage, totalPages, onPageChange, activeClasses }) {
  const wrapper = document.getElementById(wrapperId);
  const infoEl = document.getElementById(infoId);
  const controlsEl = document.getElementById(controlsId);
  if (!wrapper || !infoEl || !controlsEl) return;

  if (totalItems <= POPUP_PAGE_SIZE) {
    wrapper.classList.add('hidden');
    infoEl.textContent = '';
    controlsEl.innerHTML = '';
    return;
  }

  const t = I18N[appData.lang];
  const isRtl = appData.lang === 'ar';
  wrapper.classList.remove('hidden');
  infoEl.textContent = t.pageInfo(startIdx + 1, endIdx, totalItems);
  controlsEl.innerHTML = '';

  const makeNavBtn = (isNext) => {
    const disabled = isNext ? currentPage >= totalPages : currentPage <= 1;
    const label = isNext ? t.nextPage : t.prevPage;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = disabled;
    btn.title = label;
    btn.setAttribute('aria-label', label);
    btn.className = disabled
      ? 'w-7 h-7 inline-flex items-center justify-center rounded-md bg-white/60 border border-slate-200/70 text-slate-300 cursor-not-allowed'
      : 'w-7 h-7 inline-flex items-center justify-center rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition cursor-pointer';
    const pointsRight = isNext ? !isRtl : isRtl;
    btn.innerHTML = pointsRight
      ? '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>'
      : '<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>';
    if (!disabled) {
      btn.addEventListener('click', () => onPageChange(currentPage + (isNext ? 1 : -1)));
    }
    return btn;
  };

  controlsEl.appendChild(makeNavBtn(false));

  const pages = [];
  if (totalPages <= 5) {
    for (let p = 1; p <= totalPages; p++) pages.push(p);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    const startP = Math.max(2, currentPage - 1);
    const endP = Math.min(totalPages - 1, currentPage + 1);
    for (let p = startP; p <= endP; p++) pages.push(p);
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  pages.forEach(p => {
    if (p === '...') {
      const dots = document.createElement('span');
      dots.className = 'px-1 text-[11px] font-medium text-slate-400 select-none';
      dots.textContent = '…';
      controlsEl.appendChild(dots);
      return;
    }
    const isActive = p === currentPage;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = String(p);
    btn.className = isActive
      ? `min-w-[28px] h-7 px-1.5 rounded-md border text-[11px] font-semibold tabular-nums cursor-default ${activeClasses}`
      : 'min-w-[28px] h-7 px-1.5 rounded-md bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-medium tabular-nums transition cursor-pointer';
    if (!isActive) btn.addEventListener('click', () => onPageChange(p));
    controlsEl.appendChild(btn);
  });

  controlsEl.appendChild(makeNavBtn(true));
}

function closeCategoryTasksModal() {
  setCompletedDrawerOpen(false);
  const modal = document.getElementById('category-tasks-modal');
  if (modal) modal.classList.add('hidden');
  activeTasksModalCatId = null;
  editingPopupHabitId = null;
}

function renderCategoryTasksPopup() {
  if (!activeTasksModalCatId) return;
  const cat = appData.categories.find(c => c.id === activeTasksModalCatId);
  if (!cat) {
    closeCategoryTasksModal();
    return;
  }

  const t = I18N[appData.lang];
  const catLabel = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
  const catTasks = appData.habits.filter(h => h.categoryId === cat.id);
  const activeTasks = catTasks.filter(h => !h.completed);
  const completedTasks = catTasks.filter(h => h.completed);

  const titleEl = document.getElementById('cat-tasks-title');
  const subEl = document.getElementById('cat-tasks-sub');
  const backBtn = document.getElementById('cat-tasks-back-btn');
  const activeCountEl = document.getElementById('cat-active-count');
  const completedCountEl = document.getElementById('cat-completed-count');
  const activeList = document.getElementById('cat-active-tasks-list');
  const completedList = document.getElementById('cat-completed-tasks-list');
  if (!titleEl || !subEl || !activeList || !completedList) return;

  titleEl.textContent = catLabel;
  subEl.textContent = t.catTasksSub(activeTasks.length, completedTasks.length);
  if (backBtn) backBtn.classList.toggle('hidden', isBasicCategory(cat));
  if (activeCountEl) activeCountEl.textContent = String(activeTasks.length);
  if (completedCountEl) completedCountEl.textContent = String(completedTasks.length);
  const headerCompletedCountEl = document.getElementById('header-completed-count');
  if (headerCompletedCountEl) headerCompletedCountEl.textContent = String(completedTasks.length);

  const renderTaskRow = (habit, isCompleted) => {
    const row = document.createElement('div');
    const isEditing = editingPopupHabitId === habit.id;

    if (isEditing) {
      row.className = 'p-3 rounded-lg bg-indigo-50/60 border border-indigo-300';
      const form = document.createElement('form');
      form.className = 'grid grid-cols-1 sm:grid-cols-12 gap-2 items-center';
      form.innerHTML = `
        <input type="text" data-edit-popup-name required value="${escapeHtml(getHabitDisplayName(habit))}" class="sm:col-span-7 px-2.5 py-1.5 rounded-md bg-white border border-indigo-400 text-xs font-semibold text-slate-900 focus:outline-none" />
        <input type="number" data-edit-popup-target min="1" max="31" value="${habit.target || 20}" class="sm:col-span-2 px-2 py-1.5 rounded-md bg-white border border-indigo-400 text-xs font-semibold tabular-nums text-center text-slate-900 focus:outline-none" />
        <div class="sm:col-span-3 flex items-center justify-end gap-1.5">
          <button type="submit" class="px-2.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition cursor-pointer">${escapeHtml(t.save)}</button>
          <button type="button" data-cancel-popup-edit class="px-2 py-1.5 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium transition cursor-pointer">✕</button>
        </div>
      `;
      form.addEventListener('submit', e => {
        e.preventDefault();
        const newName = form.querySelector('[data-edit-popup-name]').value.trim();
        const newTarget = Math.min(31, Math.max(1, parseInt(form.querySelector('[data-edit-popup-target]').value, 10) || 20));
        if (!newName) return;
        if (appData.lang === 'ar') habit.nameAr = newName;
        else habit.nameEn = newName;
        habit.target = newTarget;
        editingPopupHabitId = null;
        saveData();
        renderAll();
        renderCategoryTasksPopup();
        showToast(t.toastTaskUpdated(newName), 'dark');
      });
      form.querySelector('[data-cancel-popup-edit]').addEventListener('click', () => {
        editingPopupHabitId = null;
        renderCategoryTasksPopup();
      });
      row.appendChild(form);
      return row;
    }

    const displayName = getHabitDisplayName(habit);
    const displayDesc = getHabitDisplayDescription(habit);
    row.className = isCompleted
      ? 'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-emerald-50/40 border border-emerald-200/70 transition'
      : 'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-slate-300 transition';

    const descHtml = displayDesc
      ? `<div class="text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(displayDesc)}</div>`
      : '';

    const completeOrRestoreBtn = isCompleted
      ? `<button type="button" data-popup-toggle-complete title="${escapeHtml(t.restoreTaskTitle)}" aria-label="${escapeHtml(t.restoreTaskTitle)}" class="w-7 h-7 inline-flex items-center justify-center rounded-md bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-indigo-600 transition cursor-pointer">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        </button>`
      : `<button type="button" data-popup-toggle-complete title="${escapeHtml(t.completeTaskTitle)}" aria-label="${escapeHtml(t.completeTaskTitle)}" class="w-7 h-7 inline-flex items-center justify-center rounded-md bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-emerald-600 transition cursor-pointer">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>`;

    row.innerHTML = `
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold truncate ${isCompleted ? 'line-through text-slate-500' : 'text-slate-900'}">${escapeHtml(displayName)}</span>
          <span class="shrink-0 text-[10px] font-semibold tabular-nums px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">${habit.target || 30}d</span>
        </div>
        ${descHtml}
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-popup-edit title="${escapeHtml(t.editTaskTitle)}" aria-label="${escapeHtml(t.editTaskTitle)}" class="w-7 h-7 inline-flex items-center justify-center rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition cursor-pointer">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        ${completeOrRestoreBtn}
        <button type="button" data-popup-delete title="${escapeHtml(t.deleteTaskTitle)}" aria-label="${escapeHtml(t.deleteTaskTitle)}" class="w-7 h-7 inline-flex items-center justify-center rounded-md bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600 transition cursor-pointer">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    `;

    row.querySelector('[data-popup-edit]').addEventListener('click', () => {
      editingPopupHabitId = habit.id;
      renderCategoryTasksPopup();
    });
    row.querySelector('[data-popup-toggle-complete]').addEventListener('click', () => {
      toggleHabitCompleted(habit.id);
    });
    row.querySelector('[data-popup-delete]').addEventListener('click', () => {
      deleteHabitById(habit.id);
    });

    return row;
  };

  activeList.innerHTML = '';
  if (activeTasks.length === 0) {
    renderPopupPanelPagination({
      wrapperId: 'cat-active-pagination',
      infoId: 'cat-active-page-info',
      controlsId: 'cat-active-page-controls',
      totalItems: 0, startIdx: 0, endIdx: 0, currentPage: 1, totalPages: 1,
      onPageChange: () => {},
      activeClasses: 'bg-indigo-600 text-white border-indigo-600'
    });
    activeList.innerHTML = `<p class="text-xs text-slate-400 py-3 text-center">${escapeHtml(t.catEmptyActive)}</p>`;
  } else {
    const activeTotalPages = Math.max(1, Math.ceil(activeTasks.length / POPUP_PAGE_SIZE));
    if (popupActivePage > activeTotalPages) popupActivePage = activeTotalPages;
    if (popupActivePage < 1) popupActivePage = 1;
    const activeStart = activeTasks.length > POPUP_PAGE_SIZE ? (popupActivePage - 1) * POPUP_PAGE_SIZE : 0;
    const activeEnd = activeTasks.length > POPUP_PAGE_SIZE ? Math.min(activeStart + POPUP_PAGE_SIZE, activeTasks.length) : activeTasks.length;
    activeTasks.slice(activeStart, activeEnd).forEach(h => activeList.appendChild(renderTaskRow(h, false)));
    renderPopupPanelPagination({
      wrapperId: 'cat-active-pagination',
      infoId: 'cat-active-page-info',
      controlsId: 'cat-active-page-controls',
      totalItems: activeTasks.length,
      startIdx: activeStart,
      endIdx: activeEnd,
      currentPage: popupActivePage,
      totalPages: activeTotalPages,
      onPageChange: (p) => { popupActivePage = p; renderCategoryTasksPopup(); },
      activeClasses: 'bg-indigo-600 text-white border-indigo-600'
    });
  }

  completedList.innerHTML = '';
  if (completedTasks.length === 0) {
    renderPopupPanelPagination({
      wrapperId: 'cat-completed-pagination',
      infoId: 'cat-completed-page-info',
      controlsId: 'cat-completed-page-controls',
      totalItems: 0, startIdx: 0, endIdx: 0, currentPage: 1, totalPages: 1,
      onPageChange: () => {},
      activeClasses: 'bg-emerald-600 text-white border-emerald-600'
    });
    completedList.innerHTML = `<p class="text-xs text-slate-400 py-2 text-center">${escapeHtml(t.catEmptyCompleted)}</p>`;
  } else {
    const completedTotalPages = Math.max(1, Math.ceil(completedTasks.length / POPUP_PAGE_SIZE));
    if (popupCompletedPage > completedTotalPages) popupCompletedPage = completedTotalPages;
    if (popupCompletedPage < 1) popupCompletedPage = 1;
    const completedStart = completedTasks.length > POPUP_PAGE_SIZE ? (popupCompletedPage - 1) * POPUP_PAGE_SIZE : 0;
    const completedEnd = completedTasks.length > POPUP_PAGE_SIZE ? Math.min(completedStart + POPUP_PAGE_SIZE, completedTasks.length) : completedTasks.length;
    completedTasks.slice(completedStart, completedEnd).forEach(h => completedList.appendChild(renderTaskRow(h, true)));
    renderPopupPanelPagination({
      wrapperId: 'cat-completed-pagination',
      infoId: 'cat-completed-page-info',
      controlsId: 'cat-completed-page-controls',
      totalItems: completedTasks.length,
      startIdx: completedStart,
      endIdx: completedEnd,
      currentPage: popupCompletedPage,
      totalPages: completedTotalPages,
      onPageChange: (p) => { popupCompletedPage = p; renderCategoryTasksPopup(); },
      activeClasses: 'bg-emerald-600 text-white border-emerald-600'
    });
  }
}

function openAllCategoriesModal() {
  renderAllCategoriesPopup();
  const modal = document.getElementById('all-categories-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeAllCategoriesModal() {
  const modal = document.getElementById('all-categories-modal');
  if (modal) modal.classList.add('hidden');
  const drawer = document.getElementById('popup-add-subcat-drawer');
  if (drawer) drawer.classList.add('hidden');
}

function renderAllCategoriesPopup() {
  const t = I18N[appData.lang];
  const grid = document.getElementById('popup-subcats-grid');
  const selectAllBtn = document.getElementById('popup-select-all-btn');
  const allCountEl = document.getElementById('popup-all-count');
  if (!grid || !selectAllBtn || !allCountEl) return;

  const allEligibleCount = getAllEligibleHabits().length;
  allCountEl.textContent = String(allEligibleCount);

  const isAllSelected = appData.selectedCategory === 'all';
  selectAllBtn.className = isAllSelected
    ? 'w-full flex items-center justify-between px-4 py-3 rounded-lg border bg-indigo-600 text-white border-indigo-600 text-xs font-semibold shadow-card transition cursor-pointer'
    : 'w-full flex items-center justify-between px-4 py-3 rounded-lg border bg-slate-50/80 hover:bg-indigo-50/60 text-slate-800 border-slate-200 hover:border-indigo-300 text-xs font-semibold transition cursor-pointer';
  allCountEl.className = isAllSelected
    ? 'px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-white/20 text-white'
    : 'px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-white border border-slate-200 text-slate-600';

  grid.innerHTML = '';
  const subCats = getSubCategories();
  if (subCats.length === 0) {
    grid.innerHTML = `<p class="sm:col-span-2 text-xs text-slate-500 text-center py-6">${escapeHtml(t.popupEmptySubcats)}</p>`;
    return;
  }

  subCats.forEach((cat, idx) => {
    const count = appData.habits.filter(h => !h.completed && h.categoryId === cat.id).length;
    const label = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
    const isActive = appData.selectedCategory === cat.id;
    const badgeCls = getCategoryBadgeClass(cat.id, idx);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.catId = cat.id;
    btn.className = isActive
      ? 'flex items-center justify-between gap-2 px-3.5 py-3 rounded-lg border bg-indigo-50/80 border-indigo-500 ring-1 ring-indigo-500/20 text-indigo-900 text-xs font-semibold transition cursor-pointer text-start'
      : 'flex items-center justify-between gap-2 px-3.5 py-3 rounded-lg border bg-white hover:bg-slate-50 border-slate-200/90 hover:border-slate-300 text-slate-800 text-xs font-medium transition cursor-pointer text-start';
    btn.innerHTML = `
      <span class="truncate">${escapeHtml(label)}</span>
      <span class="shrink-0 px-2 py-0.5 rounded-md border text-[11px] font-semibold tabular-nums ${badgeCls}">${count}</span>
    `;
    btn.addEventListener('click', () => {
      appData.selectedCategory = cat.id;
      matrixCurrentPage = 1;
      saveData();
      closeAllCategoriesModal();
      renderAll();
      openCategoryTasksModal(cat.id);
    });
    btn.addEventListener('contextmenu', e => openCategoryContextMenu(e, cat.id));
    grid.appendChild(btn);
  });
}

// Render Basic Category Pills + Active Sub-Category Chip + Grouped Task Category Select
function renderCategories() {
  const t = I18N[appData.lang];
  const container = document.getElementById('category-pills-container');
  const catSelect = document.getElementById('new-habit-category');
  container.innerHTML = '';
  catSelect.innerHTML = '';

  const subCats = getSubCategories();
  const basicCats = getBasicCategories();
  const activeSubCat = subCats.find(c => c.id === appData.selectedCategory) || null;

  // 1. "All" Basic Pill (opens centered popup of all sub-categories)
  const allEligibleCount = getAllEligibleHabits().length;
  const allLabel = appData.lang === 'ar'
    ? (appData.allCategoryMeta?.nameAr || t.allCategories)
    : (appData.allCategoryMeta?.nameEn || t.allCategories);
  const allActive = appData.selectedCategory === 'all' || Boolean(activeSubCat);
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.id = 'cat-pill-all';
  allBtn.className = allActive
    ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-600 text-xs font-medium shadow-card tabular-nums transition cursor-pointer'
    : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-slate-700 border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 text-xs font-medium tabular-nums transition cursor-pointer';
  allBtn.innerHTML = `
    <span>${escapeHtml(allLabel)} (${allEligibleCount})</span>
    <svg class="w-3.5 h-3.5 opacity-80 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  `;
  allBtn.addEventListener('click', () => {
    openAllCategoriesModal();
  });
  container.appendChild(allBtn);

  // Active Sub-Category indicator chip beside "All" (when a sub-category is filtered)
  if (activeSubCat) {
    const subCount = appData.habits.filter(h => !h.completed && h.categoryId === activeSubCat.id).length;
    const subLabel = appData.lang === 'ar' ? (activeSubCat.nameAr || activeSubCat.nameEn) : (activeSubCat.nameEn || activeSubCat.nameAr);
    const chipWrap = document.createElement('div');
    chipWrap.className = 'inline-flex items-center gap-1 ps-2.5 pe-1.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium tabular-nums';
    chipWrap.innerHTML = `
      <span class="cursor-pointer hover:underline">${escapeHtml(subLabel)} (${subCount})</span>
      <button type="button" class="w-5 h-5 inline-flex items-center justify-center rounded hover:bg-indigo-100 text-indigo-500 hover:text-indigo-800 transition cursor-pointer" title="${escapeHtml(t.popupViewAll)}" aria-label="${escapeHtml(t.popupViewAll)}">✕</button>
    `;
    chipWrap.querySelector('span').addEventListener('click', () => openCategoryTasksModal(activeSubCat.id));
    chipWrap.querySelector('button').addEventListener('click', () => {
      appData.selectedCategory = 'all';
      matrixCurrentPage = 1;
      saveData();
      renderAll();
    });
    chipWrap.addEventListener('contextmenu', e => openCategoryContextMenu(e, activeSubCat.id));
    container.appendChild(chipWrap);
  }

  // 2. "Recommended" Basic Pill
  const recCount = getRecommendedHabits().length;
  const recActive = appData.selectedCategory === 'recommended';
  const recBtn = document.createElement('button');
  recBtn.type = 'button';
  recBtn.id = 'cat-pill-recommended';
  recBtn.className = recActive
    ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-600 text-xs font-medium shadow-card tabular-nums transition cursor-pointer'
    : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50/70 hover:bg-indigo-50 text-indigo-700 border border-indigo-200/90 text-xs font-medium tabular-nums transition cursor-pointer';
  recBtn.innerHTML = `
    <svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
    <span>${escapeHtml(t.recommendedCategory)} (${recCount})</span>
  `;
  recBtn.addEventListener('click', () => {
    appData.selectedCategory = 'recommended';
    matrixCurrentPage = 1;
    syncRecommendedForToday();
    saveData();
    renderAll();
  });
  container.appendChild(recBtn);

  // 3. Other Basic Categories (e.g. Daily Routine & Worship, Platforms + user-added Basic categories)
  basicCats.forEach(cat => {
    const count = appData.habits.filter(h => !h.completed && h.categoryId === cat.id).length;
    const label = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
    const isActive = appData.selectedCategory === cat.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.catId = cat.id;
    btn.className = isActive
      ? 'px-3 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-600 text-xs font-medium shadow-card tabular-nums transition cursor-pointer'
      : 'px-3 py-1.5 rounded-lg bg-white text-slate-700 border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 text-xs font-medium tabular-nums transition cursor-pointer';
    btn.textContent = `${label} (${count})`;
    btn.addEventListener('click', () => {
      appData.selectedCategory = cat.id;
      matrixCurrentPage = 1;
      saveData();
      renderAll();
      openCategoryTasksModal(cat.id);
    });
    btn.addEventListener('contextmenu', e => openCategoryContextMenu(e, cat.id));
    container.appendChild(btn);
  });

  // Populate Add Habit Category Dropdown (grouped by Sub-Categories & Basic Categories)
  if (appData.categories.length === 0) {
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = t.generalCategory;
    catSelect.appendChild(defaultOpt);
  } else {
    if (subCats.length > 0) {
      const subGroup = document.createElement('optgroup');
      subGroup.label = t.optgroupSub;
      subCats.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.id;
        opt.textContent = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
        subGroup.appendChild(opt);
      });
      catSelect.appendChild(subGroup);
    }
    if (basicCats.length > 0) {
      const basicGroup = document.createElement('optgroup');
      basicGroup.label = t.optgroupBasic;
      basicCats.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.id;
        opt.textContent = appData.lang === 'ar' ? (cat.nameAr || cat.nameEn) : (cat.nameEn || cat.nameAr);
        basicGroup.appendChild(opt);
      });
      catSelect.appendChild(basicGroup);
    }
    // Pre-select the active category if user is currently filtered to a specific category
    if (appData.categories.some(c => c.id === appData.selectedCategory)) {
      catSelect.value = appData.selectedCategory;
    }
  }

  // Sync mobile-only active category preview badge on collapsed Categories header
  const mobileCatBadge = document.getElementById('mobile-active-cat-badge');
  if (mobileCatBadge) {
    if (appData.selectedCategory === 'recommended') {
      mobileCatBadge.textContent = `${t.recommendedCategory} (${recCount})`;
    } else if (appData.selectedCategory === 'all') {
      mobileCatBadge.textContent = `${allLabel} (${allEligibleCount})`;
    } else {
      const selCat = appData.categories.find(c => c.id === appData.selectedCategory);
      const selName = selCat ? (appData.lang === 'ar' ? (selCat.nameAr || selCat.nameEn) : (selCat.nameEn || selCat.nameAr)) : allLabel;
      const selCount = selCat ? appData.habits.filter(h => !h.completed && h.categoryId === selCat.id).length : allEligibleCount;
      mobileCatBadge.textContent = `${selName} (${selCount})`;
    }
  }
}

// Render KPI Strip (Row 3)
function renderKPIs(m) {
  const t = I18N[appData.lang];
  const sign = m.momDiff > 0 ? '+' : '';
  document.getElementById('kpi1-mom-badge').textContent = `${sign}${m.momDiff}% MoM`;
  document.getElementById('kpi1-val').textContent = `${m.adherenceRate}%`;
  document.getElementById('kpi1-bar').style.width = `${m.adherenceRate}%`;

  const mobileKpiPill = document.getElementById('mobile-kpi-summary-pill');
  if (mobileKpiPill) mobileKpiPill.textContent = `${m.adherenceRate}%`;

  document.getElementById('kpi2-val').textContent = m.totalCompleted;
  document.getElementById('kpi2-sub').textContent = t.kpi2Sub(m.totalCompleted, m.totalTarget);

  document.getElementById('kpi3-val').textContent = m.totalIncomplete;
  const remPct = m.totalTarget > 0 ? Math.max(0, 100 - m.adherenceRate) : 0;
  document.getElementById('kpi3-sub').textContent = t.kpi3Sub(remPct);

  document.getElementById('kpi4-val').textContent = m.activeHabitsCount ?? m.totalHabitsCount;
  document.getElementById('kpi4-streak').textContent = `${m.maxStreakOverall} 🔥`;
}

// Render 5 Weekly Cards Side-by-Side (Active Week First)
function renderWeeklyCards(m) {
  const t = I18N[appData.lang];
  document.getElementById('sec-weeks-sub').textContent = t.weeksSub(m.weeklyStats.length);
  const grid = document.getElementById('weeks-cards-grid');
  grid.innerHTML = '';

  const activeDay = getActiveDayForSelectedMonth(m.daysCount);
  const { orderedWeeks, activeWeekIndex } = getOrderedWeeksActiveFirst(m.weeklyStats, activeDay);

  orderedWeeks.forEach(w => {
    const isHighlighted = w.index === activeWeekIndex;
    const card = document.createElement('div');
    card.className = isHighlighted
      ? 'rounded-lg p-3.5 border bg-indigo-50/40 border-indigo-300 ring-1 ring-indigo-500/15 flex flex-col justify-between transition-all'
      : 'rounded-lg p-3.5 border bg-slate-50/70 border-slate-200/80 hover:bg-white flex flex-col justify-between transition-all';
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold ${isHighlighted ? 'text-indigo-700' : 'text-slate-700'}">${w.title}</span>
        <span class="text-[11px] font-medium tabular-nums ${isHighlighted ? 'text-indigo-500' : 'text-slate-400'}">${t.daysRange(w.start, w.end)}</span>
      </div>
      <div class="my-2.5 flex items-baseline justify-between gap-2">
        <span class="text-xl font-semibold tracking-tight tabular-nums ${isHighlighted ? 'text-indigo-700' : 'text-slate-900'}">${w.pct}%</span>
        <span class="text-[11px] font-medium tabular-nums text-slate-500">${w.completed} / ${w.possible}</span>
      </div>
      <div class="w-full h-1.5 rounded-full overflow-hidden ${isHighlighted ? 'bg-indigo-100' : 'bg-slate-200/80'}">
        <div style="width:${w.pct}%" class="h-full rounded-full bg-indigo-600 transition-all duration-300"></div>
      </div>
    `;
    card.addEventListener('click', () => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        openWeekPopupModal(w.index);
      }
    });
    grid.appendChild(card);
  });
}

// Render All 5 Charts (Executive SaaS Indigo + Slate Presets)
function renderCharts(m) {
  const t = I18N[appData.lang];
  Chart.defaults.font.family = appData.lang === 'ar' ? "'Cairo', 'Inter', sans-serif" : "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  Chart.defaults.color = '#64748B';

  // Chart 1: Monthly Progress Donut (cutout 76%, #4F46E5 / #E2E8F0)
  document.getElementById('chart1-badge').textContent = `${m.adherenceRate}%`;
  const centerPctEl = document.getElementById('donut-center-pct');
  if (centerPctEl) centerPctEl.textContent = `${m.adherenceRate}%`;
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
        backgroundColor: hasDonutData ? ['#4F46E5', '#E2E8F0'] : ['#E2E8F0'],
        borderColor: '#FFFFFF',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '76%',
      plugins: {
        tooltip: { enabled: hasDonutData },
        legend: { display: false }
      }
    }
  });

  // Chart 2: Weekly Monthly Progress (Stacked Vertical Bar, #4F46E5 & #E2E8F0)
  const c2Ctx = document.getElementById('monthlyWeeksBarChart').getContext('2d');
  if (weeksBarChart) weeksBarChart.destroy();
  weeksBarChart = new Chart(c2Ctx, {
    type: 'bar',
    data: {
      labels: m.weeklyStats.map(w => w.title),
      datasets: [
        { label: t.completed, data: m.weeklyStats.map(w => w.completed), backgroundColor: '#4F46E5', borderRadius: 4, barPercentage: 0.42 },
        { label: t.incomplete, data: m.weeklyStats.map(w => w.incomplete), backgroundColor: '#E2E8F0', borderRadius: 4, barPercentage: 0.42 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { color: '#64748B', font: { size: 11, weight: '500' } } },
        y: { stacked: true, beginAtZero: true, grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { color: '#94A3B8', precision: 0, font: { size: 11 } } }
      }
    }
  });

  // Chart 3: Daily Progress Smooth Area Line Chart (#4F46E5)
  let bestDay = { day: 1, pct: -1 };
  m.dailyStats.forEach(d => { if (d.pct > bestDay.pct) bestDay = d; });
  document.getElementById('best-day-badge').textContent = t.bestDay(bestDay.day, bestDay.pct);

  const c3Ctx = document.getElementById('dailyProgressChart').getContext('2d');
  if (dailyLineChart) dailyLineChart.destroy();
  dailyLineChart = new Chart(c3Ctx, {
    type: 'line',
    data: {
      labels: m.dailyStats.map(d => `${d.day}`),
      datasets: [
        {
          label: '%',
          data: m.dailyStats.map(d => d.pct),
          borderColor: '#4F46E5',
          backgroundColor: 'rgba(79, 70, 229, 0.08)',
          borderWidth: 2,
          fill: true,
          tension: 0.25,
          pointRadius: 3.5,
          pointHoverRadius: 5,
          pointBackgroundColor: '#4F46E5',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#94A3B8', font: { size: 10 } } },
        y: { min: 0, max: 100, grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { color: '#94A3B8', callback: v => `${v}%`, font: { size: 11 } } }
      }
    }
  });

  // Chart 4: Day-of-Week Insights (Sun-Sat, Vertical % Bar #4F46E5)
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
        backgroundColor: '#4F46E5',
        borderRadius: 5,
        barPercentage: 0.45
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#64748B', font: { size: 11, weight: '500' } } },
        y: { min: 0, max: 100, grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { color: '#94A3B8', callback: v => `${v}%`, font: { size: 11 } } }
      }
    }
  });

  // Chart 5: Habit Breakdown Horizontal Stacked Bar (#4F46E5 vs #E2E8F0)
  const stackedWrap = document.getElementById('habits-stacked-chart-wrap');
  if (stackedWrap) {
    const computedHeight = Math.max(288, m.topHabits.length * 28);
    stackedWrap.style.height = `${computedHeight}px`;
  }
  const c5Ctx = document.getElementById('habitsStackedChart').getContext('2d');
  if (habitsStackedChart) habitsStackedChart.destroy();
  habitsStackedChart = new Chart(c5Ctx, {
    type: 'bar',
    data: {
      labels: m.topHabits.map(h => h.displayName.length > 26 ? `${h.displayName.slice(0, 25)}…` : h.displayName),
      datasets: [
        { label: t.completed, data: m.topHabits.map(h => h.completed), backgroundColor: '#4F46E5', borderRadius: 3, barPercentage: 0.62 },
        { label: t.incomplete, data: m.topHabits.map(h => h.incomplete), backgroundColor: '#E2E8F0', borderRadius: 3, barPercentage: 0.62 }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: items => {
              const idx = items && items[0] ? items[0].dataIndex : -1;
              return idx >= 0 && m.topHabits[idx] ? m.topHabits[idx].displayName : '';
            }
          }
        }
      },
      scales: {
        x: { stacked: true, grid: { color: '#F1F5F9' }, border: { display: false }, ticks: { color: '#94A3B8', precision: 0, font: { size: 11 } } },
        y: { stacked: true, grid: { display: false }, ticks: { autoSkip: false, color: '#334155', font: { size: 11, weight: '500' } } }
      }
    }
  });
}

// Render Most Applied Habits Leaderboard (Card 5)
function renderTopHabits(m) {
  const t = I18N[appData.lang];
  const list = document.getElementById('top-habits-list');
  list.innerHTML = '';

  if (m.topHabits.length === 0) {
    list.innerHTML = `<p class="text-xs text-slate-500 py-8 text-center font-medium">${t.emptyHabits}</p>`;
    return;
  }

  m.topHabits.forEach((h, idx) => {
    const isTop3 = idx < 3;
    const row = document.createElement('div');
    row.className = 'px-3.5 py-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:border-slate-300 transition';
    row.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-6 h-6 rounded-md inline-flex items-center justify-center text-[11px] font-semibold tabular-nums shrink-0 ${isTop3 ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/80' : 'bg-white text-slate-500 border border-slate-200/80'}">#${idx + 1}</span>
          <span class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(h.displayName)}</span>
        </div>
        <div class="flex items-center gap-2 shrink-0 tabular-nums">
          <span class="text-[11px] font-medium text-slate-500">${h.completed}/${h.target}</span>
          <span class="text-[11px] font-medium text-amber-600">${h.streak}🔥</span>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">${h.pct}%</span>
        </div>
      </div>
      <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
        <div class="h-full bg-indigo-600 rounded-full transition-all duration-300" style="width:${h.pct}%"></div>
      </div>
    `;
    list.appendChild(row);
  });
}

// Render Matrix Pagination Bar (only when filtered tasks > MATRIX_PAGE_SIZE)
function renderMatrixPagination(totalItems, startIdx, endIdx, totalPages) {
  const wrapper = document.getElementById('matrix-pagination');
  const infoEl = document.getElementById('matrix-page-info');
  const controlsEl = document.getElementById('matrix-page-controls');
  if (!wrapper || !infoEl || !controlsEl) return;

  if (totalItems <= MATRIX_PAGE_SIZE) {
    wrapper.classList.add('hidden');
    infoEl.textContent = '';
    controlsEl.innerHTML = '';
    return;
  }

  const t = I18N[appData.lang];
  const isRtl = appData.lang === 'ar';
  wrapper.classList.remove('hidden');
  infoEl.textContent = t.pageInfo(startIdx + 1, endIdx, totalItems);
  controlsEl.innerHTML = '';

  const goToPage = (page) => {
    const target = Math.min(totalPages, Math.max(1, page));
    if (target === matrixCurrentPage) return;
    matrixCurrentPage = target;
    renderMatrixTable(computeMetrics({ scope: 'filtered' }));
  };

  const makeNavBtn = (isNext) => {
    const disabled = isNext ? matrixCurrentPage >= totalPages : matrixCurrentPage <= 1;
    const label = isNext ? t.nextPage : t.prevPage;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = disabled;
    btn.title = label;
    btn.setAttribute('aria-label', label);
    btn.className = disabled
      ? 'w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-50 border border-slate-200/80 text-slate-300 cursor-not-allowed'
      : 'w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 transition cursor-pointer';
    // Flip chevron direction in RTL so Previous points right and Next points left
    const pointsRight = isNext ? !isRtl : isRtl;
    btn.innerHTML = pointsRight
      ? '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>'
      : '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>';
    if (!disabled) {
      btn.addEventListener('click', () => goToPage(matrixCurrentPage + (isNext ? 1 : -1)));
    }
    return btn;
  };

  controlsEl.appendChild(makeNavBtn(false));

  // Build page list with smart ellipsis for large page counts
  const pages = [];
  if (totalPages <= 7) {
    for (let p = 1; p <= totalPages; p++) pages.push(p);
  } else {
    pages.push(1);
    if (matrixCurrentPage > 3) pages.push('...');
    const startP = Math.max(2, matrixCurrentPage - 1);
    const endP = Math.min(totalPages - 1, matrixCurrentPage + 1);
    for (let p = startP; p <= endP; p++) pages.push(p);
    if (matrixCurrentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  pages.forEach(p => {
    if (p === '...') {
      const dots = document.createElement('span');
      dots.className = 'px-1.5 text-xs font-medium text-slate-400 select-none';
      dots.textContent = '…';
      controlsEl.appendChild(dots);
      return;
    }
    const isActive = p === matrixCurrentPage;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = String(p);
    btn.className = isActive
      ? 'min-w-[32px] h-8 px-2 rounded-lg bg-indigo-600 text-white border border-indigo-600 text-xs font-semibold tabular-nums shadow-card cursor-default'
      : 'min-w-[32px] h-8 px-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium tabular-nums transition cursor-pointer';
    if (!isActive) btn.addEventListener('click', () => goToPage(p));
    controlsEl.appendChild(btn);
  });

  controlsEl.appendChild(makeNavBtn(true));
}

// Mobile-Only Helper: Smoothly scroll the Matrix Table horizontally to a specific week column (LTR & RTL aware)
let mobileSelectedWeekIndex = null;
let activeWeekPopupIndex = null;

function setMobileWeeksDrawerOpen(isOpen) {
  const drawer = document.getElementById('mobile-weeks-drawer');
  const toggleBtn = document.getElementById('mobile-weeks-drawer-toggle');
  const chevronBtn = document.getElementById('mobile-weeks-drawer-chevron-btn');
  const chevron = document.getElementById('mobile-weeks-drawer-chevron');
  if (!drawer) return;

  drawer.classList.toggle('drawer-open', isOpen);
  drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (chevronBtn) chevronBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (chevron) chevron.classList.toggle('mobile-chevron-open', isOpen);
}

function openWeekPopupModal(weekIndex) {
  activeWeekPopupIndex = Number(weekIndex);
  mobileSelectedWeekIndex = Number(weekIndex);
  const modal = document.getElementById('mobile-week-popup-modal');
  if (!modal) return;
  const m = computeMetrics({ scope: 'filtered' });
  renderWeekPopupModal(m);
  modal.classList.remove('hidden');
  scrollMatrixToWeek(activeWeekPopupIndex);
}

function closeWeekPopupModal() {
  activeWeekPopupIndex = null;
  const modal = document.getElementById('mobile-week-popup-modal');
  if (modal) modal.classList.add('hidden');
}

function stepWeekPopup(direction) {
  const m = computeMetrics({ scope: 'filtered' });
  const activeDay = getActiveDayForSelectedMonth(m.daysCount);
  const { orderedWeeks } = getOrderedWeeksActiveFirst(m.weeklyStats, activeDay);
  if (!orderedWeeks.length) return;
  const curPos = orderedWeeks.findIndex(w => w.index === activeWeekPopupIndex);
  const basePos = curPos >= 0 ? curPos : 0;
  const nextPos = (basePos + direction + orderedWeeks.length) % orderedWeeks.length;
  openWeekPopupModal(orderedWeeks[nextPos].index);
}

function renderWeekPopupModal(m) {
  const modal = document.getElementById('mobile-week-popup-modal');
  if (!modal || activeWeekPopupIndex === null) return;

  const t = I18N[appData.lang];
  const todayDate = getActiveDayForSelectedMonth(m.daysCount);
  const weekStat = (m.weeklyStats || []).find(w => w.index === activeWeekPopupIndex) || m.weeklyStats[0];
  if (!weekStat) return;

  activeWeekPopupIndex = weekStat.index;
  const titleEl = document.getElementById('week-popup-title');
  const pctEl = document.getElementById('week-popup-pct');
  const subEl = document.getElementById('week-popup-sub');
  const footerEl = document.getElementById('week-popup-footer-summary');
  const listEl = document.getElementById('week-popup-tasks-list');
  const bodyEl = document.getElementById('week-popup-body');
  const prevScrollTop = bodyEl ? bodyEl.scrollTop : 0;

  if (titleEl) titleEl.textContent = weekStat.title;
  if (pctEl) pctEl.textContent = `${weekStat.pct}%`;
  if (subEl) subEl.textContent = t.daysRange(weekStat.start, weekStat.end);
  if (footerEl) footerEl.textContent = t.weekPopupSummary(weekStat.completed, weekStat.possible);

  const activePill = document.getElementById('mobile-active-week-pill');
  if (activePill) activePill.textContent = `${weekStat.title} (${weekStat.start}–${weekStat.end})`;

  // Render All Weeks Tabs Strip inside the Popup (Active Week First)
  const tabsEl = document.getElementById('week-popup-tabs');
  if (tabsEl) {
    tabsEl.innerHTML = '';
    const { orderedWeeks } = getOrderedWeeksActiveFirst(m.weeklyStats || [], todayDate);
    orderedWeeks.forEach(w => {
      const isSelected = w.index === weekStat.index;
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = isSelected
        ? 'px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-600 text-[11px] font-semibold whitespace-nowrap tabular-nums shadow-card shrink-0 transition cursor-pointer'
        : 'px-2.5 py-1.5 rounded-lg bg-white text-slate-600 border border-slate-200/90 hover:bg-slate-100 text-[11px] font-medium whitespace-nowrap tabular-nums shrink-0 transition cursor-pointer';
      tabBtn.textContent = `${w.title} (${w.start}–${w.end}) · ${w.pct}%`;
      tabBtn.addEventListener('click', () => {
        if (w.index !== activeWeekPopupIndex) openWeekPopupModal(w.index);
      });
      tabsEl.appendChild(tabBtn);
    });
  }

  if (!listEl) return;
  listEl.innerHTML = '';

  const weekDays = [];
  for (let d = weekStat.start; d <= weekStat.end; d++) weekDays.push(d);

  if (!m.habitStats || m.habitStats.length === 0) {
    listEl.innerHTML = `<div class="py-10 text-center text-xs font-medium text-slate-500">${escapeHtml(t.emptyHabits)}</div>`;
    return;
  }

  m.habitStats.forEach((habit, idx) => {
    const badgeClass = getCategoryBadgeClass(habit.categoryId, idx);
    const weekDoneCount = weekDays.reduce((acc, d) => acc + (habit.checkedSet.has(d) ? 1 : 0), 0);

    const card = document.createElement('div');
    card.className = habit.isActiveNow
      ? 'bg-indigo-50/40 rounded-xl border border-indigo-200/90 p-3 shadow-card'
      : 'bg-white rounded-xl border border-slate-200/90 p-3 shadow-card';

    const activeBadgeHtml = habit.isActiveNow
      ? `<span class="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-600 text-white shrink-0">⚡</span>`
      : '';

    const headerRow = document.createElement('div');
    headerRow.className = 'flex items-start justify-between gap-2';
    headerRow.innerHTML = `
      <div class="min-w-0">
        <div class="text-xs font-semibold text-slate-900 leading-snug break-words">${escapeHtml(habit.displayName)}</div>
        <div class="flex flex-wrap items-center gap-1 mt-1">
          <span class="inline-block text-[10px] font-medium px-1.5 py-0.5 rounded-md border ${badgeClass}">${escapeHtml(habit.categoryName)}</span>
          ${activeBadgeHtml}
        </div>
      </div>
      <span class="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">${weekDoneCount}/${weekDays.length}</span>
    `;
    card.appendChild(headerRow);

    const daysGrid = document.createElement('div');
    daysGrid.className = 'grid grid-cols-7 gap-1.5 mt-2.5';

    weekDays.forEach(d => {
      const dow = getDayOfWeekSundayStart(d);
      const isChecked = habit.checkedSet.has(d);
      const isToday = d === todayDate;

      const dayBtn = document.createElement('button');
      dayBtn.type = 'button';
      dayBtn.className = isChecked
        ? 'habit-check-btn flex flex-col items-center justify-center py-1.5 px-0.5 rounded-lg border bg-indigo-600 border-indigo-600 text-white shadow-card cursor-pointer'
        : (isToday
            ? 'habit-check-btn flex flex-col items-center justify-center py-1.5 px-0.5 rounded-lg border bg-indigo-50/70 border-indigo-300 text-indigo-800 cursor-pointer'
            : 'habit-check-btn flex flex-col items-center justify-center py-1.5 px-0.5 rounded-lg border bg-slate-50/80 border-slate-200 text-slate-700 cursor-pointer');

      dayBtn.innerHTML = `
        <span class="text-[9px] font-medium leading-none ${isChecked ? 'text-indigo-100' : (isToday ? 'text-indigo-600' : 'text-slate-400')}">${escapeHtml(t.weekdaysShort[dow])}</span>
        <span class="text-[11px] font-semibold tabular-nums mt-0.5 leading-none">${d}</span>
        <span class="mt-1 w-4 h-4 rounded-[4px] flex items-center justify-center ${isChecked ? 'bg-white/20 text-white' : (isToday ? 'bg-white border border-indigo-300' : 'bg-white border border-slate-300')}">
          ${isChecked ? '<svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>' : ''}
        </span>
      `;
      dayBtn.addEventListener('click', () => toggleHabitDay(habit.id, d));
      daysGrid.appendChild(dayBtn);
    });

    card.appendChild(daysGrid);
    listEl.appendChild(card);
  });

  if (bodyEl && prevScrollTop > 0) {
    bodyEl.scrollTop = prevScrollTop;
  }
}

function scrollMatrixToWeek(weekIndex, weekLabelText = null) {
  const wrapper = document.getElementById('matrix-scroll-wrapper');
  const th = document.querySelector(`#habits-matrix-thead th[data-week-header="${weekIndex}"]`);
  const stickyTh = document.querySelector('#habits-matrix-thead th[data-sticky-col="true"]');
  if (!wrapper || !th) return;

  mobileSelectedWeekIndex = weekIndex;
  const wrapperRect = wrapper.getBoundingClientRect();
  const thRect = th.getBoundingClientRect();
  const stickyWidth = stickyTh ? stickyTh.getBoundingClientRect().width : 0;
  const isRtl = document.documentElement.dir === 'rtl';

  let delta = 0;
  if (isRtl) {
    const targetRight = wrapperRect.right - stickyWidth;
    delta = thRect.right - targetRight;
  } else {
    const targetLeft = wrapperRect.left + stickyWidth;
    delta = thRect.left - targetLeft;
  }

  if (typeof wrapper.scrollBy === 'function') {
    wrapper.scrollBy({ left: delta, behavior: 'smooth' });
  } else {
    wrapper.scrollLeft += delta;
  }

  const activePill = document.getElementById('mobile-active-week-pill');
  if (activePill && weekLabelText) {
    activePill.textContent = weekLabelText;
  }

  // Highlight selected week card in mobile drawer
  const pillsWrap = document.getElementById('mobile-week-jump-pills');
  if (pillsWrap) {
    pillsWrap.querySelectorAll('button[data-jump-week]').forEach(btn => {
      const isSelected = Number(btn.getAttribute('data-jump-week')) === Number(weekIndex);
      btn.className = isSelected
        ? 'w-full rounded-lg p-2.5 border bg-indigo-50/80 border-indigo-400 ring-1 ring-indigo-500/20 text-start transition cursor-pointer'
        : 'w-full rounded-lg p-2.5 border bg-slate-50/80 border-slate-200/90 hover:bg-white text-start transition cursor-pointer';
    });
  }
}

function renderMobileMatrixWeekBar(orderedWeeks, activeWeekIndex, weeklyStats = []) {
  const t = I18N[appData.lang];
  const pillsWrap = document.getElementById('mobile-week-jump-pills');
  const activePill = document.getElementById('mobile-active-week-pill');
  if (!pillsWrap) return;
  pillsWrap.innerHTML = '';

  const statsByIdx = new Map((weeklyStats || []).map(ws => [ws.index, ws]));
  const validIndices = new Set(orderedWeeks.map(w => w.index));
  const highlightedIdx = (mobileSelectedWeekIndex !== null && validIndices.has(mobileSelectedWeekIndex))
    ? mobileSelectedWeekIndex
    : activeWeekIndex;

  const activeObj = orderedWeeks.find(w => w.index === highlightedIdx) || orderedWeeks[0];
  if (activePill && activeObj) {
    activePill.textContent = `${activeObj.title} (${activeObj.start}–${activeObj.end})`;
  }

  orderedWeeks.forEach(w => {
    const isSelected = w.index === highlightedIdx;
    const isCurrentWeek = w.index === activeWeekIndex;
    const ws = statsByIdx.get(w.index);
    const pct = ws ? ws.pct : 0;
    const labelText = `${w.title} (${w.start}–${w.end})`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-jump-week', String(w.index));
    btn.className = isSelected
      ? 'w-full rounded-lg p-2.5 border bg-indigo-50/80 border-indigo-400 ring-1 ring-indigo-500/20 text-start transition cursor-pointer'
      : 'w-full rounded-lg p-2.5 border bg-slate-50/80 border-slate-200/90 hover:bg-white text-start transition cursor-pointer';
    btn.innerHTML = `
      <div class="flex items-center justify-between gap-1.5">
        <span class="text-xs font-semibold ${isSelected || isCurrentWeek ? 'text-indigo-700' : 'text-slate-800'} truncate">${escapeHtml(w.title)}</span>
        <span class="text-[11px] font-semibold tabular-nums ${isSelected || isCurrentWeek ? 'text-indigo-600' : 'text-slate-600'} shrink-0">${pct}%</span>
      </div>
      <div class="text-[10px] font-medium tabular-nums text-slate-500 mt-0.5">${escapeHtml(t.daysRange(w.start, w.end))}</div>
      <div class="w-full h-1 rounded-full overflow-hidden mt-1.5 ${isSelected ? 'bg-indigo-100' : 'bg-slate-200/80'}">
        <div style="width:${pct}%" class="h-full rounded-full bg-indigo-600"></div>
      </div>
    `;
    btn.addEventListener('click', () => openWeekPopupModal(w.index));
    pillsWrap.appendChild(btn);
  });
}

// Mobile-Only Tasks-Only List (Shown inside Daily Habits Matrix on < 768px; weeks & checkboxes live in Week Popup)
function renderMobileTasksList(pageHabits) {
  const listEl = document.getElementById('mobile-matrix-tasks-list');
  if (!listEl) return;

  const t = I18N[appData.lang];
  listEl.innerHTML = '';

  if (!pageHabits || pageHabits.length === 0) {
    listEl.innerHTML = `<div class="py-10 px-4 text-center text-xs font-medium text-slate-500">${escapeHtml(t.emptyHabits)}</div>`;
    return;
  }

  pageHabits.forEach((habit, idx) => {
    const badgeClass = getCategoryBadgeClass(habit.categoryId, idx);
    const activeBadgeHtml = habit.isActiveNow
      ? `<span class="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-600 text-white">⚡ ${escapeHtml(t.activeNowBadge)}</span>`
      : '';
    const descHtml = habit.displayDescription
      ? `<div class="text-[11px] text-slate-500 leading-relaxed mt-0.5 line-clamp-2">${escapeHtml(habit.displayDescription)}</div>`
      : '';
    const activeBtnTitle = habit.isActiveNow ? t.unmarkActiveTitle : t.markActiveTitle;
    const activeBtnHtml = habit.canMarkActive
      ? `<button type="button" data-m-toggle-active="${escapeHtml(habit.id)}" title="${escapeHtml(activeBtnTitle)}" aria-label="${escapeHtml(activeBtnTitle)}" class="${habit.isActiveNow ? 'bg-indigo-600 text-white border border-indigo-600' : 'bg-slate-50 text-slate-500 border border-slate-200/80 active:bg-indigo-50 active:text-indigo-600'} w-8 h-8 inline-flex items-center justify-center rounded-lg transition cursor-pointer shrink-0">
          <svg class="w-4 h-4" fill="${habit.isActiveNow ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </button>`
      : '';

    const row = document.createElement('div');
    row.className = habit.isActiveNow
      ? 'px-4 py-3 bg-indigo-50/35 space-y-2'
      : 'px-4 py-3 bg-white space-y-2';

    row.innerHTML = `
      <div class="flex items-start justify-between gap-2.5">
        <div class="min-w-0 flex-1">
          <div data-m-edit-name="${escapeHtml(habit.id)}" class="text-[13px] font-semibold text-slate-900 leading-snug break-words cursor-pointer hover:text-indigo-600 transition-colors">${escapeHtml(habit.displayName)}</div>
          ${descHtml}
          <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
            <span class="inline-block text-[10px] font-medium px-2 py-0.5 rounded-md border ${badgeClass}">${escapeHtml(habit.categoryName)}</span>
            ${activeBadgeHtml}
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${activeBtnHtml}
          <button type="button" data-m-complete-habit="${escapeHtml(habit.id)}" title="${escapeHtml(t.completeTaskTitle)}" aria-label="${escapeHtml(t.completeTaskTitle)}" class="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-50 text-slate-500 border border-slate-200/80 active:bg-emerald-50 active:text-emerald-600 transition cursor-pointer shrink-0">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button type="button" data-m-del-habit="${escapeHtml(habit.id)}" title="${escapeHtml(t.deleteTaskTitle)}" aria-label="${escapeHtml(t.deleteTaskTitle)}" class="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-50 text-slate-500 border border-slate-200/80 active:bg-rose-50 active:text-rose-600 transition cursor-pointer shrink-0">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 pt-0.5">
        <button type="button" data-m-edit-target="${escapeHtml(habit.id)}" class="px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums bg-slate-100 text-slate-700 border border-slate-200/80 transition cursor-pointer shrink-0">
          ${escapeHtml(t.thTarget)}: ${habit.target}d
        </button>
        <div class="flex-1 flex items-center gap-2 min-w-0">
          <div class="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div style="width:${habit.pct}%" class="h-full rounded-full bg-indigo-600 transition-all duration-300"></div>
          </div>
          <span class="text-[11px] font-semibold tabular-nums text-slate-700 shrink-0">${habit.completed}/${habit.target} (${habit.pct}%)</span>
        </div>
      </div>
    `;
    listEl.appendChild(row);
  });

  // Bind inline edits & actions on mobile tasks list
  listEl.querySelectorAll('[data-m-edit-name]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-m-edit-name');
      const habit = appData.habits.find(h => h.id === id);
      if (!habit) return;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = getHabitDisplayName(habit);
      input.className = 'w-full px-2 py-1 rounded-md bg-white border border-indigo-500 text-xs font-semibold text-slate-900 focus:outline-none';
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

  listEl.querySelectorAll('[data-m-edit-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-m-edit-target');
      const habit = appData.habits.find(h => h.id === id);
      if (!habit) return;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '1';
      input.max = '31';
      input.value = habit.target || 30;
      input.className = 'w-16 px-2 py-0.5 rounded-md bg-white border border-indigo-500 text-xs font-semibold tabular-nums text-center text-slate-900 focus:outline-none';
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

  listEl.querySelectorAll('[data-m-toggle-active]').forEach(btn => {
    btn.addEventListener('click', () => toggleActiveTask(btn.getAttribute('data-m-toggle-active')));
  });

  listEl.querySelectorAll('[data-m-complete-habit]').forEach(btn => {
    btn.addEventListener('click', () => toggleHabitCompleted(btn.getAttribute('data-m-complete-habit')));
  });

  listEl.querySelectorAll('[data-m-del-habit]').forEach(btn => {
    btn.addEventListener('click', () => deleteHabitById(btn.getAttribute('data-m-del-habit')));
  });
}

// Render Interactive Matrix Table (Row 8)
function renderMatrixTable(m) {
  const t = I18N[appData.lang];
  const thead = document.getElementById('habits-matrix-thead');
  const tbody = document.getElementById('habits-matrix-tbody');
  const scrollWrapper = document.getElementById('matrix-scroll-wrapper');
  const prevScrollLeft = scrollWrapper ? scrollWrapper.scrollLeft : 0;

  const todayDate = getActiveDayForSelectedMonth(m.daysCount);
  const { orderedWeeks, activeWeekIndex } = getOrderedWeeksActiveFirst(m.weeks, todayDate);
  const orderedDays = [];
  orderedWeeks.forEach(w => {
    for (let d = w.start; d <= w.end; d++) orderedDays.push(d);
  });

  renderMobileMatrixWeekBar(orderedWeeks, activeWeekIndex, m.weeklyStats);

  const stickySide = appData.lang === 'ar' ? 'right-0 border-l' : 'left-0 border-r';
  const allowDesktopDrag = typeof window !== 'undefined'
    && window.innerWidth >= 768
    && !(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  const shuffleRecBtn = document.getElementById('shuffle-recommended-btn');
  if (shuffleRecBtn) {
    shuffleRecBtn.classList.toggle('hidden', appData.selectedCategory !== 'recommended');
  }

  // Row 1 of Header: Week Spans (Active Week First, Sunday Start)
  let r1 = `
    <tr class="bg-slate-50 text-slate-500 text-[11px] font-semibold border-b border-slate-200/80">
      <th rowspan="2" data-sticky-col="true" class="sticky ${stickySide} z-20 bg-slate-50 py-2.5 px-2.5 md:py-3 md:px-4 w-[132px] min-w-[132px] max-w-[132px] md:w-auto md:min-w-[270px] md:max-w-none border-slate-200/80 sticky-col-shadow text-start text-slate-600">
        ${t.thHabit}
      </th>
      <th rowspan="2" class="py-2.5 px-2 text-center min-w-[60px] md:min-w-[68px] border-x border-slate-200/80 bg-slate-50 text-slate-600">
        ${t.thTarget}
      </th>
  `;

  orderedWeeks.forEach((w, idx) => {
    const span = w.end - w.start + 1;
    const isCurrentWeek = w.index === activeWeekIndex;
    const wkCls = isCurrentWeek
      ? 'bg-indigo-50/70 text-indigo-700'
      : (idx % 2 === 0 ? 'bg-slate-50 text-slate-600' : 'bg-slate-100/60 text-slate-600');
    r1 += `
      <th colspan="${span}" data-week-header="${w.index}" class="py-2 px-1 text-center border-x border-slate-200/80 tabular-nums ${wkCls}">
        ${w.title} <span class="font-normal opacity-75">(${w.start}–${w.end})</span>
      </th>
    `;
  });

  r1 += `
      <th rowspan="2" class="py-2.5 px-3 text-center min-w-[110px] bg-slate-50 text-slate-600">
        ${t.thProgress}
      </th>
    </tr>
  `;

  // Row 2 of Header: Day Numbers + Short Weekday Names (Sunday = Day 1, Active Week First)
  let r2 = `<tr class="bg-slate-50/70 text-slate-500 text-[10px] border-b border-slate-200/90">`;
  orderedDays.forEach(d => {
    const dow = getDayOfWeekSundayStart(d);
    const isToday = d === todayDate;
    const todayHdr = isToday ? 'bg-indigo-600 text-white' : '';
    r2 += `
      <th class="py-1.5 px-1 text-center min-w-[36px] md:min-w-[32px] border-x border-slate-200/60 tabular-nums ${todayHdr}">
        <div class="font-semibold">${d}</div>
        <div class="text-[9px] ${isToday ? 'text-indigo-100' : 'text-slate-400'}">${t.weekdaysShort[dow]}</div>
      </th>
    `;
  });
  r2 += `</tr>`;
  thead.innerHTML = r1 + r2;

  // Clicking any week header in mobile view opens that week as a popup
  thead.querySelectorAll('th[data-week-header]').forEach(thEl => {
    thEl.addEventListener('click', () => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        const wIdx = Number(thEl.getAttribute('data-week-header'));
        if (Number.isFinite(wIdx)) openWeekPopupModal(wIdx);
      }
    });
  });

  // Table Body Rows (Paginated when filtered list > 10)
  tbody.innerHTML = '';
  const totalItems = m.habitStats.length;
  if (totalItems === 0) {
    renderMatrixPagination(0, 0, 0, 1);
    renderMobileTasksList([]);
    tbody.innerHTML = `
      <tr>
        <td colspan="${m.daysCount + 3}" class="py-10 text-center font-medium text-slate-500">
          ${t.emptyHabits}
        </td>
      </tr>
    `;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(totalItems / MATRIX_PAGE_SIZE));
  if (matrixCurrentPage > totalPages) matrixCurrentPage = totalPages;
  if (matrixCurrentPage < 1) matrixCurrentPage = 1;

  const startIdx = totalItems > MATRIX_PAGE_SIZE ? (matrixCurrentPage - 1) * MATRIX_PAGE_SIZE : 0;
  const endIdx = totalItems > MATRIX_PAGE_SIZE ? Math.min(startIdx + MATRIX_PAGE_SIZE, totalItems) : totalItems;
  const pageHabits = m.habitStats.slice(startIdx, endIdx);

  renderMatrixPagination(totalItems, startIdx, endIdx, totalPages);
  renderMobileTasksList(pageHabits);

  pageHabits.forEach((habit, idx) => {
    const badgeClass = getCategoryBadgeClass(habit.categoryId, idx);

    const tr = document.createElement('tr');
    tr.draggable = allowDesktopDrag;
    tr.dataset.habitId = habit.id;
    tr.className = habit.isActiveNow
      ? 'group bg-indigo-50/35 hover:bg-indigo-50/60 transition-colors'
      : 'group bg-white hover:bg-slate-50 transition-colors';

    // Drag and drop reordering (desktop only so touch scroll on mobile is never hijacked)
    if (allowDesktopDrag) {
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
    }

    // Sticky Habit Name + Inline Edit + Drag Handle + Active Now + Delete
    const nameTd = document.createElement('td');
    nameTd.className = `sticky ${stickySide} z-10 ${habit.isActiveNow ? 'bg-indigo-50/90' : 'bg-white'} group-hover:bg-slate-50 w-[132px] min-w-[132px] max-w-[132px] md:w-auto md:min-w-[270px] md:max-w-none px-2.5 py-2 md:px-4 md:py-3 border-slate-200/80 sticky-col-shadow transition-colors`;
    const descHtml = habit.displayDescription
      ? `<div class="hidden md:block text-[11px] text-slate-500 leading-relaxed truncate mt-0.5 max-w-[240px]" title="${escapeHtml(habit.displayDescription)}">${escapeHtml(habit.displayDescription)}</div>`
      : '';
    const activeBadgeHtml = habit.isActiveNow
      ? `<span class="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-600 text-white">⚡ <span class="hidden md:inline">${escapeHtml(t.activeNowBadge)}</span></span>`
      : '';
    const activeBtnTitle = habit.isActiveNow ? t.unmarkActiveTitle : t.markActiveTitle;
    const activeBtnHtml = habit.canMarkActive
      ? `<button type="button" data-toggle-active="${escapeHtml(habit.id)}" title="${escapeHtml(activeBtnTitle)}" aria-label="${escapeHtml(activeBtnTitle)}" class="${habit.isActiveNow ? 'bg-indigo-600 text-white border border-indigo-600 opacity-100' : 'opacity-75 md:opacity-50 group-hover:opacity-100 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-200'} w-6 h-6 md:w-7 md:h-7 inline-flex items-center justify-center rounded-md transition cursor-pointer shrink-0">
          <svg class="w-3.5 h-3.5" fill="${habit.isActiveNow ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </button>`
      : '';
    nameTd.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="hidden md:inline cursor-grab text-slate-300 hover:text-slate-500 font-bold select-none" title="Drag to reorder">⋮⋮</span>
          <div class="min-w-0">
            <div data-edit-name="${escapeHtml(habit.id)}" class="text-xs md:text-[13px] font-semibold text-slate-900 leading-snug truncate cursor-pointer hover:text-indigo-600 transition-colors" title="Click to edit">${escapeHtml(habit.displayName)}</div>
            ${descHtml}
            <div class="flex flex-wrap items-center gap-1 md:gap-1.5 mt-1">
              <span class="inline-block text-[10px] font-medium px-1.5 md:px-2 py-0.5 rounded-md border truncate max-w-[104px] md:max-w-none ${badgeClass}">${escapeHtml(habit.categoryName)}</span>
              ${activeBadgeHtml}
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          ${activeBtnHtml}
          <button type="button" data-complete-habit="${escapeHtml(habit.id)}" title="${escapeHtml(t.completeTaskTitle)}" aria-label="${escapeHtml(t.completeTaskTitle)}" class="opacity-80 md:opacity-60 group-hover:opacity-100 w-6 h-6 md:w-7 md:h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition cursor-pointer shrink-0">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button data-del-habit="${escapeHtml(habit.id)}" title="Delete" aria-label="Delete" class="opacity-70 md:opacity-0 group-hover:opacity-100 w-6 h-6 md:w-7 md:h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    `;
    tr.appendChild(nameTd);

    // Flexible Target Cell (Inline Editable)
    const targetTd = document.createElement('td');
    targetTd.className = 'py-2.5 px-2 text-center border-x border-slate-100';
    targetTd.innerHTML = `
      <button data-edit-target="${habit.id}" class="px-2 py-1 rounded-md text-xs font-semibold tabular-nums bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200/80 transition cursor-pointer" title="Click to edit target">
        ${habit.target}d
      </button>
    `;
    tr.appendChild(targetTd);

    // Day Checkboxes (Active Week First, matching orderedDays)
    orderedDays.forEach(d => {
      const isChecked = habit.checkedSet.has(d);
      const isToday = d === todayDate;
      const td = document.createElement('td');
      td.className = `p-1 text-center border-x border-slate-100 ${isToday ? 'bg-indigo-50/60' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isChecked
        ? 'habit-check-btn w-6 h-6 md:w-5 md:h-5 mx-auto rounded-[5px] border bg-indigo-600 border-indigo-600 text-white flex items-center justify-center text-[11px] font-semibold shadow-card cursor-pointer'
        : (isToday
            ? 'habit-check-btn w-6 h-6 md:w-5 md:h-5 mx-auto rounded-[5px] border bg-white border-indigo-300 hover:border-indigo-500 flex items-center justify-center cursor-pointer'
            : 'habit-check-btn w-6 h-6 md:w-5 md:h-5 mx-auto rounded-[5px] border bg-white border-slate-200 hover:border-slate-400 flex items-center justify-center cursor-pointer');
      if (isChecked) {
        btn.innerHTML = '<svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>';
      }
      btn.addEventListener('click', () => toggleHabitDay(habit.id, d));

      td.appendChild(btn);
      tr.appendChild(td);
    });

    // Summary Cell
    const sumTd = document.createElement('td');
    sumTd.className = 'py-2.5 px-3 text-center tabular-nums bg-slate-50/50 border-s border-slate-100';
    sumTd.innerHTML = `
      <div class="text-xs font-semibold text-slate-900">${habit.pct}%</div>
      <div class="text-[11px] text-slate-500">${habit.completed} / ${habit.target}</div>
    `;
    tr.appendChild(sumTd);

    tbody.appendChild(tr);
  });

  // Preserve horizontal scroll position after re-render (prevents snapping back on mobile checkbox tap)
  if (scrollWrapper && prevScrollLeft !== 0) {
    scrollWrapper.scrollLeft = prevScrollLeft;
  }

  // Bind inline editing & delete events
  tbody.querySelectorAll('[data-edit-name]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-edit-name');
      const habit = appData.habits.find(h => h.id === id);
      if (!habit) return;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = getHabitDisplayName(habit);
      input.className = 'w-full px-2 py-1 rounded-md bg-white border border-indigo-500 text-xs font-semibold text-slate-900 focus:outline-none';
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
      input.className = 'w-14 px-1 py-0.5 rounded-md bg-white border border-indigo-500 text-xs font-semibold tabular-nums text-center text-slate-900 focus:outline-none';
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

  tbody.querySelectorAll('[data-toggle-active]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-active');
      toggleActiveTask(id);
    });
  });

  tbody.querySelectorAll('[data-complete-habit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-complete-habit');
      toggleHabitCompleted(id);
    });
  });

  tbody.querySelectorAll('[data-del-habit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-del-habit');
      deleteHabitById(id);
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
  // Analytics (KPIs, Weekly Breakdown, and all 6 Analytics Cards/Charts) ALWAYS reflect ALL habits across every category
  const analyticsMetrics = computeMetrics({ scope: 'all' });
  renderKPIs(analyticsMetrics);
  renderWeeklyCards(analyticsMetrics);
  renderCharts(analyticsMetrics);
  renderTopHabits(analyticsMetrics);

  // Daily Habits Matrix & Mobile Week Popup stay scoped to the currently selected category
  const matrixMetrics = computeMetrics({ scope: 'filtered' });
  renderMatrixTable(matrixMetrics);

  const modal = document.getElementById('json-modal-backdrop');
  if (modal && !modal.classList.contains('hidden')) {
    document.getElementById('json-inspector-code').textContent = getFormattedJsonString();
  }

  const weekPopupModal = document.getElementById('mobile-week-popup-modal');
  if (weekPopupModal && !weekPopupModal.classList.contains('hidden') && activeWeekPopupIndex !== null) {
    renderWeekPopupModal(matrixMetrics);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadDataFromJsonSource();
  renderAll();

  // Banner Actions
  document.getElementById('banner-open-json-btn').addEventListener('click', openJsonFile);
  document.getElementById('banner-dismiss-btn').addEventListener('click', hideFileProtocolBanner);

  // Reload from linked JSON file or merge latest ./habits_data.json while preserving all saved tasks & edits
  document.getElementById('reload-json-btn').addEventListener('click', async () => {
    const t = I18N[appData.lang];
    if (fileHandle) {
      try {
        const file = await fileHandle.getFile();
        const text = await file.text();
        const fileData = normalizeJsonData(JSON.parse(text));
        appData = mergeRemoteAndLocalData(fileData, appData);
        syncRecommendedForToday({ hydrateFromCache: false });
        await writeToLinkedJsonFile();
        renderAll();
        showToast(t.toastReloaded, 'dark');
        return;
      } catch (err) {
        fileHandle = null;
      }
    }
    const ok = await loadDataFromJsonSource({ forceRemote: true });
    renderAll();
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
  const setFocusMode = (enabled) => {
    focusMode = enabled;
    const analytics = document.getElementById('analytics-section');
    analytics.classList.toggle('hidden', focusMode);
    const focusBanner = document.getElementById('focus-mode-banner');
    if (focusBanner) focusBanner.classList.toggle('hidden', !focusMode);
    const t = I18N[appData.lang];
    const focusText = focusMode ? t.exitFocusMode : t.focusMode;
    document.getElementById('focus-mode-label').textContent = focusText;
    const focusBtn = document.getElementById('focus-mode-btn');
    if (focusBtn) {
      focusBtn.title = focusText;
      focusBtn.setAttribute('aria-label', focusText);
      focusBtn.classList.toggle('bg-indigo-50', focusMode);
      focusBtn.classList.toggle('text-indigo-600', focusMode);
    }
    const focusEnterIcon = document.getElementById('icon-focus-enter');
    const focusExitIcon = document.getElementById('icon-focus-exit');
    if (focusEnterIcon && focusExitIcon) {
      focusEnterIcon.classList.toggle('hidden', focusMode);
      focusExitIcon.classList.toggle('hidden', !focusMode);
    }
  };
  document.getElementById('focus-mode-btn').addEventListener('click', () => setFocusMode(!focusMode));
  const exitFocusBannerBtn = document.getElementById('exit-focus-banner-btn');
  if (exitFocusBannerBtn) exitFocusBannerBtn.addEventListener('click', () => setFocusMode(false));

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

  // Add Basic Category Drawer (Main Bar)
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
    const newCat = { id: 'cat_' + Date.now(), nameAr, nameEn, group: 'basic', excludeFromAll: true };
    appData.categories.push(newCat);
    appData.selectedCategory = newCat.id;
    matrixCurrentPage = 1;
    document.getElementById('new-cat-ar').value = '';
    document.getElementById('new-cat-en').value = '';
    catDrawer.classList.add('hidden');
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastCatAdded(appData.lang === 'ar' ? nameAr : nameEn), 'dark');
  });

  // All Sub-Categories Centered Popup Modal
  const allCatsModal = document.getElementById('all-categories-modal');
  const popupSubcatDrawer = document.getElementById('popup-add-subcat-drawer');
  document.getElementById('close-all-cats-modal-btn').addEventListener('click', closeAllCategoriesModal);
  allCatsModal.addEventListener('click', e => {
    if (e.target === allCatsModal) closeAllCategoriesModal();
  });
  document.getElementById('popup-select-all-btn').addEventListener('click', () => {
    appData.selectedCategory = 'all';
    matrixCurrentPage = 1;
    saveData();
    closeAllCategoriesModal();
    renderAll();
  });
  document.getElementById('popup-open-add-subcat-btn').addEventListener('click', () => {
    popupSubcatDrawer.classList.toggle('hidden');
  });
  document.getElementById('cancel-add-subcat-btn').addEventListener('click', () => {
    popupSubcatDrawer.classList.add('hidden');
  });
  document.getElementById('popup-add-subcat-form').addEventListener('submit', e => {
    e.preventDefault();
    const nameAr = document.getElementById('sub-cat-ar').value.trim();
    const nameEn = document.getElementById('sub-cat-en').value.trim();
    if (!nameAr || !nameEn) return;
    const newSubCat = { id: 'cat_' + Date.now(), nameAr, nameEn, group: 'sub' };
    appData.categories.push(newSubCat);
    appData.selectedCategory = newSubCat.id;
    matrixCurrentPage = 1;
    document.getElementById('sub-cat-ar').value = '';
    document.getElementById('sub-cat-en').value = '';
    popupSubcatDrawer.classList.add('hidden');
    saveData();
    renderAll();
    renderAllCategoriesPopup();
    showToast(I18N[appData.lang].toastCatAdded(appData.lang === 'ar' ? nameAr : nameEn), 'dark');
  });

  // Right-Click Context Menu & Confirm Delete Category Dialog
  document.addEventListener('click', () => closeCategoryContextMenu());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCategoryContextMenu();
      closeDeleteCategoryModal();
      if (completedDrawerOpen) {
        setCompletedDrawerOpen(false);
        return;
      }
      const addHabitModal = document.getElementById('add-habit-panel');
      if (addHabitModal && !addHabitModal.classList.contains('hidden')) {
        addHabitModal.classList.add('hidden');
        return;
      }
      closeCategoryTasksModal();
      closeAllCategoriesModal();
      const jsonModal = document.getElementById('json-modal-backdrop');
      if (jsonModal) jsonModal.classList.add('hidden');
    }
  });

  // Add New Task Centered Popup Modal (shared by Matrix + button and Category Tasks Popup + button)
  const habitPanel = document.getElementById('add-habit-panel');
  const openAddHabitModal = (preselectCatId = null) => {
    const catSel = document.getElementById('new-habit-category');
    const preferredCat = preselectCatId || appData.selectedCategory;
    if (catSel && preferredCat && appData.categories.some(c => c.id === preferredCat)) {
      catSel.value = preferredCat;
    }
    habitPanel.classList.remove('hidden');
    const nameInput = document.getElementById('new-habit-name');
    if (nameInput) setTimeout(() => nameInput.focus(), 40);
  };
  const closeAddHabitModal = () => {
    habitPanel.classList.add('hidden');
  };

  // Category Tasks Popup Controls
  const catTasksModal = document.getElementById('category-tasks-modal');
  document.getElementById('toggle-completed-drawer-btn').addEventListener('click', () => {
    setCompletedDrawerOpen(!completedDrawerOpen);
  });
  document.getElementById('close-completed-drawer-btn').addEventListener('click', () => {
    setCompletedDrawerOpen(false);
  });
  document.getElementById('cat-completed-drawer-backdrop').addEventListener('click', () => {
    setCompletedDrawerOpen(false);
  });
  document.getElementById('close-cat-tasks-modal-btn').addEventListener('click', closeCategoryTasksModal);
  catTasksModal.addEventListener('click', e => {
    if (e.target === catTasksModal) closeCategoryTasksModal();
  });
  document.getElementById('cat-tasks-back-btn').addEventListener('click', () => {
    closeCategoryTasksModal();
    openAllCategoriesModal();
  });
  document.getElementById('cat-tasks-add-btn').addEventListener('click', () => {
    openAddHabitModal(activeTasksModalCatId);
  });
  document.getElementById('ctx-delete-cat-btn').addEventListener('click', e => {
    e.stopPropagation();
    const targetId = contextMenuCatId;
    closeCategoryContextMenu();
    if (targetId) openDeleteCategoryModal(targetId);
  });
  const delCatModal = document.getElementById('delete-cat-modal');
  document.getElementById('cancel-del-cat-btn').addEventListener('click', closeDeleteCategoryModal);
  delCatModal.addEventListener('click', e => {
    if (e.target === delCatModal) closeDeleteCategoryModal();
  });
  document.getElementById('confirm-del-cat-btn').addEventListener('click', () => {
    const targetId = pendingDeleteCatId;
    closeDeleteCategoryModal();
    if (targetId) deleteCategoryCascade(targetId);
  });

  document.getElementById('toggle-add-habit-btn').addEventListener('click', () => openAddHabitModal());
  document.getElementById('cancel-add-habit-btn').addEventListener('click', closeAddHabitModal);
  const cancelAddFooterBtn = document.getElementById('cancel-add-habit-footer-btn');
  if (cancelAddFooterBtn) cancelAddFooterBtn.addEventListener('click', closeAddHabitModal);
  habitPanel.addEventListener('click', e => {
    if (e.target === habitPanel) closeAddHabitModal();
  });

  document.getElementById('add-habit-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('new-habit-name').value.trim();
    const descEl = document.getElementById('new-habit-desc');
    const desc = descEl ? descEl.value.trim() : '';
    const catId = document.getElementById('new-habit-category').value;
    const target = Math.min(31, Math.max(1, parseInt(document.getElementById('new-habit-target').value, 10) || 20));
    if (!name) return;

    const newHabit = {
      id: 'h_' + Date.now(),
      nameAr: name,
      nameEn: name,
      categoryId: catId,
      target,
      completed: false
    };
    if (desc) {
      newHabit.descriptionAr = desc;
      newHabit.descriptionEn = desc;
    }
    appData.habits.push(newHabit);
    const visibleCount = getFilteredHabits().length;
    matrixCurrentPage = Math.max(1, Math.ceil(visibleCount / MATRIX_PAGE_SIZE));
    document.getElementById('new-habit-name').value = '';
    if (descEl) descEl.value = '';
    closeAddHabitModal();
    saveData();
    renderAll();
    if (activeTasksModalCatId && activeTasksModalCatId === catId) {
      const activeCatCount = appData.habits.filter(h => !h.completed && h.categoryId === activeTasksModalCatId).length;
      popupActivePage = Math.max(1, Math.ceil(activeCatCount / POPUP_PAGE_SIZE));
      renderCategoryTasksPopup();
    }
    showToast(I18N[appData.lang].toastHabitAdded(name), 'dark');
  });

  // Shuffle Non-Active Recommended Tasks
  document.getElementById('shuffle-recommended-btn').addEventListener('click', () => {
    syncRecommendedForToday({ forceShuffle: true, hydrateFromCache: false });
    matrixCurrentPage = 1;
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastRecShuffled, 'dark');
  });

  // One-Click Complete Today's Habits
  document.getElementById('complete-today-btn').addEventListener('click', () => {
    const daysCount = getDaysInMonth(appData.selectedYear, appData.selectedMonth);
    const activeDay = getActiveDayForSelectedMonth(daysCount);
    const targetDay = activeDay > 0 ? activeDay : 1;
    const records = getCurrentMonthRecords();

    const targetHabits = getFilteredHabits();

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

  // One-Click Cancel Today's Habits
  document.getElementById('cancel-today-btn').addEventListener('click', () => {
    const daysCount = getDaysInMonth(appData.selectedYear, appData.selectedMonth);
    const activeDay = getActiveDayForSelectedMonth(daysCount);
    const targetDay = activeDay > 0 ? activeDay : 1;
    const records = getCurrentMonthRecords();

    const targetHabits = getFilteredHabits();

    if (targetHabits.length === 0) return;

    targetHabits.forEach(h => {
      if (Array.isArray(records[h.id])) {
        records[h.id] = records[h.id].filter(d => d !== targetDay);
        if (records[h.id].length === 0) delete records[h.id];
      }
    });
    saveData();
    renderAll();
    showToast(I18N[appData.lang].toastTodayCanceled(targetDay), 'warn');
  });

  // JSON Sync Buttons
  document.getElementById('link-json-btn').addEventListener('click', linkOrCreateJsonFile);
  document.getElementById('open-json-btn').addEventListener('click', openJsonFile);
  document.getElementById('modal-open-json-btn').addEventListener('click', openJsonFile);

  const jsonModalBackdrop = document.getElementById('json-modal-backdrop');
  document.getElementById('view-json-btn').addEventListener('click', async () => {
    if (!hasUnsavedChanges && !fileHandle) {
      await loadDataFromJsonSource();
      renderAll();
    }
    document.getElementById('json-inspector-code').textContent = getFormattedJsonString();
    jsonModalBackdrop.classList.remove('hidden');
  });
  document.getElementById('close-json-modal-btn').addEventListener('click', () => {
    jsonModalBackdrop.classList.add('hidden');
  });
  jsonModalBackdrop.addEventListener('click', e => {
    if (e.target === jsonModalBackdrop) jsonModalBackdrop.classList.add('hidden');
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

  // Mobile-Only Collapsible Section Arrows (Default Hidden on < 768px; Desktop Always Visible)
  const setupMobileSectionToggle = ({ btnId, headerId, bodyId, chevronId, displayClass = 'block', extraBodyId = null, extraDisplayClass = 'flex', onExpand = null }) => {
    const btn = document.getElementById(btnId);
    const header = headerId ? document.getElementById(headerId) : null;
    const body = document.getElementById(bodyId);
    const chevron = document.getElementById(chevronId);
    const extraBody = extraBodyId ? document.getElementById(extraBodyId) : null;
    if (!btn || !body) return;

    const doToggle = () => {
      if (typeof window !== 'undefined' && window.innerWidth >= 768) return;
      const isHidden = body.classList.contains('hidden');
      if (isHidden) {
        body.classList.remove('hidden');
        body.classList.add(displayClass);
        if (extraBody) {
          extraBody.classList.remove('hidden');
          extraBody.classList.add(extraDisplayClass);
        }
        if (chevron) chevron.classList.add('mobile-chevron-open');
        btn.setAttribute('aria-expanded', 'true');
        if (typeof onExpand === 'function') onExpand();
      } else {
        body.classList.add('hidden');
        body.classList.remove(displayClass);
        if (extraBody) {
          extraBody.classList.add('hidden');
          extraBody.classList.remove(extraDisplayClass);
        }
        if (chevron) chevron.classList.remove('mobile-chevron-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    };

    btn.addEventListener('click', e => {
      if (header) e.stopPropagation();
      doToggle();
    });
    if (header) {
      header.addEventListener('click', () => doToggle());
    }
  };

  setupMobileSectionToggle({
    btnId: 'mobile-toggle-kpi-btn',
    bodyId: 'kpiSummarySection',
    chevronId: 'mobile-kpi-chevron',
    displayClass: 'grid'
  });

  setupMobileSectionToggle({
    btnId: 'mobile-toggle-weeks-btn',
    headerId: 'weekly-breakdown-header',
    bodyId: 'weeks-cards-grid',
    chevronId: 'mobile-weeks-chevron',
    displayClass: 'grid'
  });

  setupMobileSectionToggle({
    btnId: 'mobile-toggle-charts-btn',
    bodyId: 'analyticsChartsSection',
    chevronId: 'mobile-charts-chevron',
    displayClass: 'grid',
    onExpand: () => {
      const redraw = () => renderCharts(computeMetrics({ scope: 'all' }));
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(redraw);
      else setTimeout(redraw, 16);
    }
  });

  setupMobileSectionToggle({
    btnId: 'mobile-toggle-cats-btn',
    bodyId: 'mobile-cats-body',
    chevronId: 'mobile-cats-chevron',
    displayClass: 'block'
  });

  setupMobileSectionToggle({
    btnId: 'mobile-toggle-matrix-btn',
    headerId: 'matrix-header-toggle-area',
    bodyId: 'mobile-matrix-body',
    chevronId: 'mobile-matrix-chevron',
    displayClass: 'block',
    extraBodyId: 'matrix-header-actions',
    extraDisplayClass: 'flex'
  });

  // Mobile-Only Weeks Drawer Toggle (Shows above tasks and can hide)
  const toggleMobileWeeksDrawer = () => {
    const drawer = document.getElementById('mobile-weeks-drawer');
    if (!drawer) return;
    setMobileWeeksDrawerOpen(!drawer.classList.contains('drawer-open'));
  };
  const mobileWeeksDrawerToggle = document.getElementById('mobile-weeks-drawer-toggle');
  if (mobileWeeksDrawerToggle) mobileWeeksDrawerToggle.addEventListener('click', toggleMobileWeeksDrawer);
  const mobileWeeksDrawerChevronBtn = document.getElementById('mobile-weeks-drawer-chevron-btn');
  if (mobileWeeksDrawerChevronBtn) mobileWeeksDrawerChevronBtn.addEventListener('click', toggleMobileWeeksDrawer);
  const mobileWeeksDrawerClose = document.getElementById('mobile-weeks-drawer-close');
  if (mobileWeeksDrawerClose) mobileWeeksDrawerClose.addEventListener('click', () => setMobileWeeksDrawerOpen(false));

  // Clicking the active week pill directly opens the Week Popup Modal
  const mobileActiveWeekPillBtn = document.getElementById('mobile-active-week-pill');
  if (mobileActiveWeekPillBtn) {
    mobileActiveWeekPillBtn.addEventListener('click', () => {
      const m = computeMetrics({ scope: 'filtered' });
      const activeDay = getActiveDayForSelectedMonth(m.daysCount);
      const { activeWeekIndex } = getOrderedWeeksActiveFirst(m.weeklyStats || [], activeDay);
      const targetWeekIdx = mobileSelectedWeekIndex !== null ? mobileSelectedWeekIndex : activeWeekIndex;
      openWeekPopupModal(targetWeekIdx);
    });
  }

  // Mobile Week Popup Modal Controls
  const weekPopupModalEl = document.getElementById('mobile-week-popup-modal');
  const closeWeekPopupBtn = document.getElementById('close-week-popup-btn');
  const doneWeekPopupBtn = document.getElementById('week-popup-done-btn');
  const prevWeekPopupBtn = document.getElementById('week-popup-prev-btn');
  const nextWeekPopupBtn = document.getElementById('week-popup-next-btn');
  if (closeWeekPopupBtn) closeWeekPopupBtn.addEventListener('click', closeWeekPopupModal);
  if (doneWeekPopupBtn) doneWeekPopupBtn.addEventListener('click', closeWeekPopupModal);
  if (prevWeekPopupBtn) prevWeekPopupBtn.addEventListener('click', () => stepWeekPopup(-1));
  if (nextWeekPopupBtn) nextWeekPopupBtn.addEventListener('click', () => stepWeekPopup(1));
  if (weekPopupModalEl) {
    weekPopupModalEl.addEventListener('click', e => {
      if (e.target === weekPopupModalEl) closeWeekPopupModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && weekPopupModalEl && !weekPopupModalEl.classList.contains('hidden')) {
      closeWeekPopupModal();
    }
  });

  // Re-sync charts and table drag mode if viewport crosses mobile <-> desktop breakpoint
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const desktopMq = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = () => {
      renderMatrixTable(computeMetrics({ scope: 'filtered' }));
      if (desktopMq.matches) {
        const analyticsM = computeMetrics({ scope: 'all' });
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => renderCharts(analyticsM));
        else renderCharts(analyticsM);
      }
    };
    if (typeof desktopMq.addEventListener === 'function') desktopMq.addEventListener('change', handleViewportChange);
    else if (typeof desktopMq.addListener === 'function') desktopMq.addListener(handleViewportChange);
  }
});
