const $ = id => document.getElementById(id);
const q = $("q"), sortEl = $("sort"), saleEl = $("sale"), tabsEl = $("tabs"), grid = $("grid");
let activeCat = "";

// تبويبات المجالات
function renderTabs() {
  const all = [{ key: "", label: "الكل", n: BOOKS.length }].concat(CATEGORIES.map(c => ({ key: c.key, label: c.key, n: BOOKS.filter(b => b.cat === c.key).length })));
  tabsEl.innerHTML = all.map(t => `<button type="button" class="tab ${t.key === activeCat ? "active" : ""}" data-cat="${t.key}" role="tab" aria-selected="${t.key === activeCat}">${t.label} <small>${t.n}</small></button>`).join("");
}
tabsEl.addEventListener("click", e => {
  const b = e.target.closest(".tab"); if (!b) return;
  activeCat = b.dataset.cat; renderTabs(); render();
});

// قراءة الرابط
const params = new URLSearchParams(location.search);
q.value = params.get("q") || "";
if (CATEGORIES.some(c => c.key === params.get("cat"))) activeCat = params.get("cat");
saleEl.checked = params.get("sale") === "1";

function render() {
  const term = norm(q.value.trim());
  let list = BOOKS.filter(b =>
    (!activeCat || b.cat === activeCat) &&
    (!saleEl.checked || b.oldPrice) &&
    (!term || norm(`${b.title} ${b.orig} ${b.author} ${b.cat}`).includes(term))
  );
  const s = sortEl.value;
  if (s === "low") list.sort((a, b) => a.price - b.price);
  if (s === "high") list.sort((a, b) => b.price - a.price);
  if (s === "rating") list.sort((a, b) => b.rating - a.rating);
  if (s === "title") list.sort((a, b) => a.title.localeCompare(b.title, "ar"));
  grid.innerHTML = list.map(bookCard).join("");
  $("count").textContent = `${list.length} من ${BOOKS.length} كتاب`;
  $("empty").hidden = list.length > 0;
}
[q, sortEl, saleEl].forEach(el => el.addEventListener("input", render));
$("reset").addEventListener("click", () => { q.value = ""; sortEl.value = "default"; saleEl.checked = false; activeCat = ""; renderTabs(); render(); });
renderTabs(); render();
