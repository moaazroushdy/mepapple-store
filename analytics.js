// GA4 with Consent Mode v2. Set GA_ID to the measurement ID (G-XXXXXXXXXX) to turn it on.
// While GA_ID is empty nothing loads and no banner shows.
export const GA_ID = 'G-XY9WZ9NE8Z';
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
window.mpTrack = (name, params) => { if (GA_ID) gtag('event', name, params || {}); };
if (GA_ID) {
  const saved = localStorage.getItem('mp_consent');
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: saved === 'yes' ? 'granted' : 'denied' });
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
  gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
  if (!saved) {
    const ar = document.documentElement.lang === 'ar';
    const b = document.createElement('div'); b.id = 'consent';
    b.style.cssText = 'position:fixed;inset:auto 12px 12px 12px;z-index:30;background:#fff;color:#222;border-radius:12px;padding:12px 14px;font:14px/1.5 Cairo,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.2);display:flex;gap:10px;align-items:center;flex-wrap:wrap;max-width:520px;margin:auto';
    b.innerHTML = '<span style="flex:1;min-width:200px">' + (ar ? 'نستخدم إحصاءات مجهولة لتحسين الموقع. هل توافق؟' : 'We use anonymous analytics to improve the site. OK?') + '</span><button id="cy" style="padding:8px 14px;border:0;border-radius:8px;background:#c62d2d;color:#fff">' + (ar ? 'موافق' : 'Accept') + '</button><button id="cn" style="padding:8px 14px;border:1px solid #bbb;border-radius:8px;background:#fff">' + (ar ? 'لا' : 'Decline') + '</button>';
    document.body.appendChild(b);
    const done = v => { localStorage.setItem('mp_consent', v); if (v === 'yes') gtag('consent', 'update', { analytics_storage: 'granted' }); b.remove(); };
    b.querySelector('#cy').onclick = () => done('yes'); b.querySelector('#cn').onclick = () => done('no');
  }
}
