# تقرير اختبار Task 04 – تطبيق إدارة المهام

أُجري الاختبار آلياً على متصفح Chromium عبر خادم محلي، وتكرر التشغيل 3 مرات بنفس النتيجة.

## 1) الاختبار على أحجام الشاشات والأوضاع
المعيار: لا تمرير أفقي، ولا أخطاء JavaScript.

| الشاشة | لوحة نهاري | لوحة ليلي | قائمة | نافذة الإضافة |
|---|---|---|---|---|
| جوال 360 | ✓ | ✓ | ✓ | ✓ |
| جوال 390 | ✓ | ✓ | ✓ | ✓ |
| تابلت 768 | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1024 | ✓ | ✓ | ✓ | ✓ |
| لابتوب 1366 | ✓ | ✓ | ✓ | ✓ |
| مكتب 1920 | ✓ | ✓ | ✓ | ✓ |

أخطاء JavaScript: 0

## 2) الاختبار الوظيفي (45 اختباراً)
| الاختبار | النتيجة |
|---|---|
| seed: 8 tasks (4 doing / 2 done / 2 postponed) | نجح |
| stats: overdue = 1 and progress 25% | نجح |
| due labels: "متأخرة 1 يوم" and "غداً" shown | نجح |
| add: empty title -> error + focus | نجح |
| add: 1-char title rejected | نجح |
| add: description counter | نجح |
| add: valid task appears in doing (5) + stats 9 + toast | نجح |
| add: dialog closed after save | نجح |
| edit: dialog prefilled | نجح |
| edit: title changed + moved to postponed (3) | نجح |
| delete: removed + undo toast shown | نجح |
| undo: task restored | نجح |
| delete persists after reload (8 tasks) | نجح |
| status select: doing -> done (3 done), progress 38% | نجح |
| status change persists after reload | نجح |
| search "معرض" = 2 tasks | نجح |
| search normalizes ة/ه ("المكتبه") = 1 | نجح |
| search no results message | نجح |
| priority filter high = 3 | نجح |
| overdue only = 1 | نجح |
| sort by due: overdue task first in doing | نجح |
| sort by priority: high first | نجح |
| list view: 8 rows, board hidden | نجح |
| view choice persists after reload | نجح |
| list: status change works | نجح |
| theme toggle + persists after reload | نجح |
| theme back to light | نجح |
| theme follows system dark preference on first visit | نجح |
| clear done: 2 removed | نجح |
| clear done undo restores 8 | نجح |
| reset demo restores 8 | نجح |
| dialog closes with Esc | نجح |
| dialog closes on backdrop click | نجح |
| column + button preselects status | نجح |
| DnD: doing -> done column | نجح |
| DnD result persists after reload | نجح |
| DnD: reorder inside a column (manual sort) | نجح |
| DnD changes status even when sorted (non-manual) | نجح |
| XSS: HTML in title/description shown as text, not executed | نجح |
| corrupted storage -> falls back to demo data | نجح |
| empty storage -> empty-state hints, stats 0 | نجح |
| mobile: tabs shown, only 1 column visible | نجح |
| mobile: tab switches column | نجح |
| mobile: add dialog uses active column status | نجح |
| a11y: every control has an accessible name | نجح |

