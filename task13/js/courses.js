const $ = id => document.getElementById(id);
const q = $("q"), level = $("level"), sort = $("sort"), pillsEl = $("cat-pills");
let activeCat = "";
LEVELS.forEach(l => level.insertAdjacentHTML("beforeend", `<option>${l}</option>`));

const params = new URLSearchParams(location.search);
q.value = params.get("q") || "";
if (CATEGORIES.includes(params.get("cat"))) activeCat = params.get("cat");

function renderPills() {
  const all = [{ k: "", n: COURSES.length }].concat(CATEGORIES.map(c => ({ k: c, n: COURSES.filter(x => x.cat === c).length })));
  pillsEl.innerHTML = all.map(p => `<button type="button" class="cat-pill ${p.k === activeCat ? "active" : ""}" data-cat="${p.k}" role="tab" aria-selected="${p.k === activeCat}">${p.k || "الكل"} <small>${p.n}</small></button>`).join("");
}
pillsEl.addEventListener("click", e => { const b = e.target.closest(".cat-pill"); if (!b) return; activeCat = b.dataset.cat; renderPills(); render(); });

function render() {
  const term = norm(q.value.trim());
  let list = COURSES.filter(c =>
    (!activeCat || c.cat === activeCat) && (!level.value || c.level === level.value) &&
    (!term || norm(`${c.title} ${c.desc} ${getTrainer(c.trainer).name} ${c.cat}`).includes(term)));
  if (sort.value === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sort.value === "low") list.sort((a, b) => a.price - b.price);
  if (sort.value === "students") list.sort((a, b) => b.students - a.students);
  $("rows").innerHTML = list.map(courseRow).join("");
  $("count").textContent = `${list.length} من ${COURSES.length} دورة`;
  $("empty").hidden = list.length > 0;
}
[q, level, sort].forEach(el => el.addEventListener("input", render));
$("reset").addEventListener("click", () => { q.value = ""; level.value = ""; sort.value = "default"; activeCat = ""; renderPills(); render(); });
renderPills(); render();
