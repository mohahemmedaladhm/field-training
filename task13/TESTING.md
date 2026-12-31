# تقرير اختبار Task 03 – منصة الدورات

أُجري الاختبار آلياً على متصفح Chromium بعد اعتماد التصميم الاحترافي الهادئ. صفحة الملف الشخصي اختُبرت بجلسة مسجّلة، وباقي الصفحات بدون جلسة.

## 1) الاختبار على أحجام الشاشات
المعيار: لا تمرير أفقي، لا أخطاء JavaScript، لا ملفات مفقودة.

| الشاشة | الرئيسية | الدورات | تفاصيل الدورة | المدربون | دخول | حساب جديد | الملف |
|---|---|---|---|---|---|---|---|
| جوال 360 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| جوال 390 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| تابلت 768 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1024 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1366 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| مكتب 1920 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

قائمة الجوال (☰) تعمل على 3 أحجام: ✓

أخطاء JavaScript أو طلبات فاشلة: 0

## 2) الاختبار الوظيفي (51 اختباراً)
| الاختبار | النتيجة |
|---|---|
| courses: 9 by default | نجح |
| category برمجة = 3 | نجح |
| level مبتدئ = 5 | نجح |
| search trainer name = 2 | نجح |
| search English title = 1 | نجح |
| empty state | نجح |
| reset = 9 | نجح |
| sort low first = $35 | نجح |
| URL param cat=تصميم = 2 | نجح |
| trainers: 4 cards + course links | نجح |
| home: 4 featured + 4 trainers | نجح |
| course: invalid id message | نجح |
| course: 5 units, 4 learn items | نجح |
| course: logged-out CTA goes to login with next | نجح |
| register: empty -> all 5 errors | نجح |
| register: one-word name rejected | نجح |
| register: bad email rejected | نجح |
| register: short password rejected (8 chars) | نجح |
| register: password without digit rejected | نجح |
| register: mismatch rejected | نجح |
| register: bad phone rejected | نجح |
| register: strength meter reacts | نجح |
| register: show password toggle | نجح |
| register OK -> returns to course (next) | نجح |
| header shows profile link after register | نجح |
| password not stored in plain text | نجح |
| email stored lowercase | نجح |
| enroll -> badge + toast | نجح |
| profile: shows 1 enrolled course | نجح |
| profile: progress 0% at start | نجح |
| profile: "أكمل درساً" x2 -> 2 of 26 lessons (8%) | نجح |
| profile: avg stat updates | نجح |
| profile: progress persists after reload | نجح |
| unenroll needs confirmation step | نجح |
| cancel keeps course | نجح |
| confirm removes course + empty state | نجح |
| account: one-word name rejected | نجح |
| account: name saved | نجح |
| account: name persists | نجح |
| logout -> home with login buttons | نجح |
| profile guard redirects to login (next=profile) | نجح |
| login: wrong password message | نجح |
| login: unknown email message | نجح |
| login: empty/invalid fields errors | نجح |
| login OK (case-insensitive email) -> profile | نجح |
| login page redirects when already logged in | نجح |
| register page redirects when logged in | نجح |
| register: duplicate email rejected | نجح |
| login: external "next" ignored (open-redirect safe) | نجح |
| all 4 trainer photos exist | نجح |
| links/assets: no broken internal files | نجح |

