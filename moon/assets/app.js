/* shared helpers for the moon weather lesson */
const $=s=>document.querySelector(s);
const H=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k==='on')for(const ev in a.on)e.addEventListener(ev,a.on[ev]);else if(k==='html')e.innerHTML=a[k];else e.setAttribute(k,a[k]);}c.flat().forEach(x=>e.append(x&&x.nodeType?x:document.createTextNode(x??'')));return e;};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const COLORS=['#3fa9f5','#ff8a3d','#9b5de5','#2fbf71'];
function svgBars(v){const n=v.h.length,w=90*n+20;let s=`<svg viewBox="0 0 ${w} 150" width="${w*1.6}"><line x1="5" y1="130" x2="${w-5}" y2="130" stroke="#555" stroke-width="3"/>`;
 v.h.forEach((h,i)=>{const x=20+i*90,y=130-h;s+=`<rect x="${x}" y="${y}" width="50" height="${h}" rx="8" fill="${COLORS[i%4]}"/><text x="${x+25}" y="147" text-anchor="middle" font-size="16" font-weight="700" fill="#222">${v.l[i]||''}</text>`;});return s+'</svg>';}
function oneThermo(x,h,label,scale=1,ticks=false){const top=20,bot=150,len=bot-top,lvl=bot-len*h/100;let s=`<g transform="translate(${x},0) scale(${scale})">`;
 s+=`<rect x="-12" y="${top-6}" width="24" height="${len+12}" rx="12" fill="#fff" stroke="#444" stroke-width="3"/><circle cx="0" cy="${bot+18}" r="20" fill="#e63946" stroke="#444" stroke-width="3"/><rect x="-6" y="${lvl}" width="12" height="${bot-lvl+10}" fill="#e63946"/>`;
 for(let k=0;k<=10;k++){const y=bot-len*k/10;s+=`<line x1="12" y1="${y}" x2="${k%5?20:26}" y2="${y}" stroke="#444" stroke-width="2"/>`;if(ticks&&k%2==0)s+=`<text x="30" y="${y+5}" font-size="12" fill="#222">${k*5}</text>`;}
 s+=`<text x="0" y="200" text-anchor="middle" font-size="16" font-weight="700" fill="#222">${label||''}</text></g>`;return s;}
function svgThermo(v){const n=v.h.length,w=130*n;let s=`<svg viewBox="0 0 ${w} 210" width="${Math.min(w*1.5,520)}">`;v.h.forEach((h,i)=>{s+=oneThermo(65+i*130,h,v.l[i],(v.near===i?1.0:1));});return s+'</svg>';}
function svgGlass(v){const n=v.h.length,w=100*n+10;let s=`<svg viewBox="0 0 ${w} 160" width="${w*1.5}">`;v.h.forEach((h,i)=>{const x=20+i*100,y=130-h;s+=`<rect x="${x}" y="${y}" width="60" height="${h}" fill="#7cc6ff"/><path d="M${x} 20 L${x} 130 L${x+60} 130 L${x+60} 20" fill="none" stroke="#333" stroke-width="4"/><text x="${x+30}" y="152" text-anchor="middle" font-size="16" font-weight="700">${v.l[i]||''}</text>`;});return s+'</svg>';}
function svgBirds(){return `<svg viewBox="0 0 220 200" width="300"><rect x="100" y="90" width="22" height="105" fill="#8b5a2b"/><circle cx="111" cy="70" r="62" fill="#5cb85c"/>
<g transform="translate(108,18)"><ellipse rx="16" ry="11" fill="#e63946"/><circle cx="-12" cy="-6" r="7" fill="#e63946"/><polygon points="-19,-6 -26,-3 -19,-1" fill="#f4a261"/><circle cx="-13" cy="-8" r="1.6"/></g>
<g transform="translate(60,178)"><ellipse rx="16" ry="11" fill="#3fa9f5"/><circle cx="-12" cy="-6" r="7" fill="#3fa9f5"/><polygon points="-19,-6 -26,-3 -19,-1" fill="#f4a261"/><circle cx="-13" cy="-8" r="1.6"/></g><line x1="20" y1="192" x2="200" y2="192" stroke="#6b4" stroke-width="4"/></svg>`;}
function svgScale(v){return `<svg viewBox="0 0 120 210" width="160">${oneThermo(50,v.h*2,'',1,true)}</svg>`;}
function renderVis(v){if(!v)return null;const d=H('div',{class:'vis'});
 if(v.t==='emo')d.innerHTML=`<div class="emo">${v.v}</div>`;else if(v.t==='bars')d.innerHTML=svgBars(v);else if(v.t==='thermo')d.innerHTML=svgThermo(v);
 else if(v.t==='glass')d.innerHTML=svgGlass(v);else if(v.t==='birds')d.innerHTML=svgBirds();else if(v.t==='scale')d.innerHTML=svgScale(v);return d;}
let _aud;function play(src){try{if(_aud)_aud.pause();_aud=new Audio(src);_aud.play().catch(()=>{});}catch(e){}}
function speakBtn(src){return H('button',{class:'speak',title:'استمع',on:{click:()=>play(src)}},'🔊');}
function confetti(n=40){const em=['⭐','🌟','🚀','✨','🌙'];for(let i=0;i<n;i++){const c=H('div',{class:'confetti'},em[i%em.length]);c.style.left=Math.random()*100+'vw';c.style.animationDelay=Math.random()*0.8+'s';document.body.append(c);setTimeout(()=>c.remove(),3600);}}
const SFX={ok:()=>tone([660,880]),no:()=>tone([300,200])};
function tone(fs){try{const ac=new (window.AudioContext||window.webkitAudioContext)();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.15,ac.currentTime+i*.12);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+i*.12+.25);o.start(ac.currentTime+i*.12);o.stop(ac.currentTime+i*.12+.3);});}catch(e){}}
/* single MCQ question widget; cb(correct) */
function mcq(box,q,cb,opts={}){box.innerHTML='';const card=H('div',{class:'card'});if(q.audio)card.append(speakBtn(q.audio));
 card.append(H('div',{class:'q'},q.q));const v=renderVis(q.vis);if(v)card.append(v);
 const order=shuffle(q.o.map((t,i)=>({t,i})));const wrap=H('div',{class:'opts'});const fb=H('div',{class:'fb'});let done=false;
 order.forEach(o=>{const b=H('button',{class:'opt',on:{click:()=>{if(done)return;const ok=o.i===q.a;
   if(opts.instant!==false){b.classList.add(ok?'ok':'no');if(ok){SFX.ok();fb.className='fb ok';fb.textContent=opts.okMsg||'أحسنت يا رائد! إجابة صحيحة 🌟';}
   else{SFX.no();fb.className='fb no';fb.textContent=(opts.noMsg||'ليست هذه، الإجابة الصحيحة: ')+q.o[q.a];[...wrap.children].forEach(c=>{if(c.dataset.i==q.a)c.classList.add('ok')});}}
   done=true;setTimeout(()=>cb(ok),opts.delay??1300);}}},o.t);b.dataset.i=o.i;wrap.append(b);});
 card.append(wrap,fb);box.append(card);}
function getParam(k){return new URLSearchParams(location.search).get(k);}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem('moon_'+k));localStorage.setItem('moon_'+k,JSON.stringify(v));}catch(e){return null;}}
/* practice games */
function game(box,g,cb){box.innerHTML='';const card=H('div',{class:'card'});card.append(H('div',{class:'q'},'🎮 '+g.p));const fb=H('div',{class:'fb'});
 if(g.type==='pick'){const need=g.items.filter(x=>x[1]).length;let got=0;const it=H('div',{class:'items'});
  shuffle(g.items).forEach(x=>{const b=H('button',{class:'item',on:{click:()=>{if(b.classList.contains('ok'))return;if(x[1]){b.classList.add('ok');SFX.ok();got++;fb.className='fb ok';fb.textContent=got<need?'صحيح! ابحث عن غيرها 👀':'رائع! أكملت المهمة 🚀';if(got==need)setTimeout(cb,900);}else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');SFX.no();fb.className='fb no';fb.textContent='ليست هذه، حاول مرة أخرى 💪';}}}},x[0]);it.append(b);});card.append(it);}
 else if(g.type==='pickvis'){const v=g.vis;const it=H('div',{class:'items'});v.h.forEach((h,i)=>{const sub=Object.assign({},v,{h:[h],l:[v.l[i]]});const b=H('button',{class:'item',on:{click:()=>{if(i===g.a){b.classList.add('ok');SFX.ok();fb.className='fb ok';fb.textContent='صحيح! أحسنت 🚀';setTimeout(cb,900);}else{b.classList.add('no');SFX.no();fb.className='fb no';fb.textContent='انظر إلى أعلى نقطة وحاول مرة أخرى 💪';}}}});b.append(renderVis(sub));it.append(b);});card.append(it);}
 else if(g.type==='order'){const sorted=g.h.map((h,i)=>({h,i})).sort((a,b)=>a.h-b.h);let step=0;const it=H('div',{class:'items'});
  g.h.forEach((h,i)=>{const b=H('button',{class:'item',on:{click:()=>{if(b.classList.contains('ok'))return;if(sorted[step].i===i){b.classList.add('ok');b.querySelector('b').textContent=step+1;step++;SFX.ok();fb.className='fb ok';fb.textContent='صحيح!';if(step==g.h.length){fb.textContent='رتّبتها كلها! 🚀';setTimeout(cb,900);}}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);SFX.no();fb.className='fb no';fb.textContent='ابحث عن الأقصر بين الباقية 💪';}}}},H('div',{style:`font-size:${.5+h/40}em`},'🚀'),H('b',{},''));it.append(b);});card.append(it);}
 else if(g.type==='sort'){let left=g.items.length;const bins=H('div',{class:'bins'});const bs=g.bins.map((n,bi)=>{const d=H('div',{class:'bin'},n,H('div',{class:'got'}));bins.append(d);return d;});
  let sel=null;const it=H('div',{class:'items'});shuffle(g.items).forEach(x=>{const b=H('button',{class:'item',on:{click:()=>{it.querySelectorAll('.item').forEach(e=>e.style.outline='');sel={x,b};b.style.outline='4px solid #ff8a3d';fb.className='fb';fb.textContent='الآن اضغط على الصندوق المناسب 📦';}}},x[0]);it.append(b);});
  bs.forEach((d,bi)=>d.addEventListener('click',()=>{if(!sel)return;if(sel.x[1]===bi){d.querySelector('.got').append(sel.x[0]);sel.b.remove();SFX.ok();fb.className='fb ok';fb.textContent='صحيح!';left--;if(!left){fb.textContent='صنّفتها كلها! 🚀';setTimeout(cb,900);}}else{SFX.no();fb.className='fb no';fb.textContent='فكّر: هل هو حارّ أم بارد؟ 💪';}sel=null;}));
  card.append(it,bins);}
 card.append(fb);box.append(card);}
/* station flow: learn -> game -> check question */
function runStation(box,id,qset,done,opt={}){const s=D.STATIONS[id],sk=D.SKILLS.find(x=>x.id===id);box.innerHTML='';
 const c=H('div',{class:'card'});c.append(speakBtn('audio/st_'+id+'.mp3'));
 c.append(H('h2',{},ICON[id]+' '+sk.st),H('div',{class:'small'},'المعرفة/المهارة: '+sk.sub));
 c.append(H('div',{class:'bubble',html:'<b>رائد يشرح:</b> '+s.learn}));const v=renderVis(s.vis);if(v)c.append(v);
 c.append(H('button',{class:'btn blue',on:{click:()=>step2()}},'فهمت، لنلعب 🎮'));box.append(c);if(opt.autoplay!==false)play('audio/st_'+id+'.mp3');
 function step2(){game(box,s.game,()=>step3());}
 function step3(){const q=Object.assign({},qset[id]);box.innerHTML='';box.append(H('div',{class:'meta'},H('span',{},'✅ سؤال التحقق من المحطة'),H('span',{},'')));
  const inner=H('div');box.append(inner);mcq(inner,q,ok=>{done(ok);},{okMsg:'أحسنت يا رائد! حصلت على قطعة جديدة للصاروخ 🚀',noMsg:'لا بأس يا بطل، الإجابة الصحيحة: '});}}
function pathNav(cur){const L=[['low.html','🛠️ ورشة الصاروخ'],['mid.html','🛰️ محطة الفضاء'],['high.html','🌕 قاعدة القمر'],['goal.html','🚀 منصة الإطلاق']];
 const d=H('div',{class:'card center small'},H('b',{},'🧭 خريطة الرحلة: '));L.forEach(([u,t])=>{const a=H('a',{class:'btn ghost',href:u},t);if(u===cur)a.setAttribute('style','outline:3px solid #ff8a3d');d.append(a);});return d;}

/* trip log: results sent to the expert's Google Sheet */
const SHEET_URL='https://script.google.com/macros/s/AKfycbyNAbCf3i2d2OIT1XMXVhISqwZRvIhr_NJsl7mewj2FIOaQ_lNQXuRKjfpEHjcvc3nuNg/exec';
function send(stage,data){const d=Object.assign({stage,name:(store('diag')||{}).name||'',time:new Date().toISOString()},data);
 const log=store('log')||[];log.push(d);store('log',log);
 if(!SHEET_URL)return;try{fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});}catch(e){}}
