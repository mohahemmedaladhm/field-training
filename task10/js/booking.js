const form = document.getElementById("booking-form");
const fTrip = form.elements.trip, fDate = form.elements.date;
const summaryBody = document.getElementById("summary-body");
const params = new URLSearchParams(location.search);
const fields = ["trip", "date", "adults", "children", "name", "phone", "email", "agree"];

fTrip.innerHTML = `<option value="">اختر الرحلة</option>` + TRIPS.map(t => `<option value="${t.id}">${t.title} (${usd(t.price)})</option>`).join("");

function fillDates() {
  const t = getTrip(fTrip.value);
  fDate.innerHTML = t
    ? `<option value="">اختر الموعد</option>` + t.dates.map(d => `<option value="${d}">${fmtDate(d)}</option>`).join("")
    : `<option value="">اختر الرحلة أولاً</option>`;
  fDate.disabled = !t;
}

function calc() {
  const t = getTrip(fTrip.value);
  const adults = Math.max(0, parseInt(form.elements.adults.value) || 0);
  const children = Math.max(0, parseInt(form.elements.children.value) || 0);
  return { t, adults, children, childPrice: t ? Math.round(t.price * 0.7) : 0 };
}

function renderSummary() {
  const { t, adults, children, childPrice } = calc();
  if (!t) { summaryBody.innerHTML = `<p class="muted">اختر رحلة لعرض الملخص والسعر التقديري.</p>`; return; }
  const total = adults * t.price + children * childPrice;
  summaryBody.innerHTML = `
    <img src="images/${t.img}" alt="" ${imgStyle(t)}>
    <h3>${t.title}</h3>
    <p class="muted">${t.days} أيام / ${t.nights} ليالٍ · ${t.country}</p>
    <dl class="sum-list">
      <dt>${adults} × بالغ (${usd(t.price)})</dt><dd>${usd(adults * t.price)}</dd>
      ${children ? `<dt>${children} × طفل (${usd(childPrice)})</dt><dd>${usd(children * childPrice)}</dd>` : ""}
    </dl>
    <div class="sum-total"><span>الإجمالي التقديري</span><strong>${usd(total)}</strong></div>
    <p class="muted small">السعر النهائي يؤكده المكتب عند التواصل.</p>`;
}

// تعبئة مسبقة من الرابط (من صفحة تفاصيل الرحلة)
const pre = getTrip(params.get("trip"));
if (pre) fTrip.value = pre.id;
fillDates();
if (pre && pre.dates.includes(params.get("date"))) fDate.value = params.get("date");
renderSummary();

fTrip.addEventListener("change", () => { fillDates(); renderSummary(); });
["adults", "children"].forEach(n => form.elements[n].addEventListener("input", renderSummary));
clearOnInput(form, fields);

function validate() {
  const v = Object.fromEntries(new FormData(form));
  const e = {};
  if (!v.trip) e.trip = "اختر الرحلة.";
  if (!v.date) e.date = "اختر موعد السفر.";
  const a = Number(v.adults), c = Number(v.children || 0);
  if (!Number.isInteger(a) || a < 1 || a > 10) e.adults = "عدد البالغين من 1 إلى 10.";
  if (!Number.isInteger(c) || c < 0 || c > 10) e.children = "عدد الأطفال من 0 إلى 10.";
  if (!v.name || v.name.trim().split(/\s+/).length < 2) e.name = "أدخل الاسم الكامل (اسمان على الأقل).";
  if (!isPhone((v.phone || "").trim())) e.phone = "أدخل رقم جوال صحيحاً (8 أرقام على الأقل).";
  if (!isEmail((v.email || "").trim())) e.email = "أدخل بريداً إلكترونياً صحيحاً.";
  if (!v.agree) e.agree = "يلزم الموافقة للمتابعة.";
  return { v, e };
}

form.addEventListener("submit", ev => {
  ev.preventDefault();
  const { v, e } = validate();
  fields.forEach(n => setErr(form, n, e[n] || ""));
  const first = fields.find(n => e[n]);
  if (first) { form.elements[first].focus(); return; }
  showConfirm(v);
});

function showConfirm(v) {
  const { t, adults, children, childPrice } = calc();
  const total = adults * t.price + children * childPrice;
  const ref = "TR-" + Math.floor(10000 + Math.random() * 90000);
  document.getElementById("c-ref").textContent = ref;
  const rows = [
    ["الرحلة", t.title],
    ["موعد السفر", fmtDate(v.date)],
    ["المسافرون", `${adults} بالغ${children ? " + " + children + " طفل" : ""}`],
    ["الإجمالي التقديري", usd(total)],
    ["الاسم", v.name.trim()],
    ["الجوال", v.phone.trim()],
    ["البريد", v.email.trim()]
  ];
  if (v.notes && v.notes.trim()) rows.push(["ملاحظات", v.notes.trim()]);
  const dl = document.getElementById("c-details");
  dl.innerHTML = "";
  rows.forEach(([k, val]) => {
    const dt = document.createElement("dt"); dt.textContent = k;
    const dd = document.createElement("dd"); dd.textContent = val;
    dl.append(dt, dd);
  });
  const msg = `طلب حجز رقم ${ref}\nالرحلة: ${t.title}\nالموعد: ${fmtDate(v.date)}\nالمسافرون: ${adults} بالغ${children ? " + " + children + " طفل" : ""}\nالإجمالي التقديري: ${usd(total)}\nالاسم: ${v.name.trim()}\nالجوال: ${v.phone.trim()}`;
  document.getElementById("c-wa").href = waLink(msg);
  form.hidden = true;
  document.getElementById("summary").hidden = true;
  const c = document.getElementById("confirm");
  c.hidden = false;
  c.focus();
  window.scrollTo({ top: 0 });
}
document.getElementById("c-print").addEventListener("click", () => window.print());
