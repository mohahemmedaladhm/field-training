// بيانات تجريبية للوحة التحكم
const CATEGORIES = ["إلكترونيات", "ملابس", "منزل ومطبخ", "رياضة"];

const SEED_PRODUCTS = [
  { id: 1,  name: "سماعات لاسلكية",     category: "إلكترونيات", price: 129, stock: 42, status: "active" },
  { id: 2,  name: "ساعة ذكية",          category: "إلكترونيات", price: 249, stock: 18, status: "active" },
  { id: 3,  name: "شاحن سريع 30 واط",   category: "إلكترونيات", price: 45,  stock: 3,  status: "active" },
  { id: 4,  name: "قميص قطن رجالي",     category: "ملابس",      price: 69,  stock: 60, status: "active" },
  { id: 5,  name: "فستان صيفي",         category: "ملابس",      price: 169, stock: 5,  status: "active" },
  { id: 6,  name: "حذاء رياضي",         category: "رياضة",      price: 219, stock: 27, status: "active" },
  { id: 7,  name: "حقيبة ظهر",          category: "رياضة",      price: 89,  stock: 0,  status: "draft" },
  { id: 8,  name: "سجادة يوغا",         category: "رياضة",      price: 55,  stock: 34, status: "active" },
  { id: 9,  name: "طقم أواني طبخ",      category: "منزل ومطبخ", price: 299, stock: 12, status: "active" },
  { id: 10, name: "خلاط كهربائي",       category: "منزل ومطبخ", price: 179, stock: 4,  status: "active" },
  { id: 11, name: "مصباح مكتب LED",     category: "منزل ومطبخ", price: 59,  stock: 31, status: "draft" },
  { id: 12, name: "جاكيت شتوي",         category: "ملابس",      price: 259, stock: 16, status: "active" }
];

const SEED_ORDERS = [
  { id: "#1048", customer: "أحمد خليل",   total: 298, status: "مكتمل",       date: "2026-12-06" },
  { id: "#1047", customer: "سارة ناصر",   total: 169, status: "قيد الشحن",   date: "2026-12-06" },
  { id: "#1046", customer: "محمود يوسف",  total: 474, status: "قيد المعالجة", date: "2026-12-05" },
  { id: "#1045", customer: "ريم العلي",   total: 89,  status: "مكتمل",       date: "2026-12-04" },
  { id: "#1044", customer: "خالد منصور",  total: 219, status: "ملغي",        date: "2026-12-03" },
  { id: "#1043", customer: "هبة سليم",    total: 355, status: "مكتمل",       date: "2026-12-02" }
];

const MONTHLY_SALES = [
  { month: "يوليو",   value: 18200 },
  { month: "أغسطس",   value: 21500 },
  { month: "سبتمبر",  value: 19800 },
  { month: "أكتوبر",  value: 24600 },
  { month: "نوفمبر",  value: 28900 },
  { month: "ديسمبر",  value: 31400 }
];

const TOTAL_ORDERS = 1048;
