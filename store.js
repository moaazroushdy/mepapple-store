(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const BASE={Mepapple:125,Mepatendo:330};
const RATES={retail:1,pharmacy:.8,doctor:.4,distributor:.34};
const MINS={retail:1,pharmacy:10,doctor:10,distributor:50};
const LABELS={retail:'سعر الجمهور',pharmacy:'سعر صيدلية بخصم 20%',doctor:'سعر طبيب بخصم 60%',distributor:'سعر موزع بخصم 66%'};
let qty=1,acctMounted=false;
window.__product={name:'Mepapple',price:125};
window.__customerType='retail';
window.__qty=()=>qty;
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en-US');
function applyPricing(){
  const t=$('#customerType')?$('#customerType').value:'retail';
  window.__customerType=t;
  const name=$('#productSel')?$('#productSel').selectedOptions[0].dataset.name:'Mepapple';
  const price=Math.round(BASE[name]*RATES[t]*100)/100;
  window.__product={name,price};
  if($('#bizWrap'))$('#bizWrap').hidden=t==='retail';
  if($('#priceNote'))$('#priceNote').textContent=LABELS[t]+' · حد أدنى '+MINS[t]+' علبة · الشحن يؤكد هاتفيًا قبل التنفيذ';
  if($('#tv'))$('#tv').textContent=fmt(price*qty);
  if($('#qv'))$('#qv').textContent=qty;
  const h=$('#drawerTitle'),dn=$('#drawerNote');
  if(h)h.textContent='اطلب '+name;
  if(dn)dn.textContent='الدفع نقدًا عند الاستلام. سعر الوحدة '+fmt(price)+' جنيه.';
  if(acctMounted)import('./accounts.js').then(m=>m.render()).catch(()=>{});
}
function setProduct(name){
  const sel=$('#productSel');if(!sel)return;
  [...sel.options].forEach(o=>{if(o.dataset.name===name)sel.value=o.value});
  applyPricing();
}
function openDrawer(name){
  if(name)setProduct(name);
  const d=$('#drawer');if(!d)return;
  if(!acctMounted){acctMounted=true;import('./accounts.js').then(m=>m.mount({qty:()=>qty,lang:()=>'ar'})).catch(()=>{})}
  window.mpTrack&&mpTrack('begin_checkout',{currency:'EGP',value:window.__product.price*qty,items:[{item_name:window.__product.name,price:window.__product.price,quantity:qty}]});
  d.classList.add('open');d.setAttribute('aria-hidden','false');
  const s=$('#scrim');if(s)s.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(()=>{const i=d.querySelector('#orderForm input[name=name]');i&&i.focus({preventScroll:true})},450);
}
function closeDrawer(){
  const d=$('#drawer');if(!d)return;
  d.classList.remove('open');d.setAttribute('aria-hidden','true');
  const s=$('#scrim');if(s)s.classList.remove('open');
  document.body.style.overflow='';
}
window.__openDrawer=openDrawer;
$$('[data-product]').forEach(b=>b.addEventListener('click',()=>openDrawer(b.dataset.product)));
$$('[data-order]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openDrawer()}));
if($('#dClose'))$('#dClose').onclick=closeDrawer;
if($('#scrim'))$('#scrim').onclick=closeDrawer;
addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
if($('#customerType'))$('#customerType').addEventListener('change',()=>{qty=Math.max(qty,MINS[$('#customerType').value]);applyPricing()});
if($('#productSel'))$('#productSel').addEventListener('change',applyPricing);
function upQty(d){
  const t=window.__customerType,max=t==='retail'?10:500;
  qty=Math.max(1,Math.min(max,qty+d));applyPricing();
}
if($('#qm'))$('#qm').onclick=()=>upQty(-1);
if($('#qp'))$('#qp').onclick=()=>upQty(1);
const form=$('#orderForm');
if(form)form.addEventListener('submit',async ev=>{
  ev.preventDefault();
  const err=$('#err'),v=n=>form.elements[n].value.trim();
  const phone=v('phone').replace(/[\s-]/g,'').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x));
  const t=window.__customerType;
  if(qty<MINS[t]){err.textContent='الحد الأدنى لهذا النوع '+MINS[t]+' علبة';return}
  if(t!=='retail'&&!v('businessName')){err.textContent='اكتب اسم الصيدلية / العيادة / الشركة';return}
  if(v('name').length<2){err.textContent='اكتب الاسم';return}
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(phone)){err.textContent='رقم الموبايل غير صحيح';return}
  if(!v('governorate')){err.textContent='اكتب المحافظة';return}
  if(v('address').length<5){err.textContent='اكتب العنوان بالتفصيل';return}
  err.textContent='';const b=$('#sub');b.disabled=true;b.textContent='جارٍ إرسال الطلب...';
  try{
    const A=await import('./accounts.js');
    await A.placeOrder({name:v('name'),phone,governorate:v('governorate'),address:v('address'),businessName:v('businessName')},qty,'ar');
    window.mpTrack&&mpTrack('purchase',{currency:'EGP',value:window.__product.price*qty,transaction_id:'o'+Date.now(),items:[{item_name:window.__product.name,price:window.__product.price,quantity:qty}]});
    form.hidden=true;$('#done').hidden=false;
  }catch(e){err.textContent='تعذر إرسال الطلب، حاول مرة أخرى';b.disabled=false;b.textContent='تأكيد الطلب'}
});
const rf=$('#returnForm');
if(rf)rf.addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#returnMsg');m.textContent='جارٍ الإرسال...';
  try{const A=await import('./accounts.js');await A.placeReturn(Object.fromEntries(new FormData(rf)));
    m.textContent='تم استلام طلب المرتجع، سنتواصل معك.';rf.reset();
  }catch(x){m.textContent='تعذر إرسال الطلب، حاول مرة أخرى.'}
});
addEventListener('scroll',()=>{const h=$('header');h&&h.classList.toggle('scrolled',scrollY>40)},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
applyPricing();
const q=new URLSearchParams(location.search).get('order');
if(q&&BASE[q])setTimeout(()=>openDrawer(q),500);
})();
