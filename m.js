/* Shared helpers: text with $math$, fractions, row operations, saving. */
const R=String.raw,$=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* [[1 2|3;4 5|6]] is a matrix with a bar, ||1 2;3 4|| a determinant, 3/4 inside one a small fraction */
const cell=c=>c.replace(/(^|[^\w}])(\d+)\/(\d+)/g,'$1\\tfrac{$2}{$3}').replace(/^-\\tfrac/,'-\\tfrac');
function grid(s,l,r){const rows=s.trim().split(';').map(x=>x.trim()),bar=rows[0].includes('|')?rows[0].split('|')[0].trim().split(/\s+/).length:0,cs=rows.map(x=>x.replace('|',' ').trim().split(/\s+/));
  const n=cs[0].length,al=bar?'r'.repeat(bar)+'|'+'r'.repeat(n-bar):'r'.repeat(n);return `\\left${l}\\begin{array}{${al}}${cs.map(x=>x.map(cell).join('&')).join('\\\\'+(s.includes('/')?'[3pt]':''))}\\end{array}\\right${r}`}
const tex=s=>s.replace(/\[\[(.+?)\]\]/gs,(_,x)=>grid(x,'[',']')).replace(/\|\|\|(.+?)\|\|\|/gs,(_,x)=>grid(x,'|','|'));
const K=(s,d)=>{try{return katex.renderToString(tex(s),{displayMode:!!d,throwOnError:false,strict:false})}catch(e){return '<code dir="ltr">'+esc(s)+'</code>'}};
const M=s=>String(s??'').split(/(\$\$[^]+?\$\$|\$[^$]+?\$)/).map(p=>p.startsWith('$$')?`<div class="mx">${K(p.slice(2,-2),1)}</div>`:p.startsWith('$')&&p.length>1?(p.length<28&&!p.includes('[[')?`<span class="nw">${parts(p.slice(1,-1))}</span>`:parts(p.slice(1,-1))):p).join('');
/* several equations in one formula stay whole on a phone: split on ",\\;" outside brackets */
function parts(s){if(!s.includes('=')||!/,\\(;|quad)/.test(s))return K(s);const o=[];let d=0,k=0;for(let i=0;i<s.length;i++){const c=s[i];if('([{'.includes(c))d++;else if(')]}'.includes(c))d--;else if(c===','&&!d){const m=s.slice(i).match(/^,(\\;|\\quad)+/);if(m){o.push(s.slice(k,i));i+=m[0].length-1;k=i+1}}}o.push(s.slice(k));return o.length<2?K(s):'<bdi dir="ltr">'+o.map((x,i)=>`<span class="nb ${i<o.length-1?'g':''}">${K(x+(i<o.length-1?',':''))}</span>`).join('')+'</bdi>'}
/* fractions */
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),F=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return{n:n/g,d:d/g}};
const pf=s=>{s=String(s).trim();const m=s.match(/^([+-]?\d+)\/(\d+)$/);if(m&&+m[2])return F(+m[1],+m[2]);if(/^[+-]?\d+$/.test(s))return F(+s);if(/^[+-]?\d*\.\d+$/.test(s)){const k=10**s.split('.')[1].length;return F(Math.round(+s*k),k)}return null};
const add=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),mul=(a,b)=>F(a.n*b.n,a.d*b.d),neg=a=>F(-a.n,a.d),inv=a=>F(a.d,a.n),fs=a=>a.d===1?''+a.n:a.n+'/'+a.d;
const coef=a=>fs(a)==='1'?'':fs(a)==='-1'?'-':a.d===1?fs(a):(a.n<0?'-':'')+`\\tfrac{${Math.abs(a.n)}}{${a.d}}`;
/* one row operation, in the lecturer's notation: "R1<>R2", "1/2R1", "-7R1+R2" */
function doOp(m,o){m=m.map(r=>r.slice());o=o.replace(/\s/g,'');let k;const c=s=>s===''||s==='+'?F(1):s==='-'?F(-1):pf(s);
  if(k=o.match(/^R(\d)<>R(\d)$/)){const a=k[1]-1,b=k[2]-1;[m[a],m[b]]=[m[b],m[a]];return[m,[a,b],`R_${a+1}\\leftrightarrow R_${b+1}`]}
  if(k=o.match(/^([-+]?[\d/]*)R(\d)\+R(\d)$/)){const q=c(k[1]),i=k[2]-1,j=k[3]-1;m[j]=m[j].map((x,t)=>add(x,mul(q,m[i][t])));return[m,[j],`${coef(q)}R_${i+1}+R_${j+1}`]}
  if(k=o.match(/^([-+]?[\d/]*)R(\d)$/)){const q=c(k[1]),i=k[2]-1;m[i]=m[i].map(x=>mul(q,x));return[m,[i],`${coef(q)}R_${i+1}`]}throw Error('op '+o)}
const num=m=>m.map(r=>r.map(x=>typeof x==='object'?x:pf(x)));
function mat(m,bar,hot=[]){return `<span class="mt" dir="ltr"><table>${m.map((r,i)=>`<tr class="${hot.includes(i)?'hot':''}">${r.map((x,j)=>`<td class="${bar&&j===bar?'br':''}">${x.d===1?(''+x.n).replace('-','−'):`${x.n<0?'−':''}<span class="fr"><i>${Math.abs(x.n)}</i><i>${x.d}</i></span>`}</td>`).join('')}</tr>`).join('')}</table></span>`}
function play(m,ops){let c=num(m);const out=[{m:c,hot:[],op:''}];for(const[o,t]of ops){let hot=[],lb=[];for(const x of o.split(',')){const[n,h,l]=doOp(c,x);c=n;hot.push(...h);lb.push(l)}out.push({m:c,hot,op:lb.join(',\\;'),t})}return out}
/* automatic Gauss (full=false) or Gauss-Jordan (full=true) */
function solve(m,full,cols){let c=num(m);const ops=[],R0=c.length;cols=cols||c[0].length;let r=0;const run=(o,t)=>{for(const x of o.split(','))c=doOp(c,x)[0];ops.push([o,t])};const piv=[];
  for(let j=0;j<cols&&r<R0;j++){let p=-1;for(let i=r;i<R0;i++)if(c[i][j].n){if(p<0)p=i;if(Math.abs(c[i][j].n)===c[i][j].d){p=i;break}}if(p<0)continue;
    if(p!==r)run(`R${r+1}<>R${p+1}`,`نجيب رقم غير الصفر فوق في العمود ${j+1}.`);
    if(fs(c[r][j])!=='1')run(`${fs(inv(c[r][j]))}R${r+1}`,`نخلي العنصر المتقدم في الصف ${r+1} يساوي 1.`);
    const z=[];for(let i=full?0:r+1;i<R0;i++)if(i!==r&&c[i][j].n){const q=fs(neg(c[i][j]));z.push(`${q}R${r+1}+R${i+1}`)}if(z.length)run(z.join(','),`نصفّر باقي العمود ${j+1}${full?' فوق وتحت':' تحته'}.`);piv.push([r,j]);r++}
  return{ops,end:c,piv,rank:r}}
/* row-operation player */
const PL=[];
function player(m,ops,bar,end,all){const i=PL.push({s:play(m,ops),bar,end})-1;return `<div class="pl" data-pl="${i}" data-k="${all?ops.length:0}">${plBody(i,all?ops.length:0)}</div>`}
function plBody(i,k){const{s,bar,end}=PL[i],n=s.length-1;return `<div class="ps">${s.slice(0,k+1).map((x,j)=>`<div class="st">${j?`<div class="op">${K(x.op)}<span>${x.t?M(x.t):''}</span></div>`:'<div class="op"><span>البداية</span></div>'}${mat(x.m,bar,x.hot)}</div>`).join('')}</div>${k<n?`<div class="row"><button class="b p" data-go="1">الخطوة الجاية (${k+1} من ${n})</button><button class="b" data-go="${n}">اعرض كل الخطوات</button></div>`:(end?`<div class="end">${M(end)}</div>`:'')+(n>1?'<div class="row"><button class="b g" data-go="-99">من البداية</button></div>':'')}`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const p=b.closest('.pl'),i=+p.dataset.pl,n=PL[i].s.length-1,k=Math.max(0,Math.min(n,+p.dataset.k+ +b.dataset.go));p.dataset.k=k;p.innerHTML=plBody(i,k);p.querySelector('[data-go]')?.focus({preventScroll:true})});
/* saving: each visitor keeps their own progress, in their Claude account when the page can, else in this browser */
const mkSave=()=>({db:null,d:{},ready:false,q:{},mode:'',fail:0,
  local(){if(this.mode==='local')return;this.mode='local';this.db=null;try{const v=JSON.parse(localStorage.getItem('fs:'+this.col)||'null');if(v&&typeof v==='object')this.d={...v,...this.d}}catch(e){}this.ready=true;this.on()},
  keep(){try{localStorage.setItem('fs:'+this.col,JSON.stringify(this.d))}catch(e){this.fail=1}},
  async start(col,on){this.col=col;this.on=on;const t=setTimeout(()=>{if(!this.ready)this.local()},10000);
    try{const db=await window.claude?.use?.('db'),u=db&&await window.claude.use('user'),id=u&&await u.id?.();if(this.mode==='local')return;
      if(!db||!id){clearTimeout(t);return this.local()}
      this.db=db;this.base='data/users/'+id+'/lists/'+col;
      db.collection(this.base).onSnapshot(s=>{if(this.mode==='local')return;this.d=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));if(!s.metadata.fromCache){this.ready=true;this.mode='db';clearTimeout(t)}on()},()=>{clearTimeout(t);this.local()})}catch(e){clearTimeout(t);this.local()}},
  put(id,v){if(!this.ready)return;this.d={...this.d,[id]:v};if(this.mode==='db'){this.q[id]=(this.q[id]||Promise.resolve()).then(()=>this.db.collection(this.base).doc(id).set(v)).catch(()=>{this.mode='';this.local();this.keep()})}else this.keep();this.on()},
  text(){return this.fail?'تقدّمك ما ينحفظ هنا، بس يبقى لين تقفل الصفحة':this.mode==='db'?'تقدّمك محفوظ في حسابك':this.mode==='local'?'تقدّمك محفوظ في هذا المتصفح':'نحمّل تقدّمك'}});
