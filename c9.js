CH.push({id:'ch9',lec:'Lecture 15',t:'Eigenvalues & Eigenvectors',en:'Eigenvalues & Eigenvectors',c:'purple',lab:'eig',
goal:'تطلع characteristic polynomial ثم eigenvalues ثم eigenvectors لمصفوفة 2×2 و 3×3 بنفس الخطوات.',
s:[
['The Idea: $Ax=\\lambda x$',[
R`عادةً لما نضرب مصفوفة في متجه يتغير اتجاهه. بس فيه متجهات مميزة <b>ما يتغير اتجاهها</b>، بس تطول أو تقصر أو تنعكس. هذا هو الـ eigenvector، والرقم اللي ضربه هو الـ eigenvalue.`,
R`$$\underbrace{A}_{\text{square matrix}}\;\underbrace{x}_{\text{eigenvector}}=\underbrace{\lambda}_{\text{eigenvalue}}\;x\qquad(x\neq0)$$`,
tab(['Step','Formula'],[['1. Characteristic polynomial',R`$p(\lambda)=|A-\lambda I|$`],['2. Eigenvalues',R`حل $p(\lambda)=0$`],['3. Eigenvectors',R`لكل $\lambda$ حل $(A-\lambda I)x=0$`]]),
tip(R`$|A-\lambda I|$ و $|\lambda I-A|$ يعطون نفس الـ eigenvalues. الدكتور يستخدم الاثنين. لـ 2×2 فيه اختصار: $p(\lambda)=\lambda^2-Tr(A)\,\lambda+|A|$.`)]],
['2×2 Matrices',[
ex(R`أوجد eigenvalues و eigenvectors لـ $A=[[6 3;-2 1]]$`,[
[R`$|A-\lambda I|=|||6-\lambda 3;-2 1-\lambda|||=(6-\lambda)(1-\lambda)+6=\lambda^2-7\lambda+12$`],[R`$(\lambda-3)(\lambda-4)=0\Rightarrow\lambda=3,\;4$`],[R`<b>$\lambda=3$:</b> $\;6x+3y=3x\Rightarrow y=-x$`,R`المتجه $[[1;-1]]$`],[R`<b>$\lambda=4$:</b> $\;6x+3y=4x\Rightarrow-2x=3y$`,R`المتجه $[[3;-2]]$`]],R`$\lambda=3:\;k[[1;-1]]\qquad\lambda=4:\;k[[3;-2]]\qquad(k\neq0)$`),
tip(R`<b>حيلة الدكتور:</b> إذا وصلت إلى $-2x=3y$، الرقم اللي جنب $x$ يروح مكان $y$ والعكس: $[[3;-2]]$. وتأكد دايم: $A[[3;-2]]=[[12;-8]]=4[[3;-2]]$ ✓`),
ex(R`أوجد characteristic polynomial و eigenvalues و eigenvectors لـ $A=[[1 2;4 3]]$`,[[R`$|||\lambda-1 -2;-4 \lambda-3|||=(\lambda-1)(\lambda-3)-8=\lambda^2-4\lambda-5$`],[R`$(\lambda-5)(\lambda+1)=0\Rightarrow\lambda=5,\;-1$`],[R`<b>$\lambda=5$:</b> $\;x+2y=5x\Rightarrow y=2x$`],[R`<b>$\lambda=-1$:</b> $\;x+2y=-x\Rightarrow y=-x$`]],R`$\lambda=5:\;[[1;2]]\qquad\lambda=-1:\;[[1;-1]]$`),
fix(R`<b>سلايد 18 و 19:</b> $\lambda I$ الصحيحة $[[\lambda 0;0 \lambda]]$، والمعادلة الثانية لـ $\lambda=5$ هي $4x+3y=5y$ مو $=y$. النتائج صحيحة.`),
ex(R`أوجد eigenvalues لـ $[[4 1;2 3]]$`,[[R`$Tr=7,\;|A|=10\Rightarrow\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$`]],R`$\lambda=5,\;2$`,1)]],
['Triangular Matrices: The Answer Is Ready',[
tip('eigenvalues لأي مصفوفة upper أو lower triangular أو diagonal = <b>عناصر القطر</b>.'),
ex(R`$A=[[1 1 1 1;0 1 1 1;0 0 1 1;0 0 0 1]]$`,[[R`$|\lambda I-A|=(\lambda-1)^4$`]],R`$\lambda=1$ مكررة 4 مرات.`),
tab(['Quick Fact','Example'],[[R`$A=kI$ كل الـ eigenvalues تساوي $k$`,R`$5I\Rightarrow\lambda=5$`],[R`$A^T$ لها نفس eigenvalues حقت $A$`,'—'],[R`مجموع الـ eigenvalues = $Tr(A)$`,R`فوق: $3+4=7=6+1$`],[R`حاصل ضربهم = $|A|$`,R`$3\times4=12=|A|$`]])]],
['3×3 Matrices',[
ex(R`$A=[[5 4 2;4 5 2;2 2 2]]$`,[[R`$|\lambda I-A|=(\lambda-1)^2(\lambda-10)\Rightarrow\lambda=1,1,10$`,R`تحقق: $1+1+10=12=Tr(A)$ ✓`],[R`<b>$\lambda=1$:</b> كل الصفوف تصير مضاعفات $2x_1+2x_2+x_3=0$`,R`متغيرين أحرار: $x_2=s,\;x_3=2t\Rightarrow x_1=-s-t$`],[R`$x=s[[-1;1;0]]+t[[-1;0;2]]$`],[R`<b>$\lambda=10$:</b> $\;x_1=2r,\;x_2=2r,\;x_3=r$`]],R`$\lambda=1:\;s[[-1;1;0]]+t[[-1;0;2]]\qquad\lambda=10:\;r[[2;2;1]]$`),
ex(R`$A=[[0 1 2;2 3 0;0 4 5]]$`,[[R`$|\lambda I-A|=(\lambda-1)^2(\lambda-6)\Rightarrow\lambda=1,1,6$`],[R`<b>$\lambda=1$:</b> $\;-x_1+x_2+2x_3=0,\;\;2x_1+2x_2=0,\;\;4x_2+4x_3=0$`,R`$x_2=-x_1,\;x_3=-x_2$`],[R`<b>$\lambda=6$:</b> $\;2x_1=3x_2,\;\;x_3=4x_2$`,R`خذ $x_2=2$`]],R`$\lambda=1:\;t[[1;-1;1]]\qquad\lambda=6:\;r[[3;2;8]]$`),
R`لاحظ الفرق: $\lambda=1$ مكررة مرتين في المثالين، في الأول أعطت متجهين مستقلين، وفي الثاني متجه واحد بس.`,
ex(R`$A=[[6 8 4;-2 -2 -2;-1 -2 1]]$`,[[R`$|\lambda I-A|=|||\lambda-6 -8 -4;2 \lambda+2 2;1 2 \lambda-1|||=(\lambda-1)(\lambda-2)^2$`,R`تحقق: $1+2+2=5=6-2+1$ ✓`],[R`<b>$\lambda=1$:</b> متجه واحد $[[-4;2;1]]$`],[R`<b>$\lambda=2$:</b> كل الصفوف مضاعفات $x_1+2x_2+x_3=0$، متغيرين أحرار`]],R`$\lambda=1:\;r[[-4;2;1]]\qquad\lambda=2:\;s[[-2;1;0]]+t[[-1;0;1]]$`),
fix(R`<b>خطأ مهم في السلايد 24:</b> مكتوب $(\lambda-1)^2(\lambda-2)$ و $\lambda=1,1,2$. الصحيح $(\lambda-1)(\lambda-2)^2$ و <b>$\lambda=1,2,2$</b>، لأن المجموع لازم يساوي $Tr(A)=5$. وهذا يتفق مع كلام السلايد نفسه إن $\lambda=2$ لها بُعد 2. وكمان العنصر الأوسط $\lambda+2$ مو $\lambda-2$.`)]]],
z:[
[R`The characteristic polynomial of $[[2 1;1 2]]$ is`,[R`$\lambda^2-4\lambda+3$`,R`$\lambda^2+4\lambda+3$`,R`$\lambda^2-4\lambda+5$`,R`$\lambda^2-3$`],0,R`$Tr=4,\;|A|=3$`,1],
[R`Eigenvalues of $[[3 7;0 -2]]$ are`,['$3,-2$','$3,7$','$7,0$','$1,-6$'],0,'مثلثية، ناخذ القطر.',2],
[R`An eigenvector must be`,['zero','nonzero','a unit vector','orthogonal to $A$'],1,'الصفر يحقق المعادلة دايم، فما نحسبه.',0],
[R`If $A[[1;2]]=[[5;10]]$ then the eigenvalue is`,['$2$','$5$','$10$','$\\frac12$'],1,R`$5[[1;2]]$`,0],
[R`The eigenvalues of $A$ are $2$ and $5$. Then $|A|=$`,['$7$','$10$','$3$','$25$'],1,'حاصل ضربهم.',2],
[R`For $\lambda=4$ you get $x=3y$. An eigenvector is`,[R`$[[1;3]]$`,R`$[[3;1]]$`,R`$[[4;1]]$`,R`$[[-3;1]]$`],1,R`إذا $y=1$ يصير $x=3$.`,1],
[R`Eigenvalues of $A^T$ are`,['the negatives','the inverses','the same as $A$','all zero'],2,R`لأن $|A^T-\lambda I|=|A-\lambda I|$`,2],
[R`$A$ is $3\times3$ with $Tr(A)=5$ and two eigenvalues $1,2$. The third is`,['$1$','$2$','$0$','$5$'],1,'$5-1-2=2$',3]],
e:[['Find the Eigenvalues (Slide 35)'],
[R`(1) $[[2 7;7 2]]$`,R`$\lambda^2-4\lambda-45=(\lambda-9)(\lambda+5)\Rightarrow\lambda=9,-5$. المتجهات $[[1;1]]$ و $[[1;-1]]$.`],
[R`(2) $[[3 -2;1 -1]]$`,R`$\lambda^2-2\lambda-1=0\Rightarrow\lambda=1\pm\sqrt2$`],
[R`(3) $[[5 3;-4 4]]$`,R`$\lambda^2-9\lambda+32=0$، المميز $81-128=-47<0$، إذن مركبة: $\lambda=\frac{9\pm i\sqrt{47}}2$. ما فيه eigenvalues حقيقية.`],
[R`(4) $[[0 0 0;0 2 5;0 0 -1]]$`,R`مثلثية: $\lambda=0,\;2,\;-1$`],
[R`(5) $[[4 0 0;0 0 0;1 0 -3]]$`,R`مثلثية سفلى: $\lambda=4,\;0,\;-3$`]]});
