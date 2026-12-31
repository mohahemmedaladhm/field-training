# تقرير اختبار Task 05

أُجري الاختبار آلياً على متصفح Chromium.

## 1) الاختبار على أحجام الشاشات
المعيار: عدم وجود تمرير أفقي في الصفحة (العرض الكلي ≤ عرض الشاشة)، ولا أخطاء JavaScript، ولا ملفات مفقودة.

| الشاشة | الرئيسية | الرحلات | تفاصيل الرحلة | طلب حجز | تواصل |
|---|---|---|---|---|---|
| جوال 360×740 | ✓ | ✓ | ✓ | ✓ | ✓ |
| جوال 390×844 | ✓ | ✓ | ✓ | ✓ | ✓ |
| تابلت 768×1024 | ✓ | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1024×768 | ✓ | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1366×768 | ✓ | ✓ | ✓ | ✓ | ✓ |
| مكتب 1920×1080 | ✓ | ✓ | ✓ | ✓ | ✓ |

قائمة الجوال (زر ☰) تفتح على 3 أحجام جوال/تابلت صغيرة: ✓ كلها تعمل

أخطاء JavaScript أو طلبات فاشلة: 0

## 2) الاختبار الوظيفي
| الاختبار | النتيجة |
|---|---|
| trips: 8 cards by default | نجح |
| trips: category filter | نجح |
| trips: offers only = 4 | نجح |
| trips: search | نجح |
| trips: empty state shown | نجح |
| trips: sort by price low first=$350 | نجح |
| trips: URL params (offers+cat) | نجح |
| trip: invalid id message | نجح |
| trip: itinerary 5 days | نجح |
| trip: booking link carries date | نجح |
| trip->booking preselects trip+date | نجح |
| booking: total 2 adults = $1,780 | نجح |
| booking: +2 children = $3,026 | نجح |
| booking: validation errors shown | نجح |
| booking: bad phone/email rejected | نجح |
| booking: confirmation shown with ref | نجح |
| booking: WhatsApp link has details | نجح |
| contact: validation shown | نجح |
| contact: success message | نجح |
| links/assets: no broken internal files | نجح |

## 3) مشكلة اكتُشفت وعولجت أثناء الاختبار
- صفحة تفاصيل الرحلة كانت تتجاوز عرض الجوال (500px على شاشة 360px) بسبب جدول المواعيد الذي يمدّد عمود الشبكة. عولجت بجعل أعمدة الشبكة minmax(0, 1fr) وإبقاء الجدول قابلاً للتمرير داخل حاويته. أُعيد الاختبار ونجح على كل الأحجام.

## 4) لقطات الشاشة
في مجلد screenshots: كل صفحة بثلاثة أحجام (جوال 390، تابلت 768، لابتوب 1366) بالإضافة إلى صفحة تأكيد الحجز.
