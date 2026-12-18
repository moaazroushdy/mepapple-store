(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
window.__product={name:'Mepapple',price:125};const price=()=>window.__product.price;const pname=()=>window.__product.name;
const T={
ar:{nav0:'الرئيسية',nav1:'المنتج',nav2:'التفاصيل',nav3:'اطلب الآن',
c1n:'مكمل غذائي',c1s:'ميبابل',c2n:'٣٠ كبسولة',c2s:'جيلاتينية صلبة',c3n:'صنع في مصر',c3s:'تصنيع Med Care',c4n:'الاستخدام اليومي',c4s:'كبسولة مع وجبة',c5n:'تسجيل NFSA',c5s:'رقم 4252/2022',
b1h:'كريات الدم الحمراء والهيموجلوبين',b1p:'يساهم في التكوين الطبيعي لكريات الدم الحمراء والهيموجلوبين.',
b2h:'كبسولة واحدة يوميًا',b2p:'للبالغين: كبسولة واحدة يوميًا، ويفضل مع وجبة.',
b3h:'التخزين',b3p:'يحفظ بعيدًا عن متناول الأطفال، وفي مكان جاف لا تزيد حرارته عن ٣٠°م.',
tag1:'ميبابل،',tag2:'صنع في مصر',btn:'اطلب الآن · ١٢٥ جنيه',
oh:'اطلب ميبابل',oc:'الدفع نقدًا عند الاستلام فقط. السعر ١٢٥ جنيه للعبوة.',oq:'الكمية',of1:'الاسم',of2:'رقم الموبايل',of3:'المحافظة',of4:'العنوان بالتفصيل',ot:'الإجمالي (جنيه)',os:'تأكيد الطلب',
od1:'تم استلام طلبك',od2:'سنتواصل معك لتأكيد الطلب. الدفع عند الاستلام.',
e1:'اكتب الاسم',e2:'رقم الموبايل غير صحيح',e3:'اكتب المحافظة',e4:'اكتب العنوان',e5:'تعذر إرسال الطلب، حاول مرة أخرى',lang:'EN',pp:'سياسة الخصوصية',tp:'الشروط والأحكام'},
en:{nav0:'Home',nav1:'Product',nav2:'Details',nav3:'Order',
c1n:'Dietary supplement',c1s:'Mepapple',c2n:'30 capsules',c2s:'Hard gelatin',c3n:'Made in Egypt',c3s:'By Med Care',c4n:'Daily use',c4s:'One with a meal',c5n:'NFSA reg.',c5s:'No. 4252/2022',
b1h:'Red blood cells & haemoglobin',b1p:'Contributes to normal formation of red blood cells and haemoglobin.',
b2h:'One capsule daily',b2p:'For adults: one capsule daily, preferably with a meal.',
b3h:'Storage',b3p:'Keep out of reach of children. Store in a dry place, not above 30 °C.',
tag1:'MEPAPPLE,',tag2:'MADE IN EGYPT.',btn:'Order · 125 EGP',
oh:'Order Mepapple',oc:'Cash on delivery only. 125 EGP per pack.',oq:'Quantity',of1:'Name',of2:'Mobile number',of3:'Governorate',of4:'Full address',ot:'Total (EGP)',os:'Confirm order',
od1:'Order received',od2:'We will contact you to confirm. Pay on delivery.',
e1:'Enter your name',e2:'Enter a valid mobile number',e3:'Enter your governorate',e4:'Enter your address',e5:'Could not send the order, please try again',lang:'ع',pp:'Privacy policy',tp:'Terms'}};
let lang=(new URLSearchParams(location.search).get('lang')==='en'?'en':(localStorage.getItem('mp_lang')||'ar'));
function applyLang(){
  const d=T[lang]; document.title=lang==='ar'?'ميبابل Mepapple | مكمل غذائي ٣٠ كبسولة | ١٢٥ جنيه':'Mepapple | Dietary supplement, 30 capsules | 125 EGP'; document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(e=>{e.textContent=d[e.dataset.i18n]});
  $$('.legal a').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);if(lang==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');a.href=u.pathname.split('/').pop()+u.search});
  $('#langBtn').textContent=d.lang; $('#tv').textContent=price()*qty;
  if(window.__ready) layout(true);
}
// ---------- easing / channels
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<8;i++){const e=X(t)-x;if(Math.abs(e)<1e-5)break;const d=dX(t);if(Math.abs(d)<1e-6)break;t-=e/d}
    let lo=0,hi=1;if(t<0||t>1){t=x;for(let i=0;i<30;i++){const v=X(t);if(v<x)lo=t;else hi=t;t=(lo+hi)/2}}return Y(t)}}
const EJ=bez(.3,0,.05,1),EP=bez(.3,0,.15,1),EF=bez(.25,.1,.25,1),EY=bez(.5,0,.1,1),EI=bez(.5,0,0,1);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
class Ch{constructor(v){this.v=v;this.a=v;this.b=v;this.t0=0;this.d=0;this.e=EP}
  to(b,d,e,delay){const now=performance.now();this.a=this.v;this.b=b;this.t0=now+(delay||0);this.d=reduce?0:d;this.e=e;if(this.d===0&&!(delay>0)){this.v=b}}
  snap(v){this.v=this.a=this.b=v;this.d=0;this.t0=0}
  step(now){if(this.v===this.b)return;if(now<this.t0)return;const p=this.d>0?Math.min(1,(now-this.t0)/this.d):1;this.v=this.a+(this.b-this.a)*this.e(p)}}
const ch={jx:new Ch(0),jy:new Ch(0),jw:new Ch(100),hero:new Ch(1),bene:new Ch(0),hand:new Ch(0),rows:new Ch(0),scene:new Ch(0),intro:new Ch(0)};
// ---------- layout
const R=480/288; // bottle canvas aspect (h/w)
const KW=.7,DR=262/1160;
let vw,vh,s,c,fl,ft,ul,ut,portrait,K={},hw,hx0,handTop,state=0,qty=1;
const stage=$('#stage');
function layout(keep){
  vw=innerWidth;vh=stage.clientHeight;
  s=Math.max(vw/1440,vh/900);c=Math.min(vw/1440,vh/900);
  fl=(vw-1440*s)/2;ft=(vh-900*s)/2;ul=(vw-1440*c)/2;ut=(vh-900*c)/2;
  portrait=vw/vh<.9;
  const root=document.documentElement.style;
  root.setProperty('--s',s+'px');root.setProperty('--c',c+'px');root.setProperty('--fl',fl+'px');root.setProperty('--ft',ft+'px');
  const F=(x,y,w)=>({x:fl+x*s,y:ft+y*s,w:w*s}),U=(x,y,w)=>({x:ul+x*c,y:ut+y*c,w:w*c});
  // nav
  const nav=$('#nav');nav.style.setProperty('--navfs',17*c+'px');
  nav.style.padding=`${28*c}px ${Math.max(14,42*c)}px 0`;
  const navBottom=nav.getBoundingClientRect().bottom;
  // chips sizing
  let chip,cn,cs,pos;
  if(!portrait){chip=Math.max(44,116*c);cn=Math.max(12,21*c);cs=Math.max(11,17.5*c)}
  else{chip=Math.min(Math.max(58,.17*vw),96);cn=Math.min(Math.max(12,.034*vw),17);cs=Math.min(Math.max(11,.029*vw),15)}
  const set=(k,v)=>root.setProperty(k,v+'px');set('--chip',chip);set('--cn',cn);set('--cs',cs);
  let dy=0;
  if(!portrait){
    const kx=Math.max(c,.96*vw/1440);
    const P=[[230,421],[454,268],[720,196],[988,278],[1212,439]];
    // order in DOM: c1..c5 -> acacia, lavender, honeycomb, pollen, resin
    dy=Math.max(0,navBottom+6-(ut+196*c-chip/2));
    pos=P.map(p=>[vw/2+(p[0]-720)*kx,ut+p[1]*c+dy]);
  }else{
    const top=Math.max(64,.06*vh)+chip/2+8,row2=top+chip+Math.max(84,.10*vh),a=.55*chip;
    pos=[[.25*vw,row2+a],[.20*vw,top+.35*chip+a],[.50*vw,top+a],[.80*vw,top+.35*chip+a],[.75*vw,row2+a]];
    // DOM order: c1(acacia) c2(lavender) c3(honeycomb) c4(pollen) c5(resin)
  }
  $$('.chip').forEach((e,i)=>{e.style.left=pos[i][0]+'px';e.style.top=pos[i][1]+'px';e.style.transform=`translate(-50%,${-chip/2}px)`});
  if(portrait){const cs_=$$('.chip');const lb=Math.max(cs_[1].getBoundingClientRect().bottom,cs_[3].getBoundingClientRect().bottom);
    const need=lb+12+chip/2;if(pos[0][1]<need){const dd=need-pos[0][1];[0,4].forEach(i=>{pos[i][1]+=dd;cs_[i].style.top=pos[i][1]+'px'})}}
  let lowest=0;$$('.chip').forEach(e=>{lowest=Math.max(lowest,e.getBoundingClientRect().bottom)});
  // keyframes
  K.K0=F(720,490,290*KW);if(portrait)K.K0.w=Math.min(K.K0.w,.48*vw);
  if(!portrait){K.K1=U(720,1012,466*KW);K.K1.y+=dy}
  else{const w1=Math.min(.5*vw,.3*vh);K.K1={w:w1,x:vw/2,y:Math.max(vh+.16*w1*R,lowest+10+w1*R)}}
  if(!portrait){K.K2=U(465,640,300*KW);hw=K.K2.w*3.05;hx0=K.K2.x-.56*hw;K.K2.x=hx0+.63*hw}
  else{const w=Math.min(.30*vw,.17*vh);K.K2={w,x:vw/2,y:.80*vh};hw=3.2*w;hx0=vw/2-.63*hw}
  handTop=K.K2.y-(100/1160)*hw;
  K.K4=F(720,697,183*KW);
  const W=Math.max(K.K0.w,K.K1.w,K.K2.w,K.K4.w);K.W=W;
  const jar=$('#jar');jar.style.width=W+'px';jar.style.height=W*R+'px';
  [$('#dishBack'),$('#dishFront')].forEach(e=>{e.style.width=hw+'px';e.style.height=hw*DR+'px'});
  // benefits
  const rows=$('#rows');
  if(!portrait){set('--rt',Math.max(48,96*c));set('--rh',Math.max(14,25*c));set('--rp',Math.max(11,16.5*c));set('--rg',Math.max(14,40*c));set('--rw',Math.max(200,330*c));
    rows.style.cssText=`left:${ul+915*c}px;top:50%;transform:translateY(-44%);right:auto`;}
  else{set('--rt',Math.min(Math.max(48,.13*vw),76));set('--rh',Math.min(Math.max(15,.042*vw),22));set('--rp',Math.min(Math.max(12,.033*vw),16));set('--rg',Math.min(Math.max(12,.022*vh),26));root.setProperty('--rw','none');
    const m=Math.max(18,.06*vw);rows.style.cssText=`left:${m}px;right:${m}px;top:${Math.max(64,.07*vh)+10}px;transform:none`;}
  // cta
  const cta=$('#cta');
  if(!portrait){set('--th',Math.max(17,34*c));set('--tf',Math.max(12,16*c));set('--tb',Math.max(16,30*c));cta.style.top=(ut+150*c)+'px'}
  else{set('--th',Math.min(Math.max(16,.052*vw),34));set('--tf',14);set('--tb',20);cta.style.top=Math.max(84,.13*vh)+'px'}
  // wordmark
  const mk=$('#mark');mk.style.fontSize='100px';
  const rg=document.createRange();rg.selectNodeContents(mk);
  const w100=rg.getBoundingClientRect().width||600;
  const target=portrait?.9*vw:Math.min(960*s,.9*vw);
  const fs=100*target/w100;mk.style.fontSize=fs+'px';
  const jh=K.K0.w*R,jt=K.K0.y-jh,capC=jt+.25*jh;
  let top=capC-.554*fs;const capTop=top+.2*fs;if(capTop<navBottom+12)top+=navBottom+12-capTop;
  mk.style.top=top+'px';
  tgtApply(true);
}
function tgt(n){
  const k=[K.K0,K.K1,K.K2,K.K4][n];
  return{jx:k.x,jy:k.y,jw:k.w,hero:n===0?1:0,bene:n>=2?1:0,hand:n===3?1:0,rows:n===2?1:0,scene:n===3?1:0}}
function tgtApply(snap){if(!snap)return;const t=tgt(state);for(const k in t)ch[k].snap(t[k])}
// ---------- go
const timers={};let navLight=false;
function setOn(id,cls,on,delay){clearTimeout(timers[id]);const el=document.getElementById(id);
  if(on){if(delay>0&&!reduce)timers[id]=setTimeout(()=>el.classList.add(cls),delay);else el.classList.add(cls)}else el.classList.remove(cls)}
function go(n,instant){
  n=Math.max(0,Math.min(3,n));const from=state;
  if(n===from&&!instant)return;
  state=n;const t=tgt(n);
  if(instant||reduce){for(const k in t)ch[k].snap(t[k]);
    setOn('ingr','on',n===1,0);setOn('bene','on',n>=2&&n!==3?true:n===2,0);setOn('scene','on',n===3,0);return}
  if(from===2&&n===3){ch.jx.to(t.jx,700,EJ);ch.jy.to(t.jy,1600,EY);ch.jw.to(t.jw,1600,EJ)}
  else{ch.jx.to(t.jx,1150,EJ);ch.jy.to(t.jy,1150,EJ);ch.jw.to(t.jw,1150,EJ)}
  ch.hero.to(t.hero,700,EP);
  ch.bene.to(t.bene,650,EP);
  if(n===3){ch.hand.to(1,600,EP);ch.rows.to(0,400,EF);ch.scene.to(1,650,EP,350)}
  else{
    ch.scene.to(0,650,EP);
    if(from===3&&n===2){ch.hand.to(0,650,EP,150);ch.rows.to(1,500,EF,300)}
    else{ch.hand.to(0,n===2?0:300,EP);ch.rows.to(n===2?1:0,n===2?500:400,EF)}
  }
  setOn('ingr','on',n===1,from>1?600:1000);
  setOn('bene','on',n===2,from===3?350:550);
  setOn('scene','on',n===3,1350);
  document.body.classList.toggle('hero-off',n!==0);
}
// ---------- frame loop
let jarEl=$('#jar'),dB=$('#dishBack'),dF=$('#dishFront'),heroFrame=$('#heroFrame'),heroEl=$('#hero'),beneEl=$('#bene'),sceneEl=$('#scene'),rowsEl=$('#rows'),nav=$('#nav');
let atlas=null,ctx=jarEl.getContext('2d'),img=ctx.createImageData(288,480),px=new Uint32Array(img.data.buffer),PH,PHI=null,CPH=null,lastDraw=0;
function buildTables(prof){
  const W=288,H=480;PHI=new Float32Array(W*H);CPH=new Float32Array(W*H);
  for(let y=0;y<H;y++){const h=prof.h[y];for(let x=0;x<W;x++){const dx=(x+.5-144)/h;const i=y*W+x;
    if(h<1||Math.abs(dx)>1){PHI[i]=2;CPH[i]=0}else{PHI[i]=dx;CPH[i]=Math.sqrt(1-dx*dx)}}}
  PH=prof.h;
}
function drawBottle(th){
  if(!atlas||!PHI)return;const W=288,H=480,TW=384,AW=768,ct=Math.cos(th),st=Math.sin(th);
  for(let y=0;y<H;y++){const ro=y*AW,h=PH[y],base=y*W;
    for(let x=0;x<W;x++){const i=base+x,dx=PHI[i];
      if(dx===2){px[i]=0;continue}
      const cph=CPH[i];const sp=dx*ct+cph*st,cp=cph*ct-dx*st;
      const cf=((sp+1)*.5*(TW-1))|0,cb=((-sp+1)*.5*(TW-1)+TW)|0;
      let a=cp>=0?atlas[ro+cf]:atlas[ro+cb];const sh=.62+.38*cph;
      const edge=Math.min(1,(1-Math.abs(dx))*h);
      let r=(a&255),g=((a>>8)&255),b=((a>>16)&255);
      if(cp>-.22&&cp<.22){const a2=cp>=0?atlas[ro+cb]:atlas[ro+cf],m=(.22-Math.abs(cp))/.44;
        r+=((a2&255)-r)*m;g+=(((a2>>8)&255)-g)*m;b+=(((a2>>16)&255)-b)*m}
      r*=sh;g*=sh;b*=sh;
      px[i]=((edge*255)<<24)|(b<<16)|(g<<8)|r;
    }}
  ctx.putImageData(img,0,0);
}
let thetaT0=performance.now(),render3=null,idle=0,rotUser=0,rotVel=0,dragging=false,mouseOff=0,mouseT=0,tiltOff=0,tiltT=0;const FRONT=0;
function frame(now){
  requestAnimationFrame(frame);
  for(const k in ch)ch[k].step(now);
  const off=ch.intro.v*vh;
  const jx=ch.jx.v,jy=ch.jy.v,jw=ch.jw.v;
  jarEl.style.transform=`translate3d(${jx-K.W/2}px,${jy-K.W*R+off}px,0) scale(${jw/K.W})`;
  const hv=ch.hero.v;
  heroEl.style.opacity=hv;heroEl.style.visibility=hv<.01?'hidden':'visible';
  heroFrame.style.transform=`translate3d(0,${off}px,0) scale(${1+(1-hv)*.06})`;
  beneEl.style.transform=`translateY(${(1-ch.bene.v)*100}%)`;
  rowsEl.style.opacity=ch.rows.v;
  sceneEl.style.transform=`translateY(${(1-ch.scene.v)*100}%)`;
  const hx=hx0-ch.hand.v*(hx0+1.05*hw),hy=handTop+(1-ch.bene.v)*vh;
  const tr=`translate3d(${hx}px,${hy}px,0)`;dB.style.transform=tr;dF.style.transform=tr;
  const light=ch.scene.v>.96;if(light!==navLight){navLight=light;nav.classList.toggle('light',light)}
  if(now-lastDraw>33){lastDraw=now;
    const dt=Math.min(.1,(now-(frame.p||now))/1000);frame.p=now;
    if(!dragging){rotVel*=Math.pow(.04,dt);rotUser+=rotVel*dt}
    idle+=dt*(reduce?.35:.8);
    mouseOff+=(mouseT-mouseOff)*Math.min(1,dt*6);tiltOff+=(tiltT-tiltOff)*Math.min(1,dt*6);
    const th=idle+rotUser+mouseOff+tiltOff;
    if(render3)render3(th);else drawBottle(th)}
}
// ---------- input
let lockUntil=0,lastT=0,lastA=0,acc=0,drawerOpen=false;
function step(d){const now=performance.now();if(now<lockUntil||drawerOpen)return;const n=Math.max(0,Math.min(3,state+d));if(n===state)return;lockUntil=now+1000;go(n)}
addEventListener('wheel',e=>{if(drawerOpen||scrollY>innerHeight*.6||e.target.closest('#trust,#commerce,#returns,#products'))return;e.preventDefault();const now=performance.now();
  const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?vh:1),a=Math.abs(d);
  if(now-lastT>160||a>lastA*1.6+4)acc=0;lastT=now;lastA=a;
  if(now<lockUntil)return;acc+=d;if(Math.abs(acc)>24){step(Math.sign(acc));acc=0}},{passive:false});
let ty=null,tdone=false;
let tx=null,horiz=null,lastX=0,lastTT=0;
addEventListener('touchstart',e=>{if(e.target.closest('#drawer'))return;ty=e.touches[0].clientY;tx=lastX=e.touches[0].clientX;lastTT=performance.now();tdone=false;horiz=null;rotVel=0},{passive:true});
addEventListener('touchmove',e=>{if(e.target.closest('#drawer,#trust,#commerce,#returns,#products')||scrollY>innerHeight*.6)return;e.preventDefault();if(ty===null||tdone&&horiz!==true)return;const X=e.touches[0].clientX,dy=ty-e.touches[0].clientY,dxT=X-tx;
  if(horiz===null&&(Math.abs(dxT)>10||Math.abs(dy)>10))horiz=Math.abs(dxT)>Math.abs(dy)*1.2;
  if(horiz){dragging=true;const nn=performance.now(),d=(X-lastX)*.014;rotUser+=d;rotVel=d/Math.max(.008,(nn-lastTT)/1000);lastX=X;lastTT=nn;return}
  if(Math.abs(dy)>40){tdone=true;step(Math.sign(dy))}},{passive:false});
addEventListener('touchend',()=>{ty=null;dragging=false;rotVel=Math.max(-8,Math.min(8,rotVel));askTilt()});
let md=false,mx=0,mT=0;
addEventListener('mousedown',e=>{if(e.target.closest('#drawer,a,button,input,textarea'))return;md=true;dragging=true;mx=e.clientX;mT=performance.now();rotVel=0});
addEventListener('mousemove',e=>{if(md){const nn=performance.now(),d=(e.clientX-mx)*.012;rotUser+=d;rotVel=d/Math.max(.008,(nn-mT)/1000);mx=e.clientX;mT=nn}else mouseT=(e.clientX/innerWidth-.5)*.9});
addEventListener('mouseup',()=>{md=false;dragging=false;rotVel=Math.max(-8,Math.min(8,rotVel))});
let tiltAsked=false;
function onTilt(e){if(e.gamma==null)return;tiltT=Math.max(-35,Math.min(35,e.gamma))/35*.8}
function askTilt(){if(tiltAsked)return;tiltAsked=true;try{const D=window.DeviceOrientationEvent;if(D&&typeof D.requestPermission==='function'){D.requestPermission().then(r=>{if(r==='granted')addEventListener('deviceorientation',onTilt)}).catch(()=>{})}else if(D)addEventListener('deviceorientation',onTilt)}catch(_){}}
addEventListener('keydown',e=>{if(scrollY>innerHeight*.6&&!drawerOpen)return;if(drawerOpen){if(e.key==='Escape')closeDrawer();return}
  const k=e.key;if(k==='ArrowDown'||k==='PageDown'||k===' '){e.preventDefault();step(1)}
  else if(k==='ArrowUp'||k==='PageUp'){e.preventDefault();step(-1)}
  else if(k==='Home'){e.preventDefault();lockUntil=performance.now()+1000;go(0)}
  else if(k==='End'){e.preventDefault();lockUntil=performance.now()+1000;go(3)}});
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lockUntil=performance.now()+1000;go(+a.dataset.go)}));
$$('[data-order]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openDrawer()}));
$('#langBtn').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('mp_lang',lang);applyLang();if(acctMounted)import('./accounts.js').then(m=>m.render())});
addEventListener('resize',()=>layout(true));
// ---------- drawer / order
const drawer=$('#drawer');
let acctMounted=false;function openDrawer(){if(!acctMounted){acctMounted=true;import('./accounts.js').then(m=>m.mount({qty:()=>qty,lang:()=>lang})).catch(()=>{})}window.mpTrack&&mpTrack('begin_checkout',{currency:'EGP',value:price()*qty,items:[{item_name:pname(),price:price(),quantity:qty}]});drawerOpen=true;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');setTimeout(()=>drawer.querySelector('input').focus({preventScroll:true}),400)}
function closeDrawer(){drawerOpen=false;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true')}
$('#dClose').onclick=closeDrawer;
function upQty(d){qty=Math.max(1,Math.min(window.__customerType==='retail'||!window.__customerType?10:500,qty+d));$('#qv').textContent=qty;$('#tv').textContent=price()*qty;if(acctMounted)import('./accounts.js').then(m=>m.render())}
$('#qm').onclick=()=>upQty(-1);$('#qp').onclick=()=>upQty(1);
$('#orderForm').addEventListener('submit',async ev=>{ev.preventDefault();
  const f=ev.target,d=T[lang],err=$('#err'),v=n=>f.elements[n].value.trim();
  const phone=v('phone').replace(/[\s-]/g,'').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x));
  if(v('name').length<2){err.textContent=d.e1;return}
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(phone)){err.textContent=d.e2;return}
  if(!v('governorate')){err.textContent=d.e3;return}
  if(v('address').length<5){err.textContent=d.e4;return}
  err.textContent='';const b=$('#sub');b.disabled=true;
  try{
    const A=await import('./accounts.js');
    await A.placeOrder({name:v('name'),phone,governorate:v('governorate'),address:v('address'),businessName:v('businessName')},qty,lang);
    window.mpTrack&&mpTrack('purchase',{currency:'EGP',value:price()*qty,transaction_id:'o'+Date.now(),items:[{item_name:pname(),price:price(),quantity:qty}]});
    f.hidden=true;$('#done').hidden=false;
  }catch(e){err.textContent=d.e5;b.disabled=false}
});
// ---------- boot
async function boot(){
  applyLang();
  const ai=new Image();ai.src='img/bottle-atlas.jpg';
  const pr=fetch('img/bottle-profile.json').then(r=>r.json());
  const fail=new Promise(r=>setTimeout(r,3500));
  await Promise.race([Promise.all([ai.decode().catch(()=>{}),pr,document.fonts.ready]),fail]);
  try{const prof=await Promise.race([pr,fail]);if(prof&&prof.h){buildTables(prof);
    const cv=document.createElement('canvas');cv.width=768;cv.height=480;const x=cv.getContext('2d');x.drawImage(ai,0,0);
    atlas=new Uint32Array(x.getImageData(0,0,768,480).data.buffer)}}catch(e){}
  window.__ready=true;layout(true);
  drawBottle(0);
  try{const q=new URLSearchParams(location.search);if(q.get('2d')!=='1'){
    const cv=document.createElement('canvas');cv.width=480;cv.height=800;cv.id='jar';cv.setAttribute('role','img');cv.setAttribute('aria-label','Mepapple');
    const mod=await Promise.race([import('./bottle3d.js').then(m=>m.init(cv,{glb:'img/bottle.glb',atlas:'img/bottle-atlas.jpg',front:parseFloat(q.get('front')||FRONT)})),new Promise((_,r)=>setTimeout(()=>r(new Error('3d timeout')),15000))]);
    jarEl.replaceWith(cv);jarEl=cv;render3=mod.render;window.__b3=mod;layout(true)}}catch(e){console.warn('3D fallback',e&&e.message)}
  if(!reduce)ch.intro.snap(.276);
  requestAnimationFrame(()=>{document.documentElement.classList.remove('intro');if(!reduce)ch.intro.to(0,1600,EI);requestAnimationFrame(frame)});
}
window.mepapple={go,get state(){return state}};window.__openDrawer=openDrawer;window.__qty=()=>qty;
window.hiven=window.mepapple;
boot();
})();

document.querySelectorAll('[data-product]').forEach(b=>b.addEventListener('click',()=>{window.__product={name:b.dataset.product,price:+b.dataset.price};const sel=document.querySelector('#productSel');if(sel)sel.value=b.dataset.price;document.querySelector('#tv').textContent=window.__product.price*(window.__qty?window.__qty():1);window.__openDrawer&&window.__openDrawer()}));
const _ps=document.querySelector('#productSel');if(_ps)_ps.addEventListener('change',e=>{window.__product={name:e.target.selectedOptions[0].dataset.name,price:+e.target.value};document.querySelector('#tv').textContent=window.__product.price*(window.__qty?window.__qty():1);const h=document.querySelector('#drawer h2'),dn=document.querySelector('.dnote');if(h)h.textContent='اطلب '+window.__product.name;if(dn)dn.textContent='الدفع نقدًا عند الاستلام. سعر الوحدة '+window.__product.price+' جنيه.'});

// commerce pricing B2C/B2B + returns
(function(){const rates={retail:1,pharmacy:.8,doctor:.4,distributor:.34},mins={retail:1,pharmacy:10,doctor:10,distributor:50},labels={retail:'سعر الجمهور',pharmacy:'سعر صيدلية بخصم 20%',doctor:'سعر طبيب بخصم 60%',distributor:'سعر موزع بخصم 66%'};
window.__customerType='retail';
function applyType(){const t=document.querySelector('#customerType')?.value||'retail';window.__customerType=t;const base=window.__product.name==='Mepatendo'?330:125;window.__product.price=Math.round(base*rates[t]*100)/100;document.querySelector('#bizWrap').hidden=t==='retail';const note=document.querySelector('#priceNote');if(note)note.textContent=labels[t]+' · حد أدنى '+mins[t]+' علبة · الشحن يؤكد هاتفيًا';document.querySelector('#tv').textContent=window.__product.price*(window.__qty?window.__qty():1);const h=document.querySelector('#drawer h2'),dn=document.querySelector('.dnote');if(h)h.textContent='اطلب '+window.__product.name;if(dn)dn.textContent='الدفع نقدًا عند الاستلام. سعر الوحدة '+window.__product.price+' جنيه.'}
document.querySelector('#customerType')?.addEventListener('change',applyType);
document.querySelector('#productSel')?.addEventListener('change',()=>setTimeout(applyType));
document.querySelectorAll('[data-product]').forEach(b=>b.addEventListener('click',()=>setTimeout(applyType)));
document.querySelector('#orderForm')?.addEventListener('submit',e=>{const t=window.__customerType,q=window.__qty?window.__qty():1;if(q<mins[t]){e.preventDefault();e.stopImmediatePropagation();document.querySelector('#err').textContent='الحد الأدنى لهذا النوع '+mins[t]+' علبة';return}if(t!=='retail'&&!e.target.elements.businessName.value.trim()){e.preventDefault();e.stopImmediatePropagation();document.querySelector('#err').textContent='اكتب اسم الصيدلية / العيادة / الشركة';}},true);
applyType();addEventListener('scroll',()=>document.querySelector('#nav')?.classList.toggle('scrolled',scrollY>innerHeight*.6),{passive:true});
document.querySelector('#returnForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,m=document.querySelector('#returnMsg');m.textContent='جارٍ الإرسال...';try{const A=await import('./accounts.js');await A.placeReturn(Object.fromEntries(new FormData(f)));m.textContent='تم استلام طلب المرتجع، سنتواصل معك.';f.reset()}catch(x){m.textContent='تعذر إرسال الطلب، حاول مرة أخرى.'}});
})();
