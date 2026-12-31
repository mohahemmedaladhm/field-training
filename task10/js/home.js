const homeCat = document.getElementById("home-cat");
CATEGORIES.forEach(c => homeCat.insertAdjacentHTML("beforeend", `<option>${c}</option>`));
document.getElementById("popular-grid").innerHTML = [3, 8, 2, 5].map(id => tripCard(getTrip(id))).join("");
document.getElementById("offers-grid").innerHTML = TRIPS.filter(t => t.oldPrice).map(tripCard).join("");
