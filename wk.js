/* CS2107 Week 6 - 12: every chapter quiz question from Important plus extra questions, with the answers shown. Route #cs2107wk. */
{
const X={
ch6:[
['In data virtualization, what happens to the data when a user queries it?',['It is physically moved to a central repository first','It stays in its original source and is viewed through a virtual layer','It is copied into every consuming application','It is deleted after the query'],1,'في الـ DV البيانات تبقى في مكانها الأصلي، والطبقة الوسطى تعرضها بشكل افتراضي بدون نقل أو نسخ.'],
['A company wants dashboards that always show the latest data from its CRM, ERP and cloud storage without building a new warehouse. What is the best approach?',['Data virtualization','A nightly ETL job into a new data warehouse','Exporting data to Excel by hand','Deleting the old systems'],0,'يبي بيانات real-time من مصادر كثيرة بدون نسخ ولا warehouse جديد، وهذا بالضبط Data virtualization.'],
['Which DV benefit helps a company respond rapidly to changing business needs and supports digital transformation?',['Reduced costs','Increased agility and flexibility','Improved data quality','Data silos'],1,'Increased agility and flexibility = تجاوب سريع مع تغيّر احتياجات العمل + digital transformation.'],
['"Improved data quality" in data virtualization means ensuring data:',['Accuracy, completeness and consistency','Compression and encryption','Deletion and archiving','Replication and backup'],0,'السلايد: ensures data accuracy, completeness, and consistency.'],
['Which tool is a good open-source / lakehouse choice for hands-on practice?',['Denodo','Spotfire (TIBCO)','Dremio','Starburst (Trino)'],2,'Dremio = open-source / lakehouse option for hands-on practice.'],
['In blockchain data structuring, which step comes right after "Add Data to Block"?',['Verify Block','Link to Previous Block','Create Block','Add to Blockchain'],1,'الترتيب: Create Block → Add Data → Link to Previous Block → Secure → Verify → Add to Blockchain.'],
['"Industry experience" and "project success stories" belong to which vendor selection criterion?',['Vendor Support and Services','Vendor Capabilities and Features','Vendor Experience and Expertise','Vendor Pricing'],2,'Experience and Expertise = Industry Experience + Project Success Stories.']
],
ch7:[
['How is data handled in batch processing?',['Data is processed the moment it arrives','Data is stored first and processed later','Data is never stored','Data is processed only by sensors'],1,'Batch: Data stored first, then processed. أما stream فيعالج البيانات أول ما توصل.'],
['A smart watch alerts the hospital immediately when a patient’s heart rate becomes abnormal. Which application is this?',['Smart cities','Healthcare monitoring','E-commerce recommendations','Payroll'],1,'تنبيهات لحظية لعلامات المريض = Healthcare monitoring، وتحسّن سرعة الاستجابة للطوارئ.'],
['Which of the following is NOT one of the key components of data stream processing?',['Data ingestion','Stream processing engine','Data warehouse design','Analytics and visualization'],2,'المكوّنات الأربعة: Ingestion و Processing Engine و Storage و Analytics & Visualization.'],
['Noisy or incomplete sensor readings are which challenge of stream processing?',['Low latency','Data quality','High-speed data','Memory and storage'],1,'Data Quality = التعامل مع بيانات noisy أو incomplete.'],
['Which application reduces traffic congestion by 20–40% using live GPS data?',['Smart cities','Fraud detection','Social media analytics','IoT predictive maintenance'],0,'Smart Cities: optimize traffic flow using live GPS → congestion reduced by 20–40%.'],
['In Figure 7-2, the output of stream processing is usually a:',['Monthly printed report','Live report or dashboard','Backup tape','Paper invoice'],1,'Stream: Continuous Query → update DB / K-V store → Live Report / Dashboard. أما Batch فيطلع Report عادي.'],
['Why is stream processing usually more expensive than batch processing?',['Because it needs constant processing','Because it only works on small data','Because it stores data on paper','Because it cannot use the cloud'],0,'Stream أغلى لأن المعالجة شغّالة دايم (constant processing)، و Batch أرخص للبيانات الكبيرة.']
],
ch8:[
['Viewing a friend’s story on Instagram is which CRUD operation?',['Create','Read','Update','Delete'],1,'المشاهدة = Read.'],
['Netflix storing more than 1,000 petabytes of viewing data is an example of:',['Volume','Velocity','Veracity','Variety'],0,'حجم ضخم من البيانات = Volume.'],
['GDPR compliance, encryption and preventing breaches belong to which big data challenge?',['Storage scalability','Data privacy and security','Skill gaps','Processing speed'],1,'Data Privacy & Security: GDPR و encryption ومنع الاختراقات.'],
['In the school analogy, taking attendance every morning is like:',['OLTP','OLAP','Data mining','A data warehouse'],0,'OLTP = سريع وروتيني زي الحضور. OLAP = حساب درجات الترم.'],
['Which ACID property guarantees that saved data is not lost even after a system crash?',['Atomicity','Consistency','Isolation','Durability'],3,'Durability = اللي انحفظ يبقى حتى لو صار عطل.'],
['Which database is the slide example for mobile app user profiles with offline sync?',['Redis','Cassandra','Couchbase','DynamoDB'],2,'Couchbase = document store لبروفايلات تطبيقات الجوال مع offline sync.'],
['According to the slides, Redis caching reduces database load by about:',['10%','35%','50%','90%'],3,'Redis in-memory caching reduces DB load by 90%.'],
['Which statement about key-value stores is correct?',['They support complex relationships between data','They have limited query flexibility and no relationship support','They are the most complex NoSQL model','They cannot scale horizontally'],1,'من عيوب الـ key-value: limited query flexibility و no relationship support. وهي أبسط نموذج وتتوسّع horizontally.']
],
ch9:[
['Cleaning and preparing data happens in which stage of big data analytics?',['Identifying problem','Pre-processing data','Visualizing data','Designing data requirement'],1,'Pre-processing = تنظيف البيانات وتجهيزها قبل التحليل.'],
['"How many students failed last semester?" is answered by which type of analytics?',['Descriptive','Diagnostic','Predictive','Prescriptive'],0,'وش صار؟ = Descriptive.'],
['"What should we do so that fewer students fail next semester?" is which type of analytics?',['Descriptive','Diagnostic','Predictive','Prescriptive'],3,'كيف نخلّيه يصير؟ = Prescriptive، الأعلى قيمة وصعوبة.'],
['CSV files and e-mails are classified as:',['Structured data','Semi-structured data','Unstructured data','Relational tables'],1,'الشكل: JSON و XML و CSV و TSV و E-mail = Semi-Structured.'],
['A 1 GB (1024 MB) file is stored in HDFS with 128 MB blocks. How many blocks?',['4','6','8','16'],2,'1024 ÷ 128 = 8 blocks.'],
['In the slide example, a job that takes one machine 4 hours takes 4 machines about:',['4 hours','2 hours','1 hour','16 hours'],2,'MapReduce يوزّع الشغل بالتوازي: 4 ÷ 4 = ساعة وحدة.'],
['What happens to the schema when data is dumped into HDFS?',['HDFS validates the schema strictly','There is no schema validation while dumping data','Data must be converted to tables first','Only structured data is accepted'],1,'HDFS: there is no schema validation while dumping data، ويتبع WORM ويقبل أي نوع بيانات.'],
['Hadoop is compatible with which tools, according to its advantages?',['Spark, Hive and HBase','Excel, Word and PowerPoint','Neo4j, Cypher and Neptune','Gmail, Office 365 and EC2'],0,'Compatible: works with tools like Spark, Hive, and HBase.']
],
ch10:[
['In a graph database, "Robert" and "Andrea" are:',['Edges','Nodes','Properties','Tables'],1,'الأشخاص = nodes (entities). والعلاقة بينهم = edge.'],
['In the slide example, who does Robert follow directly?',['Sandra, James and Andrea','Charles and Sarah','Amit, Raj, Yang and Jane','Only Andrea'],0,'Robert → Sandra, James, Andrea (hop 1).'],
['In the slide example, which people are 3 hops away from Robert?',['Sandra and James','Charles, Sarah and Mei','Amit, Raj, Yang and Jane','Harry and Liz'],2,'Robert → Andrea → Charles → Amit, Raj, Yang, Jane.'],
['How do recommendation engines use graph databases?',['By storing prices in one table','By analyzing relationships between users and products','By deleting old users','By compressing images'],1,'Recommendation engines: analyze user behavior and preferences based on relationships between users and products.'],
['A graph database is best classified as a type of:',['NoSQL database','Relational database','Spreadsheet','Data warehouse'],0,'الـ NoSQL يشمل key-value و document و column و graph، و Neo4j من أمثلة الـ NoSQL في الشكل.'],
['In the comparison table, which is a weakness of NoSQL databases?',['Highly scalable','Schema-less design','Weaker consistency (often eventual)','Great for big data'],2,'عيوب NoSQL: consistency أضعف (غالبًا eventual)، واستعلام محدود، ودعم ACID يختلف.'],
['Which is a strength of RELATIONAL databases?',['Strong consistency (ACID)','Flexible schema','Optimized for connections','Native graph traversal'],0,'Relational: strong consistency (ACID) + mature tools + powerful SQL.']
],
ch11:[
['Gmail used by an end user is an example of:',['SaaS','PaaS','IaaS','Private cloud'],0,'برنامج جاهز يستخدمه المستخدم النهائي = SaaS.'],
['A system administrator who rents virtual machines, storage and network is using:',['SaaS','PaaS','IaaS','Utility billing only'],2,'Computation و network و storage للـ system administrator = IaaS.'],
['Microsoft Azure uses which type of computation virtualization?',['Instruction set VM','Byte-code VM','Framework VM','Storage VM'],1,'Azure = Byte-code VM (Microsoft CLR VM).'],
['Which networking features belong to Amazon Web Services?',['Fixed 3-tier topology','Security groups and availability zones','Python handlers','SQL Data Services'],1,'AWS networking: declarative IP topology، security groups، availability zones.'],
['In which architecture do processors share the disks but each has its own memory?',['Shared nothing','Shared disk','Shared memory','Shared cache'],1,'Shared disk = ذاكرة خاصة لكل processor، والـ disks مشتركة.'],
['According to the slides, computing power in the cloud is elastic only if:',['The workload is parallelizable','The data is stored on paper','Only one machine is used','The database is shared-memory'],0,'السلايد: computing power is elastic, but only if workload is parallelizable.'],
['The need for self-managing, adaptive databases comes from which cloud challenge?',['Manageability','Data privacy','Query optimization','Cost associativity'],0,'Manageability: تدخّل بشري قليل وأحمال متقلّبة، فنحتاج databases تدير نفسها.'],
['In the framework for using cloud computing, the SaaS provider gets ___ from the cloud provider.',['Web applications','Utility computing','Paper reports','Private data centers'],1,'Cloud Provider → utility computing → SaaS Provider → web applications → SaaS User.']
],
ch12:[
['In the BI architecture, managers and executives use BPM strategies in which environment?',['Data warehouse environment','Business analytics environment','Performance and strategy','Data sources'],2,'Performance and Strategy: managers/executives + BPM strategies.'],
['Business users access and manipulate data in which environment?',['Business analytics environment','Data warehouse environment','Server hardware','Blockchain layer'],0,'Business Analytics Environment: business users → access, manipulation, results.'],
['What is named as the future component of the BI architecture?',['Paper reports','Intelligent systems','Fax machines','Spreadsheets'],1,'Future component: intelligent systems.'],
['According to the slides, implementing a BI system is:',['Quick, cheap and risk-free','A lengthy, expensive and risky project','Only needed for top executives','Finished in one day'],1,'السلايد: implementing BI is a lengthy, expensive, and risky project.'],
['Ensuring the accuracy and consistency of data from diverse sources is which BI challenge?',['User adoption','Data quality','Integration complexity','Competitive advantage'],1,'Data Quality = دقة واتّساق البيانات من مصادر مختلفة.'],
['Which BI benefit comes from finding insights that competitors may overlook?',['Competitive advantage','Enhanced collaboration','Increased efficiency','User adoption'],0,'Competitive Advantage: insights ممكن المنافسين ما ينتبهون لها.'],
['Which of these is one of the major BI tool categories?',['Visualization','Blockchain mining','Network virtualization','MapReduce'],0,'الفئات: data management، reporting/status tracking، visualization، strategy & performance management، business analytics.']
]};
const ROOT=document.getElementById('A-wk'),P='#cs2107wk',act=()=>location.hash===P,Save=mkSave();
const COL={blue:['#dcecfb','#17508f','#3f8fd6'],purple:['#ebe3fb','#51319c','#8a63d8'],pink:['#fddfe9','#9c1c4c','#e0588a'],orange:['#fde5d0','#8f410a','#e8853a'],green:['#d9f1e3','#1b6243','#3fa877'],yellow:['#fdf0c4','#7a5300','#dba51c'],teal:['#d4f0ee','#0f5a5e','#35a3a3']};
const CC=['blue','purple','orange','green','pink','teal','yellow'],cv=c=>{const[a,b,d]=COL[c];return `--bg:${a};--fg:${b};--bar:${d}`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),LT='ABCD';
function perm(key,n){let h=2166136261;for(const ch of key){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}const p=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=Math.imul(h^(h>>>13),1103515245)+12345>>>0;const j=h%(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
const WEEKS=()=>(window.IMP||[]).map((c,w)=>({c,col:CC[w%CC.length],items:[...c.q.map((q,i)=>({k:c.id+'-'+i,q,x:0})),...(X[c.id]||[]).map((q,i)=>({k:'x'+c.n+'-'+i,q,x:1}))]}));
let SHOW=true;try{SHOW=localStorage.getItem('fs:wkshow')!=='0'}catch(e){}
const ans=()=>(Save.d.all||{}).ans||{};
function item(it,n){const [q,o,k,w]=it.q,a=ans(),p=a[it.k],d=it.k in a,rev=d||SHOW,Pm=o.length>2?perm(it.k,o.length):[...o.keys()];
 return `<div class="q" id="w-${it.k}"><div class="qq">${n}. ${esc(q)}${it.x?' <span class="chip nw">New</span>':''}</div><div class="os">${Pm.map((j,pos)=>`<button class="opt ${rev?(j===k?'ok':d&&j===p?'no':''):''}" ${rev?'disabled':''} data-k="${it.k}" data-o="${j}"><b>${LT[pos]}</b><span>${esc(o[j])}</span></button>`).join('')}</div>${rev?`<div class="why ${d?(p===k?'good':'bad'):'good'}"><b>${d?(p===k?'صح.':`غلط، الجواب ${LT[Pm.indexOf(k)]}:`):`الجواب ${LT[Pm.indexOf(k)]}:`}</b>&rlm; ${w}</div>`:''}</div>`}
function stats(W){const a=ans(),all=W.flatMap(x=>x.items),n=all.filter(i=>i.k in a).length,ok=all.filter(i=>a[i.k]===i.q[2]).length;return{n,ok,t:all.length}}
function body(){const W=WEEKS(),s=stats(W);let n=0;
 return `<section class="card hue" style="--bg:#fddfe9;--fg:#9c1c4c"><h1>Week 6 - 12</h1><p style="max-width:72ch">كل أسئلة كويزات Important من الشابتر 6 إلى 12، وزدت عليها أسئلة جديدة من عندي (عليها علامة <b>New</b>). المجموع ${s.t} سؤال، وتحت كل سؤال الإجابة الصحيحة وشرحها.</p>
 <div class="row"><button class="b p" data-show="1" aria-pressed="${SHOW}">${SHOW?'خبّ الإجابات وحل بنفسك':'بيّن كل الإجابات'}</button>${s.n?'<button class="b" data-reset="1">امسح إجاباتي</button>':''}<span class="chip" role="status">${s.n?`حليت ${s.n} من ${s.t}، الصحيح ${s.ok}`:`${s.t} سؤال`}</span></div>
 <nav class="toc" aria-label="Weeks">${W.map(x=>`<a href="${P}" data-wk="${x.c.n}" style="${cv(x.col)}">Week ${x.c.n}</a>`).join('')}</nav></section>
 ${W.map(x=>{const a=ans(),ok=x.items.filter(i=>a[i.k]===i.q[2]).length,dn=x.items.filter(i=>i.k in a).length;return `<section class="card quiz" id="wk-${x.c.n}" style="${cv(x.col)}"><div class="row sp"><h2>Week ${x.c.n}: ${x.c.t}</h2><span class="chip">${x.items.length} سؤال${dn?` · الصحيح ${ok} من ${dn}`:''}</span></div>${x.items.map(it=>item(it,++n)).join('')}</section>`}).join('')}<p class="sm mut" id="wkv"></p>`}
const SHELL=`<style>#A-wk .qq{direction:ltr;text-align:left;font-weight:700}#A-wk .nw{background:#1b6243;color:#fff;font-size:12px;padding:1px 8px;vertical-align:middle}#A-wk .quiz h2{unicode-bidi:plaintext;text-align:right}</style><nav class="tabs" id="nav" aria-label="CS2107"></nav><main id="v" style="display:grid;gap:18px"></main>`;
function nav(){$('#A-wk #nav').innerHTML=HUB+`<a href="#cs2107imp" style="${cv('pink')}">Important</a><a href="${P}" style="${cv('green')}" aria-current="page">Week 6 - 12</a>`}
function show(){if(!act()){if(ROOT.firstChild)ROOT.innerHTML='';return}const first=!ROOT.firstChild;if(first){ROOT.innerHTML=SHELL;nav();document.title='Week 6 - 12 · CS2107';scrollTo(0,0)}paint(first)}
function paint(force){if(!act()||!ROOT.firstChild)return;const h=body(),e=$('#A-wk #v');if(force||e._h!==h){const f=document.activeElement?.dataset?.k;e._h=h;e.innerHTML=h;if(f)$('#A-wk #w-'+f+' .why')?.scrollIntoView({block:'nearest'})}const s=$('#wkv');if(s)s.textContent=Save.text()}
document.addEventListener('click',e=>{if(!act())return;const t=e.target;let b;
 if(b=t.closest('#A-wk [data-wk]')){e.preventDefault();$('#A-wk #wk-'+b.dataset.wk)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
 if(t.closest('#A-wk [data-show]')){SHOW=!SHOW;try{localStorage.setItem('fs:wkshow',SHOW?'1':'0')}catch(e){}paint(true);return}
 if(b=t.closest('#A-wk [data-reset]')){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='اضغط مرة ثانية للتأكيد';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='امسح إجاباتي'}},4000);return}Save.put('all',{ans:{}});return}
 if(b=t.closest('#A-wk [data-o]')){if(!Save.ready||b.disabled)return;const a={...ans(),[b.dataset.k]:+b.dataset.o};Save.put('all',{ans:a,at:Date.now()});return}});
addEventListener('hashchange',show);
show();Save.start('wk',()=>paint());
}
