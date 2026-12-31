// بيانات المنتجات (الأسعار بالشيكل)
const PRODUCTS = [
  { id: 1,  name: "تيشيرت قطن أساسي",  category: "men",       price: 59,  oldPrice: null, image: "images/p01.jfif", tag: "" },
  { id: 2,  name: "هودي رمادي",         category: "men",       price: 129, oldPrice: 159,  image: "images/p02.jfif", tag: "خصم" },
  { id: 3,  name: "بنطال جينز أزرق",    category: "men",       price: 149, oldPrice: null, image: "images/p03.jfif", tag: "" },
  { id: 4,  name: "جاكيت زيتوني",       category: "men",       price: 219, oldPrice: null, image: "images/p04.jfif", tag: "جديد" },
  { id: 5,  name: "فستان صيفي",         category: "women",     price: 169, oldPrice: 210,  image: "images/p05.jfif", tag: "خصم" },
  { id: 6,  name: "بلوزة وردية",        category: "women",     price: 79,  oldPrice: null, image: "images/p06.jfif", tag: "" },
  { id: 7,  name: "بنطال واسع",         category: "women",     price: 139, oldPrice: null, image: "images/p07.jfif", tag: "" },
  { id: 8,  name: "جاكيت خفيف",         category: "women",     price: 199, oldPrice: null, image: "images/p08.jfif", tag: "جديد" },
  { id: 9,  name: "تيشيرت أطفال أصفر",  category: "kids",      price: 39,  oldPrice: null, image: "images/p09.jfif", tag: "" },
  { id: 10, name: "هودي أطفال أخضر",    category: "kids",      price: 79,  oldPrice: 99,   image: "images/p10.jfif", tag: "خصم" },
  { id: 11, name: "قبعة سوداء",         category: "accessories", price: 35, oldPrice: null, image: "images/p11.jfif", tag: "" },
  { id: 12, name: "حقيبة كتف جلد",      category: "accessories", price: 89, oldPrice: null, image: "images/p12.jfif", tag: "" },
  { id: 13, name: "حذاء رياضي أزرق",    category: "accessories", price: 249, oldPrice: null, image: "images/p13.jfif", tag: "جديد" }
];

const CATEGORIES = [
  { key: "all",         label: "الكل" },
  { key: "men",         label: "رجالي" },
  { key: "women",       label: "نسائي" },
  { key: "kids",        label: "أطفال" },
  { key: "accessories", label: "أحذية وإكسسوارات" }
];
