/* CS2105 Question Bank: the MCQs from the doctor's file, with the answers shown and explained. Route #cs2105qb. */
{
const S=[
{id:'cpu',t:'Central Processing Unit',c:'orange',q:[
['Which of the following is NOT a main part of the CPU?',['Register Set','Arithmetic Logic Unit (ALU)','Control Unit','Cache Memory'],3,'الـ CPU يتكوّن من ثلاث أجزاء: Register Set و ALU و Control Unit. الـ Cache جزء من نظام الذاكرة، مو من أجزاء الـ CPU الأساسية.'],
['What does the stack pointer (SP) always point to in a stack organization?',['The bottom item in the stack','The next empty slot','The top item in the stack','The first item pushed'],2,'الـ SP دايمًا يشاور على العنصر اللي في القمة (top of stack)، يعني آخر عنصر انضاف.'],
['Which of the following is an example of an addressing mode where the operand is part of the instruction?',['Direct','Immediate','Register','Indexed'],1,'في Immediate mode الـ operand نفسه مكتوب داخل التعليمة (مثل ADD #5)، فما نحتاج نروح للذاكرة.'],
['What is the purpose of the program counter (PC)?',['Store operands','Hold the address of the next instruction','Control algebraic operations','Store intermediate results'],1,'الـ PC يحفظ عنوان التعليمة الجاية اللي بتتنفّذ.'],
['Which instruction format uses no address field?',['One-address','Two-address','Zero-address','Three-address'],2,'Zero-address يستخدم الـ stack، فالتعليمة مثل ADD ما فيها أي address، تاخذ القيم من أعلى الـ stack.'],
['In CISC architectures, which of the following is NOT a typical characteristic?',['Many instructions','Few addressing modes','Variable-length instruction formats','Specialized tasks'],1,'الـ CISC فيه تعليمات كثيرة و addressing modes <b>كثيرة</b> (من 5 إلى 20) وطول تعليمات متغيّر. أما "few addressing modes" فهي صفة الـ RISC.'],
['Which operation increments or decrements a register after accessing memory?',['Indexed','Direct','Autoincrement/Autodecrement','Immediate'],2,'Autoincrement/Autodecrement: بعد ما نوصل للذاكرة، الـ register يزيد أو ينقص تلقائيًا (مفيد مع الجداول والمصفوفات).'],
['What is the function of condition code bits (flag bits) in the CPU?',['Store data addresses','Indicate arithmetic status after operations','Keep track of memory usage','Direct output devices'],1,'الـ flags (مثل C و Z و S و V) توضّح حالة النتيجة بعد العملية: فيه carry؟ النتيجة صفر؟ سالبة؟ overflow؟ والجواب موجود في الملف.'],
['Which of these is a data transfer instruction?',['AND','LOAD','JUMP','ROTATE'],1,'LOAD ينقل بيانات من الذاكرة للـ register، فهي data transfer. AND = logical، و JUMP = program control، و ROTATE = shift.'],
['Which register organization is common in commercial computers and uses two address fields?',['Single AC','Stack','General Register','None of the above'],2,'الـ General Register organization هي الأشهر في الأجهزة التجارية، وتعليماتها غالبًا فيها 2 أو 3 address fields (مثل ADD R1, R2).']]},
{id:'pipe',t:'Pipeline and Parallel Processing',c:'purple',q:[
['What is the main purpose of parallel processing?',['To reduce power consumption','To increase computational speed','To simplify program design','To reduce instruction length'],1,'الهدف إن الجهاز يسوي أكثر من شغلة بنفس الوقت، فتزيد سرعة المعالجة (throughput).'],
['According to Flynn’s Classification, which category represents Single Instruction – Multiple Data stream?',['SISD','SIMD','MISD','MIMD'],1,'SIMD = Single Instruction, Multiple Data: تعليمة وحدة تتنفّذ على بيانات كثيرة بنفس الوقت (مثل array processors).'],
['In pipelining, the process is divided into several ______.',['Clock pulses','Sub-operations or segments','Memory cycles','Control signals'],1,'الـ pipelining يقسم العملية لـ sub-operations (segments)، وكل segment يشتغل بالتوازي مع الثاني.'],
['Which of the following is not a major pipeline conflict?',['Resource conflict','Data dependency','Branch difficulty','Instruction alignment'],3,'التعارضات الثلاثة الأساسية: Resource conflicts و Data dependency و Branch difficulties. الـ instruction alignment مو منها.'],
['In a typical four-segment instruction pipeline, which stage comes first?',['Decode and Address Calculation','Instruction Fetch','Operand Fetch','Execution'],1,'الترتيب: Fetch Instruction → Decode & Calculate Address → Fetch Operand → Execute.'],
['What technique is used in RISC pipelines to handle load conflicts?',['Operand forwarding','Delayed load','Branch prediction','Instruction rearranging'],1,'في الـ RISC يستخدمون delayed load: الـ compiler يحط تعليمة (أو no-op) بعد الـ load عشان البيانات توصل قبل ما تنستخدم.'],
['The performance of a supercomputer is measured in:',['Bytes per second','Hertz','FLOPS','CPI'],2,'أداء الـ supercomputer ينقاس بـ FLOPS (floating-point operations per second).']]},
{id:'io',t:'Input-Output Organization',c:'blue',q:[
['What does the role of an I/O interface primarily involve?',['Connecting CPU and memory.','Managing system power.','Connecting external devices to the CPU.','Increasing clock speed.'],2,'الـ I/O interface يربط الأجهزة الخارجية (peripherals) بالـ CPU ويحل الفروقات بينهم.'],
['Why might a synchronization mechanism be needed when transferring data between a CPU and peripherals?',['Peripherals operate in different modes.','The data transfer rate of CPU and devices differ.','Data codes and formats differ.','I/O devices cannot communicate directly with the CPU.'],1,'سرعة نقل البيانات في الأجهزة الطرفية أبطأ بكثير من الـ CPU، فنحتاج آلية تزامن (synchronization).'],
['In which configuration is the interface treated as part of the memory system, with addresses assigned for each interface that cannot be used for memory words?',['Isolated I/O.','IOP system.','Asynchronous transfer.','Memory-mapped I/O.'],3,'Memory-mapped I/O: الـ interface ياخذ عناوين من مساحة الذاكرة نفسها، وهذي العناوين ما تنستخدم لكلمات الذاكرة.'],
['In asynchronous data transfer using handshaking, which signal is used by the sender to indicate that data is ready?',['Data Acknowledge (A).','Data Request (R).','Bus Grant (BG).','Bus Request (BR).'],1,'حسب الملف الجواب Data Request (R). وفي الكتاب اسم هذي الإشارة "data valid"، والطرف الثاني يرد بإشارة "data accepted" (Acknowledge).'],
['What is a time-consuming drawback of programmed I/O?',['It requires an interrupt signal.','The CPU stays in a program loop until the I/O unit is ready.','It uses direct memory access.','It requires an I/O processor.'],1,'في programmed I/O الـ CPU يقعد في loop يتأكّد إذا الجهاز جاهز، فيضيع وقته.'],
['What is a key characteristic of Direct Memory Access (DMA)?',['The CPU has full control over the memory buses during transfer.','Data is transferred indirectly through the CPU.','Direct communication between memory and peripheral devices.','The DMA controller is initialized by an Input/Output Processor (IOP).'],2,'في الـ DMA البيانات تنتقل مباشرة بين الجهاز الطرفي والذاكرة، والـ CPU يترك الـ buses للـ DMA controller.'],
['What distinguishes memory-mapped I/O from isolated I/O?',['It uses separate address spaces.','It shares address spaces with memory.','It requires additional hardware.','It uses more control lines'],1,'Memory-mapped = عناوين مشتركة مع الذاكرة. Isolated I/O = عناوين منفصلة للـ I/O.'],
['In the context of asynchronous data transfer, what does handshaking involve?',['Direct memory transfers.','Common clocks.','Control signals for synchronization.','Continuous polling.'],2,'الـ handshaking يعتمد على control signals بين الطرفين (طلب ورد) عشان يتزامنون بدون clock مشترك.']]},
{id:'mem',t:'Memory Organization',c:'green',q:[
['Which memory communicates directly with the CPU?',['Auxiliary Memory','Cache Memory','Main Memory','Virtual Memory'],2,'حسب الكتاب: الذاكرة اللي تتواصل مباشرة مع الـ CPU اسمها main memory، والـ auxiliary memory (الأقراص) ما توصل للـ CPU مباشرة.'],
['A Bootstrap Loader is stored in which type of memory?',['RAM','ROM','Cache','Disk'],1,'الـ bootstrap loader ينحفظ في ROM لأنه لازم يبقى حتى لو انطفى الجهاز، وهو اللي يشغّل نظام التشغيل.'],
['Associative memory is also known as:',['Main memory','Content-addressable memory','Virtual memory','Logical memory'],1,'Associative memory = Content-Addressable Memory (CAM): ندوّر فيها بالمحتوى مو بالعنوان.'],
['In cache memory, a hit occurs when:',['The CPU finds the word in main memory','The CPU finds the word in the cache','The CPU writes data to disk','The cache is full'],1,'Hit = الكلمة موجودة في الـ cache. وإذا ما لقاها اسمها miss.'],
['Which cache mapping method allows a memory block to go to exactly one location in cache?',['Associative mapping','Direct mapping','Set-associative mapping','Two-way mapping'],1,'Direct mapping: كل block له مكان واحد بس في الـ cache. Associative: أي مكان. Set-associative: أي مكان داخل set محدّدة.'],
['Virtual memory uses:',['Only main memory','Only auxiliary memory','Both main memory and auxiliary memory','Cache and RAM only'],2,'الـ virtual memory تخلي المبرمج يحس إن عنده ذاكرة كبيرة، باستخدام الـ main memory مع الـ auxiliary memory (القرص) مع بعض.'],
['In a paged system, the page table entry (PTE) contains which information?',['CPU clock speed','Page frame number and control bits','Cache hit ratio','RAM chip size'],1,'الـ PTE فيه رقم الـ frame اللي فيه الصفحة في الذاكرة + control bits (مثل presence/valid bit).'],
['A page fault occurs when:',['The page is already in cache','The page referenced by the CPU is not in main memory','The MMU is disabled','The ROM is accessed incorrectly'],1,'Page fault = الصفحة اللي يطلبها الـ CPU مو موجودة في الـ main memory، فلازم تنجاب من الـ auxiliary memory.']]}];
window.Q5S=S;
const M5={
'cpu-0':'١) تذكّر أجزاء الـ CPU الثلاثة: Register Set و ALU و Control Unit. ٢) السؤال فيه NOT، فدوّر على الخيار اللي مو منها. ٣) Cache Memory جزء من نظام الذاكرة، فهو الجواب.',
'cpu-1':'١) الكلمة المهمة: always point to. ٢) الـ stack يشتغل LIFO، والإضافة والحذف يصيرون من فوق. ٣) فالـ SP لازم يشاور على العنصر اللي فوق (top of stack). استبعد bottom و first pushed لأنهم أقدم عنصر.',
'cpu-2':'١) دوّر على العبارة: operand is part of the instruction. ٢) هذا تعريف Immediate بالضبط. ٣) للتمييز: Direct = العنوان في التعليمة، Register = القيمة في register، Indexed = عنوان + index register.',
'cpu-3':'١) PC = Program Counter، يعني عدّاد البرنامج. ٢) يعدّ التعليمات بالترتيب، فهو يحفظ عنوان التعليمة الجاية. ٣) باقي الخيارات وظائف registers ثانية مثل AC و DR.',
'cpu-4':'١) الاسم نفسه يعطيك الجواب: Zero-address يعني صفر address fields. ٢) التعليمة تشتغل على الـ stack، مثل ADD تجمع أعلى قيمتين.',
'cpu-5':'١) انتبه لكلمة NOT. ٢) صفات CISC كلها «كثير»: تعليمات كثيرة، addressing modes كثيرة، أطوال متغيّرة. ٣) الخيار اللي فيه Few يخالفها، فهو الجواب (وهو صفة RISC).',
'cpu-6':'١) الكلمات increments or decrements في السؤال. ٢) تطابق اسم الخيار Autoincrement/Autodecrement مباشرة.',
'cpu-7':'١) Flag bits = status bits. ٢) تتعدّل بعد كل عملية في الـ ALU. ٣) فهي تبيّن حالة النتيجة: carry و sign و zero و overflow.',
'cpu-8':'١) صنّف كل خيار: AND = logical، JUMP = program control، ROTATE = shift. ٢) LOAD ينقل بيانات من الذاكرة للـ register، فهو data transfer.',
'cpu-9':'١) common in commercial computers تعني الأشهر. ٢) two address fields مثل ADD R1, R2. ٣) هذي صفة General Register organization. أما Single AC فـ one-address، و Stack فـ zero-address.',
'pipe-0':'١) Parallel processing = نسوي أكثر من عملية بنفس الوقت. ٢) أكيد الهدف إننا نخلص أسرع. ٣) فالجواب increase computational speed.',
'pipe-1':'١) فكّك الاختصار حرف حرف: S = Single، I = Instruction، M = Multiple، D = Data. ٢) Single Instruction Multiple Data = SIMD.',
'pipe-2':'١) تعريف الـ pipelining: نقسم العملية لأجزاء صغيرة. ٢) كل جزء اسمه sub-operation أو segment، ويشتغلون بالتوازي زي خط الإنتاج.',
'pipe-3':'١) احفظ التعارضات الثلاثة: Resource و Data dependency و Branch. ٢) السؤال فيه not. ٣) الخيار الغريب اللي مو منها: Instruction alignment.',
'pipe-4':'١) فكّر منطقيًا: ما تقدر تفك التعليمة أو تنفّذها قبل ما تجيبها من الذاكرة. ٢) فأول مرحلة Instruction Fetch. ٣) الترتيب: FI ثم DA ثم FO ثم EX.',
'pipe-5':'١) الكلمات المهمة: RISC و load conflicts. ٢) الحل في RISC إن الـ compiler يأخّر استخدام البيانات بتعليمة (no-op) بعد الـ load. ٣) هذا اسمه Delayed load.',
'pipe-6':'١) الـ supercomputers تسوي حسابات علمية بالأرقام العشرية. ٢) فتنقاس بعدد عمليات الـ floating-point بالثانية = FLOPS.',
'io-0':'١) كلمة interface تعني واجهة بين طرفين. ٢) الـ I/O interface بين الـ CPU والأجهزة الخارجية (peripherals). ٣) استبعد CPU and memory لأنهم يتصلون بالـ memory bus.',
'io-1':'١) ليش نحتاج synchronization؟ لأن الطرفين ما يمشون بنفس السرعة. ٢) الأجهزة الطرفية أبطأ بكثير من الـ CPU. ٣) فالجواب الفرق في data transfer rate.',
'io-2':'١) الكلمات المهمة: part of the memory system، و addresses that cannot be used for memory words. ٢) يعني الـ interface ماخذ من عناوين الذاكرة. ٣) هذا Memory-mapped I/O.',
'io-3':'١) الإشارة يرسلها المرسل (sender) يقول «البيانات جاهزة». ٢) Acknowledge يرسلها المستقبل كرد. ٣) BR و BG إشارات الـ DMA، مو handshaking. ٤) فيبقى Data Request (R).',
'io-4':'١) Programmed I/O = الـ CPU يتابع الجهاز بنفسه. ٢) يقعد في loop يسأل: جاهز؟ جاهز؟ ٣) هذا يضيّع وقت الـ CPU، وهو العيب المقصود.',
'io-5':'١) فكّك الاسم: Direct Memory Access = وصول مباشر للذاكرة. ٢) يعني الجهاز الطرفي يتواصل مع الذاكرة مباشرة بدون المرور على الـ CPU. ٣) استبعد through the CPU لأنها عكس الفكرة.',
'io-6':'١) Memory-mapped يعني «مربوط على الذاكرة»، فيتشارك نفس مساحة العناوين معها. ٢) Isolated يعني «معزول»، فله مساحة عناوين منفصلة. ٣) فالجواب shares address spaces with memory.',
'io-7':'١) Handshaking = مصافحة بين طرفين. ٢) كل طرف يرسل إشارة للثاني (request و acknowledge). ٣) فهي control signals للتزامن، بدون clock مشترك.',
'mem-0':'١) دوّر على الذاكرة اللي يقرأ منها الـ CPU التعليمات والبيانات مباشرة. ٢) هذي main memory حسب الكتاب. ٣) Auxiliary (الأقراص) ما توصل للـ CPU مباشرة، و Virtual مفهوم مو ذاكرة فعلية.',
'mem-1':'١) الـ bootstrap loader يشتغل أول ما يشتغل الجهاز. ٢) فلازم يكون محفوظ في ذاكرة ما تنمسح لما ينطفي الجهاز (non-volatile). ٣) هذي ROM.',
'mem-2':'١) Associative memory نبحث فيها بالمحتوى مو بالعنوان. ٢) فاسمها الثاني Content-addressable memory (CAM).',
'mem-3':'١) Hit في الـ cache يعني لقينا الكلمة في الـ cache نفسها. ٢) لو ما لقيناها اسمها miss ونروح للـ main memory.',
'mem-4':'١) الكلمة المهمة: exactly one location. ٢) هذي صفة Direct mapping. ٣) Associative = أي مكان، و Set-associative = أي مكان داخل set.',
'mem-5':'١) Virtual memory تعطي المبرمج إحساس إن الذاكرة كبيرة. ٢) والسر إنها تستخدم الـ main memory والـ auxiliary memory مع بعض. ٣) فالجواب Both.',
'mem-6':'١) PTE = Page Table Entry. ٢) وظيفتها تربط الصفحة بمكانها في الذاكرة (frame). ٣) فهي تحتوي page frame number + control bits.',
'mem-7':'١) Fault يعني مشكلة: الصفحة اللي طلبها الـ CPU مو موجودة. ٢) وين مو موجودة؟ في الـ main memory. ٣) فلازم تنجاب من الـ auxiliary memory.'};
const ROOT=document.getElementById('A-q5'),P='#cs2105qb',act=()=>location.hash===P,Save=mkSave();
const COL={blue:['#dcecfb','#17508f','#3f8fd6'],purple:['#ebe3fb','#51319c','#8a63d8'],orange:['#fde5d0','#8f410a','#e8853a'],green:['#d9f1e3','#1b6243','#3fa877']},cv=c=>{const[a,b,d]=COL[c];return `--bg:${a};--fg:${b};--bar:${d}`};
const LT='ABCD',tid=s=>'cs2105:'+s.id+':q';
let SHOW=true;try{SHOW=localStorage.getItem('fs:q5show')!=='0'}catch(e){}
const ans=()=>(Save.d.all||{}).ans||{};
function item(s,i,n){const [q,o,k,w]=s.q[i],key=s.id+'-'+i,a=ans(),p=a[key],d=key in a,rev=d||SHOW;
 return `<div class="q" id="w-${key}"><div class="qq">${n}. ${q}</div><div class="os">${o.map((x,j)=>`<button class="opt ${rev?(j===k?'ok':d&&j===p?'no':''):''}" ${rev?'disabled':''} data-k="${key}" data-o="${j}"><b>${LT[j]}</b><span>${x}</span></button>`).join('')}</div>${rev?`<div class="why ${d?(p===k?'good':'bad'):'good'}"><b>${d?(p===k?'صح.':`غلط، الجواب ${LT[k]}:`):`الجواب ${LT[k]}:`}</b>&rlm; ${w}</div><div class="why how"><b>طريقة الحل:</b>&rlm; ${M5[key]||''}</div>`:''}</div>`}
function body(){const a=ans(),all=S.flatMap(s=>s.q.map((z,i)=>[s.id+'-'+i,z[2]])),t=all.length,n=all.filter(([k])=>k in a).length,ok=all.filter(([k,c])=>a[k]===c).length;let m=0;
 return `<section class="card hue" style="--bg:#fde5d0;--fg:#8f410a"><h1>Question Bank</h1><p style="max-width:72ch">أسئلة الدكتور من ملف MCQ Questions، ${t} سؤال مقسّمة على ${S.length} أقسام بنفس ترتيب الملف. كلها محلولة: تحت كل سؤال الإجابة الصحيحة وشرحها، وطريقة الحل خطوة بخطوة.</p>
 <div class="row"><button class="b p" data-show="1" aria-pressed="${SHOW}">${SHOW?'خبّ الإجابات وحل بنفسك':'بيّن كل الإجابات'}</button>${n?'<button class="b" data-reset="1">امسح إجاباتي</button>':''}<span class="chip" role="status">${n?`حليت ${n} من ${t}، الصحيح ${ok}`:`${t} سؤال`}</span></div>
 <nav class="toc" aria-label="Sections">${S.map(s=>`<a href="${P}" data-sec="${s.id}" style="${cv(s.c)}">${s.t}</a>`).join('')}</nav></section>
 ${S.map(s=>{const dn=s.q.filter((z,i)=>(s.id+'-'+i) in a).length,g=s.q.filter((z,i)=>a[s.id+'-'+i]===z[2]).length;return `<section class="card quiz" id="sec-${s.id}" style="${cv(s.c)}"><div class="row sp"><h2>${s.t}</h2><span class="chip">${s.q.length} سؤال${dn?` · الصحيح ${g} من ${dn}`:''}</span></div>${s.q.map((z,i)=>item(s,i,++m)).join('')}</section>`}).join('')}<p class="sm mut" id="q5v"></p>`}
const SHELL=`<style>#A-q5 .qq{direction:ltr;text-align:left;font-weight:700}#A-q5 .quiz h2{unicode-bidi:plaintext;text-align:right}#A-q5 .how{background:#fff4d6}</style><nav class="tabs" id="nav" aria-label="CS2105"></nav><main id="v" style="display:grid;gap:18px"></main>`;
function show(){if(!act()){if(ROOT.firstChild)ROOT.innerHTML='';return}const first=!ROOT.firstChild;if(first){ROOT.innerHTML=SHELL;$('#A-q5 #nav').innerHTML=HUB+`<a href="${P}" style="${cv('orange')}" aria-current="page">CS2105 Question Bank</a>`;document.title='Question Bank · CS2105';scrollTo(0,0)}paint(first)}
function paint(force){if(!act()||!ROOT.firstChild)return;const h=body(),e=$('#A-q5 #v');if(force||e._h!==h){const f=document.activeElement?.dataset?.k;e._h=h;e.innerHTML=h;if(f)$('#A-q5 #w-'+f+' .why')?.scrollIntoView({block:'nearest'})}const s=$('#q5v');if(s)s.textContent=Save.text()}
document.addEventListener('click',e=>{if(!act())return;const t=e.target;let b;
 if(b=t.closest('#A-q5 [data-sec]')){e.preventDefault();$('#A-q5 #sec-'+b.dataset.sec)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
 if(t.closest('#A-q5 [data-show]')){SHOW=!SHOW;try{localStorage.setItem('fs:q5show',SHOW?'1':'0')}catch(e){}paint(true);return}
 if(b=t.closest('#A-q5 [data-reset]')){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='اضغط مرة ثانية للتأكيد';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='امسح إجاباتي'}},4000);return}Save.put('all',{ans:{}});return}
 if(b=t.closest('#A-q5 [data-o]')){if(!Save.ready||b.disabled)return;const a={...ans(),[b.dataset.k]:+b.dataset.o};Save.put('all',{ans:a,at:Date.now()});const s=S.find(x=>b.dataset.k.startsWith(x.id+'-'));if(s&&s.q.every((z,i)=>(s.id+'-'+i) in a))window.HubTasks?.set(tid(s));return}});
addEventListener('hashchange',show);
show();Save.start('cs2105qb',()=>paint());
}
