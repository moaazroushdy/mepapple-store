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
  ar: { hi: 'لديك حساب؟', in: 'تسجيل الدخول', up: 'إنشاء حساب', em: 'البريد الإلكتروني', pw: 'كلمة المرور (٦ أحرف على الأقل)', out: 'تسجيل الخروج', as: 'مسجل باسم', one: 'اطلب بنقرة واحدة', oneS: 'سنرسل الطلب بالبيانات المحفوظة. الدفع عند الاستلام.', hist: 'طلباتك السابقة', none: 'لا توجد طلبات بعد', note: 'نحفظ الاسم والموبايل والعنوان لتسهيل الطلبات القادمة.', err: 'تعذر تسجيل الدخول. تأكد من البريد وكلمة المرور.', err2: 'تعذر إنشاء الحساب. تأكد من البريد وأن كلمة المرور ٦ أحرف أو أكثر.', st: { new: 'جديد', confirmed: 'مؤكد', shipped: 'تم الشحن', delivered: 'تم التسليم', cancelled: 'ملغي' }, sent: 'تم استلام طلبك. سنتواصل معك لتأكيده.', need: 'احفظ بياناتك أولا بطلب واحد عادي.', x: 'تعذر إرسال الطلب، حاول مرة أخرى', fp: 'نسيت كلمة المرور؟', fpNeed: 'اكتب بريدك الإلكتروني أولاً.', fpSent: 'أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك. راجع صندوق الوارد أو البريد المزعج.', fpErr: 'تعذر إرسال الرابط. تأكد من صحة البريد.', del: 'حذف الحساب', delQ: 'سيُحذف بريدك وبياناتك المحفوظة نهائيًا. لا يمكن التراجع. سجلات الطلبات تبقى عند المتجر للمحاسبة.', delYes: 'تأكيد الحذف', cancel: 'إلغاء', delDone: 'تم حذف حسابك.', delOpen: ' طلباتك الجارية تبقى حتى التسليم.', delKeep: ' سجلات الطلبات تبقى عند المتجر للمحاسبة. لو عايز حذفها كمان، راسلنا.', delRe: 'لأمان الحساب: سجّل الخروج ثم الدخول مرة أخرى، وبعدها اضغط حذف الحساب.', delErr: 'تعذر حذف الحساب الآن. حاول مرة أخرى.' },
  en: { hi: 'Have an account?', in: 'Log in', up: 'Create account', em: 'Email', pw: 'Password (6+ characters)', out: 'Log out', as: 'Signed in as', one: 'One-click order', oneS: 'Sends the order with your saved details. Cash on delivery.', hist: 'Your orders', none: 'No orders yet', note: 'We save your name, phone and address to make the next order faster.', err: 'Could not log in. Check your email and password.', err2: 'Could not create the account. Check the email and use 6+ characters.', st: { new: 'New', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' }, sent: 'Order received. We will call you to confirm.', need: 'Place one normal order first so your details are saved.', x: 'Could not send the order, please try again', fp: 'Forgot password?', fpNeed: 'Enter your email first.', fpSent: 'We sent a password reset link to your email. Check your inbox or spam folder.', fpErr: 'Could not send the link. Check the email address.', del: 'Delete account', delQ: 'Your email and saved details will be deleted permanently. This cannot be undone. Order records stay with the store for accounting.', delYes: 'Yes, delete', cancel: 'Cancel', delDone: 'Your account was deleted.', delOpen: ' Open orders stay until they are delivered.', delKeep: ' Order records stay with the store for accounting. Write to us if you want those erased too.', delRe: 'For your account\'s safety: log out, log in again, then press Delete account.', delErr: 'Could not delete the account now. Please try again.' }
};
const $ = s => document.querySelector(s);
let user = null, profile = null, qtyGet = () => 1, lang = () => 'ar', acctOpen = false;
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
  const o = { name: d.name, phone: d.phone, governorate: d.governorate, address: d.address, qty, product:(window.__product||{name:'Mepapple'}).name, unitPrice:(window.__product||{price:125}).price, total:(window.__product||{price:125}).price*qty, notes: 'Cash on delivery; shipping confirmed by phone', status: 'new', lang: lg, customerType: window.__customerType||'retail', businessName: d.businessName||'', payment:'cod', source:'web', createdAt: fs.serverTimestamp() };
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
function toast(msg) {
  const d = document.createElement('div');
  d.className = 'acct-toast';
  d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 8000);
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
export async function render() {
  const box = $('#acct'); if (!box) return; const t = S[lang()];
  const cur = box.querySelector('details'); if (cur) acctOpen = cur.open;
  if (!user) {
    box.innerHTML = `<details class="acct-d"><summary>${t.hi} <b>${t.in}</b> / <b>${t.up}</b></summary>
      <div class="acct-f"><input id="aEm" type="email" autocomplete="email" placeholder="${t.em}" dir="ltr"><input id="aPw" type="password" autocomplete="current-password" placeholder="${t.pw}" dir="ltr">
      <div class="acct-r"><button type="button" class="btn solid" id="aIn">${t.in}</button><button type="button" class="btn ghost" id="aUp">${t.up}</button></div>
      <p class="acct-n">${t.note}</p><button type="button" class="acct-fp" id="aFp">${t.fp}</button><p class="alert" id="aErr"></p></div></details>`;
    const go = async (create) => {
      const em = $('#aEm').value.trim(), pw = $('#aPw').value; $('#aErr').textContent = '';
      try { const { au, auth } = await fb(); create ? await au.createUserWithEmailAndPassword(auth, em, pw) : await au.signInWithEmailAndPassword(auth, em, pw); window.mpTrack && mpTrack(create ? 'sign_up' : 'login', { method: 'email' }); }
      catch (e) { $('#aErr').textContent = create ? t.err2 : t.err; }
    };
    const det = box.querySelector('details');
    if (det) det.open = acctOpen;
    $('#aIn').onclick = () => go(false); $('#aUp').onclick = () => go(true);
    $('#aFp').onclick = async () => {
      const em = $('#aEm').value.trim(); $('#aErr').textContent = '';
      if (!em) { $('#aErr').textContent = t.fpNeed; return; }
      try { const { au, auth } = await fb(); await au.sendPasswordResetEmail(auth, em); $('#aErr').textContent = t.fpSent; $('#aErr').classList.add('ok'); }
      catch (e) { $('#aErr').textContent = t.fpErr; }
    };
    return;
  }
  const ok = profile && profile.name && profile.phone && profile.address;
  box.innerHTML = `<div class="acct-in"><span>${t.as} <b dir="ltr">${esc(user.email)}</b></span><button type="button" class="acct-lo" id="aOut">${t.out}</button></div>
    ${ok ? `<button type="button" class="btn solid" id="aOne">${t.one} · ${num((window.__product||{price:125}).price*qtyGet())} ${lang() === 'ar' ? 'جنيه' : 'EGP'}</button><p class="acct-n">${t.oneS}<br>${esc(profile.name)} · ${esc(profile.governorate || '')} · ${esc(profile.address)}</p>` : `<p class="acct-n">${t.need}</p>`}
    <p class="alert" id="aErr"></p><div id="aDelBox"></div><div id="aHist"></div>`;
  $('#aOut').onclick = async () => { const { au, auth } = await fb(); await au.signOut(auth); };
  const delBtn = () => `<button type="button" class="acct-del" id="aDel">${t.del}</button>`;
  const delBox = () => `<div class="acct-delbox"><p>${t.delQ}</p><div class="acct-r"><button type="button" class="btn solid" id="aDelY">${t.delYes}</button><button type="button" class="btn ghost" id="aDelN">${t.cancel}</button></div></div>`;
  const showDel = () => { $('#aDelBox').innerHTML = delBtn(); $('#aDel').onclick = confirmDel; };
  const confirmDel = () => { $('#aDelBox').innerHTML = delBox(); $('#aDelN').onclick = showDel; $('#aDelY').onclick = doDelete; };
  const doDelete = async () => {
    $('#aDelY').disabled = true; $('#aErr').textContent = ''; $('#aErr').classList.remove('ok');
    try {
      const { fs, db, au } = await fb();
      let open = 0;
      try {
        const snap = await fs.getDocs(fs.query(fs.collection(db, 'orders'), fs.where('uid', '==', user.uid)));
        open = snap.docs.filter(d => { const st = d.data().status; return st !== 'delivered' && st !== 'cancelled'; }).length;
      } catch (e) {}
      try { await fs.deleteDoc(fs.doc(db, 'users', user.uid)); } catch (e) {}
      try { await au.deleteUser(user); }
      catch (e) { if (e && e.code === 'auth/requires-recent-login') { $('#aErr').textContent = t.delRe; $('#aDelY').disabled = false; return; } throw e; }
      toast(t.delDone + (open ? t.delOpen : '') + t.delKeep);
      acctOpen = false;
    } catch (e) { $('#aErr').textContent = t.delErr; $('#aDelY').disabled = false; }
  };
  showDel();
  const one = $('#aOne');
  if (one) one.onclick = async () => {
    one.disabled = true; $('#aErr').textContent = '';
    try { await placeOrder(profile, qtyGet(), lang()); window.mpTrack && mpTrack('purchase', { currency: 'EGP', value: (window.__product||{price:125}).price*qtyGet(), transaction_id: 'o' + Date.now() }); const f = $('#orderForm'); f.hidden = true; $('#done').hidden = false; $('#acct').hidden = true; }
    catch (e) { $('#aErr').textContent = t.x; one.disabled = false; }
  };
  try { const h = await history(); $('#aHist').innerHTML = `<h4>${t.hist}</h4>` + (h.length ? '<ul class="acct-h">' + h.map(o => `<li><span>${o.createdAt ? new Date(o.createdAt.seconds * 1000).toLocaleDateString(lang() === 'ar' ? 'ar-EG' : 'en-GB') : ''}</span><span>${num(o.qty)} × ${num(o.unitPrice||125)} = ${num(o.total)} ${lang() === 'ar' ? 'جنيه' : 'EGP'}</span><em>${t.st[o.status] || o.status}</em></li>`).join('') + '</ul>' : `<p class="acct-n">${t.none}</p>`); } catch (e) {}
}

export async function placeReturn(d){const {fs,db}=await fb();return fs.addDoc(fs.collection(db,'returns'),{name:String(d.name||'').slice(0,100),phone:String(d.phone||'').slice(0,20),orderId:String(d.orderId||'').slice(0,80),reason:String(d.reason||'').slice(0,80),details:String(d.details||'').slice(0,500),status:'requested',createdAt:fs.serverTimestamp()})}
