// السنة بالفوتر
document.getElementById('year').textContent = new Date().getFullYear();

// الأقسام تظهر وحدة وحدة وقت ننزل لتحت
const sections = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
sections.forEach(function (s) { obs.observe(s); });

// زر الرجوع للأعلى
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', function () {
  topBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
});
topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
