/* nova.js — extra futuristic effects: side navigator, corner HUD, decode headings, shockwave, magnetic buttons */
(()=>{'use strict';
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,coarse=matchMedia('(hover:none)').matches;
const calm=()=>root.classList.contains('calm'),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let ioOn,ioNav,ioH,ioS;
function scramble(h){if(reduce||calm()||h.children.length||h.dataset.sc2)return;h.dataset.sc2=1;const o=h.textContent,G='01<>/[]{}#$%&*+=?';let n=0;const id=setInterval(()=>{n++;h.textContent=[...o].map((c,i)=>c===' '||i<n/1.6?c:G[Math.random()*G.length|0]).join('');if(n>o.length*1.6+2||!h.isConnected){clearInterval(id);h.textContent=o}},30)}
function scr(el){if(reduce||calm()||el.dataset.b)return;el.dataset.b=1;const o=el.dataset.o||(el.dataset.o=el.textContent),G='01<>/[]{}#$%&*+=?';let n=0;const id=setInterval(()=>{n++;el.textContent=[...o].map((c,i)=>c===' '||i<n/1.2?c:G[Math.random()*G.length|0]).join('');if(n>o.length*1.2+1||!el.isConnected){clearInterval(id);el.textContent=o;delete el.dataset.b}},24)}
function setup(){
  ioOn&&ioOn.disconnect();ioNav&&ioNav.disconnect();ioH&&ioH.disconnect();ioS&&ioS.disconnect();
  const all=$$('section[id]'),secs=all.filter(s=>s.querySelector('.head h2'));
  ioOn=new IntersectionObserver(a=>a.forEach(x=>x.target.classList.toggle('nv-on',x.isIntersecting)),{rootMargin:'120px'});
  [...$$('section'),...$$('footer')].forEach(s=>ioOn.observe(s));
  /* heading tags + decode */
  ioH=new IntersectionObserver((a,o)=>a.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);scramble(x.target)}}),{threshold:.9});
  secs.forEach((s,i)=>{const h=s.querySelector('.head h2');if(!h.dataset.nv)h.dataset.nv='SEC.'+String(i+1).padStart(2,'0');ioH.observe(h)});
  /* hero aurora */
  const hero=$$('section.hero')[0];if(hero&&!hero.querySelector('.nvaur'))hero.insertAdjacentHTML('afterbegin','<div class="nvaur" aria-hidden="true"></div>');
  /* card brackets */
  $$('.card,.pf').forEach(c=>{if(!c.querySelector(':scope>.nvk'))c.insertAdjacentHTML('beforeend','<i class="nvk"></i><s class="nvb"></s>')});
  /* header line */
  const hd=document.querySelector('header');if(hd&&getComputedStyle(hd).position!=='static')hd.classList.add('nvh');

  /* social cards: arrow, shine, spotlight, tilt, magnet, ripple, handle decode */
  $$('section.social a.pf').forEach(a=>{if(a.dataset.nvs)return;a.dataset.nvs=1;a.insertAdjacentHTML('beforeend','<s class="sh"></s><s class="pa"></s>');
    const sm=a.querySelector('small'),pi=a.querySelector('.pi');
    a.addEventListener('pointerdown',v=>{if(reduce||calm())return;const r=a.getBoundingClientRect(),d=document.createElement('s');d.className='rip';d.style.left=v.clientX-r.left+'px';d.style.top=v.clientY-r.top+'px';a.append(d);setTimeout(()=>d.remove(),720)},{passive:true});
    if(sm)a.addEventListener('pointerenter',()=>scr(sm),{passive:true});
    if(coarse||reduce)return;let f=0,ev;
    a.addEventListener('pointermove',v=>{ev=v;if(f)return;f=requestAnimationFrame(()=>{f=0;const r=a.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width,py=(ev.clientY-r.top)/r.height;a.style.setProperty('--mx',px*100+'%');a.style.setProperty('--my',py*100+'%');if(!calm()){a.style.rotate=`${(-(py-.5)).toFixed(3)} ${(px-.5).toFixed(3)} 0 ${(Math.hypot(px-.5,py-.5)*9).toFixed(2)}deg`;if(pi)pi.style.translate=`${(px-.5)*8}px ${(py-.5)*8}px`}})},{passive:true});
    a.addEventListener('pointerleave',()=>{a.style.rotate='';a.style.setProperty('--mx','50%');a.style.setProperty('--my','0%');if(pi)pi.style.translate=''},{passive:true})});
  /* lazy images: faster first paint, lighter memory */
  $$('img').forEach((im,i)=>{if(i>1){im.loading='lazy'}im.decoding='async'});
  document.getElementById('nvnav')?.remove();
  /* stagger: cards in a group arrive one after another, then the delay is cleared so hover stays instant */
  $$('.grid,.bento,.gal,.cols,.pics,.gauges,.hubg').forEach(g=>[...g.children].filter(c=>c.classList.contains('rv')).forEach((c,i)=>c.style.setProperty('--i',i%8)));
  ioS=new IntersectionObserver((a,o)=>a.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);setTimeout(()=>x.target.style.setProperty('--i',0),1900)}}),{threshold:.1});
  $$('.rv').forEach(r=>{if(r.style.getPropertyValue('--i'))ioS.observe(r)});
  /* speedometer: 3D tilt + moving glass reflection */
  $$('.spd-stage').forEach(st=>{if(st.dataset.nvg)return;st.dataset.nvg=1;st.insertAdjacentHTML('beforeend','<div class="nvgl2" aria-hidden="true"></div>');
    if(coarse||reduce)return;let f=0,ev;st.addEventListener('pointermove',v=>{ev=v;if(f)return;f=requestAnimationFrame(()=>{f=0;if(calm())return;const r=st.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width,py=(ev.clientY-r.top)/r.height,rx=(.5-py)*10,ry=(px-.5)*14,m=Math.hypot(rx,ry)||1;st.style.setProperty('--gx',px*100+'%');st.style.setProperty('--gy',py*100+'%');st.style.rotate=`${(-rx/m).toFixed(3)} ${(ry/m).toFixed(3)} 0 ${m.toFixed(2)}deg`})},{passive:true});
    st.addEventListener('pointerleave',()=>{st.style.rotate=''})});
}
/* once-only globals */
if(!window.__nova){window.__nova=1;
  if(!document.getElementById('nvhud')){const h=document.createElement('div');h.id='nvhud';h.setAttribute('aria-hidden','true');h.innerHTML='<i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><em class="l">SCROLL <b data-nvs>000</b>%</em><em class="r" data-nvt>--:--:--</em>';document.body.append(h)}
  let q=0;const upd=()=>{q=0;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?scrollY/m:0,s=document.querySelector('[data-nvs]');if(s)s.textContent=String(Math.round(p*100)).padStart(3,'0');if(scrollY<1400)root.style.setProperty('--nvy',scrollY)};
  let st2;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(upd);window.__nvS=1;root.classList.add('nv-sc');clearTimeout(st2);st2=setTimeout(()=>{window.__nvS=0;root.classList.remove('nv-sc')},140)},{passive:true});
  setInterval(()=>{const t=document.querySelector('[data-nvt]');if(t)t.textContent=new Date().toLocaleTimeString('en-GB')},1000);
  addEventListener('pointerdown',v=>{if(reduce||calm()||v.target.closest?.('input,textarea,select,#pal'))return;const r=document.createElement('i');r.className='nvsw';r.style.left=v.clientX+'px';r.style.top=v.clientY+'px';document.body.append(r);setTimeout(()=>r.remove(),720)},{passive:true});
  if(!coarse&&!reduce){document.addEventListener('pointermove',v=>{const b=v.target.closest?.('.btn');if(b){const r=b.getBoundingClientRect();b.style.translate=`${((v.clientX-r.left)/r.width-.5)*10}px ${((v.clientY-r.top)/r.height-.5)*8}px`}},{passive:true});
    document.addEventListener('pointerout',v=>{const b=v.target.closest?.('.btn');if(b)b.style.translate=''},{passive:true})}
}
const rp=render;render=function(){rp();setup()};
setup();
})();
