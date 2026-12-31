// ===== السلة (محفوظة في المتصفح) =====
const CART_KEY = "suttoor-cart";
function getCart() {
  try {
    const c = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(c) ? c.filter(i => getBook(i.id) && i.qty > 0) : [];
  } catch (e) { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateBadge();
}
function addToCart(id, qty = 1) {
  const cart = getCart();
  const item = cart.find(i => i.id === Number(id));
  if (item) item.qty = Math.min(20, item.qty + qty); else cart.push({ id: Number(id), qty });
  saveCart(cart);
  toast(`تمت إضافة «${getBook(id).title}» إلى السلة`);
}
function cartTotals(cart = getCart()) {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + getBook(i.id).price * i.qty, 0);
  const shipping = count === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
function updateBadge() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = cartTotals().count;
}

// ===== إشعار صغير =====
let toastTimer;
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// ===== قائمة الجوال =====
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
});

// ===== زر "أضف للسلة" في أي بطاقة (تفويض الأحداث) =====
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  addToCart(btn.dataset.add, Number(btn.dataset.qty) || 1);
});

updateBadge();
