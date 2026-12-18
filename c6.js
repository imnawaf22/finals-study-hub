CH.push({id:'ch6',lec:'Lecture 12',t:'Inner Product Space',en:'Inner Product Space',c:'teal',lab:'ip',
goal:'تحفظ الشروط الخمسة، وتثبتها على متجهات وكثيرات حدود ودوال بنفس القالب.',
s:[
['What Is an Inner Product?',[
R`آلة تدخل فيها متجهين $u,v$ ويطلع لك <b>رقم</b> واحد، نكتبه $\langle u,v\rangle$. ومنه نقدر نقيس الطول والزاوية في الشابتر الجاي.`,
tab(['#','Condition','Name'],[['1',R`$\langle u,v\rangle=\langle v,u\rangle$`,'Symmetry'],['2',R`$\langle u+v,w\rangle=\langle u,w\rangle+\langle v,w\rangle$`,'Additivity'],['3',R`$\langle\alpha u,v\rangle=\alpha\langle u,v\rangle$`,'Homogeneity'],['4',R`$\langle u,u\rangle\geq0$`,'Positivity'],['5',R`$\langle u,u\rangle=0\iff u=0$`,'Positivity']]),
tip('للحفظ: <b>تبديل، توزيع، إخراج الرقم، موجب، صفر فقط للصفر</b>. فضاء خطي عليه inner product اسمه inner product space.')]],
['Euclidean & Weighted Inner Products',[
def('Euclidean inner product',R`$\langle u,v\rangle=u\cdot v=a_1b_1+a_2b_2+\dots+a_nb_n$`),
ex(R`أثبت أن $\langle u,v\rangle=a_1b_1+a_2b_2$ هو inner product على $\mathbb{R}^2$`,[[R`خذ $u=(a_1,a_2),\;v=(b_1,b_2),\;w=(c_1,c_2)$`],[R`(1) $a_1b_1+a_2b_2=b_1a_1+b_2a_2=\langle v,u\rangle$`],[R`(2) $(a_1+b_1)c_1+(a_2+b_2)c_2=(a_1c_1+a_2c_2)+(b_1c_1+b_2c_2)=\langle u,w\rangle+\langle v,w\rangle$`],[R`(3) $(\alpha a_1)b_1+(\alpha a_2)b_2=\alpha(a_1b_1+a_2b_2)=\alpha\langle u,v\rangle$`],[R`(4) $\langle u,u\rangle=a_1^2+a_2^2\geq0$`,'مجموع مربعات'],[R`(5) $a_1^2+a_2^2=0\iff a_1=a_2=0\iff u=0$`]],'تحققت الخمسة.'),
fix(R`في ورقة الدكتور السؤال على $\mathbb{R}^2$، لكن الحل مكتوب بثلاث عناصر ($a_3b_3$). الفكرة نفسها بالضبط، بس في الاختبار اكتب عدد العناصر حسب السؤال.`),
ex(R`أثبت الشروط لـ $\langle u,v\rangle=7a_1b_1+5a_2b_2$ (weighted)`,[[R`(1) $7a_1b_1+5a_2b_2=7b_1a_1+5b_2a_2$`],[R`(2) $7(a_1+b_1)c_1+5(a_2+b_2)c_2=(7a_1c_1+5a_2c_2)+(7b_1c_1+5b_2c_2)$`],[R`(3) $7(\alpha a_1)b_1+5(\alpha a_2)b_2=\alpha(7a_1b_1+5a_2b_2)$`],[R`(4) $7a_1^2+5a_2^2\geq0$`],[R`(5) $7a_1^2+5a_2^2=0\iff a_1=a_2=0$`]],'inner product، لأن الأوزان 7 و 5 <b>موجبة</b>.'),
ex(R`احسب $\langle u,v\rangle=7a_1b_1+5a_2b_2$ إذا $u=(1,2),\;v=(3,-1)$`,[[R`$7(1)(3)+5(2)(-1)=21-10$`]],'$11$',1),
ex(R`هل $\langle u,v\rangle=a_1b_1-a_2b_2$ inner product؟`,[[R`نختبر الشرط 4: خذ $u=(0,1)$`],[R`$\langle u,u\rangle=0-1=-1<0$`]],'لا، انكسر شرط Positivity.',1)]],
['Polynomials $P_2$',[
R`نعامل المعاملات كأنها عناصر متجه: $\langle p,q\rangle=a_0b_0+a_1b_1+a_2b_2$.`,
ex(R`أثبت أن $P_2$ مع $\langle p,q\rangle=a_0b_0+a_1b_1+a_2b_2$ inner product space`,[[R`$p=a_0+a_1x+a_2x^2,\;q=b_0+b_1x+b_2x^2,\;r=c_0+c_1x+c_2x^2$`],[R`(1) $a_0b_0+a_1b_1+a_2b_2=\langle q,p\rangle$`],[R`(2) $(a_0+b_0)c_0+(a_1+b_1)c_1+(a_2+b_2)c_2=\langle p,r\rangle+\langle q,r\rangle$`],[R`(3) $(\alpha a_0)b_0+(\alpha a_1)b_1+(\alpha a_2)b_2=\alpha\langle p,q\rangle$`],[R`(4) $a_0^2+a_1^2+a_2^2\geq0$ ، (5) تساوي صفر فقط إذا $p=0$`]],'نعم.'),
ex(R`$p=1+2x-x^2,\;q=3-x+4x^2$. احسب $\langle p,q\rangle$`,[[R`$(1)(3)+(2)(-1)+(-1)(4)=3-2-4$`]],'$-3$',1)]],
['Continuous Functions $C[a,b]$',[
R`هنا بدل الجمع نستخدم التكامل: $\langle f,g\rangle=\displaystyle\int_a^b f(x)g(x)\,dx$`,
ex(R`أثبت أنه inner product على $C[a,b]$`,[[R`(1) $\int_a^b fg\,dx=\int_a^b gf\,dx$`],[R`(2) $\int_a^b(f+g)h\,dx=\int_a^b fh\,dx+\int_a^b gh\,dx$`],[R`(3) $\int_a^b\alpha fg\,dx=\alpha\int_a^b fg\,dx$`],[R`(4) $\int_a^b(f(x))^2dx\geq0$`],[R`(5) $\int_a^b(f(x))^2dx=0\iff f(x)=0$`,'لأن $f$ متصلة']],'نعم، $C[a,b]$ inner product space.'),
ex(R`$f=x,\;g=x^2$ على $[0,1]$. احسب $\langle f,g\rangle$`,[[R`$\int_0^1x^3dx=\left[\frac{x^4}4\right]_0^1$`]],R`$\frac14$`,1)]]],
z:[
[R`$\langle u,v\rangle$ is always`,['a vector','a real number','a matrix','a set'],1,'نتيجة الضرب الداخلي رقم.',0],
[R`$\langle\alpha u,v\rangle=\alpha\langle u,v\rangle$ is the`,['symmetry axiom','additivity axiom','homogeneity axiom','positivity axiom'],2,'نطلع الرقم برا.',0],
[R`Euclidean: $u=(1,2,3),\;v=(4,0,-1)$. $\langle u,v\rangle=$`,['$1$','$7$','$(4,0,-3)$','$-1$'],0,'$4+0-3=1$',1],
[R`With $\langle u,v\rangle=7a_1b_1+5a_2b_2$, $\langle(1,1),(1,1)\rangle=$`,['$2$','$12$','$35$','$1$'],1,'$7+5$',1],
[R`$a_1b_1-a_2b_2$ is not an inner product because it fails`,['symmetry','homogeneity','positivity','additivity'],2,R`$\langle(0,1),(0,1)\rangle=-1$`,1],
[R`$p=2+x,\;q=1-3x$ with the $P_2$ product. $\langle p,q\rangle=$`,['$-1$','$5$','$2-3x^2$','$0$'],0,R`$(2)(1)+(1)(-3)=-1$`,2],
[R`On $C[0,1]$: $\langle 1,x\rangle=$`,['$1$',R`$\frac12$`,'$x$','$0$'],1,R`$\int_0^1x\,dx=\frac12$`,3],
[R`$\langle u,u\rangle=0$ holds if and only if`,['$u$ is a unit vector','$u=0$','$u=v$','always'],1,'الشرط الخامس.',0]]});
