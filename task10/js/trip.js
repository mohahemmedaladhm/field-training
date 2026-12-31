const root = document.getElementById("trip-root");
const trip = getTrip(new URLSearchParams(location.search).get("id"));

if (!trip) {
  root.innerHTML = `<div class="empty"><h1>الرحلة غير موجودة</h1><p>الرابط غير صحيح أو أن الرحلة لم تعد متاحة.</p><a class="btn btn-primary" href="trips.html">تصفّح الرحلات</a></div>`;
} else {
  document.title = `${trip.title} | رحلات الأفق`;
  const off = discountOf(trip);
  const li = arr => arr.map(x => `<li>${x}</li>`).join("");
  const related = TRIPS.filter(t => t.id !== trip.id && (t.cat === trip.cat || t.country === trip.country)).slice(0, 3);
  const childPrice = Math.round(trip.price * 0.7);

  root.innerHTML = `
    <nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a> / <a href="trips.html">الرحلات</a> / <span>${trip.title}</span></nav>
    <div class="detail-grid">
      <div class="detail-main">
        <div class="detail-hero">
          <img src="images/${trip.img}" alt="${trip.title}" ${imgStyle(trip)}>
          ${off ? `<span class="chip chip-off">عرض خاص: خصم ${off}%</span>` : ""}
        </div>
        <h1>${trip.title}</h1>
        <p class="trip-place">${trip.dest} · ${trip.country}</p>
        <ul class="facts">
          <li><small>المدة</small><strong>${trip.days} أيام / ${trip.nights} ليالٍ</strong></li>
          <li><small>النوع</small><strong>${trip.cat}</strong></li>
          <li><small>المجموعة</small><strong>${trip.group}</strong></li>
          <li><small>التقييم</small><strong>★ ${trip.rating.toFixed(1)} (${trip.reviews})</strong></li>
        </ul>
        <p class="lead">${trip.short}</p>

        <h2>البرنامج اليومي</h2>
        <div class="itinerary">
          ${trip.itinerary.map((d, i) => `
            <details ${i === 0 ? "open" : ""}>
              <summary><span class="day">اليوم ${i + 1}</span> ${d[0]}</summary>
              <p>${d[1]}</p>
            </details>`).join("")}
        </div>

        <div class="inc-exc">
          <div class="inc"><h2>يشمل السعر</h2><ul>${li(trip.includes)}</ul></div>
          <div class="exc"><h2>لا يشمل السعر</h2><ul>${li(trip.excludes)}</ul></div>
        </div>

        <h2>المواعيد والأسعار</h2>
        <div class="table-wrap">
          <table class="dates-table">
            <thead><tr><th>موعد السفر</th><th>البالغ</th><th>الطفل (2–11)</th><th></th></tr></thead>
            <tbody>${trip.dates.map(d => `
              <tr><td>${fmtDate(d)}</td><td>${usd(trip.price)}</td><td>${usd(childPrice)}</td>
              <td><a class="link" href="booking.html?trip=${trip.id}&date=${d}">احجز هذا الموعد</a></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <aside class="detail-side">
        <div class="book-card">
          <small>ابتداءً من</small>
          <div class="big-price"><strong>${usd(trip.price)}</strong>${trip.oldPrice ? `<del>${usd(trip.oldPrice)}</del>` : ""}</div>
          <p class="muted">للشخص البالغ في الغرفة المزدوجة</p>
          <label for="side-date">اختر الموعد</label>
          <select id="side-date">${trip.dates.map(d => `<option value="${d}">${fmtDate(d)}</option>`).join("")}</select>
          <a class="btn btn-primary btn-block" id="side-book" href="#">احجز هذه الرحلة</a>
          <a class="btn btn-wa btn-block" id="side-wa" href="#" target="_blank" rel="noopener">اسأل عبر واتساب</a>
        </div>
      </aside>
    </div>

    ${related.length ? `<section class="related"><h2>رحلات قد تعجبك</h2><div class="cards">${related.map(tripCard).join("")}</div></section>` : ""}`;

  const sideDate = document.getElementById("side-date");
  const sideBook = document.getElementById("side-book");
  const updateLink = () => { sideBook.href = `booking.html?trip=${trip.id}&date=${sideDate.value}`; };
  sideDate.addEventListener("change", updateLink);
  updateLink();
  document.getElementById("side-wa").href = waLink(`مرحباً ${OFFICE_NAME}، بدي أستفسر عن رحلة "${trip.title}".`);
}
