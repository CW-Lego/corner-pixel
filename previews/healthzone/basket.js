/* Shared basket for the previews. Nothing is sent anywhere and nothing is stored. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
window.Basket=function(c){
  const lines=new Map(),gbp=n=>'£'+n.toFixed(2),dlg=$('#basket');let mode=c.modes[0].id,day=null,step='basket';
  const total=()=>[...lines.values()].reduce((a,l)=>a+l.price*l.qty,0),count=()=>[...lines.values()].reduce((a,l)=>a+l.qty,0);
  const add=(it,opt)=>{const k=it.id+'|'+(opt?opt.l:'');const l=lines.get(k);l?l.qty++:lines.set(k,{k,it,opt,price:it.price*(opt?opt.m:1),qty:1});paint();
    $('#live').textContent=it.name+' added to your basket';$$('.bcount').forEach(b=>{b.animate&&b.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.3,1.6,.5,1)'})})};
  const fee=()=>{const m=c.modes.find(m=>m.id===mode);return m.free!=null&&total()>=m.free?0:m.fee};
  function paint(){
    $$('.bcount').forEach(b=>b.textContent=count());$$('.btotal').forEach(b=>b.textContent=gbp(total()));document.body.classList.toggle('has-items',count()>0);
    const b=$('#bbody'),m=c.modes.find(m=>m.id===mode);
    if(step==='done'){b.innerHTML=`<div class="done"><h3>${c.doneTitle}</h3><p>${c.doneText(m,day)}</p><p>Nothing has been ordered and no details were taken. On the real site, card payment would go here.</p><button class="btn" data-a="again">Back to the shop</button></div>`;return}
    if(!lines.size){b.innerHTML=`<div class="empty"><p>${c.empty}</p><button class="btn" data-a="close">Choose something</button></div>`;return}
    b.innerHTML=`<ul class="lines">${[...lines.values()].map(l=>`<li><img src="${l.it.img}" alt="" width="76" height="62"><div><strong>${l.it.name}</strong><span>${l.opt?l.opt.l:l.it.size||''}</span></div><div class="qty"><button data-a="dec" data-k="${l.k}" aria-label="One less ${l.it.name}">−</button><b>${l.qty}</b><button data-a="inc" data-k="${l.k}" aria-label="One more ${l.it.name}">+</button></div><b class="lp">${gbp(l.price*l.qty)}</b></li>`).join('')}</ul>
     ${c.modes.length>1?`<fieldset class="modes"><legend>How would you like it?</legend>${c.modes.map(x=>`<label><input type="radio" name="mode" value="${x.id}" ${x.id===mode?'checked':''}><span><b>${x.label}</b>${x.note}</span></label>`).join('')}</fieldset>`:''}
     ${c.days&&(!m.nodays)?`<fieldset class="days"><legend><span class="lg">${c.daysLabel}</span></legend>${c.days().map(d=>`<label><input type="radio" name="day" value="${d}" ${d===day?'checked':''}><span>${d}</span></label>`).join('')}</fieldset>`:''}
     <dl class="sum"><div><dt>Basket</dt><dd>${gbp(total())}</dd></div><div><dt>${m.sumLabel}</dt><dd>${fee()?gbp(fee()):'Free'}</dd></div><div class="tot"><dt>Total</dt><dd>${gbp(total()+fee())}</dd></div></dl>
     <p class="hint" role="status"></p><button class="btn wide" data-a="pay">${m.cta}</button>`}
  dlg.addEventListener('click',e=>{if(e.target===dlg)return close();const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.k,l=k&&lines.get(k);
    if(a.dataset.a==='inc')l.qty++;if(a.dataset.a==='dec'&&--l.qty<1)lines.delete(k);
    if(a.dataset.a==='close')return close();if(a.dataset.a==='again'){lines.clear();step='basket';paint();return close()}
    if(a.dataset.a==='pay'){const m=c.modes.find(m=>m.id===mode);if(c.days&&!m.nodays&&!day){$('.hint',dlg).textContent='Choose a day first.';$('input[name=day]',dlg).focus();return}step='done'}
    paint();if(k){const n=$$(`[data-a="${a.dataset.a}"]`,dlg).find(x=>x.dataset.k===k);n&&n.focus()}});
  dlg.addEventListener('change',e=>{if(e.target.name==='mode')mode=e.target.value;if(e.target.name==='day')day=e.target.value;const n=e.target.name,v=e.target.value;paint();const f=$$(`input[name=${n}]`,dlg).find(x=>x.value===v);f&&f.focus()});
  const open=()=>{if(step==='done'){step='basket';lines.clear()}paint();dlg.showModal();document.documentElement.style.overflow='hidden'};
  const close=()=>dlg.close();dlg.addEventListener('close',()=>{document.documentElement.style.overflow=''});
  $$('[data-open-basket]').forEach(b=>b.addEventListener('click',open));paint();return{add,open,gbp}}
})();
