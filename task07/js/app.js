const state = { category: "all", search: "", sort: "default", cart: [] };

const grid = document.getElementById("grid");
const chipsBox = document.getElementById("chips");
const countEl = document.getElementById("result-count");
const emptyEl = document.getElementById("empty");

// ---------- السلة المحفوظة ----------
try {
  state.cart = JSON.parse(localStorage.getItem("khait-cart")) || [];
} catch (e) {
  state.cart = [];
}
const saveCart = () => {
  try { localStorage.setItem("khait-cart", JSON.stringify(state.cart)); } catch (e) {}
};

// ---------- التصنيفات ----------
function renderChips() {
  chipsBox.innerHTML = CATEGORIES.map(c =>
    `<button class="chip ${c.key === state.category ? "active" : ""}" data-key="${c.key}" role="tab" aria-selected="${c.key === state.category}">${c.label}</button>`
  ).join("");
}
chipsBox.addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.category = btn.dataset.key;
  renderChips();
  renderProducts();
});

// ---------- المنتجات ----------
function getVisible() {
  let list = PRODUCTS.filter(p =>
    (state.category === "all" || p.category === state.category) &&
    p.name.includes(state.search.trim())
  );
  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const list = getVisible();
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="tag ${p.tag === "خصم" ? "tag-sale" : ""}">${p.tag}</span>` : ""}
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="price-row">
          <strong>${p.price} ₪</strong>
          ${p.oldPrice ? `<del>${p.oldPrice} ₪</del>` : ""}
        </div>
        <button class="btn btn-dark add-btn" data-id="${p.id}">أضف إلى السلة</button>
      </div>
    </article>`).join("");
  countEl.textContent = `${list.length} منتج`;
  emptyEl.hidden = list.length !== 0;
}

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
  btn.textContent = "تمت الإضافة ✓";
  setTimeout(() => (btn.textContent = "أضف إلى السلة"), 1200);
});

document.getElementById("search").addEventListener("input", e => {
  state.search = e.target.value;
  renderProducts();
});
document.getElementById("sort").addEventListener("change", e => {
  state.sort = e.target.value;
  renderProducts();
});

// ---------- السلة ----------
const cartEl = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cart-items");
const cartMsg = document.getElementById("cart-msg");

function addToCart(id) {
  const found = state.cart.find(i => i.id === id);
  if (found) found.qty++;
  else state.cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  let total = 0, count = 0;
  cartItems.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    total += p.price * item.qty;
    count += item.qty;
    return `
      <li class="cart-item">
        <img src="${p.image}" alt="">
        <div class="cart-item-info">
          <span>${p.name}</span>
          <strong>${p.price * item.qty} ₪</strong>
        </div>
        <div class="qty">
          <button data-act="dec" data-id="${p.id}" aria-label="تقليل الكمية">−</button>
          <span>${item.qty}</span>
          <button data-act="inc" data-id="${p.id}" aria-label="زيادة الكمية">+</button>
        </div>
      </li>`;
  }).join("");
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = total + " ₪";
  document.getElementById("cart-empty").hidden = state.cart.length > 0;
  document.getElementById("checkout").disabled = state.cart.length === 0;
}

cartItems.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  changeQty(Number(b.dataset.id), b.dataset.act === "inc" ? 1 : -1);
});

function openCart() {
  cartEl.classList.add("open");
  cartEl.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}
function closeCart() {
  cartEl.classList.remove("open");
  cartEl.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  cartMsg.textContent = "";
}
document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

document.getElementById("checkout").addEventListener("click", () => {
  state.cart = [];
  saveCart();
  renderCart();
  cartMsg.textContent = "تم استلام طلبك. سنتواصل معك لتأكيد التوصيل.";
});

// ---------- التشغيل ----------
renderChips();
renderProducts();
renderCart();
