/* crimson.js — red redesign layer: speedometer decor, core reactor, flight-deck controls, sounds */
(()=>{'use strict';
const root=document.documentElement,$$=(s,r=document)=>[...r.querySelectorAll(s)];
const P=(r,a)=>{const t=a*Math.PI/180;return[(200+r*Math.cos(t)).toFixed(1),(200+r*Math.sin(t)).toFixed(1)]};
const arc=(r,a0,a1)=>{const[x,y]=P(r,a0),[X,Y]=P(r,a1);return`M${x} ${y}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${X} ${Y}`};
/* ---- own sound (respects the site's sound switch) ---- */
let ac;const on=()=>{try{return window.SFX&&SFX.enabled}catch(x){return 0}};
function beep(f1,f2,d,type='sine',v=.07){if(!on())return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(x){}}
const snd={flip(){beep(900,160,.09,'square',.05);setTimeout(()=>beep(2400,2400,.03,'sine',.04),70)},knob(){beep(140,520,.28,'sawtooth',.04);beep(2200,3000,.06,'sine',.03)},arm(){[500,700,1000].forEach((f,i)=>setTimeout(()=>beep(f,f*1.5,.12,'square',.04),i*90))},rev(){beep(70,420,.9,'sawtooth',.05)}};
window.CRSND=snd;
/* ---- core reactor ---- */
const reactor=(s,h)=>{const it=D.sections.filter(x=>x.type=='chart').flatMap(x=>x.items),pc=i=>Math.max(0,Math.min(100,parseInt(i.tag)||0)),top=[...it].sort((a,b)=>pc(b)-pc(a)).slice(0,8),
row=(i,k)=>`<div style="--k:${k}"><span>${e(i.title).toUpperCase()}</span><span style="float:right">${pc(i)}%</span><div class="bar"><i style="--p:${pc(i)}%"></i></div></div>`,dt=new Date(),
ring=(r,w,da,c,o=1)=>`<circle cx="200" cy="200" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${da}" opacity="${o}"/>`;
let tk='';for(let k=0;k<72;k++){const a=k*5,[x1,y1]=P(k%6?176:168,a),[x2,y2]=P(184,a);tk+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff3d5a" stroke-width="${k%6?1:2}"/>`}
const hex=Array.from({length:6},(_,k)=>P(112,k*60).join(',')).join(' '),hex2=Array.from({length:6},(_,k)=>P(86,k*60+30).join(',')).join(' ');
const orb=[0,120,240].map(a=>{const[x,y]=P(150,a);return`<circle cx="${x}" cy="${y}" r="5" fill="#ff8a1f"/>`}).join('');
const ecg=`<svg viewBox="0 0 800 46" preserveAspectRatio="none"><path d="${Array.from({length:2},(_,k)=>`M${k*400} 23h120l10-4 8 4h30l8 18 12-40 10 26 8-4h60l8-3 8 3h126`).join('')}"/></svg>`;
return`<div class="w">${h}<div class="rh rv"><span>${dt.toLocaleString('en',{month:'long'}).toUpperCase()}</span><b>${dt.getDate()}</b><span>${dt.getFullYear()}</span></div><div class="reactor rv"><div class="rp">${top.slice(0,4).map(row).join('')}</div>
<div class="rc"><svg viewBox="0 0 400 400"><defs><radialGradient id="crco"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffb3bd"/><stop offset=".65" stop-color="#ff1f45"/><stop offset="1" stop-color="#ff1f4500"/></radialGradient><linearGradient id="crsw" x1="0" x2="1"><stop offset="0" stop-color="#ff1f45" stop-opacity="0"/><stop offset="1" stop-color="#ff1f45" stop-opacity=".55"/></linearGradient></defs>
<g class="cr-spin">${tk}${ring(192,1,'3 9','#ff3d5a',.6)}</g>
<g class="cr-spin r">${ring(160,7,'70 22 30 22','#ff1f45')}${ring(148,1,'2 6','#ff9aa8',.7)}</g>
<g class="cr-spin f"><polygon points="${hex}" fill="none" stroke="#ff3d5a" stroke-width="2" stroke-dasharray="12 8"/></g>
<g class="cr-spin r f"><polygon points="${hex2}" fill="none" stroke="#ff8a1f" stroke-width="2"/></g>
<g class="cr-sweep"><path d="M200 200L${P(125,-60).join(' ')}A125 125 0 0 1 325 200Z" fill="url(#crsw)"/><line x1="200" y1="200" x2="325" y2="200" stroke="#ff9aa8" stroke-width="1.5"/></g>
<g class="cr-spin" style="animation-duration:46s"><path id="crtp" d="M66 200a134 134 0 1 1 268 0a134 134 0 1 1-268 0" fill="none"/><text font-family="ui-monospace,monospace" font-size="8" fill="#ff9aa8" opacity=".8"><textPath href="#crtp" textLength="826" lengthAdjust="spacing">CORE ONLINE // 0xFF1F45 // THERMAL 98% // SYNC OK // NR-CORE // UPLINK STABLE //</textPath></text></g>
<g class="cr-spin f" style="animation-duration:7s"><path d="M200 112L205 200 200 288 195 200Z M112 200L200 195 288 200 200 205Z" fill="#ff1f45" opacity=".4"/></g>
<g class="cr-spin r" style="animation-duration:11s"><path d="M200 130L204 200 200 270 196 200Z M130 200L200 196 270 200 200 204Z" transform="rotate(45 200 200)" fill="#ffb02e" opacity=".35"/></g>
<g class="cr-orb">${orb}</g><circle class="cr-pulse" cx="200" cy="200" r="150" fill="none" stroke="#ff1f45" stroke-width="2"/><circle class="cr-pulse b" cx="200" cy="200" r="150" fill="none" stroke="#ff8a1f" stroke-width="1.5"/>
<circle class="cr-core" cx="200" cy="200" r="64" fill="url(#crco)"/><circle cx="200" cy="200" r="30" fill="#0d0722" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><text x="200" y="207" text-anchor="middle" fill="#5a0010" font-weight="800" font-family="Orbitron,monospace" font-size="17">${e(D.mark)}</text></svg></div>
<div class="rp">${top.slice(4,8).map((i,k)=>row(i,k+4)).join('')}</div><div class="crecg">${ecg}</div><div class="wave">${Array.from({length:44},(_,k)=>`<i style="--i:${k}"></i>`).join('')}</div></div></div>`};
/* ---- flight-deck controls ---- */
const THEMES=[['#a855f7','#ec4899','CRIMSON'],['#ff3b1f','#ff8a1f','EMBER'],['#ff2e93','#a855f7','RUBY'],['#d0002a','#ff6b6b','BLOOD']];
let ti=0;const isOn=c=>root.classList.contains(c);
const sw=(l,k,v)=>`<div class="sw3 ${v?'on':''}"><i class="lamp"></i><span>${l}</span><button class="tg2 ${v?'on':''}" data-ctl="${k}" aria-label="${l}"></button></div>`;
const controls=(s,h)=>`<div class="w">${h}<div class="deck rv">
<div class="dk"><div class="dkh">SYSTEMS</div>${sw('SOUND FX','sound',SFX.enabled)}${sw('SCANLINES','scan',isOn('scan'))}${sw('CALM MODE','calm',isOn('calm'))}
<div class="slr">NEON GLOW<input type="range" min="0" max="200" value="100" data-sl="glow"></div><div class="slr">SCAN SPEED<input type="range" min="25" max="300" value="100" data-sl="scanspd"></div></div>
<div class="dk"><div class="dkh">ATTITUDE · THEME</div><div class="horizon"><i></i><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#19e3e366" stroke-dasharray="1 4"/><path d="M50 50l-16 6h10l6-5 6 5h10z" fill="none" stroke="#ff8a1f" stroke-width="1.6"/><path d="M50 4v8M4 50h8M88 50h8" stroke="#b9a4ff" stroke-width="1.4"/></svg></div>
<div><button class="knob" data-knob aria-label="Change colour theme"><i></i><b></b></button><div class="kn-l" data-kn>THEME · ${THEMES[0][2]}</div></div></div>
<div class="dk"><div class="dkh">TELEMETRY</div><div class="rdo"><span data-up>00:00</span><small>SESSION CLOCK</small></div><div class="rdo"><span data-sc>0</span>%<small>SCROLL POSITION</small></div><div class="warn"><em class="on" data-w="sound">SND</em><em data-w="scan">SCN</em><em data-w="calm">CLM</em><em class="on">NAV</em><em class="on">HUD</em></div><button class="gbtn" data-ctl="intro">REPLAY BOOT SEQUENCE</button></div></div></div>`;
const bPrev=body;body=function(s){const h=`<div class="head rv"><h2>${e(s.title)}</h2><p>${e(s.text)}</p></div>`;if(s.type=='reactor')return reactor(s,h);if(s.type=='controls')return controls(s,h);return bPrev(s)};
/* ---- extras ---- */
function extras(){
$$('.tc').forEach(t=>{if(t.querySelector('.sp'))return;const v=+(t.querySelector('[data-n]')?.dataset.n)||3,pts=Array.from({length:10},(_,k)=>`${k*10},${(20-(Math.sin(k*1.3+v)*7+k*1.1)).toFixed(1)}`);t.insertAdjacentHTML('beforeend',`<b class="crt">ONLINE</b><s class="crb"></s><i class="sp"><svg viewBox="0 0 90 22" preserveAspectRatio="none"><path d="M${pts.join('L')}"/></svg></i>`)});
$$('.rp>div').forEach((d,k)=>d.style.setProperty('--k',k%4))}
const rP=render;render=function(){rP();extras()};
/* ---- global events ---- */
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'crbar'})); 
let sq=0;addEventListener('scroll',()=>{if(sq)return;sq=requestAnimationFrame(()=>{sq=0;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?scrollY/m:0;bar.style.width=p*100+'%';const s=document.querySelector('[data-sc]');if(s)s.textContent=Math.round(p*100)})},{passive:true});
document.addEventListener('click',v=>{const t=v.target.closest('[data-ctl],[data-knob],.cb');if(!t)return;
if(t.dataset.knob!==undefined){ti=(ti+1)%THEMES.length;const[a,b,n]=THEMES[ti];root.style.setProperty('--rA',a);root.style.setProperty('--rB',b);t.style.setProperty('--r',ti*90+'deg');D.accent=a;D.accent2=b;root.style.setProperty('--a',a);root.style.setProperty('--a2',b);const l=t.parentNode.querySelector('[data-kn]');if(l)l.textContent='THEME · '+n;snd.knob();return}
if(t.dataset.ctl){setTimeout(()=>{t.classList.toggle('on',t.dataset.ctl=='sound'?SFX.enabled:t.classList.contains('on'));const p=t.closest('.sw3');if(p)p.classList.toggle('on',t.classList.contains('on'));$$('[data-w]').forEach(w=>{const k=w.dataset.w;w.classList.toggle('on',k=='sound'?SFX.enabled:isOn(k))})},20);t.dataset.ctl=='intro'?snd.arm():snd.flip()}else snd.flip()},true);
document.addEventListener('input',v=>{const k=v.target.dataset?.sl;if(!k)return;root.style.setProperty('--'+(k=='glow'?'glow':'scanspd'),v.target.value/100)});
const t0=Date.now();setInterval(()=>{const u=document.querySelector('[data-up]');if(u){const s=Math.floor((Date.now()-t0)/1000);u.textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}},1000);
render();
})();
