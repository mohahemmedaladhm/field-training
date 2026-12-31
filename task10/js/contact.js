const form = document.getElementById("contact-form");
const ok = document.getElementById("contact-ok");
const names = ["name", "email", "phone", "subject", "message"];
clearOnInput(form, names);

form.addEventListener("submit", ev => {
  ev.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const e = {};
  if (!v.name || v.name.trim().length < 2) e.name = "أدخل اسمك.";
  if (!isEmail((v.email || "").trim())) e.email = "أدخل بريداً إلكترونياً صحيحاً.";
  if (v.phone && v.phone.trim() && !isPhone(v.phone.trim())) e.phone = "رقم الجوال غير صحيح.";
  if (!v.subject) e.subject = "اختر الموضوع.";
  if (!v.message || v.message.trim().length < 10) e.message = "اكتب رسالة من 10 أحرف على الأقل.";
  names.forEach(n => setErr(form, n, e[n] || ""));
  ok.textContent = "";
  const first = names.find(n => e[n]);
  if (first) { form.elements[first].focus(); return; }
  ok.textContent = "تم إرسال رسالتك، وسنرد عليك قريباً.";
  form.reset();
});
