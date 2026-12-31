const root = document.getElementById("book-root");
const book = getBook(new URLSearchParams(location.search).get("id"));

if (!book) {
  root.innerHTML = `<div class="empty"><h1>الكتاب غير موجود</h1><p>الرابط غير صحيح أو أن الكتاب لم يعد متوفراً.</p><a class="btn btn-primary" href="books.html">تصفّح الكتب</a></div>`;
} else {
  document.title = `${book.title} | ${STORE_NAME}`;
  const off = book.oldPrice ? Math.round((1 - book.price / book.oldPrice) * 100) : 0;
  const related = BOOKS.filter(b => b.id !== book.id && b.cat === book.cat)
    .concat(BOOKS.filter(b => b.id !== book.id && b.cat !== book.cat)).slice(0, 4);

  root.innerHTML = `
    <nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a> / <a href="books.html?cat=${encodeURIComponent(book.cat)}">${book.cat}</a> / <span>${book.title}</span></nav>
    <div class="detail-grid">
      <div class="detail-cover"><img src="images/${book.img}.jpg" alt="غلاف كتاب ${book.title}">${off ? `<span class="chip chip-off">-${off}%</span>` : ""}</div>
      <div class="detail-info">
        <p class="book-cat" style="color:${catColor(book.cat)}">${book.cat}</p>
        <h1>${book.title}</h1>
        <p class="orig" dir="ltr">${book.orig}</p>
        <p class="author">تأليف: <strong>${book.author}</strong></p>
        <p class="rating">★ ${book.rating.toFixed(1)} <small>(${book.reviews.toLocaleString("en-US")} تقييم)</small></p>
        <div class="price big"><strong>${usd(book.price)}</strong>${book.oldPrice ? `<del>${usd(book.oldPrice)}</del>` : ""}</div>
        <p class="lead">${book.desc}</p>
        <div class="buy">
          <div class="qty" role="group" aria-label="الكمية">
            <button type="button" id="q-dec" aria-label="تقليل الكمية">−</button>
            <output id="q-val" aria-live="polite">1</output>
            <button type="button" id="q-inc" aria-label="زيادة الكمية">+</button>
          </div>
          <button class="btn btn-primary btn-lg" type="button" id="add-btn">أضف إلى السلة</button>
          <a class="btn btn-outline btn-lg" href="cart.html">اذهب للسلة</a>
        </div>
        <dl class="facts">
          <div><dt>عدد الصفحات</dt><dd>${book.pages}</dd></div>
          <div><dt>سنة النشر الأصلية</dt><dd>${book.year}</dd></div>
          <div><dt>اللغة</dt><dd>الإنجليزية (طبعة أصلية)</dd></div>
          <div><dt>المجال</dt><dd>${book.cat}</dd></div>
        </dl>
      </div>
    </div>
    <section class="related"><h2>كتب قد تعجبك</h2><div class="books">${related.map(bookCard).join("")}</div></section>`;

  let qty = 1;
  const qv = document.getElementById("q-val");
  document.getElementById("q-inc").addEventListener("click", () => { qty = Math.min(20, qty + 1); qv.textContent = qty; });
  document.getElementById("q-dec").addEventListener("click", () => { qty = Math.max(1, qty - 1); qv.textContent = qty; });
  document.getElementById("add-btn").addEventListener("click", () => addToCart(book.id, qty));
}
