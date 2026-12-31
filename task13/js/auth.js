// ===== حسابات المتدربين (تخزين في المتصفح فقط - للتدريب) =====
// تنبيه: لا يوجد خادم هنا. في موقع حقيقي يجب أن يتم التسجيل والتحقق من كلمة المرور على الخادم.
const USERS_KEY = "masar-users", SESSION_KEY = "masar-session", ENROLL_KEY = "masar-enroll";
const read = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch (e) { return fb; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

async function hashPassword(pw, salt) {
  const data = new TextEncoder().encode(salt + ":" + pw);
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381; for (const b of data) h = ((h << 5) + h + b) >>> 0;   // احتياطي بسيط إن لم يتوفر crypto
  return "x" + h.toString(16);
}
const newSalt = () => Math.random().toString(36).slice(2, 10);

const getUsers = () => read(USERS_KEY, []);
const findByEmail = email => getUsers().find(u => u.email === email.trim().toLowerCase());
const currentUser = () => { const id = read(SESSION_KEY, null); return id ? getUsers().find(u => u.id === id) || null : null; };

async function registerUser({ name, email, phone, password }) {
  const salt = newSalt();
  const user = { id: "u" + Date.now(), name: name.trim(), email: email.trim().toLowerCase(), phone: (phone || "").trim(), salt, hash: await hashPassword(password, salt), created: new Date().toISOString() };
  write(USERS_KEY, getUsers().concat(user));
  write(SESSION_KEY, user.id);
  return user;
}
async function loginUser(email, password) {
  const u = findByEmail(email);
  if (!u) return null;
  if ((await hashPassword(password, u.salt)) !== u.hash) return null;
  write(SESSION_KEY, u.id);
  return u;
}
function logout() { try { localStorage.removeItem(SESSION_KEY); } catch (e) {} }
function updateUser(id, changes) { write(USERS_KEY, getUsers().map(u => u.id === id ? { ...u, ...changes } : u)); }

// ----- التسجيل في الدورات: { userId: { courseId: { done: عدد الدروس المنجزة } } } -----
const allEnroll = () => read(ENROLL_KEY, {});
const userEnroll = uid => allEnroll()[uid] || {};
const isEnrolled = (uid, cid) => !!userEnroll(uid)[cid];
function enroll(uid, cid) { const all = allEnroll(); all[uid] = all[uid] || {}; if (!all[uid][cid]) all[uid][cid] = { done: 0, date: new Date().toISOString() }; write(ENROLL_KEY, all); }
function unenroll(uid, cid) { const all = allEnroll(); if (all[uid]) delete all[uid][cid]; write(ENROLL_KEY, all); }
function addProgress(uid, cid) {
  const all = allEnroll(); const e = all[uid] && all[uid][cid]; if (!e) return;
  e.done = Math.min(lessonsOf(getCourse(cid)), e.done + 1); write(ENROLL_KEY, all); return e.done;
}

// ----- التحقق من المدخلات -----
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function passwordProblems(pw) {
  const p = [];
  if (pw.length < 8) p.push("8 أحرف على الأقل");
  if (!/[A-Za-z]/.test(pw)) p.push("حرف إنجليزي واحد على الأقل");
  if (!/\d/.test(pw)) p.push("رقم واحد على الأقل");
  return p;
}
function passwordStrength(pw) {
  let s = 0; if (pw.length >= 8) s++; if (pw.length >= 12) s++; if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++; if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(4, s);
}
function safeNext(next, fallback) {
  // يسمح فقط بصفحات داخلية من الموقع (يمنع التحويل إلى روابط خارجية)
  return /^(index|courses|course|trainers|profile)\.html(\?[\w=&%.-]*)?$/.test(next || "") ? next : fallback;
}
