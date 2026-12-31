const q = document.getElementById("f-q");
const cat = document.getElementById("f-cat");
const sort = document.getElementById("f-sort");
const offers = document.getElementById("f-offers");
const grid = document.getElementById("trips-grid");

CATEGORIES.forEach(c => cat.insertAdjacentHTML("beforeend", `<option>${c}</option>`));

// قراءة القيم من الرابط (من الصفحة الرئيسية أو قائمة العروض)
const params = new URLSearchParams(location.search);
q.value = params.get("q") || "";
if (CATEGORIES.includes(params.get("cat"))) cat.value = params.get("cat");
offers.checked = params.get("offers") === "1";

function render() {
  const term = q.value.trim();
  let list = TRIPS.filter(t =>
    (!term || (t.title + t.dest + t.country).includes(term)) &&
    (!cat.value || t.cat === cat.value) &&
    (!offers.checked || t.oldPrice)
  );
  if (sort.value === "low") list.sort((a, b) => a.price - b.price);
  if (sort.value === "high") list.sort((a, b) => b.price - a.price);
  if (sort.value === "rating") list.sort((a, b) => b.rating - a.rating);
  grid.innerHTML = list.map(tripCard).join("");
  document.getElementById("count").textContent = `${list.length} رحلة`;
  document.getElementById("empty").hidden = list.length > 0;
}
[q, cat, sort, offers].forEach(el => el.addEventListener("input", render));
render();
