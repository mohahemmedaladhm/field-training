// ===== الترويسة حسب حالة الدخول =====
const navToggle = document.getElementById("nav-toggle"), nav = document.getElementById("nav");
if (navToggle) {
  navToggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); navToggle.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); } });
}
const me = currentUser();
const authBox = document.getElementById("auth-box");
if (authBox) {
  authBox.innerHTML = me
    ? `<a class="nav-me" href="profile.html"><span class="avatar-s">${esc(me.name.trim()[0])}</span> ملفي</a><button class="btn btn-sm" id="logout-btn" type="button">خروج</button>`
    : `<a class="btn btn-sm btn-ghost" href="login.html">دخول</a><a class="btn btn-sm btn-yellow" href="register.html">حساب جديد</a>`;
  const lb = document.getElementById("logout-btn");
  if (lb) lb.addEventListener("click", () => { logout(); location.href = "index.html"; });
}

let toastTimer;
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

// ===== بطاقة/صف الدورة =====
function courseRow(c) {
  const t = getTrainer(c.trainer), enrolled = me && isEnrolled(me.id, c.id);
  return `
  <article class="course-row">
    <a href="course.html?id=${c.id}" tabindex="-1" aria-hidden="true">${coverHTML(c)}</a>
    <div class="cr-main">
      <div class="cr-tags"><span class="pill" style="--p:${CAT_COLORS[c.cat]}">${c.cat}</span><span class="pill pill-line">${c.level}</span>${c.tag ? `<span class="pill pill-yellow">${c.tag}</span>` : ""}</div>
      <h3><a href="course.html?id=${c.id}">${c.title}</a></h3>
      <p class="cr-desc">${c.desc}</p>
      <div class="cr-meta">
        <span class="by"><img src="images/trainer-${t.id}.jpg" alt="" width="28" height="28"> ${t.name}</span>
        <span>${c.hours} ساعة</span><span>${lessonsOf(c)} درساً</span><span>★ ${c.rating.toFixed(1)}</span>
      </div>
    </div>
    <div class="cr-side">
      <div class="cr-price"><strong>${usd(c.price)}</strong>${c.oldPrice ? `<del>${usd(c.oldPrice)}</del>` : ""}</div>
      <a class="btn ${enrolled ? "btn-lime" : "btn-purple"}" href="course.html?id=${c.id}">${enrolled ? "أنت مسجّل ✓" : "التفاصيل والتسجيل"}</a>
    </div>
  </article>`;
}
function trainerCard(t) {
  const n = COURSES.filter(c => c.trainer === t.id).length;
  return `
  <article class="trainer" style="--tc:${t.color}">
    <div class="t-photo"><img src="images/trainer-${t.id}.jpg" alt="${t.name}" loading="lazy"></div>
    <h3>${t.name}</h3>
    <p class="t-title">${t.title}</p>
    <p class="t-bio">${t.bio}</p>
    <ul class="t-stats"><li><strong>${t.years}</strong> سنوات خبرة</li><li><strong>${t.students.toLocaleString("en-US")}</strong> متدرب</li><li><strong>${n}</strong> ${n === 1 ? "دورة" : "دورات"}</li></ul>
  </article>`;
}

// ===== إظهار/إخفاء كلمة المرور =====
document.querySelectorAll(".pw-toggle").forEach(btn => btn.addEventListener("click", () => {
  const input = document.getElementById(btn.dataset.target);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? "إخفاء" : "إظهار";
  btn.setAttribute("aria-label", show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور");
}));

// ===== أدوات نماذج مشتركة =====
function setErr(form, name, msg) {
  const out = form.querySelector(`.err[data-for="${name}"]`);
  if (out) out.textContent = msg || "";
  const el = form.elements[name];
  if (el && el.classList) el.classList.toggle("invalid", !!msg);
}
