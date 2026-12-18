CH.push({id:'ch7',lec:'Lecture 13',t:'Norm, Distance, Angle & Orthogonality',en:'Norm, Distance, Angle & Orthogonality',c:'blue',lab:'ang',
goal:'تحسب norm و distance والزاوية على متجهات وكثيرات حدود ودوال، وتثبت إن مجموعة orthonormal.',
s:[
['Norm & Distance',[
def(R`Norm $\|u\|$`,R`طول المتجه: $\|u\|=\sqrt{\langle u,u\rangle}$`),
def(R`Distance $d(u,w)$`,R`المسافة بين اثنين = طول الفرق: $d(u,w)=\|u-w\|=\sqrt{\langle u-w,\,u-w\rangle}$`),
ex(R`$u=(1,2,3),\;w=(-1,-2,4)$ إقليدي. أوجد $\|u\|$ و $d(u,w)$`,[[R`$\|u\|=\sqrt{1+4+9}=\sqrt{14}$`],[R`$u-w=(2,4,-1)$`],[R`$d(u,w)=\sqrt{4+16+1}=\sqrt{21}$`]],R`$\sqrt{14}$ و $\sqrt{21}$`),
ex(R`مع $\langle u,v\rangle=7a_1b_1+5a_2b_2$`,[[R`$\|u\|=\sqrt{7a_1^2+5a_2^2}$`],[R`$d(u,v)=\sqrt{7(a_1-b_1)^2+5(a_2-b_2)^2}$`]],'الأوزان تدخل داخل الجذر.'),
ex(R`$p=2-x+x^2,\;q=1+2x-x^2$ في $P_2$. أوجد $\|p\|$ و $d(p,q)$`,[[R`$\|p\|=\sqrt{2^2+(-1)^2+1^2}=\sqrt6$`],[R`$p-q=1-3x+2x^2$`,'اطرح أول وانتبه للإشارات'],[R`$d(p,q)=\sqrt{1+9+4}=\sqrt{14}$`]],R`$\sqrt6$ و $\sqrt{14}$`),
ex(R`$u=(3,4)$ إقليدي. كم $\|u\|$؟ ومع الوزن $7,5$؟`,[[R`إقليدي: $\sqrt{9+16}=5$`],[R`موزون: $\sqrt{7\cdot9+5\cdot16}=\sqrt{143}$`]],'الطول يتغير مع تغيّر الضرب الداخلي.',1)]],
['Functions on $[0,\\pi]$',[
ex(R`$f=\cos x$. أوجد $\|f\|$ على $C[0,\pi]$`,[[R`$\langle f,f\rangle=\int_0^\pi\cos^2x\,dx=\int_0^\pi\tfrac12(1+\cos2x)\,dx$`,R`استخدمنا $\cos^2x=\frac12(1+\cos2x)$`],[R`$=\tfrac12\left[x+\tfrac12\sin2x\right]_0^\pi=\tfrac12[\pi+0-0]=\tfrac\pi2$`]],R`$\|f\|=\sqrt{\pi/2}$`),
ex(R`$f=\cos x,\;g=\sin x$. أوجد $d(f,g)$`,[[R`$(\cos x-\sin x)^2=\cos^2x+\sin^2x-2\sin x\cos x=1-2\sin x\cos x$`],[R`$\int_0^\pi1\,dx-\int_0^\pi2\sin x\cos x\,dx=\pi-\left[\sin^2x\right]_0^\pi=\pi-0$`]],R`$d(f,g)=\sqrt\pi$`)]],
['Angle',[
R`$$\cos\theta=\frac{\langle u,v\rangle}{\|u\|\,\|v\|}$$`,
ex(R`الزاوية بين $u=(1,2)$ و $v=(-1,3)$`,[[R`$\langle u,v\rangle=-1+6=5$`],[R`$\|u\|=\sqrt5,\quad\|v\|=\sqrt{10}=\sqrt2\sqrt5$`],[R`$\cos\theta=\dfrac5{\sqrt5\sqrt2\sqrt5}=\dfrac1{\sqrt2}$`]],R`$\theta=\frac\pi4$ (45 درجة)`),
ex(R`الزاوية بين $p=2-x+4x^2$ و $q=3+5x-x^2$`,[[R`$\|p\|=\sqrt{4+1+16}=\sqrt{21},\quad\|q\|=\sqrt{9+25+1}=\sqrt{35}$`],[R`$\langle p,q\rangle=6-5-4=-3$`],[R`$\cos\theta=\dfrac{-3}{\sqrt{735}}$`]],R`$\theta=\cos^{-1}\left(\frac{-3}{\sqrt{735}}\right)$`),
tab([R`$\langle u,v\rangle$`,'Angle'],[['موجب','أقل من 90'],['<b>صفر</b>','<b>90 (orthogonal)</b>'],['سالب','أكبر من 90']])]],
['Orthogonality',[
def('Orthogonal متعامدين',R`$\langle u,v\rangle=0$، ونكتب $u\perp v$.`),
ex(R`$A=[[2 0;0 -4]],\;B=[[0 1;-7 0]]$ مع $\langle A,B\rangle=a_1b_1+a_2b_2+a_3b_3+a_4b_4$`,[[R`$(2)(0)+(0)(1)+(0)(-7)+(-4)(0)=0$`]],R`$A\perp B$`),
ex(R`أثبت أن $\sin x\perp\cos x$ على $[0,\pi]$`,[[R`$\int_0^\pi\sin x\cos x\,dx=\left[\frac{\sin^2x}2\right]_0^\pi=0-0$`]],'الناتج 0، إذن متعامدين.'),
ex(R`أوجد $k$ بحيث $(k,3,-1)\perp(2,1,5)$`,[[R`$2k+3-5=0$`]],'$k=1$',1)]],
['Orthonormal Set & Basis',[
def('Orthogonal set',R`كل زوج مختلف في المجموعة متعامد.`),def('Orthonormal set',R`orthogonal <b>و</b> كل متجه طوله 1.`),
tip('خطوات الإثبات: (1) احسب طول كل متجه، لازم 1. (2) احسب الضرب الداخلي لكل زوج، لازم 0. ثلاث متجهات يعني 3 أطوال و 3 أزواج.'),
ex(R`$u_1=\frac1{\sqrt3}(1,1,0,1),\;u_2=\frac1{\sqrt6}(1,-2,0,1),\;u_3=\frac1{\sqrt6}(-1,0,2,1)$`,[
[R`$\|u_1\|=\sqrt{\frac13(3)}=1,\;\|u_2\|=\sqrt{\frac16(1+4+0+1)}=1,\;\|u_3\|=\sqrt{\frac16(1+0+4+1)}=1$`],[R`$\langle u_1,u_2\rangle=\frac1{\sqrt{18}}(1-2+0+1)=0$`],[R`$\langle u_1,u_3\rangle=\frac1{\sqrt{18}}(-1+0+0+1)=0$`],[R`$\langle u_2,u_3\rangle=\frac16(-1+0+0+1)=0$`]],'orthonormal.'),
fix(R`الدكتور سماها orthonormal basis. بدقة هي orthonormal <b>set</b>: ثلاث متجهات ما تكفي تكون basis لكل $\mathbb{R}^4$ (يحتاج 4)، لكنها basis للفضاء الجزئي اللي تولّده. في الاختبار اتبع صياغة الدكتور.`),
tip(R`أشهر مثال: standard orthonormal basis لـ $\mathbb{R}^3$ هي $(1,0,0),(0,1,0),(0,0,1)$.`),
ex(R`حوّل $(3,0,4)$ إلى متجه طوله 1`,[[R`$\|v\|=\sqrt{9+16}=5$`,'نقسم على الطول (normalize)']],R`$\left(\frac35,0,\frac45\right)$`,1)]]],
z:[
[R`$\|(2,-1,2)\|=$`,['$3$','$9$','$5$',R`$\sqrt5$`],0,R`$\sqrt{4+1+4}=3$`,0],
[R`$d((1,1),(4,5))=$`,['$7$','$25$','$5$',R`$\sqrt7$`],2,R`الفرق $(-3,-4)$ وطوله 5.`,0],
['Two vectors are orthogonal if',[R`$\langle u,v\rangle=1$`,R`$\langle u,v\rangle=0$`,R`$u=v$`,R`$\|u\|=\|v\|$`],1,'الضرب الداخلي صفر يعني 90 درجة.',3],
[R`$\cos\theta$ between $(1,0)$ and $(1,1)$ is`,['$0$','$1$',R`$\frac1{\sqrt2}$`,R`$\frac12$`],2,R`$\frac{1}{1\cdot\sqrt2}$`,2],
['An orthonormal set is',['orthogonal with all norms 1','parallel vectors','any independent set','vectors with sum 1'],0,'الشرطين مع بعض.',4],
[R`On $C[0,\pi]$, $\|\cos x\|=$`,[R`$\frac\pi2$`,R`$\sqrt{\pi/2}$`,R`$\pi$`,'$1$'],1,R`لا تنسى الجذر: $\langle f,f\rangle=\frac\pi2$.`,1],
[R`$p=1+x,\;q=1-x$ in $P_2$ are`,['orthogonal','parallel','equal','orthonormal'],0,R`$1-1=0$، لكن طول كل واحد $\sqrt2$ فمو orthonormal.`,3],
[R`$\{\frac1{\sqrt2}(1,1),\;\frac1{\sqrt2}(1,-1)\}$ is`,['only orthogonal','orthonormal','linearly dependent','not orthogonal'],1,R`الطول 1، والضرب $\frac12(1-1)=0$.`,4]]});
