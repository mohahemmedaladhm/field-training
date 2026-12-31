const $ = s => document.querySelector(s);
const STORE_KEY = "nabd-products";

// ---------- الحالة والتخزين ----------
let products = load();
let nextId = products.reduce((m, p) => Math.max(m, p.id), 0) + 1;
let editingId = null;
let deletingId = null;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) {}
  return SEED_PRODUCTS.map(p => ({ ...p }));
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(products)); } catch (e) {}
}

const esc = str => String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => Number(n).toLocaleString("en-US") + " ₪";

// ---------- التنقل بين الصفحات ----------
const titles = { overview: "الإحصائيات", products: "المنتجات" };
function showView(name) {
  document.querySelectorAll(".view").forEach(v => (v.hidden = v.id !== "view-" + name));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  $("#page-title").textContent = titles[name];
  closeMenu();
  if (name === "overview") renderOverview();
}
document.querySelectorAll(".nav-item").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));

const sidebar = $("#sidebar"), backdrop = $("#backdrop");
function closeMenu() { sidebar.classList.remove("open"); backdrop.hidden = true; }
$("#menu-btn").addEventListener("click", () => { sidebar.classList.add("open"); backdrop.hidden = false; });
backdrop.addEventListener("click", closeMenu);

// ---------- صفحة الإحصائيات ----------
function renderOverview() {
  const low = products.filter(p => p.stock <= 5).length;
  const revenue = MONTHLY_SALES.reduce((s, m) => s + m.value, 0);
  const cards = [
    { label: "إجمالي المنتجات", value: products.length, note: products.filter(p => p.status === "active").length + " منشور" },
    { label: "مخزون منخفض", value: low, note: "5 قطع أو أقل", warn: low > 0 },
    { label: "إجمالي الطلبات", value: TOTAL_ORDERS.toLocaleString("en-US"), note: "منذ بداية السنة" },
    { label: "الإيرادات (6 أشهر)", value: money(revenue), note: "+8.6% عن الشهر السابق" }
  ];
  $("#stats").innerHTML = cards.map(c => `
    <div class="stat ${c.warn ? "warn" : ""}">
      <span class="stat-label">${c.label}</span>
      <strong class="stat-value">${c.value}</strong>
      <span class="stat-note">${c.note}</span>
    </div>`).join("");

  const max = Math.max(...MONTHLY_SALES.map(m => m.value));
  $("#sales-chart").innerHTML = MONTHLY_SALES.map(m => `
    <div class="bar-col">
      <span class="bar-val">${(m.value / 1000).toFixed(1)}k</span>
      <div class="bar" style="height:${(m.value / max) * 100}%"></div>
      <span class="bar-label">${m.month}</span>
    </div>`).join("");

  const counts = CATEGORIES.map(c => ({ c, n: products.filter(p => p.category === c).length }));
  const maxC = Math.max(1, ...counts.map(x => x.n));
  $("#cat-chart").innerHTML = counts.map(x => `
    <div class="hbar-row">
      <span>${esc(x.c)}</span>
      <div class="hbar"><div style="width:${(x.n / maxC) * 100}%"></div></div>
      <strong>${x.n}</strong>
    </div>`).join("");

  const cls = { "مكتمل": "ok", "قيد الشحن": "info", "قيد المعالجة": "wait", "ملغي": "bad" };
  $("#orders-body").innerHTML = SEED_ORDERS.map(o => `
    <tr>
      <td>${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>${money(o.total)}</td>
      <td><span class="badge ${cls[o.status]}">${o.status}</span></td>
    </tr>`).join("");
}

// ---------- جدول المنتجات ----------
const pSearch = $("#p-search"), pCat = $("#p-category"), pStatus = $("#p-status");
pCat.innerHTML = `<option value="">كل التصنيفات</option>` + CATEGORIES.map(c => `<option>${c}</option>`).join("");
$("#f-category").innerHTML = CATEGORIES.map(c => `<option>${c}</option>`).join("");

function renderProducts() {
  const q = pSearch.value.trim();
  const list = products.filter(p =>
    p.name.includes(q) &&
    (!pCat.value || p.category === pCat.value) &&
    (!pStatus.value || p.status === pStatus.value)
  );
  $("#p-body").innerHTML = list.map(p => `
    <tr>
      <td>${p.id}</td>
      <td><strong>${esc(p.name)}</strong></td>
      <td>${esc(p.category)}</td>
      <td>${money(p.price)}</td>
      <td><span class="${p.stock <= 5 ? "low" : ""}">${p.stock}${p.stock <= 5 ? " (منخفض)" : ""}</span></td>
      <td><span class="badge ${p.status === "active" ? "ok" : "wait"}">${p.status === "active" ? "منشور" : "مسودة"}</span></td>
      <td class="actions">
        <button class="link" data-act="edit" data-id="${p.id}">تعديل</button>
        <button class="link danger" data-act="delete" data-id="${p.id}">حذف</button>
      </td>
    </tr>`).join("");
  $("#p-count").textContent = `${list.length} من ${products.length} منتج`;
  $("#p-empty").hidden = list.length > 0;
}
[pSearch, pCat, pStatus].forEach(el => el.addEventListener("input", renderProducts));

$("#p-body").addEventListener("click", e => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const id = Number(b.dataset.id);
  if (b.dataset.act === "edit") openForm(id);
  else openDelete(id);
});

// ---------- نافذة الإضافة / التعديل ----------
const dlg = $("#product-dialog"), form = $("#product-form");

function setErr(name, msg) {
  form.querySelector(`.err[data-for="${name}"]`).textContent = msg;
  form.elements[name].classList.toggle("invalid", !!msg);
}

function openForm(id) {
  editingId = id || null;
  form.reset();
  ["name", "price", "stock"].forEach(n => setErr(n, ""));
  $("#dialog-title").textContent = id ? "تعديل المنتج" : "إضافة منتج";
  if (id) {
    const p = products.find(x => x.id === id);
    form.name.value = p.name; form.category.value = p.category;
    form.status.value = p.status; form.price.value = p.price; form.stock.value = p.stock;
  }
  dlg.showModal();
  form.name.focus();
}

$("#add-btn").addEventListener("click", () => openForm());
$("#cancel-btn").addEventListener("click", () => dlg.close());
["name", "price", "stock"].forEach(n => form.elements[n].addEventListener("input", () => setErr(n, "")));

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const price = form.price.value, stock = form.stock.value;
  let ok = true;
  if (name.length < 2) { setErr("name", "أدخل اسماً من حرفين على الأقل."); ok = false; }
  if (price === "" || Number(price) < 0) { setErr("price", "أدخل سعراً صحيحاً."); ok = false; }
  if (stock === "" || Number(stock) < 0 || !Number.isInteger(Number(stock))) { setErr("stock", "أدخل كمية صحيحة (عدد صحيح)."); ok = false; }
  if (!ok) return;

  const data = { name, category: form.category.value, status: form.status.value, price: Number(price), stock: Number(stock) };
  if (editingId) {
    Object.assign(products.find(p => p.id === editingId), data);
    toast("تم تعديل المنتج");
  } else {
    products.push({ id: nextId++, ...data });
    toast("تمت إضافة المنتج");
  }
  save();
  dlg.close();
  renderProducts();
});

// ---------- الحذف ----------
const delDlg = $("#delete-dialog");
function openDelete(id) {
  deletingId = id;
  const p = products.find(x => x.id === id);
  $("#delete-text").textContent = `هل تريد حذف «${p.name}» نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`;
  delDlg.showModal();
}
$("#delete-cancel").addEventListener("click", () => delDlg.close());
$("#delete-confirm").addEventListener("click", () => {
  products = products.filter(p => p.id !== deletingId);
  save();
  delDlg.close();
  renderProducts();
  toast("تم حذف المنتج");
});

// ---------- إعادة البيانات + التنبيهات ----------
$("#reset-data").addEventListener("click", () => {
  products = SEED_PRODUCTS.map(p => ({ ...p }));
  nextId = products.length + 1;
  save();
  renderProducts();
  renderOverview();
  closeMenu();
  toast("تمت إعادة البيانات التجريبية");
});

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// ---------- التشغيل ----------
renderProducts();
renderOverview();
