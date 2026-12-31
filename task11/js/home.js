const qBrand = document.getElementById("q-brand");
const qPrice = document.getElementById("q-price");
const qYear = document.getElementById("q-year");
brandsList().forEach(b => qBrand.insertAdjacentHTML("beforeend", `<option>${b}</option>`));
[20000, 30000, 40000, 50000, 70000].forEach(p => qPrice.insertAdjacentHTML("beforeend", `<option value="${p}">${usd(p)}</option>`));
for (let y = 2023; y >= 2019; y--) qYear.insertAdjacentHTML("beforeend", `<option>${y}</option>`);

document.getElementById("featured").innerHTML = CARS.filter(c => c.tag).slice(0, 4).map(carCard).join("");
document.getElementById("brands").innerHTML = brandsList().map(b => {
  const n = CARS.filter(c => c.brand === b).length;
  return `<a class="brand" href="cars.html?brand=${encodeURIComponent(b)}"><strong>${b}</strong><span>${n} ${n === 1 ? "سيارة" : "سيارات"}</span></a>`;
}).join("");

document.getElementById("stat-cars").textContent = CARS.length;
document.getElementById("stat-brands").textContent = brandsList().length;
