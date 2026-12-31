// ===== عدّاد السلة (بيضل محفوظ بين الصفحات) =====
const cartText = document.getElementById('cartCount');
let cart = Number(localStorage.getItem('cart')) || 0;
cartText.textContent = cart;

const qtyEl = document.getElementById('qty');

document.querySelectorAll('.add-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    // بصفحة المنتج بنضيف الكمية المختارة، وبالرئيسية قطعة وحدة
    cart += qtyEl ? Number(qtyEl.textContent) : 1;
    localStorage.setItem('cart', cart);
    cartText.textContent = cart;

    btn.textContent = 'تمت الإضافة ✓';
    setTimeout(function () { btn.textContent = 'أضف للسلة'; }, 1200);
  });
});

// ===== صفحة المنتج: الكمية والسعر =====
const priceEl = document.getElementById('price');

if (priceEl) {
  const sizes = document.querySelectorAll('input[name="size"]');

  function updatePrice() {
    const chosen = document.querySelector('input[name="size"]:checked');
    const total = Number(chosen.dataset.price) * Number(qtyEl.textContent);
    priceEl.textContent = total + ' ₪';
  }

  document.getElementById('plus').addEventListener('click', function () {
    qtyEl.textContent = Number(qtyEl.textContent) + 1;
    updatePrice();
  });

  document.getElementById('minus').addEventListener('click', function () {
    if (Number(qtyEl.textContent) > 1) {
      qtyEl.textContent = Number(qtyEl.textContent) - 1;
      updatePrice();
    }
  });

  sizes.forEach(function (s) { s.addEventListener('change', updatePrice); });
}

// ===== صفحة المنتجات: الفلترة حسب القسم من الرابط (?cat=...) =====
const list = document.getElementById('list');

if (list) {
  const cat = new URLSearchParams(location.search).get('cat') || 'all';
  let shown = 0;

  list.querySelectorAll('.product').forEach(function (p) {
    const match = cat === 'all' || p.dataset.cat === cat;
    p.hidden = !match;
    if (match) shown++;
  });

  document.querySelectorAll('.chip').forEach(function (c) {
    const on = c.dataset.cat === cat;
    c.classList.toggle('active', on);
    if (on) document.getElementById('catTitle').textContent = c.textContent;
  });

  document.getElementById('empty').hidden = shown > 0;
}
