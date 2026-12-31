// ===== طبقة البيانات: LocalStorage =====
const STORE_KEY = "taskboard-tasks-v1";
const STATUSES = [
  { key: "doing", label: "قيد التنفيذ" },
  { key: "done", label: "منتهية" },
  { key: "postponed", label: "مؤجلة" }
];
const PRIORITIES = [
  { key: "high", label: "عالية", rank: 0 },
  { key: "medium", label: "متوسطة", rank: 1 },
  { key: "low", label: "منخفضة", rank: 2 }
];
const statusLabel = k => (STATUSES.find(s => s.key === k) || {}).label || k;
const priorityLabel = k => (PRIORITIES.find(p => p.key === k) || {}).label || k;

const pad = n => String(n).padStart(2, "0");
const toISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayISO = () => toISO(new Date());
const plusDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return toISO(d); };

function seedTasks() {
  const t = (title, desc, status, priority, due, order) => ({ id: "t" + order + Math.random().toString(36).slice(2, 6), title, desc, status, priority, due, created: new Date().toISOString(), order });
  return [
    t("تجهيز لقطات الشاشة للتسليم", "لقطات للكمبيوتر والجوال لكل صفحة من الموقع.", "doing", "high", plusDays(-1), 1),
    t("إنهاء تصميم صفحة تسجيل الدخول", "شاشة مقسومة مع نموذج وتحقق من المدخلات.", "doing", "high", plusDays(2), 2),
    t("مراجعة كود مهمة المعرض", "التأكد من أسماء المتغيرات وإزالة الكود غير المستخدم.", "doing", "medium", plusDays(1), 3),
    t("كتابة ملف الشرح لمشروع المكتبة", "", "doing", "low", plusDays(5), 4),
    t("تسليم مهمة معرض السيارات", "تم رفع الملفات وإرسال الرابط للمشرف.", "done", "high", plusDays(-3), 5),
    t("إنشاء بيانات تجريبية للوحة التحكم", "", "done", "low", plusDays(-2), 6),
    t("اختبار الموقع على شاشات الجوال", "جرّب 360 و390 و768 بكسل.", "postponed", "medium", plusDays(7), 7),
    t("تعلّم النشر على GitHub Pages", "", "postponed", "medium", "", 8)
  ];
}

let tasks = load();

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw !== null) { const arr = JSON.parse(raw); if (Array.isArray(arr)) return arr; }
  } catch (e) {}
  return seedTasks();
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(tasks)); } catch (e) {} }

const newId = () => "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const nextOrder = () => tasks.reduce((m, t) => Math.max(m, t.order), 0) + 1;

function addTask(data) {
  const task = { id: newId(), title: data.title.trim(), desc: (data.desc || "").trim(), status: data.status, priority: data.priority, due: data.due || "", created: new Date().toISOString(), order: nextOrder() };
  tasks.push(task); save(); return task;
}
function updateTask(id, data) {
  const t = tasks.find(x => x.id === id); if (!t) return;
  const statusChanged = data.status && data.status !== t.status;
  Object.assign(t, { title: data.title.trim(), desc: (data.desc || "").trim(), priority: data.priority, due: data.due || "" });
  if (statusChanged) { t.status = data.status; t.order = nextOrder(); }
  save(); return t;
}
function removeTask(id) {
  const i = tasks.findIndex(t => t.id === id); if (i < 0) return null;
  const [removed] = tasks.splice(i, 1); save(); return removed;
}
function restoreTasks(list) { tasks = tasks.concat(list); save(); }
// نقل مهمة إلى عمود، وإدراجها قبل مهمة معينة (beforeId) أو في آخر العمود
function moveTask(id, status, beforeId) {
  const t = tasks.find(x => x.id === id); if (!t) return;
  t.status = status;
  const col = tasks.filter(x => x.status === status && x.id !== id).sort((a, b) => a.order - b.order);
  let at = beforeId ? col.findIndex(x => x.id === beforeId) : col.length;
  if (at < 0) at = col.length;
  col.splice(at, 0, t);
  col.forEach((x, i) => { x.order = (i + 1) * 10; });
  save();
}
function clearDone() { const removed = tasks.filter(t => t.status === "done"); tasks = tasks.filter(t => t.status !== "done"); save(); return removed; }
function resetDemo() { tasks = seedTasks(); save(); }
