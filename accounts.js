// Customer accounts: Firebase Auth email/password + Firestore users/{uid} + orders tied to uid.
const V = '10.12.2', G = 'https://www.gstatic.com/firebasejs/' + V + '/';
let P;
export function fb() {
  return P || (P = (async () => {
    const [app, fs, au, cfg] = await Promise.all([import(G + 'firebase-app.js'), import(G + 'firebase-firestore.js'), import(G + 'firebase-auth.js'), import('./firebase-config.js')]);
    const a = app.initializeApp(cfg.firebaseConfig);
    return { fs, au, db: fs.getFirestore(a), auth: au.getAuth(a) };
  })());
}
const S = {
  ar: { hi: 'لديك حساب؟', in: 'تسجيل الدخول', up: 'إنشاء حساب', em: 'البريد الإلكتروني', pw: 'كلمة المرور (٦ أحرف على الأقل)', out: 'تسجيل الخروج', as: 'مسجل باسم', one: 'اطلب بنقرة واحدة', oneS: 'سنرسل الطلب بالبيانات المحفوظة. الدفع عند الاستلام.', hist: 'طلباتك السابقة', none: 'لا توجد طلبات بعد', note: 'نحفظ الاسم والموبايل والعنوان لتسهيل الطلبات القادمة.', err: 'تعذر تسجيل الدخول. تأكد من البريد وكلمة المرور.', err2: 'تعذر إنشاء الحساب. تأكد من البريد وأن كلمة المرور ٦ أحرف أو أكثر.', st: { new: 'جديد', confirmed: 'مؤكد', shipped: 'تم الشحن', delivered: 'تم التسليم', cancelled: 'ملغي' }, sent: 'تم استلام طلبك. سنتواصل معك لتأكيده.', need: 'احفظ بياناتك أولا بطلب واحد عادي.', x: 'تعذر إرسال الطلب، حاول مرة أخرى' },
  en: { hi: 'Have an account?', in: 'Log in', up: 'Create account', em: 'Email', pw: 'Password (6+ characters)', out: 'Log out', as: 'Signed in as', one: 'One-click order', oneS: 'Sends the order with your saved details. Cash on delivery.', hist: 'Your orders', none: 'No orders yet', note: 'We save your name, phone and address to make the next order faster.', err: 'Could not log in. Check your email and password.', err2: 'Could not create the account. Check the email and use 6+ characters.', st: { new: 'New', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' }, sent: 'Order received. We will call you to confirm.', need: 'Place one normal order first so your details are saved.', x: 'Could not send the order, please try again' }
};
const $ = s => document.querySelector(s);
let user = null, profile = null, qtyGet = () => 1, lang = () => 'ar';
export async function mount(opts) {
  qtyGet = opts.qty; lang = opts.lang;
  const box = $('#acct'); if (!box) return;
  const { au, auth } = await fb();
  au.onAuthStateChanged(auth, async u => { user = u; profile = null; if (u) await loadProfile(); render(); });
  render();
}
export const current = () => user;
async function loadProfile() {
  try { const { fs, db } = await fb(); const s = await fs.getDoc(fs.doc(db, 'users', user.uid)); profile = s.exists() ? s.data() : null; } catch (e) { profile = null; }
  if (profile) { const f = $('#orderForm'); for (const k of ['name', 'phone', 'governorate', 'address']) if (profile[k] && f.elements[k] && !f.elements[k].value) f.elements[k].value = profile[k]; }
}
export async function saveProfile(d) {
  if (!user) return; const { fs, db } = await fb();
  await fs.setDoc(fs.doc(db, 'users', user.uid), { name: d.name, phone: d.phone, governorate: d.governorate, address: d.address, email: user.email, updatedAt: fs.serverTimestamp() }, { merge: true });
  profile = d;
}
export async function placeOrder(d, qty, lg) {
  const { fs, db } = await fb();
  const o = { name: d.name, phone: d.phone, governorate: d.governorate, address: d.address, qty, unitPrice: 140, total: 140 * qty, notes: 'Cash on delivery', status: 'new', lang: lg, createdAt: fs.serverTimestamp() };
  if (user) o.uid = user.uid;
  const r = await fs.addDoc(fs.collection(db, 'orders'), o);
  if (user) { try { await saveProfile(d); } catch (e) {} }
  return r;
}
async function history() {
  const { fs, db } = await fb();
  const q = fs.query(fs.collection(db, 'orders'), fs.where('uid', '==', user.uid), fs.limit(20));
  const s = await fs.getDocs(q);
  return s.docs.map(x => x.data()).sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)).slice(0, 5);
}
const num = n => Number(n).toLocaleString(lang() === 'ar' ? 'ar-EG' : 'en-GB');
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
export async function render() {
  const box = $('#acct'); if (!box) return; const t = S[lang()];
  if (!user) {
    box.innerHTML = `<details class="acct-d"><summary>${t.hi} <b>${t.in}</b> / <b>${t.up}</b></summary>
      <div class="acct-f"><input id="aEm" type="email" autocomplete="email" placeholder="${t.em}" dir="ltr"><input id="aPw" type="password" autocomplete="current-password" placeholder="${t.pw}" dir="ltr">
      <div class="acct-r"><button type="button" class="btn solid" id="aIn">${t.in}</button><button type="button" class="btn ghost" id="aUp">${t.up}</button></div>
      <p class="acct-n">${t.note}</p><p class="alert" id="aErr"></p></div></details>`;
    const go = async (create) => {
      const em = $('#aEm').value.trim(), pw = $('#aPw').value; $('#aErr').textContent = '';
      try { const { au, auth } = await fb(); create ? await au.createUserWithEmailAndPassword(auth, em, pw) : await au.signInWithEmailAndPassword(auth, em, pw); window.mpTrack && mpTrack(create ? 'sign_up' : 'login', { method: 'email' }); }
      catch (e) { $('#aErr').textContent = create ? t.err2 : t.err; }
    };
    $('#aIn').onclick = () => go(false); $('#aUp').onclick = () => go(true); return;
  }
  const ok = profile && profile.name && profile.phone && profile.address;
  box.innerHTML = `<div class="acct-in"><span>${t.as} <b dir="ltr">${esc(user.email)}</b></span><button type="button" class="acct-lo" id="aOut">${t.out}</button></div>
    ${ok ? `<button type="button" class="btn solid" id="aOne">${t.one} · ${num(140 * qtyGet())} ${lang() === 'ar' ? 'جنيه' : 'EGP'}</button><p class="acct-n">${t.oneS}<br>${esc(profile.name)} · ${esc(profile.governorate || '')} · ${esc(profile.address)}</p>` : `<p class="acct-n">${t.need}</p>`}
    <p class="alert" id="aErr"></p><div id="aHist"></div>`;
  $('#aOut').onclick = async () => { const { au, auth } = await fb(); await au.signOut(auth); };
  const one = $('#aOne');
  if (one) one.onclick = async () => {
    one.disabled = true; $('#aErr').textContent = '';
    try { await placeOrder(profile, qtyGet(), lang()); window.mpTrack && mpTrack('purchase', { currency: 'EGP', value: 140 * qtyGet(), transaction_id: 'o' + Date.now() }); const f = $('#orderForm'); f.hidden = true; $('#done').hidden = false; $('#acct').hidden = true; }
    catch (e) { $('#aErr').textContent = t.x; one.disabled = false; }
  };
  try { const h = await history(); $('#aHist').innerHTML = `<h4>${t.hist}</h4>` + (h.length ? '<ul class="acct-h">' + h.map(o => `<li><span>${o.createdAt ? new Date(o.createdAt.seconds * 1000).toLocaleDateString(lang() === 'ar' ? 'ar-EG' : 'en-GB') : ''}</span><span>${num(o.qty)} × ${num(140)} = ${num(o.total)} ${lang() === 'ar' ? 'جنيه' : 'EGP'}</span><em>${t.st[o.status] || o.status}</em></li>`).join('') + '</ul>' : `<p class="acct-n">${t.none}</p>`); } catch (e) {}
}
