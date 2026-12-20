{
const ROOT=document.getElementById('A-fr');
const COL={blue:['#dcecfb','#17508f'],purple:['#ebe3fb','#51319c'],pink:['#fddfe9','#9c1c4c'],orange:['#fde5d0','#8f410a'],green:['#d9f1e3','#1b6243']},cv=c=>`--bg:${COL[c][0]};--fg:${COL[c][1]}`;
const PAGES={'#cs2107':['cs2107.html','Final Review'],'#cs2107-quiz':['cs2107-quiz.html','All Questions'],'#cs2107-bank':['cs2107-practice.html','Question Bank'],'#engmid':['eng-mid.html','Question Bank (Mid Term)']};
const TABS={cs:[['#cs2107','Final Review','green'],['#cs2107-quiz','All Questions','pink']],eng:[['#eng213','Multiple Choice','pink'],['#eng213-partb','Part B: Written','orange'],['#eng213-rules','Rules Summary','blue'],['#eng213-exam','Mock Exam','purple'],['#engmid','Question Bank (Mid Term)','green']]};
const keyOf=file=>Object.keys(PAGES).find(k=>PAGES[k][0]===file);
let shown='';
function hook(f){try{
 const w=f.contentWindow,d=f.contentDocument,file=w.location.pathname.split('/').pop(),k=keyOf(file);
 if(k&&k!==location.hash){location.hash=k;return}
 d.documentElement.style.colorScheme='light';d.documentElement.dataset.theme='light';
 d.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const u=a.getAttribute('href');if(!u||u[0]==='#')return;const k2=keyOf(u.split(/[?#]/)[0]);if(k2){e.preventDefault();location.hash=k2}});
}catch(e){}}
function show(){
 const h=PAGES[location.hash]?location.hash:'';
 if(!h){if(ROOT.firstChild){ROOT.innerHTML='';shown=''}return}
 if(h===shown)return;shown=h;
 const [src,t]=PAGES[h],tabs=h==='#engmid'?TABS.eng:TABS.cs;
 ROOT.innerHTML=`<nav class="tabs" aria-label="الأقسام">${HUB}${tabs.map(([u,n,c])=>`<a href="${u}" style="${cv(c)}" ${u===h?'aria-current="page"':''}>${n}</a>`).join('')}</nav><iframe class="frp" title="${t}" src="${src}?v=16"></iframe>`;
 const f=ROOT.querySelector('iframe');f.addEventListener('load',()=>hook(f));
 ROOT.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'center'});
 document.title=t+' · Finals Study Hub';scrollTo(0,0);
}
addEventListener('hashchange',show);show();
}
