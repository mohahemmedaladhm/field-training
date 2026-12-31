// رقم واتساب العيادة (بصيغة دولية بدون + أو أصفار). غيّره لرقمك
const WHATSAPP = '970599000000'; // رقم تجريبي، بدّله بالرقم الحقيقي

document.getElementById('year').textContent = new Date().getFullYear();

// كل روابط الواتساب بالصفحة
document.querySelectorAll('.wa-link').forEach(function (a) {
  a.href = 'https://wa.me/' + WHATSAPP;
});

// القائمة بالموبايل
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', function () {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  });
});

// ظل الهيدر عند التمرير
const head = document.getElementById('head');
window.addEventListener('scroll', function () {
  head.classList.toggle('shadow', window.scrollY > 10);
});

// ظهور العناصر تدريجياً
const io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

// نموذج الحجز: تحقق ثم فتح واتساب برسالة جاهزة
const form = document.getElementById('form');
const err = document.getElementById('err');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const d = new FormData(form);
  const parent = d.get('parent').trim();
  const phone = d.get('phone').trim();
  const age = d.get('age');
  const note = d.get('note').trim();

  if (!parent || !phone || !age) {
    err.hidden = false;
    return;
  }
  err.hidden = true;

  const msg = 'مرحباً، بدي أحجز موعد لطفلي.\n' +
    'الاسم: ' + parent + '\n' +
    'الهاتف: ' + phone + '\n' +
    'عمر الطفل: ' + age +
    (note ? '\nسبب الزيارة: ' + note : '');
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank');
});
