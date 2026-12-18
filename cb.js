{
const ROOT=document.getElementById('A-cb'),P='#cs2103bank',PP=P+'-',act=()=>location.hash===P||location.hash.startsWith(PP),sub=()=>location.hash===P?'':location.hash.slice(PP.length),SHELL=`<nav class="tabs" id="nav" aria-label="الأقسام"></nav><main id="v" style="display:grid;gap:18px"></main><p class="sm mut" id="sv"></p>`,Save=mkSave(),RESET=()=>{built='';lastE=''};
const LESSONS='https://claude.ai/artifact/M6USQ5nf6aPpYq5hBygMqV';
const COL={blue:['#dcecfb','#17508f','#3f8fd6'],purple:['#ebe3fb','#51319c','#8a63d8'],pink:['#fddfe9','#9c1c4c','#e0588a'],orange:['#fde5d0','#8f410a','#e8853a'],green:['#d9f1e3','#1b6243','#3fa877'],yellow:['#fdf0c4','#7a5300','#dba51c'],teal:['#d4f0ee','#0f5a5e','#35a3a3']};
const cv=c=>{const[a,b,d]=COL[c];return `--bg:${a};--fg:${b};--bar:${d}`},L='ABCD';
const SRC={R1:'Revision 1',R2:'Revision 2',R3:'Revision 3'};
const Q=BQ.map(q=>{const ids=q[0].split('، '),[r,s]=ids[0].split('-');return{id:ids[0],r,s:+s,ch:q[1],q:q[2],o:q[3],a:q[4],w:q[5],note:q[6]||'',rep:ids.length,src:SRC[r]+'، سلايد '+ids.map(x=>x.split('-')[1]).join(' و ')}}).sort((a,b)=>a.ch-b.ch||a.r.localeCompare(b.r)||a.s-b.s);
Q.forEach((q,i)=>{q.n=i+1;q.txt=(q.q+' '+q.o.join(' ')+' '+q.w).toLowerCase()});const by=Object.fromEntries(Q.map(q=>[q.id,q])),odd=q=>q.note.startsWith('<b>');
const D=c=>Save.d['ch'+c]||{},ansOf=q=>D(q.ch).ans?.[q.id],starOf=q=>!!D(q.ch).star?.[q.id];
let S={tab:'all',ch:0,st:'all',src:'',s:'',open:false},ids=[],reveal=false;
const locked=()=>!Save.ready;
/* one question card; answers show in practice, stay hidden while an exam runs */
const HC=new Map();
function card(q,p,show,exam,i){const key=[q.id,p,show,exam,starOf(q),i].join();if(HC.has(key))return HC.get(key);const d=show;const h=`<div class="meta"><span class="n">${exam?i:q.n}</span><span class="src">${exam&&!show?META[q.ch-1][0]:q.src}</span>${q.rep>1?`<span class="rep">تكرر ${q.rep===2?'مرتين':q.rep+' مرات'}</span>`:''}<button class="star" data-star="${q.id}" aria-pressed="${starOf(q)}">${starOf(q)?'محفوظ للمراجعة':'احفظه للمراجعة'}</button></div>
  <div class="qq">${M(q.q)}</div><div class="os">${q.o.map((o,j)=>`<button class="opt ${d?(j===q.a?'ok':j===p?'no':''):j===p?'pick':''}" ${d?'disabled':''} ${!d&&exam?`aria-pressed="${j===p}"`:''} data-q="${q.id}" data-o="${j}"><b>${L[j]}</b><span>${M(o)}</span></button>`).join('')}</div>
  ${d?`<div class="why ${p==null?'good':p===q.a?'good':'bad'}"><b>${p==null?`الجواب ${L[q.a]}:`:p===q.a?'صح.':`غلط، الجواب ${L[q.a]}:`}</b>&rlm; ${M(q.w)}</div>${q.note&&!/^تكرر/.test(q.note)?(odd(q)?`<div class="corr">${M(q.note)}</div>`:`<div class="why">${M(q.note)}</div>`):''}`:''}
  ${d&&p!=null&&!exam?`<div><button class="b g" data-again="${q.id}">جاوبه مرة ثانية</button></div>`:''}`;HC.set(key,h);return h}
const stat=l=>{let n=0,g=0;for(const q of l){const a=ansOf(q);if(a!=null){n++;if(a===q.a)g++}}return{n,g,t:l.length}};
const match=q=>{const a=ansOf(q);return(!S.ch||q.ch===S.ch)&&(!S.src||q.r===S.src)&&(S.st==='all'||S.st==='new'&&a==null||S.st==='bad'&&a!=null&&a!==q.a||S.st==='star'&&starOf(q)||S.st==='rep'&&q.rep>1||S.st==='odd'&&odd(q))&&(!S.s||S.s.toLowerCase().split(/\s+/).every(w=>q.txt.includes(w)))};
const apply=()=>{ids=Q.filter(match).map(q=>q.id)};
/* tabs */
const TABS=[['all','Questions','pink'],['solve','Exercise Sets','green'],['exam','Mock Exam','purple']];
function nav(){$('#nav').innerHTML=HUB+TABS.map(([h,t,c])=>`<a href="${PP}${h}" style="${cv(c)}" ${h===S.tab?'aria-current="page"':''}>${t}</a>`).join('')+(LESSONS?`<a href="#cs2103" style="${cv('yellow')}">Lessons</a>`:'')}
function practice(){return `<section class="card hue top" style="--bg:#fdf0c6;--fg:#a01f3c"><div><h1>CS2103 Question Bank</h1><p style="max-width:62ch">148 سؤال من ملفات الـ Revision الثلاثة، مرتبة من أول شابتر لآخر شابتر. المكرر مجموع في سؤال واحد، فصار عددها ${Q.length}. اضغط خيارك ويطلع لك التصحيح والسبب.</p></div><div class="nums" id="tot"></div></section>
  <section class="chs" id="chs" aria-label="الشباتر"></section>
  <section class="card fl"><input type="search" id="fs" placeholder="ابحث، مثل inverse أو rank" aria-label="ابحث في الأسئلة" value="${esc(S.s)}"><select id="fst" aria-label="حالة السؤال">${[['all','كل الأسئلة'],['new','ما جاوبتها'],['bad','جاوبتها غلط'],['star','المحفوظة للمراجعة'],['rep','المتكررة'],['odd','فيها ملاحظة على السلايد']].map(([k,t])=>`<option value="${k}" ${S.st===k?'selected':''}>${t}</option>`).join('')}</select><select id="fsr" aria-label="المصدر"><option value="">كل الملفات</option>${Object.entries(SRC).map(([k,t])=>`<option value="${k}" ${S.src===k?'selected':''}>${t}</option>`).join('')}</select><button class="b" data-rev="1" aria-pressed="${reveal}">${reveal?'اخفِ الأجوبة':'اعرض كل الأجوبة'}</button></section>
  <p id="cnt" role="status" class="mut"></p><section class="qs" id="qs"></section>`}
function paintP(){const a=stat(Q);$('#tot').innerHTML=`<div><b>${a.n}</b> من ${a.t} جاوبت عليها، والصحيح <b>${a.g}</b></div><div class="meter" role="progressbar" aria-label="التقدم" aria-valuemin="0" aria-valuemax="${a.t}" aria-valuenow="${a.n}"><i style="width:${a.n/a.t*100}%;--bar:#a01f3c"></i></div>`;
  const ch=[[0,'All Chapters','pink',Q],...META.map((m,i)=>[i+1,(i+1)+'. '+m[0],m[2],Q.filter(q=>q.ch===i+1)])];
  const f=document.activeElement?.dataset?.ch;$('#chs').innerHTML=ch.map(([k,t,c,l])=>{const s=stat(l);return `<button class="ch" style="${cv(c)}" data-ch="${k}" aria-pressed="${S.ch===k}"><strong>${t}</strong><span>${s.n} من ${s.t}${s.n?`، الصحيح ${s.g}`:''}</span></button>`}).join('');if(f!=null)$(`[data-ch="${f}"]`)?.focus({preventScroll:true});
  $('#cnt').textContent=ids.length?`عدد الأسئلة اللي تشوفها: ${ids.length}`:'';const box=$('#qs');
  if(!ids.length){box.innerHTML=`<div class="card">${S.st==='bad'?'ما عندك أسئلة غلط هنا.':S.st==='star'?'ما حفظت أسئلة هنا. اضغط "احفظه للمراجعة" على أي سؤال.':S.st==='new'?'جاوبت كل الأسئلة هنا.':'ما فيه سؤال يطابق بحثك. جرّب كلمة ثانية أو شابتر ثاني.'}</div>`;box._k='';return}
  const k=ids.join();if(box._k!==k){box._k=k;box.innerHTML=ids.map(id=>`<article class="card qc" id="q-${id}" style="${cv(META[by[id].ch-1][2])}"></article>`).join('')}
  ids.forEach((id,i)=>{const q=by[id],e=box.children[i],p=ansOf(q),h=card(q,p,reveal||p!=null,false,0);if(e._h!==h){e._h=h;e.innerHTML=h}})}
function solveT(){return `<section class="card hue" style="${cv('green')}"><h1>Exercise Sets</h1><p>كل الـ Exercise Sets اللي في السلايدات. حل التمرين على ورقة، وبعدها افتح الحل وقارن.</p></section>${EX.map((e,i)=>e?`<section class="card exs" style="${cv(META[i][2])}" id="ex${i+1}"><h2 style="color:var(--fg)">${i+1}. ${META[i][0]}</h2>${e.map((x,j)=>x.length<2?`<h3>${x[0]}</h3>`:`<div class="exi"><details><summary><div>${M(x[0])}</div></summary><div>${typeof x[1]==='string'?`<div class="ans">${M(x[1])}</div>`:player(x[1].m,solve(x[1].m,!x[1].g,x[1].b).ops,x[1].b,x[1].e)}</div></details><button class="star" data-ex="${i+1}-${j}"></button></div>`).join('')}</section>`:'').join('')}`}
const paintS=()=>{const d=Save.d.solve?.done||{};document.querySelectorAll('[data-ex]').forEach(b=>{const on=!!d[b.dataset.ex];b.setAttribute('aria-pressed',on);b.textContent=on?'حليته':'علّمه محلول'})};
/* mock exam */
let nEx=20;const E=()=>Save.d.exam||{},mins=t=>Math.max(1,Math.round(t/60000));
function pick(n){const pool=Q.filter(q=>!odd(q)),sh=a=>{a=a.slice();for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},out=[];
  for(let c=1;c<10;c++)out.push(...sh(pool.filter(q=>q.ch===c)).slice(0,n>=20?1:0));const rest=sh(pool.filter(q=>!out.includes(q)));while(out.length<n)out.push(rest.pop());return out.sort((a,b)=>a.n-b.n).map(q=>q.id)}
function examH(){const e=E(),c=e.cur;if(!c)return `<section class="card hue" style="${cv('purple')}"><h1>Mock Exam</h1><p style="max-width:62ch">أسئلة عشوائية من كل الشباتر، والتصحيح يطلع لك في الآخر. أسئلتك الغلط تلقاها بعدين في قسم الأسئلة تحت "جاوبتها غلط".</p></section><section class="card" style="display:grid;gap:16px"><h2>How Many Questions?</h2><div class="row">${[10,20,40].map(n=>`<button class="b g" data-n="${n}" aria-pressed="${n===nEx}">${n===10?'10 أسئلة':n+' سؤال'}</button>`).join('')}</div><div><button class="b p" data-start="1">ابدأ الاختبار</button></div></section>
  ${e.hist?.length?`<section class="card res"><h2>Past Exams</h2>${e.hist.slice(-8).reverse().map(h=>`<div><span>${new Date(h.at).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long'})}، ${mins(h.ms)} د</span><b>${h.g} من ${h.n}</b></div>`).join('')}</section>`:''}`;
  const l=c.ids.map(i=>by[i]).filter(Boolean),a=c.a||{},n=Object.keys(a).length,g=l.filter(q=>a[q.id]===q.a).length;
  if(c.end){const pc=Math.round(g/l.length*100),w=[...new Set(l.filter(q=>a[q.id]!==q.a).map(q=>q.ch))];return `<section class="card hue" style="${cv('purple')}"><h1>Your Result</h1><div class="bigs">${g} من ${l.length}</div><p>${pc}%، الوقت بالدقايق: ${mins(c.end-c.at)}. ${w.length?`راجع هالشباتر: ${w.map(x=>META[x-1][0]).join('، ')}.`:'ما غلطت في ولا سؤال.'}</p><div class="row" style="margin-top:10px"><button class="b p" data-new="1">اختبار جديد</button></div></section><section class="qs">${[...l].sort((x,y)=>(a[x.id]===x.a)-(a[y.id]===y.a)).map((q)=>`<article class="card qc" style="${cv(META[q.ch-1][2])}">${card(q,a[q.id],true,true,l.indexOf(q)+1)}</article>`).join('')}</section>`}
  return `<section class="card hue row sp" style="${cv('purple')};position:sticky;top:70px;z-index:4;padding:12px 20px"><b role="status">جاوبت ${n} من ${l.length}</b><button class="b p" data-end="1">${n<l.length?'سلّم الحين':'سلّم الاختبار'}</button></section>${ask?`<section class="card row sp" style="background:#fde3d0"><b>باقي ${l.length-n} بدون جواب، وبتنحسب غلط.</b><span class="row"><button class="b p" data-end="2">سلّم على كل حال</button><button class="b g" data-end="0">كمّل الاختبار</button></span></section>`:''}<section class="qs">${l.map((q,i)=>`<article class="card qc" style="${cv(META[q.ch-1][2])}">${card(q,a[q.id],false,true,i+1)}</article>`).join('')}</section>`}
let ask=false,lastE='';
function paintE(){const h=examH();if(h===lastE)return;lastE=h;const f=document.activeElement?.dataset,s=f?.o!=null?`[data-q="${f.q}"][data-o="${f.o}"]`:null;$('#v').innerHTML=h;if(s)$(s)?.focus({preventScroll:true})}
function putAns(list){const g={};for(const[id,v]of list){const c=by[id].ch;(g[c]??={})[id]=v}for(const c in g){const a={...D(c).ans,...g[c]};Save.put('ch'+c,{...D(c),ans:a});if(Q.filter(q=>q.ch==c).every(q=>q.id in a))window.HubTasks?.set('cs2103:ch'+c+':b')}}
function finish(){const c=E().cur,a=c.a||{},l=c.ids.filter(i=>by[i]),g=l.filter(i=>a[i]===by[i].a).length,end=Date.now();ask=false;Save.put('exam',{...E(),cur:{...c,end},hist:[...(E().hist||[]),{at:end,n:l.length,g,ms:end-c.at}].slice(-30)});putAns(Object.entries(a));window.HubTasks?.set('cs2103:final:m');scrollTo(0,0)}
/* routing and events */
let built='';
function paint(){if(!act()||!ROOT.firstChild)return;$('#sv').textContent=Save.text();if(S.tab==='all')paintP();else if(S.tab==='solve')paintS();else paintE()}
function show(){if(!act()){if(ROOT.firstChild){ROOT.innerHTML='';RESET()}return}if(!ROOT.firstChild){ROOT.innerHTML=SHELL;RESET()}const h=sub(),m=h.match(/^ch([1-9])$/);S.tab=h==='solve'||h==='exam'?h:'all';if(m)S.ch=+m[1];else if(h==='all'&&built&&built!=='all')S.ch=S.ch;
  if(built!==S.tab){built=S.tab;lastE='';if(S.tab!=='exam')$('#v').innerHTML=S.tab==='all'?practice():solveT();scrollTo(0,0)}if(S.tab==='all')apply();nav();document.title=(S.tab==='solve'?'Exercise Sets · ':S.tab==='exam'?'Mock Exam · ':'')+'CS2103 Question Bank';paint()}
document.addEventListener('click',e=>{if(!act())return;const t=e.target;let b;
  if(b=t.closest('[data-o]')){if(b.disabled||locked())return;const id=b.dataset.q,o=+b.dataset.o;if(S.tab==='exam'){const c=E().cur;Save.put('exam',{...E(),cur:{...c,a:{...c.a,[id]:o}}})}else{putAns([[id,o]]);$('#q-'+id+' .why')?.scrollIntoView({block:'nearest'})}return}
  if(b=t.closest('[data-star]')){if(locked())return;const q=by[b.dataset.star],d=D(q.ch),s={...d.star};if(s[q.id])delete s[q.id];else s[q.id]=1;Save.put('ch'+q.ch,{...d,star:s});$(`[data-star="${q.id}"]`)?.focus({preventScroll:true});return}
  if(b=t.closest('[data-again]')){const q=by[b.dataset.again],d=D(q.ch),a={...d.ans};delete a[q.id];if(reveal){reveal=false;const r=$('[data-rev]');r.setAttribute('aria-pressed',false);r.textContent='اعرض كل الأجوبة'}Save.put('ch'+q.ch,{...d,ans:a});$(`#q-${q.id} .opt`)?.focus({preventScroll:true});return}
  if(b=t.closest('[data-ch]')){S.ch=+b.dataset.ch;apply();history.replaceState(null,'',PP+(S.ch?'ch'+S.ch:'all'));paint();return}
  if(b=t.closest('[data-rev]')){reveal=!reveal;b.setAttribute('aria-pressed',reveal);b.textContent=reveal?'اخفِ الأجوبة':'اعرض كل الأجوبة';paint();return}
  if(b=t.closest('[data-ex]')){if(locked())return;const d={...(Save.d.solve?.done||{})},k=b.dataset.ex;if(d[k])delete d[k];else d[k]=1;Save.put('solve',{done:d});return}
  if(b=t.closest('[data-n]')){nEx=+b.dataset.n;paint();return}
  if(t.closest('[data-start]')){if(locked())return;Save.put('exam',{...E(),cur:{ids:pick(nEx),a:{},at:Date.now()}});scrollTo(0,0);return}
  if(b=t.closest('[data-end]')){const c=E().cur,k=b.dataset.end;if(k==='0')ask=false;else if(k==='2'||Object.keys(c.a||{}).length>=c.ids.length)return finish();else ask=true;paint();if(ask)$('[data-end="2"]')?.focus();return}
  if(t.closest('[data-new]')){const{cur,...r}=E();Save.put('exam',r);scrollTo(0,0)}});
let tm;document.addEventListener('input',e=>{if(!act())return;if(e.target.id==='fs'){clearTimeout(tm);tm=setTimeout(()=>{S.s=e.target.value.trim();apply();paint()},180)}});
document.addEventListener('change',e=>{if(!act())return;if(e.target.id==='fst')S.st=e.target.value;else if(e.target.id==='fsr')S.src=e.target.value;else return;apply();paint()});
addEventListener('hashchange',show);
/* the saved answers arrive after the first paint, so the open filter is applied again once */
let first=true;show();Save.start('bank',()=>{if(first&&Save.ready){first=false;apply()}paint()});
}
