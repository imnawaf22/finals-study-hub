SCH.push({id:'f8',lec:'Summary · pages 36–38',t:'Inner Product Space',c:'blue',
goal:'تعرف الشروط الخمسة للـ Inner Product، وتثبتها للـ Euclidean وللـ Weighted inner product.',
s:[
['Definition & the 5 Axioms',[
def('Inner product',R`دالة $\langle\,,\rangle:V\times V\to\mathbb{R}$ تعطي لكل $u,v$ رقم $\langle u,v\rangle$، وتحقق لكل $u,v,w\in V$ و $\alpha\in\mathbb{R}$:`),
tab([['#','الشرط','اسمه'],[
 ['1','$\\langle u,v\\rangle=\\langle v,u\\rangle$','Symmetry'],
 ['2','$\\langle u+v,w\\rangle=\\langle u,w\\rangle+\\langle v,w\\rangle$','Additivity'],
 ['3','$\\langle\\alpha u,v\\rangle=\\alpha\\langle u,v\\rangle$','Homogeneity'],
 ['4','$\\langle u,u\\rangle\\ge0$','Positivity'],
 ['5','$\\langle u,u\\rangle=0\\iff u=0$','Positivity']]]),
tip('الحفظ: تبديل، توزيع، إخراج الرقم، موجب، وصفر بس للصفر.')]],
['The Euclidean Inner Product on $\\mathbb{R}^2$',[
R`لـ $u=(a_1,a_2)$ و $v=(b_1,b_2)$: $\;\langle u,v\rangle=u\cdot v=a_1b_1+a_2b_2$. اسمه <b>Euclidean inner product</b>، و $V$ اسمها Euclidean product space.`,
ex(R`أثبت أن $\langle u,v\rangle=a_1b_1+a_2b_2$ inner product على $\mathbb{R}^2$`,[
 [R`ناخذ $u=(a_1,a_2)$، $v=(b_1,b_2)$، $w=(c_1,c_2)$ و $\alpha\in\mathbb{R}$`],
 [R`(1) $\langle u,v\rangle=a_1b_1+a_2b_2=b_1a_1+b_2a_2=\langle v,u\rangle$`],
 [R`(2) $\langle u+v,w\rangle=(a_1+b_1)c_1+(a_2+b_2)c_2=(a_1c_1+a_2c_2)+(b_1c_1+b_2c_2)=\langle u,w\rangle+\langle v,w\rangle$`],
 [R`(3) $\langle\alpha u,v\rangle=(\alpha a_1)b_1+(\alpha a_2)b_2=\alpha(a_1b_1+a_2b_2)=\alpha\langle u,v\rangle$`],
 [R`(4) $\langle u,u\rangle=a_1^2+a_2^2\ge0$`],
 [R`(5) $a_1^2+a_2^2=0\iff a_1=a_2=0\iff u=0$`]],'الخمسة تتحقق، إذن inner product'),
fix(R`الملخص قال $V=\mathbb{R}^2$ بس في الإثبات أضاف حدود ثالثة $a_3b_3$. الإثبات هنا مكتوب لـ $\mathbb{R}^2$ بحدين، ونفس الخطوات تمشي لـ $\mathbb{R}^3$ لو أضفت الحد الثالث.`)]],
['Weighted Euclidean Inner Product',[
R`المثال: $\langle u,v\rangle=7a_1b_1+5a_2b_2$. الملخص أثبت الشرط الأول بس (الصفحة اللي بعدها ناقصة)، وهذا الإثبات كامل:`,
ex(R`تحقق أن $\langle u,v\rangle=7a_1b_1+5a_2b_2$ يحقق الشروط الخمسة`,[
 [R`(1) $7a_1b_1+5a_2b_2=7b_1a_1+5b_2a_2=\langle v,u\rangle$`],
 [R`(2) $\langle u+v,w\rangle=7(a_1+b_1)c_1+5(a_2+b_2)c_2=(7a_1c_1+5a_2c_2)+(7b_1c_1+5b_2c_2)=\langle u,w\rangle+\langle v,w\rangle$`],
 [R`(3) $\langle\alpha u,v\rangle=7(\alpha a_1)b_1+5(\alpha a_2)b_2=\alpha(7a_1b_1+5a_2b_2)=\alpha\langle u,v\rangle$`],
 [R`(4) $\langle u,u\rangle=7a_1^2+5a_2^2\ge0$`,'لأن 7 و 5 موجبين والمربعات موجبة'],
 [R`(5) $7a_1^2+5a_2^2=0\iff a_1=a_2=0\iff u=0$`]],'inner product'),
warn(R`الأوزان لازم تكون <b>موجبة</b>. لو كان مثلًا $7a_1b_1-5a_2b_2$ فـ $u=(0,1)$ يعطي $\langle u,u\rangle=-5<0$ ويخرب الشرط 4.`),
ex(R`هل $\langle u,v\rangle=a_1b_1-a_2b_2$ inner product على $\mathbb{R}^2$؟`,[[R`نجرب $u=(0,1)$: $\langle u,u\rangle=0-1=-1<0$`]],'لا، لأن شرط الـ Positivity ما يتحقق',1)]]],
z:[
[R`$\langle u,v\rangle=\langle v,u\rangle$ is the`,['symmetry axiom','additivity axiom','homogeneity axiom','positivity axiom'],0,'تبديل = symmetry.',0],
[R`$\langle\alpha u,v\rangle=\alpha\langle u,v\rangle$ is the`,['symmetry axiom','homogeneity axiom','additivity axiom','positivity axiom'],1,'إخراج الرقم = homogeneity.',0],
[R`For $u=(1,2)$ and $v=(3,-1)$, the Euclidean inner product is`,['$1$','$5$','$-1$','$7$'],0,R`$3-2=1$`,1],
[R`With $\langle u,v\rangle=7a_1b_1+5a_2b_2$, $\langle(1,1),(1,1)\rangle=$`,['$2$','$12$','$35$','$7$'],1,R`$7+5=12$`,2],
[R`$\langle u,v\rangle=a_1b_1-a_2b_2$ fails`,['symmetry','additivity','positivity','homogeneity'],2,R`$\langle(0,1),(0,1)\rangle=-1$`,2]]});

SCH.push({id:'f9',lec:'Summary · pages 39–45',t:'Orthogonality',c:'purple',
goal:'تحسب الـ Norm والمسافة والزاوية في أي inner product، وتعرف المتجهات Orthogonal و Orthonormal.',
s:[
['Norm & Distance',[
def('Norm','$\\|u\\|=\\sqrt{\\langle u,u\\rangle}$'),
def('Distance','$d(u,w)=\\|u-w\\|=\\sqrt{\\langle u-w,u-w\\rangle}$'),
R`في $\mathbb{R}^n$ مع الـ Euclidean: $\|u\|=\sqrt{a_1^2+\cdots+a_n^2}$ و $d(u,w)=\sqrt{(a_1-b_1)^2+\cdots+(a_n-b_n)^2}$.`,
fix(R`في صفحة 39 مكتوب $\sqrt{\langle u+w,u-w\rangle}$، والصحيح $\sqrt{\langle u-w,u-w\rangle}$ مثل ما هو في التعريف فوقه.`),
ex(R`$u=(1,2,3)$ و $w=(-1,-2,4)$: أوجد $\|u\|$ و $d(u,w)$`,[[R`$\|u\|=\sqrt{1+4+9}=\sqrt{14}$`],[R`$u-w=(2,4,-1)$`],[R`$d=\sqrt{4+16+1}=\sqrt{21}$`]],R`$\|u\|=\sqrt{14},\;d=\sqrt{21}$`),
R`مع الـ weighted $\langle u,v\rangle=7a_1b_1+5a_2b_2$: $\;\|u\|=\sqrt{7a_1^2+5a_2^2}$ و $d(u,v)=\sqrt{7(a_1-b_1)^2+5(a_2-b_2)^2}$.`,
ex(R`$p(x)=2-x+x^2$ و $q(x)=1+2x-x^2$ في $P_2$ مع $\langle p,q\rangle=a_0b_0+a_1b_1+a_2b_2$: أوجد $\|p\|$ و $d(p,q)$`,[[R`$\|p\|=\sqrt{2^2+(-1)^2+1^2}=\sqrt6$`],[R`$p-q=(2-1)+(-1-2)x+(1+1)x^2=1-3x+2x^2$`],[R`$d(p,q)=\sqrt{1+9+4}=\sqrt{14}$`]],R`$\|p\|=\sqrt6,\;d(p,q)=\sqrt{14}$`),
ex(R`مع الـ weighted: $u=(1,1)$ و $v=(0,3)$. أوجد $\|u\|$ و $d(u,v)$`,[[R`$\|u\|=\sqrt{7+5}=\sqrt{12}$`],[R`$u-v=(1,-2)$، $d=\sqrt{7(1)+5(4)}=\sqrt{27}$`]],R`$\sqrt{12}$ و $\sqrt{27}$`,1)]],
['Norm in $C[0,\\pi]$',[
R`لـ $f,g\in C[0,\pi]$ نعرّف $\langle f,g\rangle=\int_a^b f(x)g(x)\,dx$.`,
ex(R`أوجد $\|f\|$ إذا $f(x)=\cos x$ على $[0,\pi]$`,[[R`$\langle f,f\rangle=\int_0^\pi\cos^2x\,dx=\int_0^\pi\tfrac12(1+\cos2x)\,dx$`],[R`$=\tfrac12\left[x+\tfrac12\sin2x\right]_0^\pi=\tfrac12(\pi+0-0)=\tfrac\pi2$`]],R`$\|f\|=\sqrt{\pi/2}$`),
ex(R`كمّل: $\|g\|$ لـ $g=\sin x$، و $d(f,g)$`,[[R`$\int_0^\pi\sin^2x\,dx=\int_0^\pi\tfrac12(1-\cos2x)\,dx=\tfrac\pi2$، إذن $\|g\|=\sqrt{\pi/2}$`],[R`$\|f-g\|^2=\int_0^\pi(\cos x-\sin x)^2dx=\int_0^\pi(1-\sin2x)\,dx=\pi-0$`]],R`$d(f,g)=\sqrt\pi$`,1),
tip('الصفحة اللي بعد هذا المثال ناقصة في الملخص، فالجزء الثاني من عندي وتأكدت منه.')]],
['Angle & Orthogonal Vectors',[
def('Angle','$\\cos\\theta=\\dfrac{\\langle u,v\\rangle}{\\|u\\|\\,\\|v\\|}$ للمتجهات اللي مو صفرية.'),
def('Orthogonal','$u\\perp v$ إذا $\\langle u,v\\rangle=0$.'),
ex(R`أوجد الزاوية بين $u=(1,2)$ و $v=(-1,3)$`,[[R`$\langle u,v\rangle=-1+6=5$`],[R`$\|u\|=\sqrt5$، $\|v\|=\sqrt{10}=\sqrt2\sqrt5$`],[R`$\cos\theta=\dfrac{5}{\sqrt5\sqrt2\sqrt5}=\dfrac1{\sqrt2}$`]],R`$\theta=\pi/4$`),
ex(R`$A=[[2 0;0 -4]]$ و $B=[[0 1;-7 0]]$ مع $\langle A,B\rangle=a_1b_1+a_2b_2+a_3b_3+a_4b_4$`,[[R`$\langle A,B\rangle=(2)(0)+(0)(1)+(0)(-7)+(-4)(0)=0$`]],R`$A\perp B$`),
ex(R`أثبت أن $\sin x\perp\cos x$ في $C[0,\pi]$`,[[R`$\int_0^\pi\sin x\cos x\,dx=\left[\tfrac{\sin^2x}{2}\right]_0^\pi$`],[R`$=\tfrac{\sin^2\pi}{2}-\tfrac{\sin^20}{2}=0$`]],'orthogonal'),
ex(R`أوجد الزاوية بين $p=2-x+4x^2$ و $q=3+5x-x^2$`,[[R`$\|p\|=\sqrt{4+1+16}=\sqrt{21}$، $\|q\|=\sqrt{9+25+1}=\sqrt{35}$`],[R`$\langle p,q\rangle=6-5-4=-3$`],[R`$\cos\theta=\dfrac{-3}{\sqrt{735}}$`]],R`$\theta=\cos^{-1}\!\left(\tfrac{-3}{\sqrt{735}}\right)\approx96.35^\circ$`)]],
['Orthogonal & Orthonormal Sets',[
def('Orthogonal set','كل متجهين مختلفين فيها orthogonal.'),
def('Orthonormal set','orthogonal set وكل متجه طوله 1.'),
ex(R`$u_1=\tfrac1{\sqrt3}(1,1,0,1)$، $u_2=\tfrac1{\sqrt6}(1,-2,0,1)$، $u_3=\tfrac1{\sqrt6}(-1,0,2,1)$ في $\mathbb{R}^4$`,[
 [R`الأطوال: $\|u_1\|=\sqrt{\tfrac13(3)}=1$، $\|u_2\|=\sqrt{\tfrac16(6)}=1$، $\|u_3\|=\sqrt{\tfrac16(6)}=1$`],
 [R`$\langle u_1,u_2\rangle=\tfrac1{\sqrt{18}}(1-2+0+1)=0$`],[R`$\langle u_1,u_3\rangle=\tfrac1{\sqrt{18}}(-1+0+0+1)=0$`],[R`$\langle u_2,u_3\rangle=\tfrac16(-1+0+0+1)=0$`]],'orthonormal set'),
fix(R`الملخص سمّاها "orthonormal basis"، بس ثلاث متجهات ما تقدر تكون basis لـ $\mathbb{R}^4$ (تحتاج 4). الصحيح إنها <b>orthonormal set</b>.`),
ex(R`هل $\{(1,1),(1,-1)\}$ orthogonal؟ وكيف نخليها orthonormal؟`,[[R`$\langle(1,1),(1,-1)\rangle=1-1=0$، إذن orthogonal`],[R`نقسم كل واحد على طوله $\sqrt2$: $\tfrac1{\sqrt2}(1,1)$ و $\tfrac1{\sqrt2}(1,-1)$`]],'orthonormal بعد القسمة',1)]]],
z:[
[R`$\|(3,4)\|$ with the Euclidean inner product is`,['$7$','$5$','$25$','$\\sqrt7$'],1,R`$\sqrt{9+16}=5$`,0],
[R`$d(u,w)=$`,['$\\|u+w\\|$','$\\|u-w\\|$','$\\langle u,w\\rangle$','$\\|u\\|-\\|w\\|$'],1,'المسافة = طول الفرق.',0],
[R`$u=(1,2,3)$, $w=(-1,-2,4)$. Then $d(u,w)=$`,['$\\sqrt{14}$','$\\sqrt{21}$','$\\sqrt{17}$','$21$'],1,R`$u-w=(2,4,-1)$`,0],
[R`$\|\cos x\|$ in $C[0,\pi]$ is`,['$\\pi/2$','$\\sqrt{\\pi/2}$','$1$','$\\sqrt\\pi$'],1,R`$\int_0^\pi\cos^2x\,dx=\pi/2$`,1],
[R`The angle between $(1,2)$ and $(-1,3)$ is`,['$\\pi/2$','$\\pi/4$','$\\pi/3$','$0$'],1,R`$\cos\theta=1/\sqrt2$`,2],
[R`$u\perp v$ means`,['$\\langle u,v\\rangle=1$','$\\langle u,v\\rangle=0$','$\\|u\\|=\\|v\\|$','$u=-v$'],1,'تعريف التعامد.',2],
[R`An orthonormal set is orthogonal and`,['every vector has norm $1$','every vector is zero','it has exactly 3 vectors','its vectors are equal'],0,'كل متجه طوله 1.',3]]});

SCH.push({id:'f10',lec:'Summary · pages 46–47',t:'Linear Transformation',c:'green',
goal:'تثبت إن الدالة Linear Transformation بالشرطين، وتعرف كيف تثبت إنها مو linear.',
s:[
['Definition',[
def('Linear transformation',R`$T:V\to W$ بين linear spaces تكون linear إذا: (1) $T(u+v)=T(u)+T(v)$ لكل $u,v\in V$، و (2) $T(cu)=cT(u)$ لكل $c\in\mathbb{R}$.`),
tip(R`أي linear transformation لازم $T(0)=0$. لو طلع $T(0)\neq0$ فهي مو linear على طول.`)]],
['Example: $\\mathbb{R}^3\\to\\mathbb{R}^2$',[
ex(R`هل $T\left([[a;b;c]]\right)=[[3a+c;b-2c]]$ linear؟`,[
 [R`ناخذ $u=[[x_1;x_2;x_3]]$، $v=[[y_1;y_2;y_3]]$ و $c\in\mathbb{R}$`],
 [R`(1) $T(u+v)=[[3(x_1+y_1)+(x_3+y_3);(x_2+y_2)-2(x_3+y_3)]]=[[3x_1+x_3;x_2-2x_3]]+[[3y_1+y_3;y_2-2y_3]]=T(u)+T(v)$`],
 [R`(2) $T(cu)=[[3cx_1+cx_3;cx_2-2cx_3]]=c[[3x_1+x_3;x_2-2x_3]]=cT(u)$`]],R`$T$ linear transformation`)]],
['Example: The Derivative $P_2\\to P_1$',[
ex(R`هل $T(ax^2+bx+c)=2ax+b$ linear؟`,[
 [R`ناخذ $u=a_1x^2+b_1x+c_1$ و $v=a_2x^2+b_2x+c_2$ و $k\in\mathbb{R}$`],
 [R`(1) $T(u+v)=T\big((a_1+a_2)x^2+(b_1+b_2)x+(c_1+c_2)\big)=2(a_1+a_2)x+(b_1+b_2)$`],
 [R`$=(2a_1x+b_1)+(2a_2x+b_2)=T(u)+T(v)$`],
 [R`(2) $T(ku)=T(ka_1x^2+kb_1x+kc_1)=2ka_1x+kb_1=k(2a_1x+b_1)=kT(u)$`,'هذا الشرط في صفحة ناقصة من الملخص، فكمّلته']],R`$T$ linear (هي نفسها المشتقة)`),
fix(R`الملخص كاتب $T:R_2\to P_1$، والصحيح $T:P_2\to P_1$ لأن المدخل كثيرة حدود من الدرجة الثانية.`)]],
['A Map That Is Not Linear',[
ex(R`هل $T(x,y)=(x+1,\,y)$ linear؟`,[[R`$T(0,0)=(1,0)\neq(0,0)$`]],'مو linear',1),
ex(R`هل $T(x,y)=(x^2,\,y)$ linear؟`,[[R`نجرب $c=2$ و $u=(1,0)$: $T(2u)=T(2,0)=(4,0)$`],[R`بينما $2T(u)=2(1,0)=(2,0)$`]],R`$T(2u)\neq2T(u)$، مو linear`,1)]]],
z:[
[R`$T$ is linear if`,['$T(u+v)=T(u)+T(v)$ and $T(cu)=cT(u)$','$T(u)=u$','$T(0)=1$','$T(uv)=T(u)T(v)$'],0,'الشرطين.',0],
[R`If $T(0)\neq0$ then $T$ is`,['linear','not linear','the identity','invertible'],1,R`أي linear لازم $T(0)=0$.`,0],
[R`$T\left([[a;b;c]]\right)=[[3a+c;b-2c]]$, $T\left([[1;1;1]]\right)=$`,['$[[4;-1]]$','$[[3;1]]$','$[[4;3]]$','$[[2;-1]]$'],0,R`$3+1=4$ و $1-2=-1$`,1],
[R`$T(ax^2+bx+c)=2ax+b$ maps $P_2$ to`,['$P_2$','$P_1$','$\\mathbb{R}^3$','$P_3$'],1,'يطلع كثيرة حدود من الدرجة الأولى.',2],
[R`$T(x,y)=(x^2,y)$ is`,['linear','not linear','zero','the identity'],1,R`$T(2u)\neq2T(u)$`,3]]});

SCH.push({id:'f11',lec:'Summary · pages 48–50',t:'Eigenvalues & Eigenvectors',c:'pink',
goal:'تطلع الـ Characteristic polynomial، ومنها الـ Eigenvalues، وبعدها الـ Eigenvector لكل قيمة.',
s:[
['The Idea $Ax=\\lambda x$',[
R`$$Ax=\lambda x$$`,
tab([['الرمز','اسمه','بالعربي'],[['$A$','square matrix','مصفوفة مربعة'],['$\\lambda$','eigenvalue (scalar)','قيمة مميزة (ذاتية)'],['$x\\neq0$','eigenvector','متجه مميز (ذاتي)']]]),
R`<b>الخطوات:</b>`,
tab([['#','الخطوة','القانون'],[['1','Characteristic polynomial (المعادلة المميزة)','$p(\\lambda)=|A-\\lambda I|$'],['2','Eigenvalues','$p(\\lambda)=0$'],['3','Eigenvector لكل $\\lambda$',R`نحل $(A-\lambda I)x=0$`]]]),
tip('الـ eigenvector اتجاه ما يتغيّر لما نضربه في $A$، بس يتمدد أو ينكمش بمقدار $\\lambda$.')]],
['Worked Example',[
ex(R`أوجد الـ eigenvalues والـ eigenvectors لـ $A=[[1 2;2 1]]$`,[
 [R`(1) $p(\lambda)=|||1-\lambda 2;2 1-\lambda|||=(1-\lambda)^2-4$`],
 [R`$=1-2\lambda+\lambda^2-4=\lambda^2-2\lambda-3$`],
 [R`(2) $\lambda^2-2\lambda-3=0\Rightarrow(\lambda+1)(\lambda-3)=0$`],
 [R`$\lambda_1=-1,\;\lambda_2=3$`],
 [R`(3) عند $\lambda=-1$: $[[2 2|0;2 2|0]]\xrightarrow{-R_1+R_2}[[2 2|0;0 0|0]]$`],
 [R`$2x+2y=0\Rightarrow x=-y$، فالحلول $(x,y)=y(-1,1)$ و $v_1=[[-1;1]]$`],
 [R`عند $\lambda=3$: $[[-2 2|0;2 -2|0]]\xrightarrow{R_1+R_2}[[-2 2|0;0 0|0]]$`],
 [R`$-2x+2y=0\Rightarrow x=y$، فالحلول $y(1,1)$ و $v_2=[[1;1]]$`]],R`$\lambda_1=-1,\;v_1=[[-1;1]]$ و $\lambda_2=3,\;v_2=[[1;1]]$`),
ex(R`تأكد من $v_2$`,[[R`$Av_2=[[1 2;2 1]][[1;1]]=[[3;3]]=3[[1;1]]$ ✓`]],R`$Av_2=3v_2$`),
tip('أي مضاعف للـ eigenvector (غير الصفر) هو eigenvector كمان، عشان كذا نكتب واحد بسيط.'),
ex(R`أوجد الـ eigenvalues والـ eigenvectors لـ $A=[[4 1;2 3]]$`,[[R`$p(\lambda)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)$`],[R`عند $\lambda=2$: $[[2 1|0;2 1|0]]$، $2x+y=0$، $v_1=[[-1;2]]$`],[R`عند $\lambda=5$: $[[-1 1|0;2 -2|0]]$، $x=y$، $v_2=[[1;1]]$`]],R`$\lambda=2,\,5$`,1)]]],
z:[
[R`The characteristic polynomial is`,['$|A+\\lambda I|$','$|A-\\lambda I|$','$A-\\lambda$','$|A|-\\lambda$'],1,'$p(\\lambda)=|A-\\lambda I|$',0],
[R`Eigenvalues are the roots of`,['$p(\\lambda)=1$','$p(\\lambda)=0$','$|A|=0$','$Ax=0$'],1,'نساوي المعادلة المميزة بالصفر.',0],
[R`The characteristic polynomial of $[[1 2;2 1]]$ is`,['$\\lambda^2-2\\lambda-3$','$\\lambda^2+2\\lambda-3$','$\\lambda^2-3$','$\\lambda^2-2\\lambda+5$'],0,R`$(1-\lambda)^2-4$`,1],
[R`The eigenvalues of $[[1 2;2 1]]$ are`,['$1,\\,2$','$-1,\\,3$','$1,\\,-3$','$2,\\,2$'],1,R`$(\lambda+1)(\lambda-3)=0$`,1],
[R`An eigenvector of $[[1 2;2 1]]$ for $\lambda=3$ is`,['$[[1;-1]]$','$[[1;1]]$','$[[2;1]]$','$[[0;0]]$'],1,R`$x=y$`,1],
[R`The eigenvalues of $[[4 1;2 3]]$ are`,['$2,\\,5$','$1,\\,6$','$3,\\,4$','$-2,\\,-5$'],0,R`$\lambda^2-7\lambda+10$`,1]]});
