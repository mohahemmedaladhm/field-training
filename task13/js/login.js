const form = document.getElementById("login-form"), formError = document.getElementById("form-error");
const params = new URLSearchParams(location.search);
const next = safeNext(params.get("next"), "profile.html");
if (currentUser()) location.replace(next);
if (params.get("next")) document.getElementById("to-register").href = "register.html?next=" + encodeURIComponent(params.get("next"));

["email", "password"].forEach(n => form.elements[n].addEventListener("input", () => { setErr(form, n, ""); formError.textContent = ""; }));

form.addEventListener("submit", async e => {
  e.preventDefault();
  const email = form.email.value.trim(), password = form.password.value;
  let ok = true; formError.textContent = "";
  if (!isEmail(email)) { setErr(form, "email", "أدخل بريداً إلكترونياً صحيحاً."); ok = false; } else setErr(form, "email", "");
  if (!password) { setErr(form, "password", "أدخل كلمة المرور."); ok = false; } else setErr(form, "password", "");
  if (!ok) { (form.querySelector(".invalid") || form.email).focus(); return; }
  const user = await loginUser(email, password);
  if (!user) { formError.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة."; return; }
  location.href = next;
});
