# تقرير اختبار Task 01 – معرض السيارات

أُجري الاختبار آلياً على متصفح Chromium.

## 1) الاختبار على أحجام الشاشات
المعيار: لا تمرير أفقي، لا أخطاء JavaScript، لا ملفات مفقودة.

| الشاشة | الرئيسية | السيارات | تفاصيل السيارة |
|---|---|---|---|
| جوال 360×740 | ✓ | ✓ | ✓ |
| جوال 390×844 | ✓ | ✓ | ✓ |
| تابلت 768×1024 | ✓ | ✓ | ✓ |
| لابتوب 1024×768 | ✓ | ✓ | ✓ |
| لابتوب 1366×768 | ✓ | ✓ | ✓ |
| مكتب 1920×1080 | ✓ | ✓ | ✓ |

قائمة الجوال (☰) تعمل على 3 أحجام: ✓
زر إظهار/إخفاء الفلاتر على 3 أحجام (≤900px): ✓

أخطاء JavaScript أو طلبات فاشلة: 0

## 2) الاختبار الوظيفي
| الاختبار | النتيجة |
|---|---|
| cars: 12 cars by default | نجح |
| filter brand Toyota = 3 | نجح |
| brand Toyota + year>=2022 = 1 (Corolla) | نجح |
| reset restores 12 | نجح |
| year>=2022 = 4 | نجح |
| price<=20000 = 3 | نجح |
| body SUV = 4 | نجح |
| sort low: first = $16,900 | نجح |
| sort high: first = $68,000 | نجح |
| sort newest: first year 2023 | نجح |
| search text = 1 | نجح |
| empty state shown | نجح |
| empty-state reset works | نجح |
| URL params brand+year = 1 (Tucson) | نجح |
| URL param maxprice=25000 = 6 | نجح |
| home quick search -> cars filtered (Kia=1) | نجح |
| home: 4 featured cars | نجح |
| home: brand chips = 9 | نجح |
| brand chip opens filtered list | نجح |
| details: title BMW | نجح |
| details: 12 spec items | نجح |
| details: price shown $41,200 | نجح |
| details: WhatsApp link has number + car + price | نجح |
| details: 3 related cars | نجح |
| details: invalid id message | نجح |
| card WhatsApp button -> wa.me | نجح |
| floating WhatsApp link set | نجح |
| all 12 car images exist | نجح |
| links/assets: no broken internal files | نجح |

