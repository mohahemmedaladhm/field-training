# تقرير اختبار Task 02 – المكتبة الإلكترونية

أُجري الاختبار آلياً على متصفح Chromium (والسلة معبأة مسبقاً لاختبار صفحتها).

## 1) الاختبار على أحجام الشاشات
المعيار: لا تمرير أفقي، لا أخطاء JavaScript، لا ملفات مفقودة.

| الشاشة | الرئيسية | الكتب | تفاصيل الكتاب | السلة |
|---|---|---|---|---|
| جوال 360×740 | ✓ | ✓ | ✓ | ✓ |
| جوال 390×844 | ✓ | ✓ | ✓ | ✓ |
| تابلت 768×1024 | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1024×768 | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1366×768 | ✓ | ✓ | ✓ | ✓ |
| مكتب 1920×1080 | ✓ | ✓ | ✓ | ✓ |

قائمة الجوال (☰) تعمل على 3 أحجام: ✓

أخطاء JavaScript أو طلبات فاشلة: 0

## 2) الاختبار الوظيفي
| الاختبار | النتيجة |
|---|---|
| books: 13 books by default | نجح |
| search Arabic title = 1 | نجح |
| search English title (clean) = 1 | نجح |
| search author = 1 | نجح |
| search "العادات" = 2 | نجح |
| empty state shown | نجح |
| reset restores 13 | نجح |
| category tab programming = 3 | نجح |
| sale only = 4 | نجح |
| sort low first = $12 | نجح |
| sort high first = $38 | نجح |
| URL param cat=روايات = 2 | نجح |
| URL param q=sapiens = 1 | نجح |
| URL param sale=1 = 4 | نجح |
| home search -> books filtered | نجح |
| home: 6 category tiles | نجح |
| home: best = 4 + sale = 4 | نجح |
| add from card -> badge 1 | نجح |
| add again -> badge 2 | نجح |
| cart persists after reload | نجح |
| details: title الخيميائي | نجح |
| details: 4 related books | نجح |
| details: qty stepper = 2 | نجح |
| details: add qty 2 -> badge 2 | نجح |
| cart: 1 line, subtotal $24, shipping $4, total $28 | نجح |
| cart: qty + -> 3 items $36 + $4 = $40 | نجح |
| cart: qty never below 1 | نجح |
| cart: remove -> empty state | نجح |
| cart: CleanCode x1 + Atomic x2 = $74 (free shipping) | نجح |
| checkout: validation errors shown | نجح |
| checkout: bad phone rejected | نجح |
| checkout: confirmation with BK- ref | نجح |
| checkout: cart emptied after order | نجح |
| details: invalid id message | نجح |
| cart: empty by default | نجح |
| all 13 cover images exist | نجح |
| links/assets: no broken internal files | نجح |


