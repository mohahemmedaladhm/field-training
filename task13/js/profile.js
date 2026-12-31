const root = document.getElementById("profile-root");
const user = currentUser();
if (!user) {
  location.replace("login.html?next=profile.html");
} else {
  let tab = location.hash === "#account" ? "account" : "courses";
  let pendingRemove = null;

  function render() {
    const enr = userEnroll(user.id);
    const items = Object.keys(enr).map(id => ({ c: getCourse(id), e: enr[id] })).filter(x => x.c);
    const pct = x => Math.round((x.e.done / lessonsOf(x.c)) * 100);
    const avg = items.length ? Math.round(items.reduce((s, x) => s + pct(x), 0) / items.length) : 0;
    const done = items.filter(x => pct(x) === 100).length;
    const since = new Date(user.created).toLocaleDateString("ar", { year: "numeric", month: "long" });

    root.innerHTML = `
      <aside class="p-side">
        <div class="p-card">
          <div class="p-avatar" aria-hidden="true">${esc(user.name.trim()[0])}</div>
          <h1>${esc(user.name)}</h1>
          <p class="muted" dir="ltr">${esc(user.email)}</p>
          <p class="muted small">عضو منذ ${since}</p>
        </div>
        <nav class="p-nav" aria-label="أقسام الملف الشخصي">
          <button type="button" data-tab="courses" class="${tab === "courses" ? "active" : ""}">دوراتي <small>${items.length}</small></button>
          <button type="button" data-tab="account" class="${tab === "account" ? "active" : ""}">بياناتي</button>
          <a href="courses.html">تصفّح دورات جديدة</a>
          <button type="button" id="p-logout">تسجيل الخروج</button>
        </nav>
      </aside>
      <div class="p-main">
        <div class="p-stats">
          <div><strong id="ps-count">${items.length}</strong><span>دورات مسجّلة</span></div>
          <div><strong id="ps-avg">${avg}%</strong><span>متوسط الإنجاز</span></div>
          <div><strong id="ps-done">${done}</strong><span>دورات مكتملة</span></div>
        </div>
        ${tab === "courses" ? coursesTab(items, pct) : accountTab()}
      </div>`;
  }

  function coursesTab(items, pct) {
    if (!items.length) return `<div class="empty-box"><h2>لم تسجّل في أي دورة بعد</h2><p>اختر دورتك الأولى وابدأ التعلّم اليوم.</p><a class="btn btn-purple btn-lg" href="courses.html">تصفّح الدورات</a></div>`;
    return `<h2 class="p-h">دوراتي</h2><div class="my-courses">${items.map(x => {
      const p = pct(x), total = lessonsOf(x.c), t = getTrainer(x.c.trainer);
      return `<article class="my-course" data-id="${x.c.id}">
        <a href="course.html?id=${x.c.id}">${coverHTML(x.c)}</a>
        <div class="mc-body">
          <h3><a href="course.html?id=${x.c.id}">${x.c.title}</a></h3>
          <p class="muted small">${t.name} · ${x.c.level}</p>
          <div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="نسبة الإنجاز"><i style="width:${p}%"></i></div>
          <p class="mc-prog"><strong>${p}%</strong> · ${x.e.done} من ${total} درساً ${p === 100 ? '<span class="pill pill-lime">مكتملة ✓</span>' : ""}</p>
          <div class="mc-actions">
            <button type="button" class="btn btn-sm btn-purple" data-act="progress" ${p === 100 ? "disabled" : ""}>أكمل درساً</button>
            ${pendingRemove === x.c.id
              ? `<button type="button" class="btn btn-sm btn-danger" data-act="confirm-remove">تأكيد إلغاء التسجيل</button><button type="button" class="btn btn-sm" data-act="cancel-remove">تراجع</button>`
              : `<button type="button" class="btn btn-sm" data-act="remove">إلغاء التسجيل</button>`}
          </div>
        </div>
      </article>`; }).join("")}</div>`;
  }

  function accountTab() {
    return `<h2 class="p-h">بياناتي</h2>
      <form class="acct-form" id="acct-form" novalidate>
        <div class="field"><label for="a-name">الاسم الكامل</label><input id="a-name" name="name" type="text" value="${esc(user.name)}"><small class="err" data-for="name"></small></div>
        <div class="field"><label for="a-email">البريد الإلكتروني</label><input id="a-email" type="email" dir="ltr" value="${esc(user.email)}" readonly><small class="hint">لا يمكن تغيير البريد الإلكتروني.</small></div>
        <div class="field"><label for="a-phone">الجوال</label><input id="a-phone" name="phone" type="tel" dir="ltr" value="${esc(user.phone || "")}"><small class="err" data-for="phone"></small></div>
        <button class="btn btn-purple" type="submit">حفظ التعديلات</button>
        <p class="form-ok" id="acct-ok" role="status" aria-live="polite"></p>
      </form>`;
  }

  root.addEventListener("click", e => {
    const tb = e.target.closest("[data-tab]");
    if (tb) { tab = tb.dataset.tab; history.replaceState(null, "", "#" + tab); render(); return; }
    if (e.target.id === "p-logout") { logout(); location.href = "index.html"; return; }
    const b = e.target.closest("[data-act]"); if (!b) return;
    const id = Number(b.closest(".my-course").dataset.id);
    if (b.dataset.act === "progress") { addProgress(user.id, id); }
    if (b.dataset.act === "remove") { pendingRemove = id; }
    if (b.dataset.act === "cancel-remove") { pendingRemove = null; }
    if (b.dataset.act === "confirm-remove") { unenroll(user.id, id); pendingRemove = null; toast("تم إلغاء التسجيل من الدورة"); }
    render();
  });

  root.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim(), phone = f.phone.value.trim(); let ok = true;
    if (name.split(/\s+/).filter(Boolean).length < 2) { setErr(f, "name", "أدخل الاسم الكامل (اسمان على الأقل)."); ok = false; } else setErr(f, "name", "");
    if (phone && !/^\+?[\d\s-]{8,16}$/.test(phone)) { setErr(f, "phone", "رقم الجوال غير صحيح."); ok = false; } else setErr(f, "phone", "");
    if (!ok) return;
    updateUser(user.id, { name, phone });
    user.name = name; user.phone = phone;
    render();
    document.getElementById("acct-ok").textContent = "تم حفظ التعديلات.";
    const ab = document.querySelector(".nav-me");
    if (ab) ab.innerHTML = `<span class="avatar-s">${esc(name[0])}</span> ملفي`;
  });

  render();
}
