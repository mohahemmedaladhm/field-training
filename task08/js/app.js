const $ = sel => document.querySelector(sel);
const form = $("#booking-form");
const fService = $("#f-service");
const fDoctor = $("#f-doctor");
const fDate = $("#f-date");
const fTime = $("#f-time");
const hint = $("#days-hint");

const getDoctor = id => DOCTORS.find(d => d.id === id);
const getService = id => SERVICES.find(s => s.id === id);
const dayNames = days => days.map(d => WEEKDAYS[d]).join("، ");

// ---------- عرض الخدمات والأطباء ----------
$("#services-grid").innerHTML = SERVICES.map(s => `
  <article class="service">
    <h3>${s.name}</h3>
    <p>${s.desc}</p>
    <div class="service-meta"><strong>${s.price} ₪</strong><span>${s.mins} دقيقة</span></div>
  </article>`).join("");

$("#doctors-grid").innerHTML = DOCTORS.map(d => `
  <article class="doctor">
    <img class="avatar" src="${d.photo}" alt="صورة ${d.name}" width="110" height="110">
    <h3>${d.name}</h3>
    <p class="title">${d.title}</p>
    <ul class="doctor-info">
      <li>خبرة ${d.exp} سنة</li>
      <li>أيام الدوام: ${dayNames(d.days)}</li>
    </ul>
    <button class="btn btn-outline" data-doctor="${d.id}">احجز مع هذا الطبيب</button>
  </article>`).join("");

// ---------- تعبئة القوائم ----------
function fillSelect(select, placeholder, options) {
  select.innerHTML = `<option value="">${placeholder}</option>` +
    options.map(o => `<option value="${o.value}" ${o.disabled ? "disabled" : ""}>${o.label}</option>`).join("");
}

fillSelect(fService, "اختر الخدمة", SERVICES.map(s => ({ value: s.id, label: `${s.name} – ${s.price} ₪` })));
fillSelect(fDoctor, "اختر الخدمة أولاً", []);
fillSelect(fTime, "اختر التاريخ أولاً", []);

const todayStr = (() => {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
})();
fDate.min = todayStr;

// ---------- منطق الخدمة والطبيب والموعد ----------
function onServiceChange(keepDoctor) {
  const s = getService(fService.value);
  if (!s) {
    fillSelect(fDoctor, "اختر الخدمة أولاً", []);
    fDoctor.disabled = true;
  } else {
    const docs = s.doctors.map(getDoctor);
    fillSelect(fDoctor, "اختر الطبيب", docs.map(d => ({ value: d.id, label: d.name })));
    fDoctor.disabled = false;
    if (keepDoctor && s.doctors.includes(keepDoctor)) fDoctor.value = keepDoctor;
    else if (docs.length === 1) fDoctor.value = docs[0].id;
  }
  onDoctorChange();
}

function onDoctorChange() {
  const d = getDoctor(fDoctor.value);
  hint.textContent = d ? `أيام دوام ${d.name}: ${dayNames(d.days)}` : "";
  refreshSlots();
}

// حجوزات وهمية ثابتة لكل (طبيب + تاريخ + وقت) لإظهار أوقات غير متاحة
function isBooked(docId, date, slot) {
  const str = docId + date + slot;
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return h % 4 === 0;
}

function dateIsWorkday(doc, dateStr) {
  const day = new Date(dateStr + "T00:00:00").getDay();
  return doc.days.includes(day);
}

function refreshSlots() {
  const d = getDoctor(fDoctor.value);
  if (!d || !fDate.value) {
    fillSelect(fTime, d ? "اختر التاريخ أولاً" : "اختر الطبيب والتاريخ", []);
    fTime.disabled = true;
    return;
  }
  if (!dateIsWorkday(d, fDate.value)) {
    fillSelect(fTime, "الطبيب لا يداوم في هذا اليوم", []);
    fTime.disabled = true;
    return;
  }
  fillSelect(fTime, "اختر الوقت", SLOTS.map(t => {
    const booked = isBooked(d.id, fDate.value, t);
    return { value: t, label: booked ? `${t} (محجوز)` : t, disabled: booked };
  }));
  fTime.disabled = false;
}

fService.addEventListener("change", () => onServiceChange());
fDoctor.addEventListener("change", onDoctorChange);
fDate.addEventListener("change", refreshSlots);

// زر "احجز مع هذا الطبيب"
$("#doctors-grid").addEventListener("click", e => {
  const btn = e.target.closest("[data-doctor]");
  if (!btn) return;
  const id = btn.dataset.doctor;
  const s = SERVICES.find(x => x.doctors.includes(id));
  fService.value = s.id;
  onServiceChange(id);
  $("#booking").scrollIntoView();
  fDate.focus({ preventScroll: true });
});

// ---------- التحقق ----------
function setError(name, text) {
  const out = form.querySelector(`.err[data-for="${name}"]`);
  const input = form.elements[name];
  out.textContent = text;
  const nodes = input && input.length && !input.tagName ? input : [input];
  Array.from(nodes).forEach(n => n && n.classList && n.classList.toggle("invalid", !!text));
}

function validate() {
  const v = Object.fromEntries(new FormData(form));
  const errors = {};
  if (!v.name || v.name.trim().split(/\s+/).length < 2) errors.name = "أدخل الاسم الكامل (اسمان على الأقل).";
  if (!/^05\d{8}$/.test((v.phone || "").trim())) errors.phone = "رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام.";
  if (v.age === "" || v.age === undefined || +v.age < 0 || +v.age > 120) errors.age = "أدخل عمراً صحيحاً بين 0 و120.";
  if (!v.gender) errors.gender = "اختر الجنس.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "صيغة البريد الإلكتروني غير صحيحة.";
  if (!v.service) errors.service = "اختر الخدمة.";
  if (!v.doctor) errors.doctor = "اختر الطبيب.";
  if (!v.date) errors.date = "اختر تاريخ الموعد.";
  else if (v.date < todayStr) errors.date = "لا يمكن اختيار تاريخ سابق.";
  else if (v.doctor && !dateIsWorkday(getDoctor(v.doctor), v.date)) errors.date = "الطبيب لا يداوم في هذا اليوم.";
  if (!v.time) errors.time = "اختر وقت الموعد.";
  return { v, errors };
}

["name", "phone", "age", "gender", "email", "service", "doctor", "date", "time"].forEach(n => {
  const el = form.elements[n];
  const list = el.length && !el.tagName ? Array.from(el) : [el];
  list.forEach(i => i.addEventListener("input", () => setError(n, "")));
});

// ---------- الإرسال ----------
form.addEventListener("submit", e => {
  e.preventDefault();
  const { v, errors } = validate();
  Object.keys({ name: 1, phone: 1, age: 1, gender: 1, email: 1, service: 1, doctor: 1, date: 1, time: 1 })
    .forEach(n => setError(n, errors[n] || ""));
  const first = Object.keys(errors)[0];
  if (first) {
    const el = form.elements[first];
    (el.length && !el.tagName ? el[0] : el).focus();
    return;
  }
  showConfirmation(v);
});

function showConfirmation(v) {
  const s = getService(v.service);
  const d = getDoctor(v.doctor);
  const dateText = new Date(v.date + "T00:00:00").toLocaleDateString("ar", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  const ref = "CL-" + String(Math.floor(10000 + Math.random() * 90000));
  $("#c-ref").textContent = ref;
  const rows = [
    ["المريض", `${v.name} (${v.gender}، ${v.age} سنة)`],
    ["الجوال", v.phone],
    ["الخدمة", `${s.name} – ${s.price} ₪`],
    ["الطبيب", d.name],
    ["الموعد", `${dateText} الساعة ${v.time}`]
  ];
  if (v.notes && v.notes.trim()) rows.push(["ملاحظات", v.notes.trim()]);
  const dl = $("#c-details");
  dl.innerHTML = "";
  rows.forEach(([k, val]) => {
    const dt = document.createElement("dt"); dt.textContent = k;
    const dd = document.createElement("dd"); dd.textContent = val;
    dl.append(dt, dd);
  });
  form.hidden = true;
  $("#confirm").hidden = false;
  $("#confirm").focus();
}

$("#new-booking").addEventListener("click", () => {
  form.reset();
  onServiceChange();
  form.hidden = false;
  $("#confirm").hidden = true;
  form.elements.name.focus();
});

// ---------- قائمة الجوال ----------
const navToggle = $("#nav-toggle");
const nav = $("#nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
