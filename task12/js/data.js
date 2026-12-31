// ===== بيانات تجريبية لمكتبة سطور =====
const STORE_NAME = "مكتبة سطور";
const SHIPPING_FEE = 4;          // رسوم الشحن بالدولار
const FREE_SHIPPING_FROM = 50;   // شحن مجاني للطلبات من هذا المبلغ

const CATEGORIES = [
  { key: "برمجة وتقنية", color: "#2b6cb0", note: "تعلّم البرمجة وكتابة الكود النظيف" },
  { key: "تطوير الذات", color: "#c05621", note: "عادات ومهارات لحياة أفضل" },
  { key: "روايات", color: "#6b2d6b", note: "أعمال أدبية خالدة" },
  { key: "تاريخ", color: "#8a5a14", note: "قصة الإنسان والحضارات" },
  { key: "علوم", color: "#1a7f8a", note: "الكون والفيزياء بلغة مبسطة" },
  { key: "أعمال وريادة", color: "#2f855a", note: "المال والأعمال والشركات الناشئة" }
];

const BOOKS = [
  { id: 1, img: "clean-code", title: "الكود النظيف", orig: "Clean Code", author: "روبرت مارتن", cat: "برمجة وتقنية", price: 38, oldPrice: 45, pages: 464, year: 2008, rating: 4.7, reviews: 1320, tag: "الأكثر مبيعاً",
    desc: "دليل عملي لكتابة شيفرة برمجية واضحة وسهلة الصيانة. يشرح كيف تسمّي المتغيرات وتصمّم الدوال وتنظّم الكود، مع أمثلة قبل وبعد التحسين." },
  { id: 2, img: "javascript-good-parts", title: "جافاسكربت: الأجزاء الجيدة", orig: "JavaScript: The Good Parts", author: "دوغلاس كروكفورد", cat: "برمجة وتقنية", price: 22, oldPrice: null, pages: 176, year: 2008, rating: 4.4, reviews: 640, tag: "",
    desc: "كتاب قصير يركّز على الجزء الأقوى والأنظف من لغة جافاسكربت ويحذّرك من الأجزاء المربكة، مناسب لمن يريد فهماً أعمق للغة." },
  { id: 3, img: "python-crash-course", title: "دورة بايثون المكثفة", orig: "Python Crash Course", author: "إريك ماثيس", cat: "برمجة وتقنية", price: 35, oldPrice: null, pages: 544, year: 2015, rating: 4.7, reviews: 980, tag: "جديد",
    desc: "مدخل عملي لتعلّم بايثون بالمشاريع: ألعاب ومصوّرات بيانات وتطبيق ويب. يبدأ من الصفر ولا يحتاج خبرة سابقة." },
  { id: 4, img: "atomic-habits", title: "العادات الذرية", orig: "Atomic Habits", author: "جيمس كلير", cat: "تطوير الذات", price: 18, oldPrice: 24, pages: 320, year: 2018, rating: 4.8, reviews: 2210, tag: "الأكثر مبيعاً",
    desc: "طريقة بسيطة لبناء عادات جيدة والتخلص من السيئة عبر تغييرات صغيرة متراكمة، مع إطار عملي من أربع خطوات." },
  { id: 5, img: "seven-habits", title: "العادات السبع للناس الأكثر فعالية", orig: "The 7 Habits of Highly Effective People", author: "ستيفن كوفي", cat: "تطوير الذات", price: 17, oldPrice: null, pages: 464, year: 1989, rating: 4.6, reviews: 1750, tag: "",
    desc: "كتاب كلاسيكي في الفعالية الشخصية والمهنية، يقدّم سبع عادات تبني الشخصية وتحسّن العلاقات والإنتاجية." },
  { id: 6, img: "the-alchemist", title: "الخيميائي", orig: "The Alchemist", author: "باولو كويلو", cat: "روايات", price: 12, oldPrice: null, pages: 208, year: 1988, rating: 4.5, reviews: 3100, tag: "",
    desc: "رواية عن راعٍ شاب يسافر بحثاً عن كنزه، وعن اتباع الحلم والإصغاء إلى القلب في رحلة مليئة بالدروس." },
  { id: 7, img: "hundred-years-solitude", title: "مئة عام من العزلة", orig: "One Hundred Years of Solitude", author: "غابرييل غارسيا ماركيز", cat: "روايات", price: 16, oldPrice: 20, pages: 417, year: 1967, rating: 4.6, reviews: 2480, tag: "",
    desc: "ملحمة عائلة بوينديا عبر سبعة أجيال في بلدة ماكوندو، من أعمدة الواقعية السحرية في الأدب العالمي." },
  { id: 8, img: "sapiens", title: "العاقل: تاريخ موجز للجنس البشري", orig: "Sapiens: A Brief History of Humankind", author: "يوفال نوح هراري", cat: "تاريخ", price: 19, oldPrice: null, pages: 443, year: 2011, rating: 4.6, reviews: 2890, tag: "الأكثر مبيعاً",
    desc: "رحلة في تاريخ الإنسان من العصر الحجري حتى اليوم، وكيف شكّلت الزراعة والمال والدين والعلم مسار البشرية." },
  { id: 9, img: "muqaddimah", title: "مقدمة ابن خلدون", orig: "The Muqaddimah: An Introduction to History", author: "ابن خلدون", cat: "تاريخ", price: 28, oldPrice: null, pages: 480, year: 1377, rating: 4.7, reviews: 410, tag: "",
    desc: "العمل الأشهر لابن خلدون، يؤسس لعلم العمران والاجتماع ويحلّل نشأة الدول وتطورها وأسباب قوتها وضعفها. (طبعة مترجمة للإنجليزية)" },
  { id: 10, img: "brief-history-of-time", title: "تاريخ موجز للزمن", orig: "A Brief History of Time", author: "ستيفن هوكينغ", cat: "علوم", price: 15, oldPrice: null, pages: 256, year: 1988, rating: 4.5, reviews: 1560, tag: "",
    desc: "يشرح هوكينغ للقارئ العام الانفجار العظيم والثقوب السوداء وطبيعة الزمن بلغة مبسطة وبدون معادلات معقدة." },
  { id: 11, img: "cosmos", title: "كوزموس", orig: "Cosmos", author: "كارل ساغان", cat: "علوم", price: 17, oldPrice: 21, pages: 396, year: 1980, rating: 4.7, reviews: 1290, tag: "",
    desc: "رحلة عبر الكون من الذرة إلى المجرات، يجمع فيها ساغان بين العلم والفلسفة والتاريخ بأسلوب شاعري." },
  { id: 12, img: "rich-dad-poor-dad", title: "أبي الغني وأبي الفقير", orig: "Rich Dad Poor Dad", author: "روبرت كيوساكي", cat: "أعمال وريادة", price: 14, oldPrice: null, pages: 336, year: 1997, rating: 4.4, reviews: 2760, tag: "",
    desc: "دروس في الثقافة المالية من خلال مقارنة نظرتين للمال: نظرة أب يعمل للمال وأب يجعل المال يعمل لأجله." },
  { id: 13, img: "zero-to-one", title: "من صفر إلى واحد", orig: "Zero to One", author: "بيتر ثيل", cat: "أعمال وريادة", price: 16, oldPrice: null, pages: 224, year: 2014, rating: 4.5, reviews: 870, tag: "جديد",
    desc: "أفكار مؤسس باي بال عن بناء شركات ناشئة تصنع شيئاً جديداً بدل تقليد الموجود، وعن الاحتكار والمستقبل." }
];

// ----- أدوات مساعدة -----
const getBook = id => BOOKS.find(b => b.id === Number(id));
const usd = n => "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
const catColor = key => (CATEGORIES.find(c => c.key === key) || {}).color || "#6a1b3a";
// تطبيع النص العربي للبحث (إزالة التشكيل وتوحيد الألف والياء والتاء المربوطة)
const norm = s => String(s).toLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g, "")
  .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");

function bookCard(b) {
  const off = b.oldPrice ? Math.round((1 - b.price / b.oldPrice) * 100) : 0;
  return `
  <article class="book-card">
    <a class="cover" href="book.html?id=${b.id}" tabindex="-1" aria-hidden="true">
      <img src="images/${b.img}.jpg" alt="" loading="lazy">
      ${off ? `<span class="chip chip-off">-${off}%</span>` : b.tag ? `<span class="chip">${b.tag}</span>` : ""}
    </a>
    <div class="book-body">
      <p class="book-cat" style="color:${catColor(b.cat)}">${b.cat}</p>
      <h3><a href="book.html?id=${b.id}">${b.title}</a></h3>
      <p class="author">${b.author}</p>
      <p class="rating" aria-label="التقييم ${b.rating} من 5">★ ${b.rating.toFixed(1)} <small>(${b.reviews.toLocaleString("en-US")})</small></p>
      <div class="book-foot">
        <div class="price"><strong>${usd(b.price)}</strong>${b.oldPrice ? `<del>${usd(b.oldPrice)}</del>` : ""}</div>
        <button class="btn btn-primary btn-sm" type="button" data-add="${b.id}">أضف للسلة</button>
      </div>
    </div>
  </article>`;
}
