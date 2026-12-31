const root = document.getElementById("car-root");
const car = getCar(new URLSearchParams(location.search).get("id"));

if (!car) {
  root.innerHTML = `<div class="empty"><h1>السيارة غير موجودة</h1><p>الرابط غير صحيح أو أن السيارة بيعت.</p><a class="btn btn-primary" href="cars.html">تصفّح السيارات</a></div>`;
} else {
  document.title = `${carName(car)} | ${SHOWROOM_NAME}`;
  const specs = [
    ["الماركة", car.brand], ["الموديل", car.model], ["سنة الصنع", car.year], ["المسافة المقطوعة", kmFmt(car.km)],
    ["ناقل الحركة", car.trans], ["نوع الوقود", car.fuel], ["المحرك", car.engine], ["القوة", car.hp + " حصان"],
    ["اللون", car.color], ["نوع السيارة", car.body], ["عدد المقاعد", car.seats], ["نظام الدفع", car.drive]
  ];
  const related = CARS.filter(c => c.id !== car.id && (c.brand === car.brand || c.body === car.body))
    .sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price)).slice(0, 3);

  root.innerHTML = `
    <nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a> / <a href="cars.html">السيارات</a> / <span>${carName(car)}</span></nav>
    <div class="detail-grid">
      <div class="detail-main">
        <div class="detail-img"><img src="images/${car.slug}.jpg" alt="${carName(car)}">${car.tag ? `<span class="chip">${car.tag}</span>` : ""}</div>
        <h1>${car.brand} ${car.model} <span class="year">${car.year}</span></h1>
        <ul class="car-tags big"><li>${kmFmt(car.km)}</li><li>${car.trans}</li><li>${car.fuel}</li><li>${car.color}</li></ul>
        <p class="lead">${car.desc}</p>

        <h2>المواصفات</h2>
        <dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>

        <h2>التجهيزات</h2>
        <ul class="feat-list">${car.features.map(f => `<li>${f}</li>`).join("")}</ul>
      </div>

      <aside class="detail-side">
        <div class="price-card">
          <small>السعر</small>
          <div class="big-price">${usd(car.price)}</div>
          <p class="muted small">السعر قابل للتفاوض عند الزيارة.</p>
          <a class="btn btn-wa btn-lg btn-block wa-btn" href="${waLink(carWaText(car))}" target="_blank" rel="noopener">${WA_ICON} اسأل عن هذه السيارة عبر واتساب</a>
          <a class="btn btn-outline btn-block" href="tel:+970590000000">اتصل بنا</a>
          <ul class="mini"><li>فحص شامل قبل البيع</li><li>إمكانية تجربة القيادة</li><li>مساعدة في نقل الملكية</li></ul>
        </div>
      </aside>
    </div>
    ${related.length ? `<section class="related"><h2>سيارات مشابهة</h2><div class="cards cards-3">${related.map(carCard).join("")}</div></section>` : ""}`;
}
