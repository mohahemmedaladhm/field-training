document.getElementById("st-courses").textContent = COURSES.length;
document.getElementById("st-trainers").textContent = TRAINERS.length;
document.getElementById("featured").innerHTML = [1, 4, 8, 2].map(id => courseRow(getCourse(id))).join("");
document.getElementById("trainers").innerHTML = TRAINERS.map(trainerCard).join("");

// بطاقة الدورة المميزة في الواجهة
const fc = getCourse(4), ft = getTrainer(fc.trainer);
document.getElementById("hero-panel").innerHTML = `
  <p class="hp-label">دورة مميزة</p>
  <a href="course.html?id=${fc.id}" tabindex="-1" aria-hidden="true">${coverHTML(fc)}</a>
  <div class="cr-tags"><span class="pill" style="--p:${CAT_COLORS[fc.cat]}">${fc.cat}</span><span class="pill pill-line">${fc.level}</span></div>
  <h2><a href="course.html?id=${fc.id}">${fc.title}</a></h2>
  <p class="hp-trainer"><img src="images/trainer-${ft.id}.jpg" alt="" width="36" height="36"> ${ft.name}</p>
  <ul class="hp-meta"><li>${fc.hours} ساعة</li><li>${lessonsOf(fc)} درساً</li><li>★ ${fc.rating.toFixed(1)}</li></ul>
  <div class="hp-foot"><strong>${usd(fc.price)}</strong><a class="btn btn-primary" href="course.html?id=${fc.id}">التفاصيل والتسجيل</a></div>`;
