/* =====================================================================
   futuristic.js — enhancement layer for Nizamuddin Rizwan's portfolio
   Loaded LAST. It wraps the existing body()/render() chain, so all the
   original content, admin panel and data.js keep working unchanged.
   ===================================================================== */
(()=>{
'use strict';
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const coarse=matchMedia('(hover:none)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pct=i=>clamp(parseInt(i.tag)||0,0,100);
const calm=()=>root.classList.contains('calm');
const sfx=n=>{try{SFX[n]&&SFX[n]()}catch(x){}};
let UID=0;

/* HUD font (numbers on the speedometer) */
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;800;900&display=swap';document.head.append(l)}

/* =====================================================================
   1.  RED SPEEDOMETER
   ===================================================================== */
const C=200,A0=180,SWP=180,NSEG=8;
const aOf=v=>A0+SWP*v/100;
const P=(r,a)=>{const t=a*Math.PI/180;return[+(C+r*Math.cos(t)).toFixed(2),+(C+r*Math.sin(t)).toFixed(2)]};
const arcD=(r,v0,v1)=>{const[a,b]=P(r,aOf(v0)),[c,d]=P(r,aOf(v1));return`M${a} ${b}A${r} ${r} 0 ${(v1-v0)*SWP/100>180?1:0} 1 ${c} ${d}`};
const status=v=>v>=80?'ELITE':v>=70?'STRONG':v>=55?'SOLID':v>=40?'GROWING':'LEARNING';

function radarHTML(data,u){
  const n=data.length,cx=230,cy=200,R=118,ang=i=>-Math.PI/2+i*2*Math.PI/n;
  const xy=(i,r)=>[cx+r*Math.cos(ang(i)),cy+r*Math.sin(ang(i))].map(x=>+x.toFixed(1));
  const ring=k=>data.map((_,i)=>xy(i,R*k).join(',')).join(' ');
  const rings=[.25,.5,.75,1].map(k=>`<polygon class="rg${k==1?' o':''}" points="${ring(k)}"/>`).join('');
  const spokes=data.map((_,i)=>{const[x,y]=xy(i,R);return`<line class="sp" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`}).join('');
  const poly=data.map((d,i)=>xy(i,R*Math.max(.04,d.v/100)).join(',')).join(' ');
  const dots=data.map((d,i)=>{const[x,y]=xy(i,R*Math.max(.04,d.v/100));return`<circle class="dt" data-i="${i}" cx="${x}" cy="${y}" r="4.5"><title>${e(d.n)} — ${d.v}%</title></circle>`}).join('');
  const labels=data.map((d,i)=>{const[x,y]=xy(i,R+15),c=Math.cos(ang(i)),s=Math.sin(ang(i)),an=c>.3?'start':c<-.3?'end':'middle',dy=s>.4?10:s<-.4?-2:4,t=d.n.length>16?d.n.slice(0,15)+'…':d.n;return`<text class="rl" data-i="${i}" x="${x}" y="${+y+dy}" text-anchor="${an}">${e(t)}</text>`}).join('');
  return`<svg class="rdr" viewBox="0 0 460 400" role="img" aria-label="Skill radar chart"><defs><filter id="${u}rg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${rings}${spokes}<g class="rsw"><path d="M${cx} ${cy}L${cx+R} ${cy}A${R} ${R} 0 0 0 ${(cx+R*Math.cos(-.55)).toFixed(1)} ${(cy+R*Math.sin(-.55)).toFixed(1)}Z" fill="#ff1f45" fill-opacity=".16"/><line x1="${cx}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="#ff5a73" stroke-width="1.5"/></g><g class="rpoly"><polygon class="pl" points="${poly}" filter="url(#${u}rg)"/>${dots}</g>${labels}</svg>`;
}

function spdHTML(s){
  const u='s'+(++UID),data=s.items.map(i=>({n:i.title,v:pct(i)})),head=`<div class="head rv"><h2>${e(s.title)}</h2><p>${e(s.text)}</p></div>`;
  if(!data.length)return`<div class="w">${head}</div>`;
  const avg=Math.round(data.reduce((a,b)=>a+b.v,0)/data.length),top=data.reduce((a,b)=>b.v>a.v?b:a),n70=data.filter(d=>d.v>=70).length;
  /* ticks + numbers (outside the arc) */
  let tk='',tn='';
  for(let v=0;v<=100;v+=2){const mj=v%10===0,[x1,y1]=P(mj?191:195,aOf(v)),[x2,y2]=P(202,aOf(v));tk+=`<line class="tk${mj?' mj':''}${v>=80?' hot':''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;if(mj){const[x,y]=P(219,aOf(v));tn+=`<text class="tn${v>=80?' hot':''}" x="${x}" y="${y}">${v}</text>`}}
  /* 8 chunky red blocks, like a classic gauge */
  let sg='';const GAP=1.7;
  for(let k=0;k<NSEG;k++){const a0=A0+SWP*k/NSEG+GAP,a1=A0+SWP*(k+1)/NSEG-GAP,t=k/(NSEG-1),ro=152+38*t,[x1,y1]=P(132,a0),[x2,y2]=P(ro,a0),[x3,y3]=P(ro,a1),[x4,y4]=P(132,a1);
    sg+=`<path class="sg" style="--q:${k}" fill="hsl(${(356+t*10)%360|0},${88+t*12|0}%,${20+t*40|0}%)" d="M${x1} ${y1}L${x2} ${y2}A${ro} ${ro} 0 0 1 ${x3} ${y3}L${x4} ${y4}A132 132 0 0 0 ${x1} ${y1}Z"/>`}
  /* fine inner scale + decor */
  let fin='';for(let k=0;k<=40;k++){const[x1,y1]=P(112,aOf(k*2.5)),[x2,y2]=P(k%4?118:124,aOf(k*2.5));fin+=`<line class="fn" style="--q:${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`}
  const [sx,sy]=P(128,A0);
  const svg=`<svg class="spd-svg" viewBox="-40 -16 480 372" role="img" aria-label="Skill speedometer"><defs>
<linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0610"/><stop offset="1" stop-color="#0a0206"/></linearGradient>
<linearGradient id="${u}n" x1="0" x2="1"><stop offset="0" stop-color="#7a0016"/><stop offset=".55" stop-color="#ff1f45"/><stop offset="1" stop-color="#fff"/></linearGradient>
<radialGradient id="${u}h" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd9de"/><stop offset=".45" stop-color="#d4213f"/><stop offset="1" stop-color="#3a0309"/></radialGradient>
<linearGradient id="${u}gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="${u}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<path d="M-8 200A208 208 0 0 1 408 200" fill="none" stroke="#ff1f45" stroke-opacity=".35" stroke-dasharray="2 8" class="flow"/>
<path d="M6 200A194 194 0 0 1 394 200Z" fill="url(#${u}f)" stroke="#ff1f45" stroke-opacity=".45"/>
<path d="M30 200A170 170 0 0 1 370 200" fill="none" stroke="#ff5a73" stroke-opacity=".18" stroke-dasharray="14 6" class="flow r"/>
<path d="M92 200A108 108 0 0 1 308 200" fill="none" stroke="#ff1f45" stroke-opacity=".3"/>
<path d="M120 200A80 80 0 0 1 280 200" fill="none" stroke="#ff5a73" stroke-opacity=".3" stroke-dasharray="3 7" class="flow"/>
<line x1="-10" y1="200" x2="410" y2="200" stroke="#ff1f45" stroke-opacity=".7" stroke-width="2"/>
${tk}${tn}${fin}${sg}
<path class="swp-sec" fill="#ff1f45" fill-opacity=".12" d="M200 200L${sx} ${sy}Z"/>
<path class="chase" d="${arcD(124,0,100)}"/><path class="glint" d="${arcD(197,0,100)}"/>
<path class="prog" pathLength="100" d="${arcD(192,0,100)}" filter="url(#${u}g)"/>
<g class="nd" transform="rotate(${A0} 200 200)"><polygon points="-30,-6 6,-9 168,-1.2 168,1.2 6,9 -30,6" transform="translate(200 200)" fill="url(#${u}n)"/><circle class="tipdot" cx="366" cy="200" r="4.5"/><circle class="tipring" cx="366" cy="200" r="4.5"/></g>
<circle class="hw" cx="200" cy="200" r="30"/><circle class="hw b" cx="200" cy="200" r="30"/><circle cx="200" cy="200" r="34" fill="none" stroke="#ff1f45" stroke-opacity=".5" stroke-dasharray="5 6" class="hub-ring"/>
<circle cx="200" cy="200" r="27" fill="#1a0a10" stroke="#ff1f45" stroke-width="2.5"/><circle cx="200" cy="200" r="19" fill="#3a3a44"/><circle cx="200" cy="200" r="10" fill="url(#${u}h)" class="hub-core"/>
<text class="rd" x="200" y="262"><tspan class="num">0</tspan><tspan class="u" dx="3">%</tspan></text>
<text class="nm" x="200" y="296"><tspan class="nmt">AVERAGE</tspan></text>
<text class="st" x="200" y="320"><tspan class="stt">—</tspan></text>
<path d="M30 192A170 170 0 0 1 370 192L330 100Q200 24 70 100Z" fill="url(#${u}gl)" pointer-events="none"/>
</svg>`;
  const embers=Array.from({length:14},()=>`<i style="--l:${(8+Math.random()*84).toFixed(0)}%;--t:${(3.5+Math.random()*4).toFixed(1)}s;--dl:${(-Math.random()*7).toFixed(1)}s;--dx:${(Math.random()*60-30).toFixed(0)}px"></i>`).join('');
  const order=data.map((_,i)=>i).sort((a,b)=>data[b].v-data[a].v);
  const bars=order.map((i,r)=>`<button class="br" data-i="${i}" style="--p:${data[i].v}%;--d:${r*70}ms"><span class="bk">${String(r+1).padStart(2,'0')}</span><span class="bn">${e(data[i].n)}</span><span class="bt"><i></i></span><b class="bp" data-v="${data[i].v}">0</b></button>`).join('');
  return`<div class="w spd" data-sid="${e(s.id)}">${head}
<div class="spd-grid">
 <div class="hp rv"><div class="hl">// TARGET LOCK</div><div class="hn" data-f="name">AVERAGE</div><div class="hv"><span data-f="val">0</span><small>%</small></div><div class="chip" data-f="chip">—</div><div class="mb"><i data-f="mb"></i></div></div>
 <div class="spd-stage rv"><div class="spd-bg"></div><div class="spd-lines"></div><div class="spd-embers">${embers}</div>${svg}
  <div class="spd-ctl"><button class="cb" data-a="prev" aria-label="Previous skill">◀ PREV</button><button class="cb on" data-a="auto">AUTO</button><button class="cb" data-a="next" aria-label="Next skill">NEXT ▶</button><button class="cb" data-a="avg">AVG</button></div></div>
 <div class="hp rv"><div class="hl">// ANALYSIS</div><div class="dl">RANK <b data-f="rank">—</b></div><div class="dl">VS AVG <b data-f="delta">—</b></div><div class="dl">TIER <b data-f="tier">—</b></div><div class="mb"><i data-f="mb2"></i></div></div>
</div>
<div class="spd-kpis">
 <div class="kp rv"><span class="kl">AVERAGE LEVEL</span><b class="kv"><span data-c="${avg}">0</span>%</b><span class="ks">across ${data.length} skills</span><svg class="kd" viewBox="0 0 50 50" style="--p:${avg}"><circle class="t" cx="25" cy="25" r="20"/><circle class="f" pathLength="100" cx="25" cy="25" r="20"/></svg></div>
 <div class="kp rv"><span class="kl">TOP SKILL</span><b class="kv sm">${e(top.n)}</b><span class="ks">${top.v}% self-assessed</span></div>
 <div class="kp rv"><span class="kl">SKILLS TRACKED</span><b class="kv"><span data-c="${data.length}">0</span></b><span class="ks">programming, office, creative</span></div>
 <div class="kp rv"><span class="kl">STRONG (70%+)</span><b class="kv"><span data-c="${n70}">0</span></b><span class="ks">skills at 70% or above</span></div>
</div>
<div class="spd-charts">
 <div class="cp rv" data-reveal><div class="ph"><span>SKILL RADAR</span><b>LIVE</b></div>${data.length>2?radarHTML(data,u):'<div class="ks">Add at least 3 skills to see the radar.</div>'}</div>
 <div class="cp rv" data-reveal><div class="ph"><span>SKILL GRAPH · TAP A BAR</span><b>RANKED</b></div><div class="bars2">${bars}</div></div>
</div></div>`;
}

function countUp(el,v,dur=1300,delay=0){if(reduce||calm()){el.textContent=v;return}const t0=performance.now()+delay;(function f(t){if(!el.isConnected)return;const p=clamp((t-t0)/dur,0,1),k=1-Math.pow(1-p,3);el.textContent=Math.round(v*k);if(p<1)requestAnimationFrame(f)})(performance.now())}

function initSpd(el){
  const sec=D.sections.find(s=>s.id===el.dataset.sid);if(!sec)return;
  const data=sec.items.map(i=>({n:i.title,v:pct(i)}));if(!data.length)return;
  const avg=Math.round(data.reduce((a,b)=>a+b.v,0)/data.length);
  const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)],f=k=>q(`[data-f="${k}"]`);
  const stage=q('.spd-stage'),nd=q('.nd'),sweep=q('.swp-sec'),prog=q('.prog'),num=q('.num'),nmt=q('.nmt'),stt=q('.stt'),segs=qa('.sg'),svgTxt=[q('.rd'),q('.nm'),q('.st')];
  const [sx,sy]=P(128,A0);
  let sel=-1,cur=0,vel=0,target=0,lit=0,last=0,vis=false,raf=0,auto=!reduce,lastRev=-1e9,timers=[];
  const ranks=data.map((d,i)=>i).sort((a,b)=>data[b].v-data[a].v);

  function draw(v,t){
    const vc=clamp(v,0,100),jit=(reduce||calm())?0:Math.sin(t/140)*.22+Math.sin(t/57)*.12,vn=clamp(v+jit,-3,103);
    nd.setAttribute('transform',`rotate(${aOf(vn).toFixed(2)} 200 200)`);
    const[ex,ey]=P(128,aOf(vc));sweep.setAttribute('d',`M200 200L${sx} ${sy}A128 128 0 ${vc*SWP/100>180?1:0} 1 ${ex} ${ey}Z`);
    prog.style.strokeDashoffset=(100-vc).toFixed(2);
    const L=Math.round(vc/100*NSEG);if(L!==lit){const a=Math.min(L,lit),b=Math.max(L,lit);for(let k=a;k<b;k++)segs[k].classList.toggle('on',L>lit);lit=L}
    const r=Math.round(vc);if(num.textContent!=r)num.textContent=r;
  }
  function frame(t){
    raf=0;if(!el.isConnected||!vis||document.hidden)return;
    const dt=Math.min(.05,(t-last)/1000||.016);last=t;
    if(reduce||calm()){cur=target;vel=0}else{vel+=(88*(target-cur)-11*vel)*dt;cur+=vel*dt}
    draw(cur,t);raf=requestAnimationFrame(frame);
  }
  const loop=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(frame)}};

  function labels(){
    const d=sel<0?{n:'AVERAGE',v:avg}:data[sel],rk=sel<0?null:ranks.indexOf(sel)+1,dl=d.v-avg;
    nmt.textContent=d.n.toUpperCase().slice(0,22);stt.textContent=status(d.v);
    svgTxt.forEach(x=>{x.classList.remove('swp');void x.getBoundingClientRect();x.classList.add('swp')});
    f('name').textContent=d.n;f('val').textContent=d.v;f('chip').textContent=status(d.v);f('mb').style.width=d.v+'%';f('mb2').style.width=(sel<0?100:Math.round((data.length-ranks.indexOf(sel))/data.length*100))+'%';
    f('rank').textContent=rk?`#${rk} / ${data.length}`:`— / ${data.length}`;
    f('delta').innerHTML=sel<0?'—':dl===0?'= AVG':`<span class="${dl>0?'up':'dn2'}">${dl>0?'▲ +':'▼ '}${dl}%</span>`;
    f('tier').textContent=sel<0?'OVERALL':rk<=3?'TOP 3':rk<=Math.ceil(data.length/2)?'UPPER HALF':'GROWING';
    qa('.br').forEach(b=>b.classList.toggle('on',+b.dataset.i===sel));
    qa('.dt,.rl').forEach(b=>b.classList.toggle('on',+b.dataset.i===sel));
  }
  function select(i,user){
    sel=clamp(i,-1,data.length-1);target=sel<0?avg:data[sel].v;labels();
    if(user){auto=false;syncAuto()}
    if(!raf)loop();
  }
  function syncAuto(){q('[data-a="auto"]').classList.toggle('on',auto)}
  function rev(){
    lastRev=performance.now();
    if(reduce||calm()){select(-1);return}
    stage.classList.remove('rev');void stage.offsetWidth;stage.classList.add('rev');sfx('charge');
    target=100;timers.push(setTimeout(()=>{select(sel)},950),setTimeout(()=>stage.classList.remove('rev'),1900));loop();
  }
  /* controls */
  el.addEventListener('click',ev=>{
    const a=ev.target.closest('[data-a]')?.dataset.a,i=ev.target.closest('[data-i]')?.dataset.i;
    if(a==='next')select(sel>=data.length-1?-1:sel+1,true);
    else if(a==='prev')select(sel<0?data.length-1:sel-1,true);
    else if(a==='avg')select(-1,true);
    else if(a==='auto'){auto=!auto;syncAuto()}
    else if(i!==undefined){select(+i,true);if(!ev.target.closest('.br'))sfx('data')}
  });
  /* auto tour */
  const tour=setInterval(()=>{if(!el.isConnected){clearInterval(tour);timers.forEach(clearTimeout);return}if(auto&&vis&&performance.now()-lastRev>2600)select(sel>=data.length-1?-1:sel+1)},3400);
  /* visibility: rev when it scrolls into view, stop work when hidden */
  new IntersectionObserver(a=>a.forEach(x=>{const was=vis;vis=x.isIntersecting;if(vis){if(!was&&performance.now()-lastRev>9000)rev();loop()}}),{threshold:.3}).observe(stage);
  /* reveal charts: bars fill, radar grows, numbers count */
  qa('.spd-charts .cp').forEach(c=>new IntersectionObserver((a,o)=>a.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);x.target.classList.add('go2');x.target.querySelectorAll('.bp').forEach((b,i)=>countUp(b,+b.dataset.v,1300,i*70))}}),{threshold:.2}).observe(c));
  qa('.kp').forEach(k=>new IntersectionObserver((a,o)=>a.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);x.target.classList.add('go2');x.target.querySelectorAll('[data-c]').forEach(c=>countUp(c,+c.dataset.c,1400))}}),{threshold:.4}).observe(k));
  select(-1);draw(0,0);target=0;cur=0;
}

/* wrap body(): only the 'chart' section type changes */
const bPrev=body;
body=function(s){return s.type==='chart'?spdHTML(s):bPrev(s)};

/* =====================================================================
   2.  NEBULA BACKGROUND  (light, interactive, pauses when hidden)
   ===================================================================== */
if(!reduce){
  const c=document.createElement('canvas');c.id='nebula';c.setAttribute('aria-hidden','true');document.body.prepend(c);
  const g=c.getContext('2d');let W=0,H=0,pts=[],mx=-999,my=-999,dpr=Math.min(devicePixelRatio||1,1.5);
  const size=()=>{W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);const n=W<760?22:44;pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6}))};
  let lw=innerWidth;size();addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;size()}});
  addEventListener('pointermove',v=>{mx=v.clientX;my=v.clientY},{passive:true});
  addEventListener('pointerleave',()=>{mx=my=-999});
  let fr=0;(function tick(){requestAnimationFrame(tick);if(document.hidden||window.__nvS||(fr^=1))return;g.clearRect(0,0,W,H);if(calm())return;
    const A=D.accent||'#a855f7',B=D.accent2||'#ec4899';
    for(let i=0;i<pts.length;i++){const p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d>0){p.x+=dx/d*1.1;p.y+=dy/d*1.1}
      g.globalAlpha=.75;g.fillStyle=i%2?A:B;g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill();
      if(d<170){g.globalAlpha=(1-d/170)*.5;g.strokeStyle=B;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(mx,my);g.stroke()}
      for(let j=i+1;j<pts.length;j++){const q=pts[j],e2=Math.hypot(p.x-q.x,p.y-q.y);if(e2<115){g.globalAlpha=(1-e2/115)*.22;g.strokeStyle=A;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
    g.globalAlpha=1})();
}

/* =====================================================================
   3.  CURSOR DOT + CLICK SPARKS
   ===================================================================== */
if(!coarse){
  const dot=document.createElement('div');dot.id='cdot';document.body.append(dot);
  addEventListener('pointermove',v=>{if(v.pointerType!=='mouse')return;dot.classList.add('on');dot.style.transform=`translate(${v.clientX}px,${v.clientY}px)`},{passive:true});
  addEventListener('pointerdown',()=>dot.classList.add('dn'));addEventListener('pointerup',()=>dot.classList.remove('dn'));
  document.addEventListener('mouseleave',()=>dot.classList.remove('on'));
}
addEventListener('pointerdown',v=>{
  if(reduce||calm()||v.target.closest?.('input,textarea,#pal,select'))return;
  for(let i=0;i<9;i++){const s=document.createElement('i'),a=i/9*6.283+Math.random()*.6,d=26+Math.random()*34,col=i%2?D.accent:D.accent2;
    s.className='spk';s.style.cssText=`left:${v.clientX}px;top:${v.clientY}px;background:${col};color:${col}`;document.body.append(s);
    s.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(.2)`,opacity:0}],{duration:560,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>s.remove()}
},{passive:true});

/* =====================================================================
   4.  COMMAND PALETTE   (Ctrl/⌘ + K   or   /)
   ===================================================================== */
const TH=[['Violet · Pink','#a855f7','#ec4899'],['Cyber · Orange','#19e3e3','#ff8a1f'],['Crimson · Amber','#ef4444','#f59e0b'],['Matrix · Blue','#22c55e','#3b82f6']];
const setTheme=(a,b)=>{D.accent=a;D.accent2=b;root.style.setProperty('--a',a);root.style.setProperty('--a2',b)};
function palItems(){
  const o=[],nav=(t,h,k='NAVIGATE')=>o.push({t,k,run:()=>{location.hash='#'+h}});
  String(D.pages||'').split(',').forEach(x=>{const[i,n]=x.split(':');if(i)nav('Go to '+(n||i),i)});
  D.sections.filter(s=>s.type==='works'&&s.show&&s.items.length).forEach(s=>nav('Works › '+s.title,s.id,'WORKS'));
  o.push({t:'Scroll to top',k:'ACTION',run:()=>scrollTo({top:0,behavior:'smooth'})});
  const mail=D.sections.flatMap(s=>s.items||[]).find(i=>/^mailto:/.test(i.link||''));
  if(mail)o.push({t:'Copy email address',k:'ACTION',run:()=>navigator.clipboard?.writeText(mail.link.replace(/^mailto:/,'').split('?')[0])});
  try{socials().filter(i=>url(i.link)).forEach(i=>o.push({t:'Open '+i.title,k:'LINK',run:()=>window.open(url(i.link),'_blank','noopener')}))}catch(x){}
  o.push({t:'Toggle sound effects',k:'SETTING',run:()=>SFX.enabled?SFX.off():SFX.on()});
  o.push({t:'Toggle scanlines',k:'SETTING',run:()=>root.classList.toggle('scan')});
  o.push({t:'Toggle calm mode (no motion)',k:'SETTING',run:()=>root.classList.toggle('calm')});
  TH.forEach(([n,a,b])=>o.push({t:'Theme: '+n,k:'THEME',run:()=>setTheme(a,b)}));
  o.push({t:'Replay intro animation',k:'SETTING',run:()=>{try{sessionStorage.removeItem('nr-intro')}catch(x){}location.reload()}});
  return o;
}
const pal=document.createElement('div');pal.id='pal';pal.hidden=true;
pal.innerHTML='<div class="pbox" role="dialog" aria-label="Command palette"><div class="pin"><span>⌘</span><input placeholder="Type a command or search…" autocomplete="off" spellcheck="false" aria-label="Search commands"><kbd>ESC</kbd></div><div class="plist" role="listbox"></div><div class="pft"><span>↑↓ NAVIGATE</span><span>↵ SELECT</span><span>ESC CLOSE</span></div></div>';
document.body.append(pal);
const pIn=pal.querySelector('input'),pList=pal.querySelector('.plist');let pItems=[],pSel=0;
const score=(q,t)=>{q=q.toLowerCase();t=t.toLowerCase();if(!q)return 1;if(t.includes(q))return 100-t.indexOf(q);let i=0;for(const ch of t){if(ch===q[i])i++;if(i===q.length)return 1}return 0};
function palRender(){
  const q=pIn.value.trim();pItems=palItems().map(x=>({...x,s:score(q,x.t+' '+x.k)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,40);pSel=Math.min(pSel,Math.max(0,pItems.length-1));
  pList.innerHTML=pItems.length?pItems.map((x,i)=>`<button class="pi2${i===pSel?' on':''}" role="option" data-n="${i}"><span>${e(x.t)}</span><em>${x.k}</em></button>`).join(''):'<div class="pnone">No matching command.</div>';
  pList.querySelector('.on')?.scrollIntoView({block:'nearest'});
}
function palOpen(){pal.hidden=false;pIn.value='';pSel=0;palRender();pIn.focus();sfx('open')}
function palClose(){pal.hidden=true}
function palRun(i){const x=pItems[i];if(!x)return;palClose();x.run();sfx('ok')}
pIn.addEventListener('input',()=>{pSel=0;palRender()});
pal.addEventListener('click',ev=>{if(ev.target===pal)return palClose();const b=ev.target.closest('.pi2');if(b)palRun(+b.dataset.n)});
pal.addEventListener('pointermove',ev=>{const b=ev.target.closest('.pi2');if(b&&+b.dataset.n!==pSel){pSel=+b.dataset.n;pList.querySelectorAll('.pi2').forEach((x,i)=>x.classList.toggle('on',i===pSel))}});
addEventListener('keydown',ev=>{
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)||ev.target.isContentEditable;
  if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();pal.hidden?palOpen():palClose();return}
  if(ev.key==='/'&&!typing&&pal.hidden){ev.preventDefault();palOpen();return}
  if(pal.hidden)return;
  if(ev.key==='Escape')palClose();
  else if(ev.key==='ArrowDown'){ev.preventDefault();pSel=(pSel+1)%Math.max(1,pItems.length);palRender()}
  else if(ev.key==='ArrowUp'){ev.preventDefault();pSel=(pSel-1+pItems.length)%Math.max(1,pItems.length);palRender()}
  else if(ev.key==='Enter'){ev.preventDefault();palRun(pSel)}
});

/* =====================================================================
   5.  SCRAMBLE-TEXT ON MENU HOVER
   ===================================================================== */
if(!coarse&&!reduce){
  const GL='01<>/\\[]{}#$%&*+=?';
  document.addEventListener('mouseover',ev=>{
    const a=ev.target.closest?.('header nav a,footer nav a,.sub a');if(!a||a.dataset.sc||calm()||a.children.length)return;
    const orig=a.textContent;a.dataset.sc=1;let n=0;
    const id=setInterval(()=>{n++;a.textContent=[...orig].map((ch,i)=>ch===' '||i<n/2?ch:GL[Math.random()*GL.length|0]).join('');if(n>=orig.length*2+2||!a.isConnected){clearInterval(id);a.textContent=orig;delete a.dataset.sc}},28);
  });
}

/* =====================================================================
   6.  POST-RENDER HOOKS  (runs after every render())
   ===================================================================== */
function tilt(ev){
  const f=document.querySelector('.face');if(!f||ev.pointerType!=='mouse'||reduce||calm())return;
  const rx=(.5-ev.clientY/innerHeight)*14,ry=(ev.clientX/innerWidth-.5)*18,m=Math.hypot(rx,ry)||1;
  f.style.rotate=`${(-rx/m).toFixed(3)} ${(ry/m).toFixed(3)} 0 ${m.toFixed(2)}deg`;
}
addEventListener('pointermove',tilt,{passive:true});

let tl=0;
function timelines(){tl=0;document.querySelectorAll('.time').forEach(t=>{const r=t.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;t.style.setProperty('--tp',clamp((innerHeight*.62-r.top)/r.height,0,1).toFixed(3))})}
addEventListener('scroll',()=>{if(!tl)tl=requestAnimationFrame(timelines)},{passive:true});
addEventListener('hashchange',()=>setTimeout(timelines,60));

function post(){
  document.querySelectorAll('.spd').forEach(initSpd);
  /* hero: scanner beam + availability pill */
  const face=document.querySelector('.face');
  if(face&&!face.querySelector('.scan')){const s=document.createElement('div');s.className='scan';s.innerHTML='<i></i>';face.append(s)}
  const hl=document.querySelector('.hudline');
  if(hl&&!hl.querySelector('.avail'))hl.insertAdjacentHTML('beforeend','<span class="avail"><i></i>OPEN TO WORK</span>');
  /* header button for the palette */
  const top=document.querySelector('#top');
  if(top&&!top.querySelector('#kbd')){const b=document.createElement('button');b.id='kbd';b.type='button';b.setAttribute('aria-label','Open command palette');b.innerHTML='<span>SEARCH</span><b>⌘K</b>';b.onclick=palOpen;top.querySelector('.btn')?top.insertBefore(b,top.querySelector('.btn')):top.append(b)}
  /* favicon + theme colour */
  let ic=document.querySelector('link[rel=icon]');if(!ic){ic=document.createElement('link');ic.rel='icon';document.head.append(ic)}
  ic.href='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D.accent}"/><stop offset="1" stop-color="${D.accent2}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><text x="32" y="42" font-family="Arial" font-weight="700" font-size="28" text-anchor="middle" fill="#fff">${String(D.mark||'NR').replace(/[<&]/g,'')}</text></svg>`);
  let tc=document.querySelector('meta[name=theme-color]');if(!tc){tc=document.createElement('meta');tc.name='theme-color';document.head.append(tc)}tc.content=D.bg||'#05070d';
  timelines();
}
const rPrev=render;
render=function(){rPrev();post()};
render();
})();
