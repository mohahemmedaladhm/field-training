const form = document.getElementById("register-form"), formError = document.getElementById("form-error");
const params = new URLSearchParams(location.search);
const next = safeNext(params.get("next"), "profile.html");
if (currentUser()) location.replace(next);
if (params.get("next")) document.getElementById("to-login").href = "login.html?next=" + encodeURIComponent(params.get("next"));

const fields = ["name", "email", "phone", "password", "confirm", "terms"];
fields.forEach(n => form.elements[n].addEventListener("input", () => { setErr(form, n, ""); formError.textContent = ""; }));

// مؤشر قوة كلمة المرور
const meter = form.querySelector(".meter");
form.password.addEventListener("input", () => {
  const s = form.password.value ? passwordStrength(form.password.value) : 0;
  meter.dataset.level = s;
  meter.querySelectorAll("i").forEach((bar, i) => bar.classList.toggle("on", i < s));
});

function validate() {
  const v = { name: form.name.value, email: form.email.value.trim(), phone: form.phone.value.trim(), password: form.password.value, confirm: form.confirm.value, terms: form.terms.checked };
  const e = {};
  if (v.name.trim().split(/\s+/).filter(Boolean).length < 2) e.name = "أدخل الاسم الكامل (اسمان على الأقل).";
  if (!isEmail(v.email)) e.email = "أدخل بريداً إلكترونياً صحيحاً.";
  else if (findByEmail(v.email)) e.email = "هذا البريد مسجّل مسبقاً. جرّب تسجيل الدخول.";
  if (v.phone && !/^\+?[\d\s-]{8,16}$/.test(v.phone)) e.phone = "رقم الجوال غير صحيح.";
  const pp = passwordProblems(v.password);
  if (pp.length) e.password = "كلمة المرور تحتاج: " + pp.join("، ") + ".";
  if (!e.password && v.confirm !== v.password) e.confirm = "كلمتا المرور غير متطابقتين.";
  else if (e.password && !v.confirm) e.confirm = "أكّد كلمة المرور.";
  if (!v.terms) e.terms = "يلزم الموافقة على الشروط للمتابعة.";
  return { v, e };
}

form.addEventListener("submit", async ev => {
  ev.preventDefault();
  const { v, e } = validate();
  fields.forEach(n => setErr(form, n, e[n] || ""));
  const first = fields.find(n => e[n]);
  if (first) { form.elements[first].focus(); return; }
  await registerUser(v);
  location.href = next;
});
