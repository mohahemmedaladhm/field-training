const root = document.getElementById("cart-root");

function render() {
  const cart = getCart();
  if (!cart.length) {
    if (!root.querySelector(".confirm")) {
      root.innerHTML = `<div class="empty"><h2>سلتك فارغة</h2><p>لم تضف أي كتاب بعد.</p><a class="btn btn-primary btn-lg" href="books.html">تصفّح الكتب</a></div>`;
    }
    return;
  }
  const t = cartTotals(cart);
  const toFree = Math.max(0, FREE_SHIPPING_FROM - t.subtotal);
  root.innerHTML = `
    <div class="cart-grid">
      <div class="cart-list">
        ${cart.map(i => { const b = getBook(i.id); return `
          <article class="cart-item" data-id="${b.id}">
            <a href="book.html?id=${b.id}"><img src="images/${b.img}.jpg" alt=""></a>
            <div class="ci-info">
              <h3><a href="book.html?id=${b.id}">${b.title}</a></h3>
              <p class="author">${b.author}</p>
              <p class="muted">${usd(b.price)} للنسخة</p>
            </div>
            <div class="qty" role="group" aria-label="كمية ${b.title}">
              <button type="button" data-act="dec" aria-label="تقليل الكمية">−</button>
              <output>${i.qty}</output>
              <button type="button" data-act="inc" aria-label="زيادة الكمية">+</button>
            </div>
            <strong class="line-total">${usd(b.price * i.qty)}</strong>
            <button type="button" class="remove" data-act="remove" aria-label="حذف ${b.title} من السلة">✕</button>
          </article>`; }).join("")}
        <button class="btn btn-ghost" type="button" id="clear">إفراغ السلة</button>
      </div>

      <aside class="summary">
        <h2>ملخص الطلب</h2>
        <dl class="sum">
          <dt>عدد الكتب</dt><dd id="s-count">${t.count}</dd>
          <dt>المجموع الفرعي</dt><dd id="s-sub">${usd(t.subtotal)}</dd>
          <dt>الشحن</dt><dd id="s-ship">${t.shipping ? usd(t.shipping) : "مجاني"}</dd>
        </dl>
        <div class="sum-total"><span>الإجمالي</span><strong id="s-total">${usd(t.total)}</strong></div>
        ${toFree > 0 ? `<p class="note">أضف ${usd(toFree)} للحصول على شحن مجاني.</p>` : `<p class="note ok">طلبك مؤهل للشحن المجاني.</p>`}
        <button class="btn btn-primary btn-lg btn-block" type="button" id="checkout">إتمام الطلب</button>
        <form class="checkout" id="checkout-form" hidden novalidate>
          <h3>بيانات التوصيل</h3>
          <div class="field"><label for="c-name">الاسم الكامل *</label><input id="c-name" name="name" type="text" autocomplete="name"><small class="err" data-for="name"></small></div>
          <div class="field"><label for="c-phone">رقم الجوال *</label><input id="c-phone" name="phone" type="tel" dir="ltr" autocomplete="tel"><small class="err" data-for="phone"></small></div>
          <div class="field"><label for="c-addr">العنوان *</label><textarea id="c-addr" name="address" rows="2"></textarea><small class="err" data-for="address"></small></div>
          <button class="btn btn-primary btn-block" type="submit">تأكيد الطلب (الدفع عند الاستلام)</button>
        </form>
      </aside>
    </div>`;
}

root.addEventListener("click", e => {
  const btn = e.target.closest("[data-act], #clear, #checkout");
  if (!btn) return;
  if (btn.id === "clear") { saveCart([]); render(); return; }
  if (btn.id === "checkout") { const f = document.getElementById("checkout-form"); f.hidden = !f.hidden; if (!f.hidden) f.elements.name.focus(); return; }
  const id = Number(btn.closest(".cart-item").dataset.id);
  const cart = getCart(); const item = cart.find(i => i.id === id);
  if (btn.dataset.act === "inc") item.qty = Math.min(20, item.qty + 1);
  if (btn.dataset.act === "dec") item.qty = Math.max(1, item.qty - 1);
  const next = btn.dataset.act === "remove" ? cart.filter(i => i.id !== id) : cart;
  saveCart(next); render();
});

root.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target; const v = Object.fromEntries(new FormData(form)); const err = {};
  if (!v.name || v.name.trim().split(/\s+/).length < 2) err.name = "أدخل الاسم الكامل (اسمان على الأقل).";
  if (!/^\+?[\d\s-]{8,16}$/.test((v.phone || "").trim())) err.phone = "أدخل رقم جوال صحيحاً.";
  if (!v.address || v.address.trim().length < 6) err.address = "أدخل عنواناً واضحاً.";
  ["name", "phone", "address"].forEach(n => {
    form.querySelector(`.err[data-for="${n}"]`).textContent = err[n] || "";
    form.elements[n].classList.toggle("invalid", !!err[n]);
  });
  const first = ["name", "phone", "address"].find(n => err[n]);
  if (first) { form.elements[first].focus(); return; }

  const t = cartTotals(); const ref = "BK-" + Math.floor(10000 + Math.random() * 90000);
  const items = getCart().map(i => `${getBook(i.id).title} × ${i.qty}`);
  saveCart([]);
  root.innerHTML = `
    <div class="confirm" tabindex="-1">
      <h2>تم استلام طلبك</h2>
      <p>رقم الطلب: <strong dir="ltr">${ref}</strong></p>
      <dl class="confirm-list" id="confirm-list"></dl>
      <p class="note ok">سنتواصل معك على ${v.phone.trim().replace(/[<>&"]/g, "")} لتأكيد موعد التوصيل. الدفع عند الاستلام.</p>
      <a class="btn btn-primary" href="books.html">متابعة التسوق</a>
    </div>`;
  const dl = document.getElementById("confirm-list");
  [["الكتب", items.join("، ")], ["الإجمالي", usd(t.total) + (t.shipping ? " (شامل الشحن)" : " (شحن مجاني)")], ["الاسم", v.name.trim()], ["العنوان", v.address.trim()]]
    .forEach(([k, val]) => { const dt = document.createElement("dt"); dt.textContent = k; const dd = document.createElement("dd"); dd.textContent = val; dl.append(dt, dd); });
  root.querySelector(".confirm").focus();
  window.scrollTo({ top: 0 });
});

render();
