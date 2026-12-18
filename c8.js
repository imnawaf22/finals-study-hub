CH.push({id:'ch8',lec:'Lecture 14',t:'Linear Transformation',en:'Linear Transformation',c:'yellow',lab:'tr',
goal:'تثبت أو تنفي إن $T$ خطي بشرطين، وتعرف من شكل الدالة الجواب قبل ما تبدأ.',
s:[
['What Is a Linear Transformation?',[
R`$T:V\to W$ دالة تاخذ متجه وتطلع متجه. نسميها <b>linear</b> إذا ما يفرق معها: تجمع قبل أو بعد، تضرب قبل أو بعد.`,
tab(['#','Condition'],[['1',R`$T(u+v)=T(u)+T(v)$ لكل $u,v\in V$`],['2',R`$T(cu)=c\,T(u)$ لكل $c\in\mathbb{R}$`]]),
tip(R`<b>اختبار الثانية الواحدة:</b> احسب $T(0)$. إذا طلع غير الصفر فهو <b>مو خطي</b> أكيد. وإذا طلع صفر، لازم تكمل الشرطين.`),
tab(['Signs It Is Linear','Signs It Is Not Linear'],[[R`$3a+c,\;\;b-2c,\;\;2x-y$ (كل متغير مضروب في رقم وبس)`,R`$x+1$ ، $x^2$ ، $xy$ ، $\cos x$ ، $|x|$`]])]],
['Linear Examples',[
ex(R`هل $T:\mathbb{R}^3\to\mathbb{R}^2$ خطي؟ $T\left([[a;b;c]]\right)=[[3a+c;b-2c]]$`,[
[R`خذ $u=[[x_1;x_2;x_3]],\;v=[[y_1;y_2;y_3]]$`],[R`(1) $T(u+v)=[[3(x_1+y_1)+(x_3+y_3);(x_2+y_2)-2(x_3+y_3)]]=[[3x_1+x_3;x_2-2x_3]]+[[3y_1+y_3;y_2-2y_3]]=T(u)+T(v)$`],[R`(2) $T(cu)=[[3cx_1+cx_3;cx_2-2cx_3]]=c[[3x_1+x_3;x_2-2x_3]]=cT(u)$`]],'نعم، linear transformation.'),
ex(R`هل $T:P_2\to P_1$ خطي؟ $T(ax^2+bx+c)=2ax+b$`,[['لاحظ: هذا هو <b>الاشتقاق</b>.'],[R`(1) $T(u+v)=2(a_1+a_2)x+(b_1+b_2)=(2a_1x+b_1)+(2a_2x+b_2)=T(u)+T(v)$`],[R`(2) $T(cu)=2ca_1x+cb_1=c(2a_1x+b_1)=cT(u)$`]],'نعم خطي.'),
ex(R`$T(x,y)=(2x-y,\;x+3y)$. هل هو خطي؟`,[[R`(1) $T(u+v)=(2(x_1+x_2)-(y_1+y_2),\;(x_1+x_2)+3(y_1+y_2))=T(u)+T(v)$`],[R`(2) $T(cu)=(2cx-cy,\;cx+3cy)=c(2x-y,\;x+3y)$`]],'نعم خطي.',1)]],
['Non-linear Examples',[
ex(R`$T\left([[x_1;x_2]]\right)=[[x_1+1;x_2+3]]$`,[
[R`السريع: $T(0)=[[1;3]]\neq0$`],[R`(1) $T(u+v)=[[x_1+y_1+1;x_2+y_2+3]]$ لكن $T(u)+T(v)=[[x_1+y_1+2;x_2+y_2+6]]$`],[R`(2) $T(cu)=[[cx_1+1;cx_2+3]]$ لكن $cT(u)=[[cx_1+c;cx_2+3c]]$`]],'مو خطي.'),
ex(R`$T\left([[x;y]]\right)=[[\cos{x};\sin{y}]]$`,[[R`السريع: $T(0)=[[1;0]]\neq0$`,R`لأن $\cos0=1$`],[R`(1) $\cos(x_1+x_2)=\cos x_1\cos x_2-\sin x_1\sin x_2\neq\cos x_1+\cos x_2$`],[R`(2) $\cos(cx_1)\neq c\cos x_1$`]],'مو خطي.'),
ex(R`$T\left([[x;y]]\right)=[[x^2+y^2;xy]]$`,[[R`$T(0)=0$، ما يكفي، نكمل.`],[R`(1) $(x_1+x_2)^2+(y_1+y_2)^2\neq x_1^2+y_1^2+x_2^2+y_2^2$`,R`بسبب الحدود $2x_1x_2+2y_1y_2$`],[R`(2) $T(cu)=[[c^2(x_1^2+y_1^2);c^2x_1y_1]]=c^2T(u)\neq cT(u)$`]],'مو خطي، مع إن $T(0)=0$.'),
tip('لنفي الخطية يكفي <b>مثال بالأرقام</b>. مثلًا هنا $u=(1,0)$ و $c=2$: $T(2,0)=(4,0)$ لكن $2T(1,0)=(2,0)$.')]]],
z:[
[R`$T$ is linear if`,[R`$T(u+v)=T(u)T(v)$`,R`$T(u+v)=T(u)+T(v)$ and $T(cu)=cT(u)$`,R`$T(0)=1$`,R`$T(cu)=c^2T(u)$`],1,'الشرطين مع بعض.',0],
[R`$T(x,y)=(x+2,y)$ is`,['linear','not linear','linear only if $x=0$','a projection'],1,'$T(0,0)=(2,0)\\neq(0,0)$',2],
[R`If $T$ is linear then $T(0)=$`,['$1$','$0$','$T(1)$','undefined'],1,R`من الشرط 2 بحط $c=0$.`,0],
[R`Which map is linear?`,['$T(x,y)=(xy,y)$','$T(x,y)=(3x,x-y)$','$T(x,y)=(x^2,y)$','$T(x,y)=(x,y+1)$'],1,'كل متغير مضروب في رقم وبس.',1],
[R`$T$ linear, $T(u)=(1,2)$, $T(v)=(3,-1)$. $T(2u+v)=$`,['$(5,3)$','$(4,1)$','$(5,1)$','$(7,0)$'],0,'$2(1,2)+(3,-1)=(5,3)$',0],
[R`$T(x,y)=(x^2+y^2,xy)$ satisfies $T(cu)=$`,['$cT(u)$','$c^2T(u)$','$T(u)$','$0$'],1,'عشان كذا مو خطي.',2],
[R`$T(ax^2+bx+c)=2ax+b$ is`,['not linear','linear (differentiation)','linear only on $P_1$','undefined'],1,'الاشتقاق يوزع على الجمع ويطلع الثابت.',1],
[R`$T(0)=0$ means that $T$`,['is surely linear','may or may not be linear','is not linear','is the identity'],1,R`مثال: $x^2$ يعطي صفر عند الصفر ومو خطي.`,0]]});
