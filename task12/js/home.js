// أغلفة الصفحة الأولى
const heroIds = [4, 8, 6];
document.getElementById("hero-covers").innerHTML = heroIds.map(id => `<img src="images/${getBook(id).img}.jpg" alt="">`).join("");

document.getElementById("cats").innerHTML = CATEGORIES.map(c => {
  const n = BOOKS.filter(b => b.cat === c.key).length;
  return `<a class="cat" href="books.html?cat=${encodeURIComponent(c.key)}" style="--c:${c.color}">
    <strong>${c.key}</strong><span>${c.note}</span><small>${n} ${n === 1 ? "كتاب" : "كتب"}</small></a>`;
}).join("");

document.getElementById("best").innerHTML = BOOKS.filter(b => !b.oldPrice).sort((a, b) => b.reviews - a.reviews).slice(0, 4).map(bookCard).join("");
document.getElementById("sale").innerHTML = BOOKS.filter(b => b.oldPrice).slice(0, 4).map(bookCard).join("");
