document.querySelectorAll('.pic img').forEach(function (img) {
  img.addEventListener('error', function () {
    const pic = img.parentElement;
    pic.textContent = img.closest('.cat').dataset.icon;
    pic.classList.add('empty');
  });
});

// 2) تمييز القسم الحالي بالشريط أثناء التمرير
const links = document.querySelectorAll('.tabs a');
const sections = document.querySelectorAll('.cat');
window.addEventListener('scroll', function () {
  let current = 0;
  sections.forEach(function (s, i) {
    if (s.getBoundingClientRect().top < 120) current = i;
  });
  links.forEach(function (a, i) {
    a.classList.toggle('active', i === current);
  });
});
links[0].classList.add('active');

// 3) البحث عن صنف
const search = document.getElementById('search');
const noResult = document.getElementById('noResult');
search.addEventListener('input', function () {
  const q = search.value.trim();
  let found = 0;
  sections.forEach(function (sec) {
    let count = 0;
    sec.querySelectorAll('.item').forEach(function (item) {
      const match = item.textContent.includes(q);
      item.hidden = !match;
      if (match) count++;
    });
    sec.hidden = count === 0;
    found += count;
  });
  noResult.hidden = found > 0;
});
