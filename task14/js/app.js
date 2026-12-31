const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s).toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");

const ICON_EDIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
const ICON_TRASH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';

const state = {
  q: "", priority: "", sort: "manual", overdueOnly: false,
  view: (() => { try { return localStorage.getItem("taskboard-view") === "list" ? "list" : "board"; } catch (e) { return "board"; } })(),
  activeCol: "doing"
};

// ---------- أدوات التاريخ ----------
const daysUntil = iso => Math.round((new Date(iso + "T00:00:00") - new Date(todayISO() + "T00:00:00")) / 86400000);
const isOverdue = t => t.status !== "done" && t.due && daysUntil(t.due) < 0;
function dueLabel(t) {
  if (!t.due) return { text: "بدون تاريخ", cls: "none" };
  const d = daysUntil(t.due);
  const fmt = new Date(t.due + "T00:00:00").toLocaleDateString("ar", { day: "numeric", month: "long" });
  if (t.status === "done") return { text: fmt, cls: "done" };
  if (d < 0) return { text: `متأخرة ${Math.abs(d)} ${Math.abs(d) === 1 ? "يوم" : "أيام"}`, cls: "overdue" };
  if (d === 0) return { text: "اليوم", cls: "soon" };
  if (d === 1) return { text: "غداً", cls: "soon" };
  return { text: fmt, cls: "" };
}

// ---------- التصفية والترتيب ----------
function visibleTasks() {
  const q = norm(state.q.trim());
  return tasks.filter(t =>
    (!q || norm(t.title + " " + t.desc).includes(q)) &&
    (!state.priority || t.priority === state.priority) &&
    (!state.overdueOnly || isOverdue(t)));
}
function sortList(list) {
  const rank = t => PRIORITIES.find(p => p.key === t.priority).rank;
  const l = list.slice();
  if (state.sort === "due") l.sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
  else if (state.sort === "priority") l.sort((a, b) => rank(a) - rank(b));
  else if (state.sort === "newest") l.sort((a, b) => b.created.localeCompare(a.created));
  else l.sort((a, b) => a.order - b.order);
  return l;
}

// ---------- العرض ----------
function statusSelect(t) {
  return `<select class="status-select" data-act="status" aria-label="نقل «${esc(t.title)}» إلى">${STATUSES.map(s => `<option value="${s.key}" ${s.key === t.status ? "selected" : ""}>${s.label}</option>`).join("")}</select>`;
}
function actions(t) {
  return `<div class="tc-actions"><button type="button" class="icon-btn sm" data-act="edit" aria-label="تعديل «${esc(t.title)}»">${ICON_EDIT}</button><button type="button" class="icon-btn sm danger" data-act="delete" aria-label="حذف «${esc(t.title)}»">${ICON_TRASH}</button></div>`;
}
function cardHTML(t) {
  const due = dueLabel(t);
  return `
  <article class="task-card prio-${t.priority} ${t.status === "done" ? "is-done" : ""}" draggable="true" data-id="${t.id}">
    <div class="tc-top"><span class="badge badge-${t.priority}">${priorityLabel(t.priority)}</span>${actions(t)}</div>
    <h3>${esc(t.title)}</h3>
    ${t.desc ? `<p class="tc-desc">${esc(t.desc)}</p>` : ""}
    <div class="tc-foot"><span class="due ${due.cls}">${due.text}</span>${statusSelect(t)}</div>
  </article>`;
}
function rowHTML(t) {
  const due = dueLabel(t);
  return `
  <article class="row-item prio-${t.priority} ${t.status === "done" ? "is-done" : ""}" data-id="${t.id}">
    <div class="ri-main"><h3>${esc(t.title)}</h3>${t.desc ? `<p class="tc-desc">${esc(t.desc)}</p>` : ""}</div>
    <span class="badge badge-${t.priority}">${priorityLabel(t.priority)}</span>
    <span class="due ${due.cls}">${due.text}</span>
    ${statusSelect(t)}
    ${actions(t)}
  </article>`;
}

function renderStats() {
  const c = k => tasks.filter(t => t.status === k).length;
  const overdue = tasks.filter(isOverdue).length;
  const items = [["الكل", tasks.length, ""], ["قيد التنفيذ", c("doing"), "doing"], ["منتهية", c("done"), "done"], ["مؤجلة", c("postponed"), "postponed"], ["متأخرة", overdue, overdue ? "late" : ""]];
  $("stats").innerHTML = items.map(([l, n, k]) => `<div class="stat ${k}"><strong>${n}</strong><span>${l}</span></div>`).join("");
  const pct = tasks.length ? Math.round((c("done") / tasks.length) * 100) : 0;
  $("progress-text").textContent = pct + "%";
  $("progress-bar").style.width = pct + "%";
  document.querySelector(".progress").setAttribute("aria-valuenow", pct);
}

function renderBoard() {
  const vis = visibleTasks();
  $("board").innerHTML = STATUSES.map(s => {
    const list = sortList(vis.filter(t => t.status === s.key));
    const total = tasks.filter(t => t.status === s.key).length;
    return `
    <section class="col col-${s.key} ${state.activeCol === s.key ? "is-active" : ""}" data-status="${s.key}" aria-label="${s.label}">
      <header class="col-head"><h2>${s.label} <span class="count" aria-label="${list.length} مهمة">${list.length}${list.length !== total ? ` / ${total}` : ""}</span></h2>
        <button type="button" class="icon-btn sm" data-add="${s.key}" aria-label="إضافة مهمة إلى ${s.label}">+</button></header>
      <div class="col-list" data-status="${s.key}">${list.length ? list.map(cardHTML).join("") : `<p class="col-empty">${total ? "لا نتائج مطابقة" : "لا توجد مهام هنا. اسحب مهمة إلى هذا العمود أو أضف واحدة."}</p>`}</div>
    </section>`;
  }).join("");
}

function renderList() {
  let list = visibleTasks();
  if (state.sort === "manual") list = list.sort((a, b) => STATUSES.findIndex(s => s.key === a.status) - STATUSES.findIndex(s => s.key === b.status) || a.order - b.order);
  else list = sortList(list);
  $("list-view").innerHTML = list.length ? list.map(rowHTML).join("") : `<p class="col-empty">لا توجد مهام مطابقة.</p>`;
}

function renderTabs() {
  const vis = visibleTasks();
  $("col-tabs").innerHTML = STATUSES.map(s => `<button type="button" role="tab" class="${state.activeCol === s.key ? "active" : ""}" aria-selected="${state.activeCol === s.key}" data-col="${s.key}">${s.label} <small>${vis.filter(t => t.status === s.key).length}</small></button>`).join("");
}

function render() {
  const board = state.view === "board";
  $("board").hidden = !board; $("list-view").hidden = board; $("col-tabs").hidden = !board;
  $("view-board").setAttribute("aria-pressed", board); $("view-list").setAttribute("aria-pressed", !board);
  renderStats(); renderTabs();
  if (board) renderBoard(); else renderList();
}

// ---------- الإشعار مع تراجع ----------
let toastTimer;
function showToast(text, actionLabel, action) {
  const t = $("toast"), b = $("toast-action");
  $("toast-text").textContent = text; t.hidden = false;
  if (actionLabel) { b.hidden = false; b.textContent = actionLabel; b.onclick = () => { action(); hideToast(); }; } else { b.hidden = true; b.onclick = null; }
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, actionLabel ? 6000 : 2500);
}
function hideToast() { $("toast").hidden = true; }

// ---------- نافذة الإضافة/التعديل ----------
const dlg = $("task-dialog"), form = $("task-form");
let editingId = null;
$("f-status").innerHTML = STATUSES.map(s => `<option value="${s.key}">${s.label}</option>`).join("");
$("f-prio").innerHTML = PRIORITIES.map(p => `<option value="${p.key}">${p.label}</option>`).join("");

function setErr(name, msg) {
  form.querySelector(`.err[data-for="${name}"]`).textContent = msg || "";
  form.elements[name].classList.toggle("invalid", !!msg);
}
function openDialog(task, status) {
  editingId = task ? task.id : null;
  form.reset(); ["title", "desc", "due"].forEach(n => setErr(n, ""));
  $("dialog-title").textContent = task ? "تعديل المهمة" : "مهمة جديدة";
  form.title.value = task ? task.title : ""; form.desc.value = task ? task.desc : "";
  form.status.value = task ? task.status : status || "doing";
  form.priority.value = task ? task.priority : "medium";
  form.due.value = task ? task.due : "";
  $("desc-count").textContent = form.desc.value.length;
  dlg.showModal(); form.title.focus();
}
form.desc.addEventListener("input", () => { $("desc-count").textContent = form.desc.value.length; setErr("desc", ""); });
form.title.addEventListener("input", () => setErr("title", ""));
form.due.addEventListener("input", () => setErr("due", ""));
$("cancel-btn").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // النقر على الخلفية

form.addEventListener("submit", e => {
  e.preventDefault();
  const title = form.title.value.trim(), desc = form.desc.value.trim(), due = form.due.value;
  let ok = true;
  if (title.length < 2) { setErr("title", title ? "العنوان قصير جداً (حرفان على الأقل)." : "أدخل عنوان المهمة."); ok = false; }
  if (desc.length > 300) { setErr("desc", "الوصف أطول من 300 حرف."); ok = false; }
  if (due && (isNaN(new Date(due)) || due.length !== 10)) { setErr("due", "تاريخ غير صحيح."); ok = false; }
  if (!ok) { (form.querySelector(".invalid") || form.title).focus(); return; }
  const data = { title, desc, due, status: form.status.value, priority: form.priority.value };
  if (editingId) { updateTask(editingId, data); showToast("تم حفظ التعديلات"); }
  else { addTask(data); showToast("تمت إضافة المهمة"); }
  dlg.close(); render();
});

// ---------- الأحداث العامة ----------
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"); if (add) { openDialog(null, add.dataset.add); return; }
  const tab = e.target.closest("[data-col]"); if (tab) { state.activeCol = tab.dataset.col; render(); return; }
  const btn = e.target.closest("button[data-act]"); if (!btn) return;
  const id = btn.closest("[data-id]").dataset.id, t = tasks.find(x => x.id === id);
  if (btn.dataset.act === "edit") openDialog(t);
  if (btn.dataset.act === "delete") {
    const removed = removeTask(id); render();
    showToast(`تم حذف «${removed.title}»`, "تراجع", () => { restoreTasks([removed]); render(); });
  }
});
document.addEventListener("change", e => {
  const sel = e.target.closest("select[data-act=status]"); if (!sel) return;
  const id = sel.closest("[data-id]").dataset.id;
  moveTask(id, sel.value); render(); showToast("تم نقل المهمة إلى «" + statusLabel(sel.value) + "»");
});

$("add-btn").addEventListener("click", () => openDialog(null, state.activeCol));
$("search").addEventListener("input", e => { state.q = e.target.value; render(); });
$("f-priority").addEventListener("input", e => { state.priority = e.target.value; render(); });
$("f-sort").addEventListener("input", e => { state.sort = e.target.value; render(); });
$("f-overdue").addEventListener("input", e => { state.overdueOnly = e.target.checked; render(); });
$("view-board").addEventListener("click", () => { state.view = "board"; try { localStorage.setItem("taskboard-view", "board"); } catch (e) {} render(); });
$("view-list").addEventListener("click", () => { state.view = "list"; try { localStorage.setItem("taskboard-view", "list"); } catch (e) {} render(); });

$("clear-done").addEventListener("click", () => {
  const removed = clearDone(); render();
  if (removed.length) showToast(`تم حذف ${removed.length} مهمة منتهية`, "تراجع", () => { restoreTasks(removed); render(); });
  else showToast("لا توجد مهام منتهية");
});
$("reset-demo").addEventListener("click", () => { resetDemo(); render(); showToast("تمت إعادة البيانات التجريبية"); });

// ---------- الوضع الليلي ----------
const themeBtn = $("theme-btn");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.setAttribute("aria-pressed", t === "dark");
  themeBtn.textContent = t === "dark" ? "☀" : "☾";
  themeBtn.setAttribute("title", t === "dark" ? "الوضع النهاري" : "الوضع الليلي");
}
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next); try { localStorage.setItem("taskboard-theme", next); } catch (e) {}
});
applyTheme(document.documentElement.getAttribute("data-theme"));

// ---------- السحب والإفلات ----------
const board = $("board"), dropLine = document.createElement("div");
dropLine.className = "drop-line";
let dragId = null;
const clearDrag = () => { dropLine.remove(); board.querySelectorAll(".drag-over").forEach(c => c.classList.remove("drag-over")); };

board.addEventListener("dragstart", e => {
  const card = e.target.closest(".task-card"); if (!card) return;
  dragId = card.dataset.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragId);
  setTimeout(() => card.classList.add("dragging"), 0);
});
board.addEventListener("dragend", () => { dragId = null; board.querySelectorAll(".dragging").forEach(c => c.classList.remove("dragging")); clearDrag(); });
board.addEventListener("dragover", e => {
  const list = e.target.closest(".col-list"); if (!list || !dragId) return;
  e.preventDefault(); e.dataTransfer.dropEffect = "move";
  board.querySelectorAll(".drag-over").forEach(c => c.classList.remove("drag-over")); list.classList.add("drag-over");
  if (state.sort !== "manual") { dropLine.remove(); return; }
  const cards = [...list.querySelectorAll(".task-card:not(.dragging)")];
  const after = cards.find(c => { const r = c.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; });
  if (after) list.insertBefore(dropLine, after); else list.appendChild(dropLine);
});
board.addEventListener("dragleave", e => { if (!board.contains(e.relatedTarget)) clearDrag(); });
board.addEventListener("drop", e => {
  const list = e.target.closest(".col-list"); if (!list || !dragId) return;
  e.preventDefault();
  let beforeId = null;
  if (state.sort === "manual" && dropLine.parentNode === list) { const next = dropLine.nextElementSibling; if (next && next.dataset && next.dataset.id) beforeId = next.dataset.id; }
  const id = dragId; dragId = null; clearDrag();
  moveTask(id, list.dataset.status, beforeId); render();
  showToast("تم نقل المهمة إلى «" + statusLabel(list.dataset.status) + "»");
});

render();
