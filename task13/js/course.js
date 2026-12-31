const root = document.getElementById("course-root");
const course = getCourse(new URLSearchParams(location.search).get("id"));

if (!course) {
  root.innerHTML = `<div class="container"><div class="empty"><h1>الدورة غير موجودة</h1><p>الرابط غير صحيح.</p><a class="btn btn-purple" href="courses.html">تصفّح الدورات</a></div></div>`;
} else {
  document.title = `${course.title} | ${PLATFORM}`;
  const t = getTrainer(course.trainer), col = CAT_COLORS[course.cat], total = lessonsOf(course);
  const related = COURSES.filter(c => c.id !== course.id && c.cat === course.cat).slice(0, 2);

  root.innerHTML = `
    <section class="course-hero" style="--cc:${col}">
      <div class="container ch-grid">
        <div>
          <nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a> / <a href="courses.html?cat=${encodeURIComponent(course.cat)}">${course.cat}</a></nav>
          <div class="cr-tags"><span class="pill pill-white">${course.cat}</span><span class="pill pill-white">${course.level}</span>${course.tag ? `<span class="pill pill-yellow">${course.tag}</span>` : ""}</div>
          <h1>${course.title}</h1>
          <p class="ch-desc">${course.desc}</p>
          <ul class="ch-meta"><li>★ ${course.rating.toFixed(1)}</li><li>${course.students.toLocaleString("en-US")} متدرب</li><li>${course.hours} ساعة</li><li>${total} درساً</li></ul>
        </div>
        <div class="ch-cover">${coverHTML(course)}</div>
      </div>
    </section>

    <div class="container detail-grid">
      <div class="detail-main">
        <h2>ماذا ستتعلم؟</h2>
        <ul class="learn">${course.learn.map(l => `<li>${l}</li>`).join("")}</ul>

        <h2>منهج الدورة <small>${course.units.length} وحدات · ${total} درساً</small></h2>
        <div class="units">${course.units.map((u, i) => `
          <details ${i === 0 ? "open" : ""}><summary><span class="u-num">${i + 1}</span> ${u[0]} <em>${u[1]} دروس</em></summary>
          <ul>${Array.from({ length: u[1] }, (_, k) => `<li>الدرس ${k + 1}</li>`).join("")}</ul></details>`).join("")}
        </div>

        <h2>المدرب</h2>
        <div class="trainer-line" style="--tc:${t.color}"><img src="images/trainer-${t.id}.jpg" alt="${t.name}"><div><h3>${t.name}</h3><p class="muted">${t.title}</p><p>${t.bio}</p></div></div>
      </div>

      <aside class="detail-side"><div class="enroll-card" id="enroll-card"></div></aside>
    </div>

    ${related.length ? `<section class="container related"><h2>دورات مشابهة</h2><div class="rows">${related.map(courseRow).join("")}</div></section>` : ""}`;

  const card = document.getElementById("enroll-card");
  function renderCard() {
    const u = currentUser(), enrolled = u && isEnrolled(u.id, course.id);
    const next = encodeURIComponent(`course.html?id=${course.id}`);
    card.innerHTML = `
      <div class="price-big"><strong>${usd(course.price)}</strong>${course.oldPrice ? `<del>${usd(course.oldPrice)}</del>` : ""}</div>
      ${enrolled
        ? `<p class="badge-ok">أنت مسجّل في هذه الدورة ✓</p><a class="btn btn-lime btn-lg btn-block" href="profile.html#courses">تابع من ملفك الشخصي</a>`
        : u ? `<button class="btn btn-purple btn-lg btn-block" id="enroll-btn" type="button">سجّل في الدورة</button>`
            : `<a class="btn btn-purple btn-lg btn-block" id="login-to-enroll" href="login.html?next=${next}">سجّل دخولك للتسجيل</a><p class="muted small">ليس لديك حساب؟ <a href="register.html?next=${next}">أنشئ حساباً مجاناً</a></p>`}
      <ul class="includes"><li>${course.hours} ساعة تدريب</li><li>${total} درساً مسجلاً</li><li>مشروع تخرج عملي</li><li>وصول مدى الحياة</li></ul>
      <p class="muted small">التسجيل تجريبي، لا يتم أي دفع.</p>`;
    const btn = document.getElementById("enroll-btn");
    if (btn) btn.addEventListener("click", () => { enroll(u.id, course.id); toast("تم تسجيلك في الدورة بنجاح"); renderCard(); });
  }
  renderCard();
}
