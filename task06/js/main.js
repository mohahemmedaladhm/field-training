// 1) فتح وإغلاق قائمة الجوال
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// 2) عرض القائمة وتصفيتها وزر الطلب عبر واتساب
const grid = document.getElementById('menu-grid');
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.63-1.23-3.1 0-1.48.77-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.5.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.3.38-.45.5-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"/></svg>';

function renderMenu(filter) {
  const list = MENU.filter(d => filter === 'all' || d.cat === filter);
  grid.innerHTML = list.map(d => `
    <article class="dish" data-id="${d.id}">
      <img src="images/${d.img}" alt="${d.name}" loading="lazy">
      <div class="dish-body">
        <div class="dish-top"><h3>${d.name}</h3><span class="price">${d.price}</span></div>
        <p>${d.desc}</p>
        <div class="order-row">
          <div class="qty" role="group" aria-label="الكمية">
            <button type="button" data-act="dec" aria-label="تقليل الكمية">−</button>
            <span class="qty-val" aria-live="polite">1</span>
            <button type="button" data-act="inc" aria-label="زيادة الكمية">+</button>
          </div>
          <button type="button" class="btn btn-wa" data-act="order">${WA_ICON} اطلب عبر واتساب</button>
        </div>
      </div>
    </article>`).join('');
}

function buildOrderLink(dish, qty) {
  const total = dish.price * qty;
  const text =
    `مرحباً ${RESTAURANT_NAME}، بدي أطلب:\n` +
    `- ${qty} × ${dish.name} (${dish.price} ₪ للواحد)\n` +
    `الإجمالي: ${total} ₪\n` +
    `الرجاء تأكيد الطلب ووقت التجهيز.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

grid.addEventListener('click', e => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const card = btn.closest('.dish');
  const val = card.querySelector('.qty-val');
  let qty = Number(val.textContent);
  if (btn.dataset.act === 'inc') val.textContent = Math.min(20, qty + 1);
  if (btn.dataset.act === 'dec') val.textContent = Math.max(1, qty - 1);
  if (btn.dataset.act === 'order') {
    const dish = MENU.find(d => d.id === Number(card.dataset.id));
    window.open(buildOrderLink(dish, qty), '_blank', 'noopener');
  }
});

const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.filter);
  });
});
renderMenu('all');

// 3) التحقق من نموذج الحجز
const form = document.getElementById('booking-form');
const msg = form.querySelector('.form-msg');
form.date.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const ok = field.value.trim() !== '';
    field.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  msg.classList.toggle('error', !valid);
  if (!valid) {
    msg.textContent = 'يرجى تعبئة الحقول المطلوبة.';
    return;
  }
  msg.textContent = 'تم استلام طلبك. سنتصل بك لتأكيد الحجز.';
  form.reset();
  form.guests.value = 2;
});
