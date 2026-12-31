// قائمة الجوال
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
});

// رابط واتساب العائم + رابط صفحة التواصل
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
document.getElementById("wa-float").href = waLink(`مرحباً ${OFFICE_NAME}، عندي استفسار عن رحلة.`);
const cw = document.getElementById("contact-wa");
if (cw) cw.href = waLink(`مرحباً ${OFFICE_NAME}، بدي أستفسر عن الرحلات.`);

// أدوات التحقق المشتركة
function setErr(form, name, msg) {
  const out = form.querySelector(`.err[data-for="${name}"]`);
  if (out) out.textContent = msg || "";
  const el = form.elements[name];
  if (el && el.classList) el.classList.toggle("invalid", !!msg);
}
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = v => /^\+?[\d\s-]{8,16}$/.test(v) && v.replace(/\D/g, "").length >= 8;
function clearOnInput(form, names) {
  names.forEach(n => { const el = form.elements[n]; if (el) el.addEventListener("input", () => setErr(form, n, "")); });
}
