// رقم الواتساب بصيغة دولية بدون + وبدون أصفار (غيّره لرقم المطعم الحقيقي)
const WHATSAPP_NUMBER = "970590000000";
const RESTAURANT_NAME = "دار الياسمين";

const MENU = [
  { id: 1,  cat: "starters", name: "حمص بالطحينة",    price: 14, img: "hummus.jpg",       desc: "حمص مهروس ناعم مع زيت زيتون وبهارات." },
  { id: 2,  cat: "starters", name: "متبل باذنجان",    price: 16, img: "mutabbal.jpg",     desc: "باذنجان مشوي مع طحينة ودبس رمان." },
  { id: 3,  cat: "starters", name: "تبولة",           price: 15, img: "tabbouleh.jpg",    desc: "بقدونس مفروم ناعماً وبندورة وبرغل وليمون." },
  { id: 4,  cat: "starters", name: "ورق عنب",         price: 18, img: "grape-leaves.jpg", desc: "محشي بالأرز والبقدونس ويُقدَّم بارداً." },
  { id: 5,  cat: "grills",   name: "شيش طاووق",       price: 42, img: "shish-tawook.jpg", desc: "صدور دجاج متبّلة بالثوم والليمون، مع أرز وسلطة." },
  { id: 6,  cat: "grills",   name: "كباب لحم",        price: 48, img: "kebab.jpg",        desc: "لحم عجل مفروم مع البقدونس والبصل، يُشوى على الفحم." },
  { id: 7,  cat: "grills",   name: "مشاوي مشكلة",     price: 85, img: "mixed-grill.jpg",  desc: "تكفي شخصين: كباب، شيش طاووق، ريش غنم." },
  { id: 8,  cat: "mains",    name: "مسخّن",           price: 38, img: "musakhan.jpg",     desc: "دجاج على خبز طابون مع بصل وسماق وزيت زيتون." },
  { id: 9,  cat: "mains",    name: "مقلوبة باللحم",   price: 45, img: "maqluba.jpg",      desc: "أرز وباذنجان وقرنبيط ولحم، تُقلب أمامك على الطاولة." },
  { id: 10, cat: "mains",    name: "منسف",            price: 55, img: "mansaf.jpg",       desc: "لحم غنم بجميد على أرز مع صنوبر ولوز." },
  { id: 11, cat: "desserts", name: "كنافة نابلسية",   price: 20, img: "kanafeh.jpg",      desc: "جبنة نابلسية وقطر خفيف، تُقدَّم ساخنة." },
  { id: 12, cat: "desserts", name: "شاي بالميرمية",   price: 7,  img: "sage-tea.jpg",     desc: "أوراق ميرمية طازجة وسكر حسب الطلب." },
  { id: 13, cat: "desserts", name: "ليمون بالنعناع",  price: 12, img: "lemonade.jpg",     desc: "عصير ليمون طازج مع نعناع مهروس." }
];
