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

// روابط واتساب العامة
const generalWa = waLink(`مرحباً ${SHOWROOM_NAME}، بدي أستفسر عن السيارات المتوفرة.`);
document.getElementById("wa-float").href = generalWa;
document.getElementById("nav-wa").href = generalWa;
const cw = document.getElementById("contact-wa");
if (cw) cw.href = generalWa;
