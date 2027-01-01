/* Home of the site: Today (focus timer + garden + countdowns), Subjects (chapter tasks), Focus Activity (heatmap).
   Each visitor keeps their own tasks, notes and focus sessions (account when possible, else this browser). */
{
const H=document.getElementById('hub'),$h=s=>H.querySelector(s);
const COL={blue:['#dcecfb','#17508f','#3f8fd6'],purple:['#ebe3fb','#51319c','#8a63d8'],pink:['#fddfe9','#9c1c4c','#e0588a'],orange:['#fde5d0','#8f410a','#e8853a'],green:['#d9f1e3','#1b6243','#3fa877'],yellow:['#fdf0c4','#7a5300','#dba51c'],teal:['#d4f0ee','#0f5a5e','#35a3a3']};
const cv=c=>{const[a,b,d]=COL[c]||COL.yellow;return `--bg:${a};--fg:${b};--bar:${d}`},bar=c=>(COL[c]||COL.yellow)[2];
const pad=n=>String(n).padStart(2,'0'),ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,today=()=>ymd(new Date()),day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const left=s=>Math.round((day(s)-day(today()))/864e5),isDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||''),safe=u=>/^https:\/\//.test(u||'')?u:'';
const fmt=(s,o={weekday:'long',day:'numeric',month:'long'})=>day(s).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',o);
const mins=m=>m<60?`${m} د`:`${Math.floor(m/60)} س${m%60?` ${m%60} د`:''}`;
const lbl=n=>n<0?'خلص الاختبار':n===0?'الاختبار اليوم':n===1?'باقي يوم':n===2?'باقي يومين':n<=10?`باقي ${n} أيام`:`باقي ${n} يوم`;
const Save=mkSave();let extra=[],owner=false,db=null;

/* ---------- subjects and their task cards ---------- */
function subs(){const m=new Map(SUBS.map(s=>[s.id,{...s}]));for(const x of extra){const b=m.get(x.id);if(b){if(x.hide)m.delete(x.id);else m.set(x.id,{...b,...x,links:[...(b.links||[]),...(safe(x.url)?[['Open',x.url]]:[])]})}else if(!x.hide)m.set(x.id,{...x,color:COL[x.color]?x.color:'yellow',links:safe(x.url)?[['Open',x.url]]:[]})}
  return[...m.values()].filter(s=>isDay(s.date)).sort((a,b)=>(left(a.date)<0)-(left(b.date)<0)||a.date.localeCompare(b.date))}
const ENGT={6:'Definition Paragraphs',7:'Cause and Effect',8:'Comparison and Contrast',9:'From Paragraph to Essay',10:'Opinion Essays'};
const CARDS={cs2106:()=>[...(window.C6L||[]).map(c=>({id:'c'+c.id,t:'Ch '+c.n+': '+c.t,sub:'Lessons',url:'#cs2106-'+c.id,tasks:[['s','اقرأ السلايدات ('+c.L.length+' دروس)','Study'],['q','حل كويزات الدروس','Quiz']]})),...(window.C6QB||[]).map(s=>({id:'qb'+s.id,t:s.t,sub:'Question Bank',url:'#cs2106qb',tasks:[['q','حل أسئلة القسم ('+s.q.length+')','MCQ']]}))],cs2104:()=>[...(window.C4L||[]).map(c=>({id:'c'+c.id,t:'Ch '+c.n+': '+c.t,sub:'Lessons',url:'#cs2104-'+c.id,tasks:[['s','اقرأ السلايدات ('+c.L.length+' دروس)','Study'],['q','حل كويزات الدروس','Quiz']]})),...(window.C4QB||[]).map(s=>({id:'qb'+s.id,t:s.t,sub:'Question Bank',url:'#cs2104qb',tasks:[['q','حل أسئلة القسم ('+s.q.length+')','MCQ']]}))],
cs2105:()=>[...(window.C5L||[]).map(c=>({id:'l'+c.id,t:c.t,sub:'Lessons',url:'#cs2105l-'+c.id,tasks:[['s','اقرأ الدروس ('+c.L.length+')','Study'],['q','حل كويزات الدروس','Quiz']]})),...(window.Q5S||[]).map(s=>({id:s.id,t:s.t,sub:'Question Bank',url:'#cs2105qb',tasks:[['q','حل أسئلة القسم ('+s.q.length+')','MCQ']]}))],
 cs2103:()=>[...CH.map((c,i)=>({id:c.id,t:`${i+1}. ${c.t}`,sub:c.lec,url:'#cs2103-'+c.id,tasks:[['s','ذاكر الشرح والأمثلة','Study'],['q','حل كويز الشابتر','Quiz'],['b','حل أسئلة الشابتر في البنك','Bank','#cs2103bank-'+c.id],...(c.e?[['e','حل تمارين الدكتور','Exercises']]:[])]})),
   {id:'final',t:'Final Review',sub:'Revision 1, 2 & 3',url:'#cs2103bank-exam',tasks:[['m','اختبار تجريبي من 40 سؤال','Mock'],['w','راجع الأسئلة اللي غلطت فيها','Review','#cs2103bank']]},
   ...(typeof SCH!=='undefined'?SCH:[]).map(c=>({id:c.id,t:'Summary: '+c.t,sub:'Linear Summary (F)',url:'#linsum-'+c.id,tasks:[['s','ذاكر القسم وأمثلته','Study'],['q','حل كويز القسم','Quiz']]})),
   ...(typeof RCH!=='undefined'?RCH:[]).map(c=>({id:c.id,t:c.t,sub:"Doctor's Review",url:'#review-'+c.id,tasks:[['s','اقرأ المراجعة وحل الأمثلة','Study'],['q','حل كويز المراجعة','Quiz']]}))],
 cs2107:()=>[...(window.IMP||[]).map(c=>({id:'i'+c.n,t:'Ch '+c.n+': '+c.t,sub:'Important',url:'#cs2107imp-'+c.id,tasks:[['s','اقرأ الشرح والأمثلة','Study'],['q','حل كويز الشابتر','Quiz']]})),...[['ch1','Ch 1: Business of Information'],['ch2','Ch 2: Business Analytics'],['ch3','Ch 3: Data Quality'],['ch4','Ch 4: Databases & Data Warehouses'],['ch5','Ch 5: Master Data Management'],['ch7','Ch 7: Data Stream Processing'],['ch8a','Ch 8: Data Virtualization'],['ch8b','Ch 8: Operational Big Data'],['ch9','Ch 9: Hadoop'],['ch10','Ch 10: Graph Databases'],['ch11','Ch 11: Cloud Computing'],['ch12','Ch 12: Modern BI'],['ch13','Ch 13: Agile Practices'],['ch14','Ch 14: Change Management']].map(([id,t])=>({id,t,sub:'Final Review',url:'cs2107.html',tasks:[['r','اقرأ النقاط المهمة','Notes'],['q','حل أسئلة الشابتر','Practice']]}))],
 eng213:()=>[...[6,7,8,9,10].map(n=>({id:'ch'+n,t:`Ch ${n}: ${ENGT[n]}`,sub:'Chapter '+n,url:'#eng213-ch'+n,tasks:[['r','اقرأ ملخص القواعد','Rules','#eng213-rules'],['q','حل أسئلة الشابتر (12)','MCQ']]})),
   {id:'partb',t:'Part B & Mock Exam',sub:'Written + full exam',url:'#eng213-partb',tasks:[['p','حل الأسئلة المقالية (20 جزء)','Essay'],['m','اختبار كامل من 60 سؤال','Mock','#eng213-exam']]}]};
const D=k=>Save.d[k]||{},done=()=>D('tasks').done||{},custom=()=>(D('custom').list||[]).filter(x=>x&&typeof x.t==='string');
function cards(sid){const cs=(CARDS[sid]?.()||[]).map(c=>({...c,tasks:c.tasks.map(([k,t,tag,u])=>({id:`${sid}:${c.id}:${k}`,t,tag,url:u||c.url}))}));
  cs.push({id:'mine',t:'My Tasks',sub:'مهامك الخاصة',mine:1,tasks:custom().filter(x=>x.sub===sid).map(x=>({id:x.id,t:x.t,tag:'Mine'}))});return cs}
const tasksOf=sid=>cards(sid).flatMap(c=>c.tasks),prog=sid=>{const l=tasksOf(sid),d=done();const n=l.filter(t=>d[t.id]).length;return{n,t:l.length,p:l.length?Math.round(n/l.length*100):0}};

/* ---------- focus log ---------- */
const LOG=()=>(D('log').s||[]).filter(x=>x&&x.min>0&&isDay(x.d));
function byDay(){const m={};for(const x of LOG())(m[x.d]??=[]).push(x);return m}
const subMin=sid=>LOG().filter(x=>x.sub===sid).reduce((a,x)=>a+x.min,0);
function addLog(min,sub,task){if(min<1)return;const l=[...(D('log').s||[]),{d:today(),at:Date.now(),min,sub,task}].slice(-2000);Save.put('log',{s:l})}

/* ---------- timer (kept in this browser, survives a reload) ---------- */
const PRE={p:[25,5,'Pomodoro 25/5'],d:[50,10,'Deep 50/10'],l:[90,15,'Long 90/15'],c:[0,0,'مخصص']};
const ld=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch(e){return v}},st=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let T=ld('fs:timer',null)||{pre:'p',cf:30,cb:5,mode:'focus',run:false,acc:0,res:0,dur:1500,sub:'',task:''},snd=ld('fs:sound',true);
const durOf=m=>{const[f,b]=T.pre==='c'?[T.cf,T.cb]:PRE[T.pre];return(m==='focus'?f:b)*60};
const elapsed=()=>T.acc+(T.run?Date.now()-T.res:0),remain=()=>Math.max(0,T.dur-Math.floor(elapsed()/1000)),saveT=()=>st('fs:timer',T);
function chime(){if(!snd)return;try{const a=new(window.AudioContext||window.webkitAudioContext)();[660,880,990].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=a.currentTime+i*.22;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.start(t);o.stop(t+.55)})}catch(e){}}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>e.hidden=true,4500)}
function endFocus(full){const m=Math.floor(Math.min(elapsed(),T.dur*1000)/60000);if(T.mode==='focus'&&m>=1){addLog(m,T.sub,T.task);toast(full?`أحسنت! ${mins(m)} تركيز، وردتك كبرت. خذ استراحة.`:`انحفظت ${mins(m)} تركيز.`)}else if(!full&&T.mode==='focus')toast('أقل من دقيقة، ما انحسبت.');
  T.mode=full&&T.mode==='focus'?'break':'focus';T.run=false;T.acc=0;T.dur=durOf(T.mode);saveT();paintTimer()}
function tick(){paintMini();if(T.run&&remain()<=0){chime();if(T.mode==='focus')endFocus(true);else{T.mode='focus';T.run=false;T.acc=0;T.dur=durOf('focus');saveT();toast('خلصت الاستراحة. جاهز للجلسة الجاية؟');paintTimer()}}else paintTimer(true)}
setInterval(tick,1000);

/* ---------- garden scene ---------- */
const stage=sid=>{const v=subMin(sid)+20*prog(sid).n;return v>=300?5:v>=150?4:v>=60?3:v>=20?2:v>=1?1:0};
function flower(x,y,s,c,code,i){const h=[0,14,28,40,50,60][s],P=[],k=2.1;let g=`<g class="fl" data-fl="${i}" tabindex="0" role="button" aria-label="وردة ${esc(code)}"><rect x="${x-40}" y="${y-(h+22)*k}" width="80" height="${(h+22)*k+30}" fill="transparent"/><g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">`;
  if(!s)g+=`<ellipse cx="${x}" cy="${y}" rx="16" ry="6" fill="#7a5a3a"/><ellipse cx="${x}" cy="${y-4}" rx="4" ry="3" fill="#c49a6c"/>`;
  else{g+=`<ellipse cx="${x}" cy="${y}" rx="15" ry="5" fill="#5d7f3e" opacity=".6"/><path d="M${x} ${y}q${s%2?4:-4} ${-h/2} 0 ${-h}" stroke="#3f8a3a" stroke-width="3" fill="none"/>`;
   if(s>=1)g+=`<ellipse cx="${x-7}" cy="${y-h*.35}" rx="${4+s}" ry="${2+s/2}" fill="#4fa44a" transform="rotate(-30 ${x-7} ${y-h*.35})"/>`;
   if(s>=2)g+=`<ellipse cx="${x+7}" cy="${y-h*.55}" rx="${4+s}" ry="${2+s/2}" fill="#4fa44a" transform="rotate(30 ${x+7} ${y-h*.55})"/>`;
   if(s===3)g+=`<ellipse cx="${x}" cy="${y-h-6}" rx="6" ry="9" fill="${c}"/><path d="M${x-5} ${y-h-2}q5 4 10 0" stroke="#3f8a3a" stroke-width="3" fill="none"/>`;
   if(s>=4){const n=s===5?8:5,r=s===5?10:7;for(let k=0;k<n;k++){const a=k*2*Math.PI/n;P.push(`<circle cx="${(x+Math.cos(a)*r).toFixed(1)}" cy="${(y-h+Math.sin(a)*r).toFixed(1)}" r="${r*.75}" fill="${c}"/>`)}g+=P.join('')+`<circle cx="${x}" cy="${y-h}" r="${r*.55}" fill="#fde68a"/>`;
    if(s===5)g+=`<path d="M${x+18} ${y-h-14}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff8c8"/>`}}
  return g+`</g><text x="${x}" y="${y+22}" text-anchor="middle" class="flt">${esc(code)}</text></g>`}
function scene(l){const n=l.length,xs=l.map((_,i)=>{const t=n===1?.5:i/(n-1);return Math.round(70+t*660)}).map(x=>Math.abs(x-470)<40?x+(x<470?-45:45):x);
  return `<svg viewBox="0 0 800 340" role="img" aria-label="حديقة المواد: وردة لكل مادة" class="scn"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2f72"/><stop offset=".6" stop-color="#7b62b0"/><stop offset="1" stop-color="#e9a6c4"/></linearGradient><linearGradient id="mdw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9c5a"/><stop offset="1" stop-color="#3f7a45"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#fff6c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>
  <rect width="800" height="340" fill="url(#sky)"/><circle cx="190" cy="62" r="60" fill="url(#glow)"/><circle cx="190" cy="62" r="24" fill="#fdf0c6"/><circle cx="182" cy="56" r="4" fill="#efdca2"/><circle cx="198" cy="70" r="3" fill="#efdca2"/>
  ${[[60,40],[300,30],[420,70],[520,26],[640,55],[740,34],[120,110],[580,100],[360,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".8"/>`).join('')}
  <path d="M0 190L90 120L160 170L260 80L360 165L450 95L560 170L660 105L800 180V340H0Z" fill="#5a4a8c"/><path d="M260 80L240 98L262 94L280 102ZM450 95L432 112L452 108L468 114ZM660 105L642 122L662 118L678 124Z" fill="#f3eefc" opacity=".85"/>
  <path d="M0 215Q140 170 300 205T600 195T800 205V340H0Z" fill="#3e6a4a"/><path d="M0 240Q200 215 420 238T800 232V340H0Z" fill="url(#mdw)"/>
  <ellipse cx="640" cy="246" rx="120" ry="16" fill="#6a8fc7"/><path d="M560 244h40M630 250h50M590 252h24" stroke="#c7dcf5" stroke-width="2" opacity=".7"/>
  <path d="M440 340Q470 300 520 282T600 252L612 254Q548 276 512 296T478 340Z" fill="#c9b6e4" opacity=".9"/>
  ${l.map((s,i)=>flower(xs[i],304,stage(s.id),bar(s.color),s.code,i)).join('')}</svg>`}

/* ---------- views ---------- */
const QUOTES=[['One chapter at a time. You\'ve got this.','شابتر وحد كل مرة، وتقدر عليها.'],['Small steps, every day.','خطوة صغيرة كل يوم تفرق.'],['Focus now, relax later.','ركّز الحين وارتاح بعدين.'],['You\'re closer than yesterday.','أنت اليوم أقرب من أمس.']];
const view=()=>{const h=location.hash;return h.startsWith('#subjects')?'subjects':h==='#focus'?'focus':'today'};
const NAV=[['home','Today','yellow'],['subjects','Subjects','blue'],['focus','Focus Activity','green']];
function nav(v){return `<nav class="tabs" aria-label="الأقسام">${NAV.map(([h,t,c])=>`<a href="#${h}" style="${cv(c)}" ${(h==='home'?'today':h)===v?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`}
function todayV(){const l=subs(),up=l.filter(s=>left(s.date)>=0),q=QUOTES[new Date().getDate()%QUOTES.length],tm=LOG().filter(x=>x.d===today()).reduce((a,x)=>a+x.min,0),dn=Object.keys(done()).length;
  return `<header class="hdr"><div><h1>Finals Study Hub</h1><p class="mut">${fmt(today())}</p></div><div class="row"><span class="chip" id="hsv"></span><button class="chip btn" data-snd="1" aria-pressed="${snd}">${snd?'الصوت: شغّال':'الصوت: مقفل'}</button></div></header>
  <div class="tdy"><section class="card scnc"><div id="scn">${scene(up.length?up:l)}</div><div class="scnt"><p class="sm">دقائق التركيز تسقي الحديقة: <b>${mins(LOG().reduce((a,x)=>a+x.min,0))}</b> &nbsp;·&nbsp; المهام المنجزة: <b>${dn}</b> &nbsp;·&nbsp; اليوم: <b>${mins(tm)}</b></p><p class="qt"><b dir="ltr">${q[0]}</b></p><p class="sm">${q[1]} اضغط على أي وردة تشوف وش ينقصها.</p><p class="sm" id="flinfo" role="status"></p></div></section>
  <section class="card tmr" id="tmr">${timerH()}</section></div>
  <section class="cds" aria-label="العد التنازلي">${l.map(s=>{const p=prog(s.id),n=left(s.date);return `<a class="card cd ${n<0?'past':''}" href="#subjects-${esc(s.id)}" style="${cv(s.color)}"><div class="cdh"><span class="bdg">${esc(s.code.replace(/\d+/,''))||'•'}<small>${esc((s.code.match(/\d+/)||[''])[0])}</small></span><div><strong>${esc(s.name||s.code)}</strong><span class="sm">${fmt(s.date)}</span></div></div><b class="cdl">${lbl(n)}</b><div class="meter"><i style="width:${p.p}%"></i></div><div class="row sp sm"><span>${p.t?`${p.n} من ${p.t} مهمة`:'ما فيه مهام بعد'}</span><span>${p.p}%</span></div></a>`}).join('')}</section>
  <section class="card adm" id="adm" ${owner?'':'hidden'}>${owner?admin():''}</section>`}
function timerH(){const l=subs(),sid=T.sub,started=T.run||T.acc>0;
  return `<h2>Focus Timer</h2><div class="row pre">${Object.entries(PRE).map(([k,[, ,t]])=>`<button class="b g" data-pre="${k}" aria-pressed="${T.pre===k}" ${started?'disabled':''}>${t}</button>`).join('')}</div>
  ${T.pre==='c'?`<div class="row sm"><label class="row">تركيز <input id="t-cf" type="number" min="1" max="240" value="${T.cf}" ${started?'disabled':''}> د</label><label class="row">استراحة <input id="t-cb" type="number" min="1" max="60" value="${T.cb}" ${started?'disabled':''}> د</label></div>`:''}
  <div class="tmg"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#fff" stroke-width="10"/><circle id="tm-ring" cx="60" cy="60" r="52" fill="none" stroke="${T.mode==='focus'?'#a01f3c':'#e8853a'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="326.7" transform="rotate(-90 60 60)"/></svg><div class="rt"><b id="tm-time" role="timer">--:--</b><span id="tm-state" class="sm"></span></div></div>
  <div class="tmf"><label>المادة<select id="t-sub"><option value="">بدون تحديد</option>${l.map(s=>`<option value="${esc(s.id)}" ${s.id===sid?'selected':''}>${esc(s.code)}${s.name?' · '+esc(s.name):''}</option>`).join('')}</select></label>
  <label>المهمة (اختياري)<select id="t-task"><option value="">بدون تحديد</option>${sid?cards(sid).map(c=>{const l=c.tasks.filter(t=>!done()[t.id]);return l.length?`<optgroup label="${esc(c.t)}">${l.map(t=>`<option value="${esc(t.id)}" ${t.id===T.task?'selected':''}>${esc(taskName(t.id))}</option>`).join('')}</optgroup>`:''}).join(''):''}</select></label></div></div>
  <div class="row" id="tm-btns"></div><p class="sm mut">جلسة التركيز ما تشيك المهمة لحالها، التشييك قرارك.</p>`}
function findTask(id){for(const s of subs())for(const c of cards(s.id))for(const t of c.tasks)if(t.id===id)return{c,t};return null}
function taskName(id){const f=findTask(id);if(!f)return '';const{c,t}=f,n=c.t.match(/^(\d+)\./)?.[1],sh=c.mine?'':c.t.replace(/^\d+\.\s*/,'').replace(/^Ch \d+:\s*/,'');return t.t+(sh?' · '+sh:'')}
function startUrl(){if(T.task){const f=findTask(T.task);if(f)return f.t.url||''}if(T.sub){const d=done(),t=tasksOf(T.sub).find(x=>!d[x.id]&&x.url);return t?.url||subs().find(s=>s.id===T.sub)?.links?.[0]?.[1]||''}return ''}
function paintMini(){const m=document.getElementById('mini');if(!m)return;const on=H.hidden&&(T.run||T.acc>0);m.hidden=!on;if(!on)return;const r=remain();m.querySelector('b').textContent=`${pad(Math.floor(r/60))}:${pad(r%60)}`;m.querySelector('span').textContent=T.mode==='focus'?(T.run?'تركيز':'متوقف'):'استراحة'}
function paintTimer(soft){const e=$h('#tm-time');if(!e)return;const r=remain(),f=T.mode==='focus';e.textContent=`${pad(Math.floor(r/60))}:${pad(r%60)}`;$h('#tm-ring').setAttribute('stroke-dashoffset',(326.7*(1-r/T.dur)).toFixed(1));
  $h('#tm-state').textContent=f?(T.run?'وقت التركيز':T.acc?'متوقف':'جاهز'):(T.run?'وقت الاستراحة':'استراحة');document.title=T.run?`${e.textContent} · ${f?'تركيز':'استراحة'}`:'Finals Study Hub';
  const b=f?(T.run?[['pause','إيقاف مؤقت','p'],['stop','إنهاء الجلسة','']]:T.acc?[['go','كمّل','p'],['stop','إنهاء الجلسة','']]:[['go','ابدأ التركيز','p']]):(T.run?[['skip','تخطَّ الاستراحة','']]:[['go','ابدأ الاستراحة','p'],['skip','جلسة جديدة','']]);
  const h=b.map(([k,t,p])=>`<button class="b ${p}" data-tm="${k}">${t}</button>`).join(''),w=$h('#tm-btns');if(w._h!==h){w._h=h;w.innerHTML=h}
  if(!soft){$h('#tmr').querySelectorAll('[data-pre],#t-cf,#t-cb').forEach(x=>x.disabled=T.run||T.acc>0)}}
function subjectsV(){const l=subs(),id=location.hash.slice(10),s=l.find(x=>x.id===id)||l[0];if(!s)return '<p>ما فيه مواد.</p>';const p=prog(s.id),n=left(s.date),d=done(),notes=D('notes').n||{};
  return `<nav class="tabs sbt" aria-label="المواد">${l.map(x=>`<a href="#subjects-${esc(x.id)}" style="${cv(x.color)}" ${x.id===s.id?'aria-current="page"':''}>${esc(x.code)}</a>`).join('')}</nav>
  <section class="card hue sh" style="${cv(s.color)}"><div><h1>${esc(s.name||s.code)}</h1><p><span dir="ltr">${esc(s.code)}</span> · الاختبار ${fmt(s.date)} · ${lbl(n)}</p>${s.links?.length?`<div class="row">${s.links.map(([t,u],i)=>`<a class="b ${i?'g':'p'}" href="${esc(u)}" ${u[0]==='#'?'':'target="_blank" rel="noopener"'}>${esc(t)}</a>`).join('')}</div>`:''}</div><b class="pc">${p.p}%</b><div class="meter" style="grid-column:1/-1"><i style="width:${p.p}%"></i></div></section>
  <section class="chs2">${cards(s.id).map(c=>{const n2=c.tasks.filter(t=>d[t.id]).length,key=s.id+':'+c.id;return `<article class="card chc ${c.tasks.length&&n2===c.tasks.length?'fin':''}" style="${cv(s.color)}"><div class="row sp sm"><span>${esc(c.sub||'')}</span>${c.tasks.length&&n2===c.tasks.length?'<span class="hmk ok">✓ خلصته</span>':`<span>${n2} من ${c.tasks.length} · ${c.tasks.length?Math.round(n2/c.tasks.length*100):0}%</span>`}</div><h3>${esc(c.t)}</h3><div class="meter"><i style="width:${c.tasks.length?n2/c.tasks.length*100:0}%"></i></div>
   <div class="tks">${c.tasks.map(t=>`<label class="tk"><input type="checkbox" data-tk="${esc(t.id)}" ${d[t.id]?'checked':''}><span>${esc(t.t)}</span><small dir="ltr">${esc(t.tag)}</small>${c.mine?`<button class="x" data-del="${esc(t.id)}" aria-label="احذف المهمة">×</button>`:''}</label>`).join('')||'<p class="sm mut">ما عندك مهام هنا. أضف أول مهمة.</p>'}</div>
   ${c.mine?`<form class="row add" data-add="${esc(s.id)}"><input type="text" maxlength="120" placeholder="مهمة جديدة" aria-label="مهمة جديدة" id="add-${esc(s.id)}"><button class="b p">أضف</button></form>`:`<div class="row">${c.url?`<a class="b p" href="${esc(c.url)}">افتح الصفحة</a>`:''}<button class="b" data-focus="${esc(key)}">ركّز عليه</button></div>`}
   <details><summary class="sm">ملاحظاتي</summary><textarea data-note="${esc(key)}" rows="3" aria-label="ملاحظاتي">${esc(notes[key]||'')}</textarea></details></article>`}).join('')}</section>`}
function focusV(){const L=LOG(),bd=byDay(),t=today(),tot=L.reduce((a,x)=>a+x.min,0),dm=d=>(bd[d]||[]).reduce((a,x)=>a+x.min,0),best=Object.keys(bd).sort((a,b)=>dm(b)-dm(a))[0],l=subs();
  let k=0;const sd=day(t);if(!dm(t))sd.setDate(sd.getDate()-1);for(let d=sd;dm(ymd(d))>0;d.setDate(d.getDate()-1))k++;
  const all=l.reduce((a,s)=>{const p=prog(s.id);return[a[0]+p.n,a[1]+p.t]},[0,0]),ex=new Set(l.map(s=>s.date));
  const ds=[...Object.keys(bd),...l.map(s=>s.date),t,'2026-11-01'].sort(),a=day(ds[0]),b=day(ds.at(-1));a.setDate(a.getDate()-a.getDay());b.setDate(b.getDate()+(6-b.getDay()));
  const cells=[],mon=[];let i=0;for(let d=new Date(a);d<=b;d.setDate(d.getDate()+1),i++){const s=ymd(d),m=dm(s),lv=!m?0:m<30?1:m<60?2:m<120?3:m<180?4:5,c=Math.floor(i/7)+2;if(d.getDate()===1||(i===0&&d.getDate()<22))mon.push(`<span class="hmn" style="grid-column:${c}">${d.toLocaleDateString('ar-SA-u-ca-gregory',{month:'long'})}</span>`);cells.push(`<button class="hc l${lv} ${ex.has(s)?'ex':''} ${s===t?'td':''}" style="grid-column:${c};grid-row:${d.getDay()+2}" data-day="${s}" aria-label="${fmt(s)}: ${mins(m)}"></button>`)}
  const wk=Math.ceil(cells.length/7),sm=l.map(s=>[s,subMin(s.id)]),mx=Math.max(1,...sm.map(x=>x[1]));
  const stats=[['تركيز اليوم',mins(dm(t)),'yellow'],['مجموع التركيز',mins(tot),'blue'],['جلسات مكتملة',L.length,'purple'],['أطول جلسة',mins(Math.max(0,...L.map(x=>x.min))),'green'],['أيام متتالية',k+' '+(k===1?'يوم':'أيام'),'orange'],['أكثر يوم تركيز',best?fmt(best,{day:'numeric',month:'long'}):'—','pink'],['مهام منجزة',`${all[0]} / ${all[1]}`,'yellow']];
  return `<header class="hdr"><div><h1>Focus Activity</h1><p class="mut">الخريطة تحسب دقائق التركيز الفعلية من المؤقت فقط، والتشييك ما يغيّرها.</p></div></header>
  <section class="sts">${stats.map(([a,v,c])=>`<div class="card st" style="${cv(c)}"><b>${v}</b><span class="sm">${a}</span></div>`).join('')}</section>
  <section class="card hmc"><div class="hmw"><div class="hm" style="grid-template-columns:auto repeat(${wk},var(--c))">${['أحد','','ثلاثاء','','خميس','','سبت'].map((x,j)=>`<span class="hdl" style="grid-column:1;grid-row:${j+2}">${x}</span>`).join('')}${mon.join('')}${cells.join('')}</div></div>
  <p class="sm lg">أقل <i class="hc l0"></i><i class="hc l1"></i><i class="hc l2"></i><i class="hc l3"></i><i class="hc l4"></i><i class="hc l5"></i> أكثر · 0، أقل من 30 د، 30 د، ساعة، ساعتين، 3 ساعات وأكثر · <i class="hc ex"></i> يوم اختبار</p><p id="dayinfo" role="status">اضغط على أي مربع تشوف تفاصيل يومه.</p>
  <h2>Focus per Subject</h2><div class="sbars">${sm.map(([s,m])=>`<div class="sbar"><span>${esc(s.code)}</span><div class="meter" style="--bar:${bar(s.color)}"><i style="width:${m/mx*100}%"></i></div><b>${mins(m)}</b></div>`).join('')}</div></section>`}
function admin(){return `<h2>Manage Subjects</h2><p class="sm">أضف مادة أو عدّل موعد اختبار. لو كتبت نفس رمز مادة موجودة يتعدّل موعدها ورابطها. الرابط اختياري ولازم يبدأ بـ https://</p>
  <form id="af"><label>رمز المادة<input id="a-code" required maxlength="20" dir="ltr" placeholder="CS2107"></label><label>اسم المادة بالإنجليزي<input id="a-name" maxlength="60" dir="ltr" placeholder="Data Structures"></label><label>موعد الاختبار<input id="a-date" type="date" required></label><label>رابط (اختياري)<input id="a-url" type="url" dir="ltr" placeholder="https://"></label><label>ملاحظة قصيرة<input id="a-note" maxlength="120"></label><button class="b p" type="submit">احفظ</button></form><p class="sm" id="amsg" role="status"></p>
  ${extra.length?`<div class="mine"><h3>تعديلاتك</h3>${extra.map(x=>`<div><span><bdi>${esc(x.code||x.id)}</bdi>${x.hide?' (مخفية)':x.date?' · '+fmt(x.date):''}</span><button class="b g" data-sdel="${esc(x.id)}">احذف التعديل</button></div>`).join('')}</div>`:''}
  <div class="row"><label class="row sm">إخفاء مادة: <select id="a-hide"><option value="">اختر</option>${subs().map(s=>`<option value="${esc(s.id)}">${esc(s.code)}</option>`).join('')}</select></label></div>`}

/* ---------- render ---------- */
let cur='',pend=false;
const typing=()=>{const a=document.activeElement;return a&&H.contains(a)&&(a.tagName==='TEXTAREA'||a.type==='text'||a.type==='number'||a.tagName==='SELECT')};
function draw(force){if(H.hidden)return;if(!force&&typing()){pend=true;return}pend=false;const v=view(),y=scrollY,same=cur===v+location.hash;cur=v+location.hash;
  $h('#hv').innerHTML=nav(v)+(v==='subjects'?subjectsV():v==='focus'?focusV():todayV());if(same)scrollTo(0,y);paintTimer();const s=$h('#hsv');if(s)s.textContent=Save.text()}
H.addEventListener('focusout',()=>setTimeout(()=>{if(pend&&!typing())draw()},50));
function route(){setTimeout(paintMini,0);const on=!['#cs2103','#cs2103bank','#eng213','#linsum','#review','#cs2107','#engmid','#cs2107imp','#cs2107wk','#cs2105qb','#cs2105l','#cs2104','#cs2104qb','#cs2106','#cs2106qb'].some(p=>location.hash===p||location.hash.startsWith(p+'-'));H.hidden=!on;if(on){const nv=view()+location.hash;if(cur.split('#')[0]!==nv.split('#')[0])scrollTo(0,0);cur='';draw(true)}}
addEventListener('hashchange',route);

/* ---------- events ---------- */
const put=(k,v)=>{if(!Save.ready)return toast('لحظة، نحمّل تقدّمك.');Save.put(k,v)};
H.addEventListener('click',e=>{const t=e.target;let b;
  if(b=t.closest('[data-tm]')){const k=b.dataset.tm;if(k==='go'){const fresh=!T.acc&&!T.run;if(fresh)T.dur=durOf(T.mode);T.run=true;T.res=Date.now();if(fresh&&T.mode==='focus'){const u=startUrl();if(u&&u[0]==='#'){saveT();location.hash=u.slice(1);toast('المؤقت شغّال. ترجع له من الزر اللي تحت.');return}}}else if(k==='pause'){T.acc=elapsed();T.run=false}else if(k==='stop')return endFocus(false);else if(k==='skip'){T.mode='focus';T.run=false;T.acc=0;T.dur=durOf('focus')}saveT();paintTimer();return}
  if(b=t.closest('[data-pre]')){T.pre=b.dataset.pre;T.mode='focus';T.acc=0;T.run=false;T.dur=durOf('focus');saveT();$h('#tmr').innerHTML=timerH();paintTimer();return}
  if(b=t.closest('[data-snd]')){snd=!snd;st('fs:sound',snd);b.setAttribute('aria-pressed',snd);b.textContent=snd?'الصوت: شغّال':'الصوت: مقفل';if(snd)chime();return}
  if(b=t.closest('[data-focus]')){const[sid,cid]=b.dataset.focus.split(':'),c=cards(sid).find(x=>x.id===cid),nx=c?.tasks.find(x=>!done()[x.id]);T.sub=sid;T.task=nx?.id||'';saveT();location.hash='home';return}
  if(b=t.closest('[data-del]')){put('custom',{list:custom().filter(x=>x.id!==b.dataset.del)});return}
  if(b=t.closest('[data-day]')){const d=b.dataset.day,L=byDay()[d]||[],m=L.reduce((a,x)=>a+x.min,0),per={};for(const x of L)per[x.sub]=(per[x.sub]||0)+x.min;const nm=id=>subs().find(s=>s.id===id)?.code||'بدون مادة';
    $h('#dayinfo').textContent=`${fmt(d)}: ${m?`${mins(m)} في ${L.length} ${L.length===1?'جلسة':'جلسات'}${Object.keys(per).length?' · '+Object.entries(per).map(([k,v])=>`${nm(k)} ${mins(v)}`).join('، '):''}`:'ما فيه تركيز.'}${subs().some(s=>s.date===d)?' · يوم اختبار '+subs().filter(s=>s.date===d).map(s=>s.code).join(' و '):''}`;return}
  if(b=t.closest('[data-fl]')){const s=(subs().filter(x=>left(x.date)>=0).length?subs().filter(x=>left(x.date)>=0):subs())[+b.dataset.fl];if(!s)return;const g=stage(s.id),v=subMin(s.id)+20*prog(s.id).n,nx=[1,20,60,150,300][g];
    $h('#flinfo').textContent=`${s.code}: ${['بذرة','نبتة صغيرة','نبتة','برعم','وردة','وردة مزهرة'][g]} · ${mins(subMin(s.id))} تركيز و ${prog(s.id).n} مهام منجزة${nx?` · باقي لها ${nx-v} نقطة عشان تكبر (كل دقيقة تركيز نقطة، وكل مهمة 20 نقطة)`:' · وصلت لأكبر شكل!'}`;return}
  if(b=t.closest('[data-sdel]')){db?.collection('subjects').doc(b.dataset.sdel).delete().catch(()=>msg('ما انحذف. جرّب مرة ثانية.'))}});
H.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-fl]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
H.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.tk){const d={...done()};if(t.checked)d[t.dataset.tk]=Date.now();else delete d[t.dataset.tk];put('tasks',{done:d});if(t.checked)toast('أحسنت! مهمة خلصت، ووردة المادة كبرت شوي.');return}
  if(t.id==='t-sub'){T.sub=t.value;T.task='';saveT();const f=$h('#tmr');f.innerHTML=timerH();paintTimer();return}
  if(t.id==='t-task'){T.task=t.value;saveT();return}
  if(t.id==='t-cf'||t.id==='t-cb'){const v=Math.max(1,Math.min(t.id==='t-cf'?240:60,+t.value||1));T[t.id.slice(2)]=v;T.dur=durOf('focus');saveT();paintTimer();return}
  if(t.id==='a-hide'&&t.value){sput(t.value,{hide:true});msg('انخفت المادة.')}});
let nt={};H.addEventListener('input',e=>{const t=e.target;if(t.dataset.note){const k=t.dataset.note;clearTimeout(nt[k]);nt[k]=setTimeout(()=>{const n={...(D('notes').n||{})};if(t.value.trim())n[k]=t.value.slice(0,3000);else delete n[k];put('notes',{n})},700)}});
H.addEventListener('submit',e=>{const f=e.target;e.preventDefault();
  if(f.dataset.add){const i=f.querySelector('input'),v=i.value.trim();if(!v)return;put('custom',{list:[...custom(),{id:'m'+Date.now().toString(36),sub:f.dataset.add,t:v}]});i.value='';setTimeout(()=>document.getElementById(i.id)?.focus(),80);return}
  if(f.id==='af'){const g=k=>document.getElementById('a-'+k).value.trim(),code=g('code'),id=code.toLowerCase().replace(/[^a-z0-9]/g,'');if(!id)return msg('اكتب رمز المادة بالإنجليزي.');if(g('url')&&!safe(g('url')))return msg('الرابط لازم يبدأ بـ https://');
    const b=SUBS.find(s=>s.id===id);sput(id,{code,name:g('name')||b?.name||'',date:g('date'),url:g('url'),note:g('note')||b?.note||'',color:b?.color||'yellow'});f.reset();msg(`انحفظت ${code}.`)}});
const msg=t=>{const m=document.getElementById('amsg');if(m)m.textContent=t};
async function sput(id,v){if(!db)return msg('الحفظ ما يشتغل هنا.');try{await db.collection('subjects').doc(id).set(v)}catch(e){msg('ما انحفظ. جرّب مرة ثانية.')}}

/* ---------- progress inside lesson and bank pages ---------- */
const cardP=(sid,cid)=>{const c=cards(sid).find(x=>x.id===cid);if(!c)return null;const d=done(),n=c.tasks.filter(t=>d[t.id]).length;return{c,n,t:c.tasks.length,p:c.tasks.length?Math.round(n/c.tasks.length*100):0}};
function progBox(sid,cid){const r=cardP(sid,cid);if(!r)return '';const{c,n,t,p}=r,d=done(),fin=t&&n===t;
  return `<section class="card hp ${fin?'fin':''}"><div class="row sp"><h2>Your Progress</h2><b class="hpc">${p}%</b></div><div class="meter"><i style="width:${p}%"></i></div>
  ${fin?'<p class="hpd">✓ خلصت هذا الدرس، كفو عليك!</p>':`<p class="sm">أنجزت ${n} من ${t}. شيّك على اللي خلصته:</p>`}
  <div class="tks">${c.tasks.map(x=>`<label class="tk"><input type="checkbox" data-htk="${esc(x.id)}" ${d[x.id]?'checked':''}><span>${esc(x.t)}</span><small dir="ltr">${esc(x.tag)}</small></label>`).join('')}</div>
  <p class="sm mut">الكويز وأسئلة البنك يتشيّكون لحالهم لما تجاوب كل أسئلتها.</p></section>`}
function markH(sid,cid,short){const r=cardP(sid,cid);if(!r)return '';const fin=r.t&&r.n===r.t;return short?(fin?'<span class="hmk ok" aria-label="خلصته">✓</span>':''):`<span class="hmk ${fin?'ok':''}">${fin?'✓ خلصته':r.p+'%'}</span>`}
function fillP(){document.querySelectorAll('[data-hprog],[data-hmark]').forEach(el=>{const[k,v]=el.dataset.hprog?['p',el.dataset.hprog]:['m',el.dataset.hmark],[sid,cid]=v.split(':'),h=k==='p'?progBox(sid,cid):markH(sid,cid,el.dataset.short);if(el._h!==h){el._h=h;el.innerHTML=h}})}
window.HubTasks={set(id,on=true){if(!Save.ready)return;const d=done();if(!!d[id]===on)return;const n={...d};if(on)n[id]=Date.now();else delete n[id];Save.put('tasks',{done:n});if(on)toast('أحسنت! مهمة خلصت، ووردة المادة كبرت.')},fill:fillP};
new MutationObserver(()=>fillP()).observe(document.body,{childList:true,subtree:true});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset?.htk&&!H.contains(t))HubTasks.set(t.dataset.htk,t.checked)});

/* ---------- start ---------- */
route();Save.start('hub',()=>{draw();fillP()});
(async()=>{try{db=await window.claude?.use?.('db');const u=db&&await window.claude.use('user');owner=!!(await u?.isOwner?.());if(db)db.collection('subjects').onSnapshot(s=>{extra=s.docs.map(d=>({id:d.id,...d.data()}));draw()},()=>{});draw()}catch(e){}})();
}
