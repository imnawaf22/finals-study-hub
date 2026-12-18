SCH.push({id:'f5',lec:'Summary · pages 19–22',t:'Systems of Linear Equations',c:'green',
goal:'تكتب النظام على شكل $AX=B$، وتحله بـ Gauss أو Gauss-Jordan، وتعرف من الـ rank هل له حل وحيد أو ما لا نهاية أو ما له حل، وتحله بالمعكوس.',
s:[
['Writing a System as $AX=B$',[
R`$$\begin{array}{rcl}2x+3y-z&=&7\\-x+y-2z&=&3\\2x-z&=&9\end{array}$$`,
R`نكتبه $AX=B$ حيث $A=[[2 3 -1;-1 1 -2;2 0 -1]]$ (مصفوفة المعاملات)، $X=[[x;y;z]]$، $B=[[7;3;9]]$.`,
warn(R`في المعادلة الثالثة ما فيه $y$، فنحط مكانه <b>0</b> في $A$.`),
def('Augmented matrix (المصفوفة الموسعة)','$[A|B]$: نلصق عمود الثوابت جنب مصفوفة المعاملات.'),
tab([['نوصلها لـ','اسم الطريقة','بعدها'],[['Row Echelon Form','Gaussian elimination (جاوس للحذف)','نعوّض من تحت لفوق'],['Reduced Row Echelon Form','Gauss-Jordan (جاوس جوردن)','الحل يطلع مباشرة']]])]],
['Solving the System from the File',[
R`الملخص كتب هذا النظام بس ما حله. هنا الحل كامل بطريقة Gauss-Jordan:`,
rw(R`حل النظام $2x+3y-z=7,\;-x+y-2z=3,\;2x-z=9$`,[[2,3,-1,7],[-1,1,-2,3],[2,0,-1,9]],3,0,R`$x=\tfrac{43}{15},\;y=-\tfrac23,\;z=-\tfrac{49}{15}$`),
ex(R`تأكد من الحل في المعادلة الثالثة`,[[R`$2x-z=\tfrac{86}{15}+\tfrac{49}{15}=\tfrac{135}{15}=9$ ✓`]],'الحل صحيح.')]],
['Homogeneous vs Inhomogeneous',[
tab([['النوع','الشكل','الحلول الممكنة'],[
 ['Inhomogeneous (غير متجانس)','$AX=B,\\;B\\neq0$','حل وحيد <b>أو</b> ما لا نهاية (consistent)، <b>أو</b> ما فيه حل (inconsistent)'],
 ['Homogeneous (متجانس)','$AX=0$','الحل الصفري (trivial) فقط، <b>أو</b> ما لا نهاية. ودايمًا consistent']]]),
def('Consistent (متوافق)','النظام له حل واحد على الأقل.'),
def('Inconsistent (غير متوافق)','النظام ما له حل.'),
tip(R`المتجانس دايمًا متوافق لأن $(0,0,0)$ حل له على طول.`)]],
['Rank & Number of Solutions',[
def('Rank (رتبة المصفوفة)','عدد الصفوف اللي مو أصفار بعد ما نوصلها لـ Row Echelon Form.'),
tab([['$[A|B]$ بعد التبسيط','الحالة','الشرط'],[
 [R`$[[1 2 3|4;0 1 7|8;0 0 1|9]]$`,'حل وحيد',R`$R(A)=R(A|B)=3=$ عدد المجاهيل`],
 [R`$[[1 2 3|4;0 1 7|8;0 0 0|9]]$`,'ما فيه حل',R`$R(A)=2<R(A|B)=3$`],
 [R`$[[1 2 3|4;0 1 7|8;0 0 0|0]]$`,'ما لا نهاية',R`$R(A)=R(A|B)=2<3$`]]]),
tip(R`الصف $[0\;0\;0\,|\,9]$ معناه $0=9$، وهذا مستحيل، عشان كذا ما فيه حل.`),
ex(R`النظام بعد التبسيط $[[1 -1 2|3;0 1 4|1;0 0 0|0]]$. كم حل له؟`,[[R`$R(A)=2$ و $R(A|B)=2$ وعدد المجاهيل 3.`],['الرتبتين متساويتين وأقل من عدد المجاهيل.']],'ما لا نهاية من الحلول',1)]],
['Solving with the Inverse',[
def('Theorem 1','لو $Ax=b$ متوافق، فله حل واحد بالضبط <b>أو</b> ما لا نهاية من الحلول.'),
def('Theorem 2',R`لو $A$ invertible ($n\times n$)، فلكل $b$ النظام $Ax=b$ له حل واحد بالضبط: $x=A^{-1}b$.`),
R`ليش؟ نضرب الطرفين من اليسار في $A^{-1}$: $\;A^{-1}Ax=A^{-1}b\Rightarrow x=A^{-1}b$.`,
ex(R`حل بالمعكوس: $x_1-2x_2+2x_3=3,\;2x_1+x_2+x_3=0,\;x_1+x_3=-2$`,[
 [R`$A=[[1 -2 2;2 1 1;1 0 1]]$ و $b=[[3;0;-2]]$`],
 [R`$|A|=1(1-0)+2(2-1)+2(0-1)=1$`,'المحدد مو صفر، إذن فيه معكوس.'],
 [R`بـ $[A|I]$ أو بالـ cofactors: $A^{-1}=[[1 2 -4;-1 -1 3;-1 -2 5]]$`],
 [R`$x=A^{-1}b=[[3+0+8;-3+0-6;-3+0-10]]=[[11;-9;-13]]$`],
 [R`تأكد: $11+18-26=3$ ✓، $22-9-13=0$ ✓، $11-13=-2$ ✓`]],R`$x_1=11,\;x_2=-9,\;x_3=-13$`),
tip('صفحة الحل لهذا المثال مو موجودة في الملخص، فحلّيته كامل وتأكدت منه بالتعويض.'),
ex(R`حل بالمعكوس: $2x+y=5,\;x+y=3$`,[[R`$A=[[2 1;1 1]]$، $|A|=1$، $A^{-1}=[[1 -1;-1 2]]$`],[R`$x=A^{-1}b=[[5-3;-5+6]]=[[2;1]]$`]],R`$x=2,\;y=1$`,1)]]],
z:[
[R`The coefficient matrix of $2x-z=9$ as a row is`,['$[2\\;-1\\;0]$','$[2\\;0\\;-1]$','$[2\\;-1\\;9]$','$[0\\;2\\;-1]$'],1,'ما فيه $y$، فمكانه 0.',0],
[R`Reducing $[A|B]$ to RREF is called`,['Gaussian elimination','Gauss-Jordan','Cramer','transpose'],1,'RREF = Gauss-Jordan.',0],
[R`A homogeneous system $AX=0$ is always`,['inconsistent','consistent','with no solution','with unique nonzero solution'],1,'الحل الصفري موجود دايمًا.',2],
[R`If $R(A)<R(A|B)$ the system has`,['a unique solution','infinitely many solutions','no solution','the trivial solution only'],2,'فيه صف مثل $0=9$.',3],
[R`3 unknowns and $R(A)=R(A|B)=2$. The system has`,['a unique solution','infinitely many solutions','no solution','exactly 2 solutions'],1,'الرتبة أقل من عدد المجاهيل.',3],
[R`If $A$ is invertible, the solution of $Ax=b$ is`,['$x=bA^{-1}$','$x=A^{-1}b$','$x=Ab$','$x=A^Tb$'],1,R`نضرب من اليسار في $A^{-1}$.`,4],
[R`A consistent system can NOT have exactly`,['one solution','two solutions','infinitely many solutions','the zero solution'],1,'يا حل واحد يا ما لا نهاية.',4]]});

SCH.push({id:'f6',lec:'Summary · pages 23–28',t:'Linear Space & Subspace',c:'teal',
goal:'تعرف $\\mathbb{R}^n$ والشروط العشرة للـ Linear Space، وتثبت إن مجموعة Subspace أو لا.',
s:[
['Euclidean Space $\\mathbb{R}^n$',[
def('$\\mathbb{R}^n$','كل الـ n-tuples المرتبة من أرقام حقيقية: $\\mathbb{R}^n=\\{(a_1,\\dots,a_n):a_i\\in\\mathbb{R}\\}$. اسمها Euclidean space of dimension n.'),
ex(R`إذا $u=(2,6,-4)$ و $v=(-1,3,5)$، أوجد $u+v$ و $u-v$ و $3u$ و $-2v$`,[[R`$u+v=(2-1,\,6+3,\,-4+5)=(1,9,1)$`],[R`$u-v=(2+1,\,6-3,\,-4-5)=(3,3,-9)$`],[R`$3u=(6,18,-12)$`],[R`$-2v=(2,-6,-10)$`]])]],
['The 10 Axioms of a Linear Space',[
R`<b>Linear space</b> $V$: مجموعة مو فاضية فيها جمع وضرب في رقم، وتحقق هذي الشروط لكل $u,v,w\in V$ ولكل $\alpha,\beta\in\mathbb{R}$:`,
tab([['#','الشرط','اسمه'],[
 ['1','$u+v\\in V$','Closed under addition'],['2','$u+v=v+u$','Commutative'],['3','$(u+v)+w=u+(v+w)$','Associative'],
 ['4','$u+0=0+u=u$','Additive identity'],['5','$u+(-u)=0$','Additive inverse'],['6','$\\alpha u\\in V$','Closed under scalar multiplication'],
 ['7','$(\\alpha\\beta)u=\\alpha(\\beta u)$','Associative (scalar)'],['8','$(\\alpha+\\beta)u=\\alpha u+\\beta u$','Distributive'],['9','$\\alpha(u+v)=\\alpha u+\\alpha v$','Distributive'],['10','$1\\cdot u=u$','Scalar identity']]]),
tip('خمسة للجمع (1 إلى 5) وخمسة للضرب في رقم (6 إلى 10).')]],
['Proving $\\mathbb{R}^2$ Is a Vector Space',[
R`صفحات الحل لهذا المثال ناقصة في الملخص، فهذا الإثبات كامل. نأخذ $u=(x_1,y_1)$، $v=(x_2,y_2)$، $w=(x_3,y_3)$ و $\alpha,\beta\in\mathbb{R}$:`,
ex(R`أثبت أن $\mathbb{R}^2$ vector space مع الجمع والضرب العاديين`,[
 [R`(1) $u+v=(x_1+x_2,\,y_1+y_2)\in\mathbb{R}^2$`],
 [R`(2) $u+v=(x_1+x_2,\,y_1+y_2)=(x_2+x_1,\,y_2+y_1)=v+u$`,'لأن جمع الأرقام تبديلي'],
 [R`(3) $(u+v)+w=(x_1+x_2+x_3,\,y_1+y_2+y_3)=u+(v+w)$`],
 [R`(4) $0=(0,0)$ و $u+0=(x_1,y_1)=u$`],
 [R`(5) $-u=(-x_1,-y_1)$ و $u+(-u)=(0,0)$`],
 [R`(6) $\alpha u=(\alpha x_1,\,\alpha y_1)\in\mathbb{R}^2$`],
 [R`(7) $(\alpha\beta)u=(\alpha\beta x_1,\,\alpha\beta y_1)=\alpha(\beta x_1,\,\beta y_1)=\alpha(\beta u)$`],
 [R`(8) $(\alpha+\beta)u=(\alpha x_1+\beta x_1,\,\alpha y_1+\beta y_1)=\alpha u+\beta u$`],
 [R`(9) $\alpha(u+v)=(\alpha x_1+\alpha x_2,\,\alpha y_1+\alpha y_2)=\alpha u+\alpha v$`],
 [R`(10) $1\cdot u=(x_1,y_1)=u$`]],R`كل الشروط العشرة تتحقق، إذن $\mathbb{R}^2$ vector space`)]],
['Subspace Test',[
def('Subspace','مجموعة جزئية $W$ من $V$ تكون هي نفسها linear space بنفس العمليات.'),
R`<b>يكفي نتأكد من 3 شروط:</b> (1) $0\in W$ يعني $W\neq\varnothing$، (2) $u+v\in W$، (3) $\alpha u\in W$.`,
ex(R`أثبت أن $X=\{(x,0):x\in\mathbb{R}\}$ subspace من $\mathbb{R}^2$`,[[R`ناخذ $u=(x_1,0)$، $v=(x_2,0)$ و $\alpha\in\mathbb{R}$`],[R`(1) $(0,0)\in X$`],[R`(2) $u+v=(x_1+x_2,\,0)\in X$`],[R`(3) $\alpha u=(\alpha x_1,\,0)\in X$`]],R`$X$ subspace من $\mathbb{R}^2$`),
ex(R`أثبت أن $W=\left\{[[a b;0 -a]]:a,b\in\mathbb{R}\right\}$ subspace من $M_{2\times2}$`,[[R`(1) $[[0 0;0 0]]\in W$ (ناخذ $a=b=0$)`],[R`(2) $u+v=[[a_1+a_2 b_1+b_2;0 -(a_1+a_2)]]\in W$`],[R`(3) $\alpha u=[[\alpha a_1 \alpha b_1;0 -\alpha a_1]]\in W$`]],R`$W$ subspace من $M_{2\times2}$`)]],
['When It Is Not a Subspace',[
R`يكفي <b>مثال واحد</b> يخالف شرط من الثلاثة.`,
ex(R`أثبت أن $W=\{(a,b):a\neq0,\;b\neq0\}$ مو subspace من $\mathbb{R}^2$`,[[R`$u=(2,3)\in W$ و $v=(-2,5)\in W$`],[R`$u+v=(0,8)\notin W$`,'لأن أول عنصر صار 0']],R`$W$ مو subspace`),
tip(R`وأسرع من كذا: $(0,0)\notin W$ أصلًا، فالشرط الأول خربان.`),
ex(R`هل $W=\{(x,y):y=x+1\}$ subspace من $\mathbb{R}^2$؟`,[[R`نجرب $(0,0)$: $0=0+1$؟ لا.`]],R`$(0,0)\notin W$، إذن مو subspace`,1)]]],
z:[
[R`If $u=(2,6,-4)$ and $v=(-1,3,5)$ then $u-v=$`,['$(1,9,1)$','$(3,3,-9)$','$(3,9,-9)$','$(1,3,1)$'],1,R`$(2+1,\,6-3,\,-4-5)$`,0],
[R`How many axioms define a linear space?`,['$3$','$5$','$8$','$10$'],3,'خمسة للجمع وخمسة للضرب.',1],
[R`$(\alpha+\beta)u=\alpha u+\beta u$ is called`,['commutative','distributive','associative','closure'],1,'خاصية التوزيع.',1],
[R`To test a subspace we check`,['only $u+v\\in W$','$0\\in W$, $u+v\\in W$, $\\alpha u\\in W$','all 10 axioms every time','only $\\alpha u\\in W$'],1,'ثلاث شروط تكفي.',3],
[R`$\{(x,0)\}$ in $\mathbb{R}^2$ is`,['a subspace','not a subspace','not closed under addition','empty'],0,'كل الشروط الثلاثة تتحقق.',3],
[R`$W=\{(a,b):a\neq0,b\neq0\}$ is not a subspace because`,['$(0,0)\\notin W$','it is infinite','it is in $\\mathbb{R}^2$','$a$ and $b$ are real'],0,'الصفر مو فيها، ومثال $(2,3)+(-2,5)$ يأكد.',4],
[R`$\{(x,y):y=x+1\}$ is`,['a subspace','not a subspace','equal to $\\mathbb{R}^2$','a zero space'],1,R`$(0,0)$ ما يحقق $y=x+1$.`,4]]});

SCH.push({id:'f7',lec:'Summary · pages 28–35',t:'Linear Combination & Independence',c:'yellow',
goal:'تكتب متجه كـ Linear Combination، وتحدد هل المتجهات Dependent أو Independent بالحل أو بالمحدد.',
s:[
['Linear Combination',[
def('Linear combination',R`$w$ هو linear combination من $v_1,\dots,v_n$ إذا فيه أرقام $\alpha_1,\dots,\alpha_n$ بحيث $w=\alpha_1v_1+\alpha_2v_2+\cdots+\alpha_nv_n$.`),
R`<b>مثال الملخص:</b> أثبت أن $v=(7,-2,2)$ linear combination من $v_1=(1,-1,0)$، $v_2=(0,1,1)$، $v_3=(2,0,1)$.`,
R`نكتب $(7,-2,2)=\alpha_1(1,-1,0)+\alpha_2(0,1,1)+\alpha_3(2,0,1)$، فتطلع المعادلات: $\alpha_1+2\alpha_3=7,\;-\alpha_1+\alpha_2=-2,\;\alpha_2+\alpha_3=2$.`,
tip('المتجهات $v_1,v_2,v_3$ تصير <b>أعمدة</b> المصفوفة، و $v$ هو عمود الثوابت.'),
rw(R`حل $[A|B]$`,[[1,0,2,7],[-1,1,0,-2],[0,1,1,2]],3,[['R1+R2','نصفّر تحت أول 1'],['-R2+R3','نصفّر تحت الـ 1 الثاني']],R`الصف الأخير: $-\alpha_3=-3\Rightarrow\alpha_3=3$. بعدها $\alpha_2+2(3)=5\Rightarrow\alpha_2=-1$، و $\alpha_1+2(3)=7\Rightarrow\alpha_1=1$.`),
ex(R`تأكد من الجواب`,[[R`$1(1,-1,0)-1(0,1,1)+3(2,0,1)$`],[R`$=(1,-1,0)+(0,-1,-1)+(6,0,3)=(7,-2,2)$ ✓`]],R`$v=v_1-v_2+3v_3$`),
ex(R`اكتب $(3,5)$ كـ linear combination من $(1,1)$ و $(1,-1)$`,[[R`$\alpha+\beta=3$ و $\alpha-\beta=5$`],[R`نجمع: $2\alpha=8\Rightarrow\alpha=4$، و $\beta=-1$`]],R`$(3,5)=4(1,1)-1(1,-1)$`,1)]],
['Dependent vs Independent',[
def('Linearly dependent','فيه أرقام $\\alpha_1,\\dots,\\alpha_n$ <b>واحد منها على الأقل مو صفر</b> و $\\alpha_1v_1+\\cdots+\\alpha_nv_n=0$.'),
def('Linearly independent','العلاقة $\\alpha_1v_1+\\cdots+\\alpha_nv_n=0$ تتحقق <b>بس</b> لو كل $\\alpha$ أصفار.'),
ex(R`$v_1=(2,-1,0,3)$، $v_2=(1,2,5,-1)$، $v_3=(7,-1,5,8)$: dependent ليش؟`,[[R`$3v_1+v_2-v_3=(6,-3,0,9)+(1,2,5,-1)-(7,-1,5,8)$`],[R`$=(0,0,0,0)$`]],'لقينا علاقة معاملاتها مو أصفار، إذن dependent'),
ex(R`$P_1=1-x$، $P_2=5+3x-2x^2$، $P_3=1+3x-x^2$: dependent ليش؟`,[[R`$3P_1-P_2+2P_3=3-3x-5-3x+2x^2+2+6x-2x^2$`],['$=0$']],'dependent'),
ex(R`أثبت أن $i=(1,0,0)$، $j=(0,1,0)$، $k=(0,0,1)$ independent`,[[R`$\alpha_1i+\alpha_2j+\alpha_3k=(\alpha_1,\alpha_2,\alpha_3)=(0,0,0)$`],[R`$\Rightarrow\alpha_1=\alpha_2=\alpha_3=0$`]],'independent')]],
['The Determinant Shortcut',[
def('Note',R`لو $A$ مربعة $n\times n$ فالنظام $Ax=0$: حله <b>الصفري بس</b> (independent) إذا $\det A\neq0$، و<b>ما لا نهاية</b> من الحلول (dependent) إذا $\det A=0$.`),
tip('حط المتجهات أعمدة في مصفوفة واحسب المحدد: غير صفر = independent، صفر = dependent.'),
ex(R`Exercise 1: هل $S=\{(1,-1),(2,0)\}$ dependent أو independent؟`,[[R`$\alpha_1(1,-1)+\alpha_2(2,0)=(0,0)$`],[R`$\alpha_1+2\alpha_2=0$ و $-\alpha_1=0$`],[R`$\alpha_1=0$، ونعوّض: $\alpha_2=0$`]],'independent'),
ex(R`Exercise 2: هل $1+x,\;3x+x^2,\;2+x-x^2$ في $P_2$ dependent أو independent؟`,[[R`نقارن معاملات $1,x,x^2$: $\alpha_1+2\alpha_3=0,\;\alpha_1+3\alpha_2+\alpha_3=0,\;\alpha_2-\alpha_3=0$`],[R`$\det A=|||1 0 2;1 3 1;0 1 -1|||=1(-3-1)-0+2(1-0)=-2\neq0$`]],'الحل الصفري بس، إذن independent'),
ex(R`Exercise 3: هل $v_1=(1,-2,3)$، $v_2=(5,6,-1)$، $v_3=(3,2,1)$ dependent أو independent؟`,[[R`$\alpha_1+5\alpha_2+3\alpha_3=0,\;-2\alpha_1+6\alpha_2+2\alpha_3=0,\;3\alpha_1-\alpha_2+\alpha_3=0$`],[R`$\det A=|||1 5 3;-2 6 2;3 -1 1|||=1(6+2)-5(-2-6)+3(2-18)$`],[R`$=8+40-48=0$`],[R`علاقة فعلية: $v_1+v_2-2v_3=(0,0,0)$`]],'dependent'),
fix(R`في Exercise 3 السؤال كاتب $v_2=(5,6,1)$ والحل يستخدم $(5,6,-1)$. الحل هنا على $(5,6,-1)$ مثل الملخص. لو كان فعلًا $(5,6,1)$ يطلع المحدد $-16$ والمتجهات independent. وكمان في السطر الثاني من المحدد مكتوب $5(-1-6)$ والصحيح $5(-2-6)$، والنتيجة النهائية 0 صحيحة.`),
ex(R`هل $(1,2)$ و $(2,4)$ independent؟`,[[R`$|||1 2;2 4|||=4-4=0$`],[R`وفعلًا $(2,4)=2(1,2)$`]],'dependent',1)]]],
z:[
[R`$w$ is a linear combination of $v_1,v_2$ if`,['$w=v_1v_2$','$w=\\alpha_1v_1+\\alpha_2v_2$ for some scalars','$w\\perp v_1$','$w=0$'],1,'تعريف الـ linear combination.',0],
[R`$(7,-2,2)=\alpha_1(1,-1,0)+\alpha_2(0,1,1)+\alpha_3(2,0,1)$. Then $\alpha_3=$`,['$1$','$-1$','$3$','$2$'],2,R`من الصف الأخير $-\alpha_3=-3$.`,0],
[R`Vectors are linearly independent if $\sum\alpha_iv_i=0$ gives`,['some $\\alpha_i\\neq0$','all $\\alpha_i=0$ only','$\\alpha_i=1$','no solution'],1,'الحل الصفري بس.',1],
[R`If $3v_1+v_2-v_3=0$ then $\{v_1,v_2,v_3\}$ is`,['independent','dependent','orthonormal','a basis'],1,'علاقة معاملاتها مو أصفار.',1],
[R`Three vectors in $\mathbb{R}^3$ as columns give $\det=0$. They are`,['independent','dependent','orthogonal','unit vectors'],1,'المحدد صفر = ما لا نهاية من الحلول.',2],
[R`$\{(1,-1),(2,0)\}$ is`,['dependent','independent','zero','not in $\\mathbb{R}^2$'],1,R`$\alpha_1=\alpha_2=0$ بس.`,2],
[R`$|||1 0 2;1 3 1;0 1 -1|||=$`,['$2$','$-2$','$0$','$-4$'],1,R`$1(-4)-0+2(1)=-2$`,2]]});
