// ===== بيانات تجريبية لمعرض الفارس للسيارات =====
const WHATSAPP_NUMBER = "970590000000";   // غيّره لرقم المعرض (صيغة دولية بدون +)
const SHOWROOM_NAME = "معرض الفارس للسيارات";

const BODY_TYPES = ["سيدان", "SUV", "هاتشباك", "رياضية"];
const PRICE_MIN = 10000, PRICE_MAX = 70000, PRICE_STEP = 1000;

const CARS = [
  { id: 1, slug: "toyota-corolla-2022", brand: "تويوتا", model: "كورولا", year: 2022, price: 19500, km: 32000, trans: "أوتوماتيك", fuel: "بنزين", engine: "1.6 لتر", hp: 132, color: "أبيض", body: "سيدان", seats: 5, drive: "دفع أمامي", tag: "",
    features: ["كاميرا خلفية", "بلوتوث", "مثبّت سرعة", "مداخل USB", "حساسات ركن"],
    desc: "سيارة اقتصادية بحالة نظيفة، صيانة دورية في الوكالة، مناسبة للاستخدام اليومي والعائلات الصغيرة." },
  { id: 2, slug: "toyota-camry-2021", brand: "تويوتا", model: "كامري", year: 2021, price: 24900, km: 41000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.5 لتر", hp: 203, color: "رمادي معدني", body: "سيدان", seats: 5, drive: "دفع أمامي", tag: "مميزة",
    features: ["مقاعد جلدية", "شاشة لمس", "مثبّت سرعة ذكي", "فتحة سقف", "كاميرا 360", "تكييف أوتوماتيك"],
    desc: "سيدان مريحة وهادئة للرحلات الطويلة، بتجهيزات كاملة وحالة ممتازة من الداخل والخارج." },
  { id: 3, slug: "toyota-land-cruiser-2020", brand: "تويوتا", model: "لاند كروزر", year: 2020, price: 68000, km: 58000, trans: "أوتوماتيك", fuel: "بنزين", engine: "4.0 لتر V6", hp: 270, color: "أسود", body: "SUV", seats: 7, drive: "دفع رباعي", tag: "",
    features: ["7 مقاعد", "دفع رباعي", "مقاعد جلدية", "كاميرا 360", "شاشة كبيرة", "فتحة سقف"],
    desc: "سيارة دفع رباعي قوية للطرق الوعرة والسفر، بحالة جيدة جداً وصيانة منتظمة." },
  { id: 4, slug: "hyundai-elantra-2022", brand: "هيونداي", model: "إلنترا", year: 2022, price: 18900, km: 24000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.0 لتر", hp: 147, color: "أبيض", body: "سيدان", seats: 5, drive: "دفع أمامي", tag: "",
    features: ["تصميم رياضي", "شاشة لمس", "كاميرا خلفية", "بلوتوث", "مثبّت سرعة"],
    desc: "تصميم عصري وتوفير في الوقود، أقل من 25 ألف كيلومتر وبحالة شبه جديدة." },
  { id: 5, slug: "hyundai-tucson-2023", brand: "هيونداي", model: "توسان", year: 2023, price: 27500, km: 9000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.5 لتر", hp: 187, color: "رمادي داكن", body: "SUV", seats: 5, drive: "دفع رباعي", tag: "وصلت حديثاً",
    features: ["دفع رباعي", "شاشة لمس", "كاميرا 360", "مثبّت سرعة ذكي", "إضاءة LED", "مقعد كهربائي"],
    desc: "موديل 2023 بمسافة قليلة جداً، مساحة داخلية واسعة وتجهيزات أمان متقدمة." },
  { id: 6, slug: "kia-sportage-2022", brand: "كيا", model: "سبورتاج", year: 2022, price: 25300, km: 28000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.4 لتر", hp: 181, color: "أحمر", body: "SUV", seats: 5, drive: "دفع رباعي", tag: "",
    features: ["دفع رباعي", "فتحة سقف", "شاشة لمس", "كاميرا خلفية", "مقاعد مدفأة"],
    desc: "SUV عائلية بلون مميز، حالة نظيفة وصيانة منتظمة ومحرك قوي." },
  { id: 7, slug: "honda-civic-2021", brand: "هوندا", model: "سيفيك", year: 2021, price: 20800, km: 37000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.0 لتر", hp: 158, color: "أسود", body: "سيدان", seats: 5, drive: "دفع أمامي", tag: "",
    features: ["شاشة لمس", "كاميرا خلفية", "مثبّت سرعة", "بلوتوث", "مداخل USB"],
    desc: "سيارة رياضية الطابع اقتصادية بالوقود، معروفة بالموثوقية وسهولة الصيانة." },
  { id: 8, slug: "volkswagen-golf-2019", brand: "فولكسفاغن", model: "غولف", year: 2019, price: 16900, km: 62000, trans: "أوتوماتيك", fuel: "بنزين", engine: "1.4 لتر Turbo", hp: 148, color: "أبيض", body: "هاتشباك", seats: 5, drive: "دفع أمامي", tag: "",
    features: ["تيربو", "شاشة لمس", "حساسات ركن", "بلوتوث", "جنوط ألمنيوم"],
    desc: "هاتشباك عملية بقيادة ممتعة وحجم مناسب للمدينة، بسعر مناسب جداً." },
  { id: 9, slug: "mercedes-c-class-2020", brand: "مرسيدس", model: "C-Class", year: 2020, price: 38500, km: 44000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.0 لتر Turbo", hp: 255, color: "أسود", body: "سيدان", seats: 5, drive: "دفع خلفي", tag: "مميزة",
    features: ["مقاعد جلدية", "شاشة كبيرة", "إضاءة داخلية", "كاميرا 360", "نظام صوت متقدم", "فتحة سقف"],
    desc: "فخامة وراحة مع أداء قوي، حالة ممتازة وكل الصيانة موثّقة." },
  { id: 10, slug: "bmw-3-series-2021", brand: "بي إم دبليو", model: "الفئة الثالثة", year: 2021, price: 41200, km: 29000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.0 لتر Turbo", hp: 255, color: "أبيض", body: "سيدان", seats: 5, drive: "دفع خلفي", tag: "مميزة",
    features: ["دفع خلفي", "شاشة لمس", "مقاعد جلدية", "كاميرا خلفية", "مثبّت سرعة ذكي", "جنوط رياضية"],
    desc: "قيادة رياضية وتوازن ممتاز، مسافة قليلة وحالة شبه جديدة." },
  { id: 11, slug: "ford-mustang-2020", brand: "فورد", model: "موستنغ", year: 2020, price: 36900, km: 21000, trans: "أوتوماتيك", fuel: "بنزين", engine: "2.3 لتر EcoBoost", hp: 310, color: "رمادي أزرق", body: "رياضية", seats: 4, drive: "دفع خلفي", tag: "وصلت حديثاً",
    features: ["سقف قابل للطي", "دفع خلفي", "جنوط رياضية", "شاشة لمس", "نظام صوت"],
    desc: "كشف رياضية بسقف قابل للطي، أداء قوي وصوت مميز، مسافة قليلة." },
  { id: 12, slug: "nissan-qashqai-2021", brand: "نيسان", model: "قاشقاي", year: 2021, price: 22700, km: 35000, trans: "أوتوماتيك", fuel: "بنزين", engine: "1.3 لتر Turbo", hp: 158, color: "رمادي", body: "SUV", seats: 5, drive: "دفع أمامي", tag: "",
    features: ["كاميرا 360", "شاشة لمس", "مثبّت سرعة", "حساسات ركن", "إضاءة LED"],
    desc: "كروس أوفر عصرية بتصميم جذاب، مناسبة للمدينة والسفر." }
];

const getCar = id => CARS.find(c => c.id === Number(id));
const carName = c => `${c.brand} ${c.model} ${c.year}`;
const usd = n => "$" + Number(n).toLocaleString("en-US");
const kmFmt = n => Number(n).toLocaleString("en-US") + " كم";
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const carWaText = c => `مرحباً ${SHOWROOM_NAME}، أنا مهتم بسيارة ${carName(c)} بسعر ${usd(c.price)}. هل ما زالت متوفرة؟` + (location.protocol.startsWith("http") ? `\n${location.href.split("#")[0]}` : "");
const brandsList = () => [...new Set(CARS.map(c => c.brand))];

const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.63-1.23-3.1 0-1.48.77-2.2 1.05-2.5.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.5.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.3.38-.45.5-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"/></svg>';

function carCard(c) {
  return `
  <article class="car-card">
    <a class="car-img" href="car.html?id=${c.id}" tabindex="-1" aria-hidden="true">
      <img src="images/${c.slug}.jpg" alt="" loading="lazy">
      ${c.tag ? `<span class="chip">${c.tag}</span>` : ""}
    </a>
    <div class="car-body">
      <h3><a href="car.html?id=${c.id}">${c.brand} ${c.model}</a></h3>
      <ul class="car-tags"><li>${c.year}</li><li>${kmFmt(c.km)}</li><li>${c.trans}</li></ul>
      <div class="car-foot">
        <strong class="car-price">${usd(c.price)}</strong>
        <div class="car-actions">
          <a class="btn btn-primary btn-sm" href="car.html?id=${c.id}">التفاصيل</a>
          <a class="btn btn-wa btn-sm btn-icon" href="${waLink(carWaText(c))}" target="_blank" rel="noopener" aria-label="اسأل عن ${carName(c)} عبر واتساب">${WA_ICON}</a>
        </div>
      </div>
    </div>
  </article>`;
}
