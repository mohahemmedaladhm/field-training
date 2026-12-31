const $ = id => document.getElementById(id);
const fQ = $("f-q"), fBrand = $("f-brand"), fBody = $("f-body"), fYear = $("f-year"), fPrice = $("f-price"), fSort = $("f-sort");
const priceOut = $("f-price-out"), grid = $("cars-grid");

// تعبئة الفلاتر
brandsList().forEach(b => fBrand.insertAdjacentHTML("beforeend", `<option>${b}</option>`));
BODY_TYPES.forEach(b => fBody.insertAdjacentHTML("beforeend", `<option>${b}</option>`));
for (let y = 2023; y >= 2019; y--) fYear.insertAdjacentHTML("beforeend", `<option>${y}</option>`);
fPrice.min = PRICE_MIN; fPrice.max = PRICE_MAX; fPrice.step = PRICE_STEP; fPrice.value = PRICE_MAX;

// قراءة القيم من الرابط (من الصفحة الرئيسية)
const params = new URLSearchParams(location.search);
if (brandsList().includes(params.get("brand"))) fBrand.value = params.get("brand");
if (params.get("year")) fYear.value = params.get("year");
const mp = Number(params.get("maxprice"));
if (mp >= PRICE_MIN && mp <= PRICE_MAX) fPrice.value = mp;

function render() {
  const term = fQ.value.trim();
  const maxP = Number(fPrice.value);
  priceOut.textContent = maxP >= PRICE_MAX ? "أي سعر" : usd(maxP);
  let list = CARS.filter(c =>
    (!term || (c.brand + " " + c.model).includes(term)) &&
    (!fBrand.value || c.brand === fBrand.value) &&
    (!fBody.value || c.body === fBody.value) &&
    (!fYear.value || c.year >= Number(fYear.value)) &&
    c.price <= maxP
  );
  const s = fSort.value;
  if (s === "low") list.sort((a, b) => a.price - b.price);
  if (s === "high") list.sort((a, b) => b.price - a.price);
  if (s === "new") list.sort((a, b) => b.year - a.year);
  if (s === "km") list.sort((a, b) => a.km - b.km);
  grid.innerHTML = list.map(carCard).join("");
  $("count").textContent = `${list.length} من ${CARS.length} سيارة`;
  $("empty").hidden = list.length > 0;
}
[fQ, fBrand, fBody, fYear, fPrice, fSort].forEach(el => el.addEventListener("input", render));

function reset() {
  fQ.value = ""; fBrand.value = ""; fBody.value = ""; fYear.value = ""; fPrice.value = PRICE_MAX; fSort.value = "default";
  render();
}
$("f-reset").addEventListener("click", reset);
$("empty-reset").addEventListener("click", reset);

// إظهار الفلاتر على الجوال
const toggle = $("filters-toggle"), panel = $("filters");
const syncPanel = () => { if (window.innerWidth > 900) { panel.classList.remove("open"); toggle.setAttribute("aria-expanded", "true"); } else if (toggle.getAttribute("aria-expanded") === "true" && !panel.classList.contains("open")) toggle.setAttribute("aria-expanded", "false"); };
toggle.addEventListener("click", () => { const o = panel.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
window.addEventListener("resize", syncPanel); syncPanel();
render();
