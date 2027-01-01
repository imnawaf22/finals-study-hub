/* CS2106 Object Oriented Programming II (Java): every chapter as bilingual slide lessons, code quizzes after each lesson, and a Question Bank. Routes #cs2106, #cs2106-<chapter>, #cs2106qb. */
{
const J=String.raw;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dedent=s=>{const L=String(s).replace(/^\n+|\s+$/g,'').split('\n'),m=Math.min(...L.filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length));return L.map(l=>l.slice(m)).join('\n')};
const KW='abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|final|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|true|false|try|void|while';
const TOK=new RegExp(`(//.*$)|("(?:\\\\.|[^"\\\\])*")|('(?:\\\\.|[^'\\\\])')|(@\\w+)|\\b(${KW})\\b|\\b(\\d+(?:\\.\\d+)?[LlFfDd]?)\\b|\\b([A-Z]\\w*)\\b`,'g');
function hl(line){let o='',last=0;line.replace(TOK,(m,c,s,ch,an,k,n,t,i)=>{o+=esc(line.slice(last,i));const cl=c?'cc':s||ch?'cs':an?'ca':k?'ck':n?'cn':'ct';o+=`<span class="${cl}">${esc(m)}</span>`;last=i+m.length;return m});return o+esc(line.slice(last))}
const CODE=(c,title)=>{const L=dedent(c).split('\n');return `<div class="code"><div class="chd"><span>${title||'Java'}</span><i></i><i></i><i></i></div><ol>${L.map(l=>`<li style="--i:${l.match(/^ */)[0].length+2}">${hl(l)||' '}</li>`).join('')}</ol></div>`};
const OUT=s=>`<div class="out"><b>Output</b><pre>${esc(dedent(s))}</pre></div>`;
const X=(en,ar)=>`<div class="tx"><div class="le">${en}</div><div class="la">${ar}</div></div>`;
const Xi=(en,ar)=>`<span class="le">${en}</span><span class="la">${ar}</span>`;
const D=(term,en,ar)=>`<div class="def"><p class="en"><b>${term}:</b> ${en}</p><p class="la"><b>يعني:</b> ${ar}</p></div>`;
const T=(h,r)=>`<div class="scroll"><table class="t"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const L=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const TIP=(en,ar)=>`<div class="tip"><b>${Xi('Remember:','للحفظ:')}</b> ${Xi(en,ar)}</div>`;
const TRAP=(en,ar)=>`<div class="warn"><b>${Xi('Exam trap:','انتبه في الاختبار:')}</b> ${Xi(en,ar)}</div>`;
const FIX=(en,ar)=>`<div class="warn fixn"><b>${Xi('Slide correction:','تصحيح للسلايد:')}</b> ${Xi(en,ar)}</div>`;
const FIN=s=>`<div class="fin"><b>${Xi('Final answer','الجواب النهائي')}</b><span>${s}</span></div>`;
const EX=(qen,qar,code,sen,sar,fin)=>`<div class="ex"><div class="h"><span class="tag m">${Xi('Example','مثال')}</span><div>${Xi(qen,qar)}</div></div>${code?CODE(code):''}<div class="sol"><b>${Xi('How to solve:','طريقة الحل:')}</b>${X(sen,sar)}</div>${fin?FIN(fin):''}</div>`;
const FIG=(svg,cap)=>`<figure class="fig">${svg}${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
const SV=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" style="max-width:${w}px"><defs><marker id="ah6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><marker id="tri6" viewBox="-1 -1 14 14" refX="11" refY="6" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path d="M0 0L12 6L0 12z" fill="#fff" stroke="currentColor" stroke-width="1.3"/></marker><marker id="dia6" viewBox="-1 -1 18 12" refX="16" refY="5" markerWidth="18" markerHeight="12" orient="auto-start-reverse"><path d="M0 5L8 0L16 5L8 10z" fill="currentColor"/></marker><marker id="odia6" viewBox="-1 -1 18 12" refX="16" refY="5" markerWidth="18" markerHeight="12" orient="auto-start-reverse"><path d="M0 5L8 0L16 5L8 10z" fill="#fff" stroke="currentColor" stroke-width="1.3"/></marker></defs>${b}</svg>`;
const BX=(x,y,w,h,t,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="r${k}"/>${t!=null&&t!==''?`<text x="${x+w/2}" y="${y+h/2}">${t}</text>`:''}`;
const LNK=(x1,y1,x2,y2,k='ah6',d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln${d}" marker-end="url(#${k})"/>`;
const TX=(x,y,t,k='')=>`<text x="${x}" y="${y}"${k?` class="${k}"`:''}>${t}</text>`;
/* UML class box: name, attributes[], methods[] */
const UC=(x,y,w,name,at,me)=>{const h1=26,h2=Math.max(1,at.length)*18+8,h3=Math.max(1,me.length)*18+8;let s=`<rect x="${x}" y="${y}" width="${w}" height="${h1+h2+h3}" class="r"/><line x1="${x}" y1="${y+h1}" x2="${x+w}" y2="${y+h1}" class="ln"/><line x1="${x}" y1="${y+h1+h2}" x2="${x+w}" y2="${y+h1+h2}" class="ln"/>`+TX(x+w/2,y+13,name,'k');at.forEach((a,i)=>s+=`<text x="${x+8}" y="${y+h1+14+i*18}" class="l">${a}</text>`);me.forEach((a,i)=>s+=`<text x="${x+8}" y="${y+h1+h2+14+i*18}" class="l">${a}</text>`);return s};
const S=(id,t,sl,q)=>({id,t,sl,q});
/* quiz item: [kind, code, question, options, correct, explanation EN, explanation AR]  kind: o = output, e = find the error, c = concept, f = fill the blank */

const CH=[
{id:'cls',n:1,w:'Week 3',t:'Classes, Objects and Constructors',ar:'الكلاس والأوبجكت والـ Constructor',c:'blue',
one:['A class is a blueprint; an object is a real instance made from it with new. A constructor runs automatically when the object is created and gives its fields their first values.','الـ class هو المخطط (blueprint)، والـ object نسخة حقيقية نصنعها منه بـ new. والـ constructor يشتغل تلقائيًا وقت إنشاء الأوبجكت ويعطي الـ fields قيمها الأولى.'],
L:[
S('co','Classes and Objects',[
['What is a Class? What is an Object?',D('Class','A blueprint (template) that defines the attributes (data) and methods (behaviour) common to all objects of one kind.','مخطط يحدّد البيانات (attributes) والأفعال (methods) اللي يشترك فيها كل الأوبجكتات من نفس النوع.')+D('Object','An instance of a class. Each object has its own values for the attributes.','نسخة من الـ class، ولكل أوبجكت قيمه الخاصة.')+T([Xi('Class','الكلاس'),Xi('Objects','الأوبجكتات')],[['Person','Alice, Bob'],['Dog','my dog, your dog'],['Circle',Xi('a circle with radius 5, a circle with radius 9','دائرة نصف قطرها 5، ودائرة نصف قطرها 9')]])+X('A class has two kinds of <b>members</b>: <b>attributes</b> (instance variables / fields) and <b>methods</b>. The values of the attributes can be different for every object, that is why they are called <i>instance</i> variables. The main benefit of classes is <b>reusability</b>.','الـ class فيه نوعين من الـ <b>members</b>: <b>attributes</b> (instance variables أو fields) و <b>methods</b>. قيم الـ attributes تختلف من أوبجكت لثاني، عشان كذا اسمها <i>instance</i> variables. وأهم فايدة للـ class هي <b>إعادة الاستخدام (reusability)</b>.')],
['Declaring a Class and Creating Objects',CODE(J`
public class Circle {
    double radius = 1.0;          // attribute (field)

    double findArea() {           // method
        return radius * radius * 3.14159;
    }
}`,'Circle.java')+T([Xi('Step','الخطوة'),Xi('Syntax','الطريقة'),Xi('Example','مثال')],[[Xi('1. Declare a reference','١. تعريف متغيّر مرجعي'),'<code>ClassName ref;</code>','<code>Circle myCircle;</code>'],[Xi('2. Create the object','٢. إنشاء الأوبجكت'),'<code>ref = new ClassName();</code>','<code>myCircle = new Circle();</code>'],[Xi('1 + 2 in one step','الاثنين بخطوة وحدة'),'<code>ClassName ref = new ClassName();</code>','<code>Circle myCircle = new Circle();</code>']])+X('<code>new</code> allocates memory for the object and calls the constructor. The address (reference) of the new object is stored in the reference variable.','<code>new</code> يحجز مكان للأوبجكت في الذاكرة ويشغّل الـ constructor، وعنوان الأوبجكت (reference) ينحفظ في المتغيّر.')+TIP('A public class must be saved in a file with the same name: public class Circle → Circle.java.','الـ class اللي public لازم ينحفظ في ملف بنفس الاسم: public class Circle ← Circle.java.')],
['Accessing Fields and Methods (the dot operator)',T([Xi('What','وش'),Xi('Syntax','الطريقة')],[[Xi('Read / change a field','نقرأ أو نغيّر field'),'<code>objectRef.field</code> → <code>myCircle.radius</code>'],[Xi('Call a method','نشغّل method'),'<code>objectRef.method()</code> → <code>myCircle.findArea()</code>']])+CODE(J`
public class TestCircle {
    public static void main(String[] args) {
        Circle myCircle = new Circle();
        double circleArea = myCircle.findArea();
        System.out.println("Area of circle is:" + circleArea);
    }
}`,'TestCircle.java (driver class)')+OUT('Area of circle is:3.14159')+X('The class that contains <code>main</code> and uses the other class is called the <b>driver class</b>. radius = 1.0, so the area = 1.0 × 1.0 × 3.14159.','الكلاس اللي فيه <code>main</code> ويستخدم الكلاس الثاني اسمه <b>driver class</b>. الـ radius = 1.0 فالمساحة = 1.0 × 1.0 × 3.14159.')],
['Primitive Variables vs Object (Reference) Variables',FIG(SV(560,220,TX(70,30,'int i = 1','k')+BX(150,14,90,32,'1','2')+TX(70,90,'Circle c','k')+BX(150,74,90,32,'reference','2')+`<path d="M195 106 V140 H330" class="ln" fill="none" marker-end="url(#ah6)"/>`+BX(332,120,150,80,'','')+TX(407,138,'c : Circle','k')+`<line x1="332" y1="154" x2="482" y2="154" class="ln"/>`+TX(407,178,'radius = 1')+TX(150,200,'Stack (variables)','s')+TX(407,212,'Heap (object made by new)','s')),'')+T([Xi('Assignment','الإسناد'),Xi('What is copied','وش ينسخ'),Xi('Result','النتيجة')],[['<code>i = j;</code> (primitive)',Xi('the value','القيمة نفسها'),Xi('two separate copies; changing j later does not change i','نسختين منفصلتين، تغيير j بعدين ما يغيّر i')],['<code>c1 = c2;</code> (objects)',Xi('the reference (address)','العنوان (reference)'),Xi('c1 and c2 point to the SAME object; the object c1 pointed to before has no reference (garbage)','c1 و c2 يأشّرون على نفس الأوبجكت، والأوبجكت القديم حق c1 يصير بدون reference (garbage)')]])+TRAP('After c1 = c2, writing c1.radius = 7 also changes c2.radius, because there is only one object.','بعد c1 = c2 لو كتبت c1.radius = 7 بيتغيّر c2.radius بعد، لأنه أوبجكت واحد بس.')]],
[['o',J`
class Box {
    int size = 4;
    int twice() { return size * 2; }
}
public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        b.size = 6;
        System.out.println(b.twice());
    }
}`,'What is the output?',['8','12','6','Compilation error'],1,'b.size becomes 6 before twice() runs, so 6 * 2 = 12.','غيّرنا b.size إلى 6 قبل ما نشغّل twice()، فالنتيجة 6 × 2 = 12.'],
['e',J`
class Pen {
    String color = "blue";
}
public class Main {
    public static void main(String[] args) {
        Pen p = Pen();
        System.out.println(p.color);
    }
}`,'Find the error.',['Line 2: a field cannot have a value','Line 6: the keyword new is missing (Pen p = new Pen();)','Line 7: color must be called as a method color()','There is no error; it prints blue'],1,'Objects are created with new. Pen() alone is treated as a call to a method named Pen, which does not exist, so the code does not compile.','الأوبجكت ينصنع بـ new. كتابة Pen() لحالها يعتبرها استدعاء method اسمها Pen وهي مو موجودة، فيطلع compilation error.'],
['o',J`
class Point {
    int x;
}
public class Main {
    public static void main(String[] args) {
        Point a = new Point();
        Point b = a;
        b.x = 9;
        System.out.println(a.x);
    }
}`,'What is the output?',['0','9','null','Compilation error'],1,'b = a copies the reference, so a and b are the same object. Changing b.x changes a.x.','b = a ينسخ العنوان، فـ a و b نفس الأوبجكت. تغيير b.x يغيّر a.x.'],
['c','','Which statement creates an object and stores its reference in one step?',['Circle c;','Circle c = new Circle();','c = Circle();','new Circle c;'],1,'Declaration and creation together: ClassName ref = new ClassName();','التعريف والإنشاء مع بعض: ClassName ref = new ClassName();']]),
S('ctor','Constructors',[
['What is a Constructor?',D('Constructor','A special method that is invoked automatically when an object is created, used to initialise the object.','method خاصة تشتغل تلقائيًا وقت إنشاء الأوبجكت، وفايدتها تعطي الـ fields قيمها الأولى.')+L([Xi('It has the <b>same name as the class</b>.','اسمه <b>نفس اسم الـ class</b>.'),Xi('It has <b>no return type</b> (not even void) and cannot return a value.','<b>ما له return type</b> (ولا حتى void) وما يرجّع قيمة.'),Xi('It is called automatically by <code>new</code>; you never call it yourself like a method.','يشتغل تلقائيًا مع <code>new</code>، ما نستدعيه زي الـ method.'),Xi('If you write <b>no constructor</b>, Java adds a <b>default no-argument constructor</b> for you.','لو <b>ما كتبت أي constructor</b>، الـ Java يضيف لك <b>default constructor بدون parameters</b>.'),Xi('A class can have several constructors with different parameter lists.','الـ class ممكن يكون فيه أكثر من constructor بشرط تختلف الـ parameters.')])+T([Xi('Type','النوع'),Xi('Meaning','المعنى'),Xi('Example','مثال')],[['Default (no-arg)',Xi('no parameters','بدون parameters'),'<code>public Counter() { index = 0; }</code>'],['Parameterized',Xi('takes parameters','ياخذ parameters'),'<code>public Counter(int v) { index = v; }</code>']])],
['Why We Need Constructors',X('Without a constructor we need three lines to create and set up a point:','بدون constructor نحتاج ثلاث سطور عشان ننشئ النقطة ونعطيها قيم:')+CODE(J`
Point p = new Point();
p.x = 3;
p.y = 8;              // tedious`)+X('With a parameterized constructor we do it in one line:','مع parameterized constructor نسويها بسطر واحد:')+CODE(J`
public class Point {
    double x, y;

    public Point(double x, double y) {   // constructor
        this.x = x;      // this.x = the field, x = the parameter
        this.y = y;
    }
    double cirEqn() { return (x + y) / (x * y); }
}

// in main:
Point p = new Point(14, 4);
System.out.println("The output of circle Equation: " + p.cirEqn());`)+OUT('The output of circle Equation: 0.32142857142857145')+X('(14 + 4) / (14 × 4) = 18 / 56 = 0.3214…','(14 + 4) ÷ (14 × 4) = 18 ÷ 56 = 0.3214…')+TIP('<code>this.x</code> means the field of the current object; plain <code>x</code> here is the parameter.','<code>this.x</code> يعني الـ field حق الأوبجكت الحالي، و <code>x</code> لحالها هنا هي الـ parameter.')],
['Constructor Example: Counter',CODE(J`
public class Counter {
    int counterIndex;

    public Counter() { counterIndex = 0; }                 // constructor 1
    public Counter(int initValue) { counterIndex = initValue; } // constructor 2

    public void increase() { counterIndex = counterIndex + 1; }
    public void decrease() { counterIndex = counterIndex - 1; }
    int getCounterIndex() { return counterIndex; }
}

Counter counter1 = new Counter();     // uses constructor 1 → 0
Counter counter2 = new Counter(10);   // uses constructor 2 → 10`)+EX('What is printed?','وش ينطبع؟',J`
Counter c = new Counter(10);
c.increase();
c.increase();
c.decrease();
System.out.println(c.getCounterIndex());`,'Start at 10 → 11 → 12 → 11.','يبدأ من 10 ← 11 ← 12 ← 11.','11')+TRAP('If a class defines only Counter(int v), then new Counter() is a compile error: Java adds the default constructor only when there is no constructor at all.','لو الكلاس فيه بس Counter(int v) فكتابة new Counter() تطلع compile error، لأن الـ Java يضيف الـ default constructor بس لما ما يكون فيه أي constructor.')]],
[['o',J`
class Lamp {
    String state;
    Lamp() { state = "OFF"; }
    Lamp(String s) { state = s; }
}
public class Main {
    public static void main(String[] args) {
        Lamp a = new Lamp();
        Lamp b = new Lamp("ON");
        System.out.println(a.state + " " + b.state);
    }
}`,'What is the output?',['OFF OFF','ON ON','OFF ON','null ON'],2,'new Lamp() uses the no-arg constructor (OFF); new Lamp("ON") uses the parameterized one (ON).','new Lamp() يستخدم الـ constructor بدون parameters (OFF)، و new Lamp("ON") يستخدم اللي ياخذ parameter (ON).'],
['e',J`
class Book {
    String title;
    Book(String t) { title = t; }
}
public class Main {
    public static void main(String[] args) {
        Book b = new Book();
        System.out.println(b.title);
    }
}`,'Find the error.',['Line 3: a constructor must return void','Line 7: there is no no-argument constructor, so new Book() does not compile','Line 8: title is private','No error; it prints null'],1,'The class defines Book(String), so Java does NOT add a default constructor. new Book() has no matching constructor.','الكلاس فيه Book(String) فالـ Java ما يضيف default constructor، وما فيه constructor يناسب new Book().'],
['e',J`
class Car {
    int speed;
    void Car(int s) { speed = s; }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car(50);
        System.out.println(c.speed);
    }
}`,'What is wrong with this code?',['Nothing, it prints 50','Line 3 is a method (it has void), not a constructor, so new Car(50) does not compile','Line 2 needs the keyword static','Line 8 must be c.speed()'],1,'A constructor has no return type. Writing void makes it an ordinary method called Car, so there is no Car(int) constructor.','الـ constructor ما له return type. لما نكتب void يصير method عادية اسمها Car، فما فيه constructor ياخذ int.'],
['c','','Which statement about constructors is FALSE?',['A constructor has the same name as its class','A constructor is called automatically when an object is created','A constructor must have the return type void','A class can have more than one constructor'],2,'A constructor has no return type at all, not even void.','الـ constructor ما له return type أبدًا، ولا حتى void.']]),
S('multi','Multiple Constructors and Overloading',[
['Three Constructors in One Class',CODE(J`
public class Circle {
    public double x, y, r;

    public Circle(double centreX, double centreY, double radius) {
        x = centreX; y = centreY; r = radius;
    }
    public Circle(double radius) { x = 0; y = 0; r = radius; }
    public Circle()              { x = 0; y = 0; r = 1.0; }

    public double circumference() { return 2 * 3.14 * r; }
    public double area()          { return 3.14 * r * r; }
}`)+CODE(J`
Circle circleA = new Circle(10.0, 12.0, 20.0);
Circle circleB = new Circle(10.0);
Circle circleC = new Circle();`,'TestCircles.java')+T(['Object',Xi('Constructor used','الـ constructor المستخدم'),'Centre','Radius'],[['circleA','(x, y, r)','(10, 12)','20'],['circleB','(r)','(0, 0)','10'],['circleC','()','(0, 0)','1.0']])+FIX('In the slide the boxes for circleB and circleC are swapped. circleB = new Circle(10) has radius 10, and circleC = new Circle() has radius 1.','في السلايد المربعات حق circleB و circleC متبادلة. الصح: circleB = new Circle(10) نصف قطرها 10، و circleC = new Circle() نصف قطرها 1.')],
['Method (and Constructor) Overloading',D('Overloading','Several methods (or constructors) in the same class with the same name but a different signature.','أكثر من method (أو constructor) في نفس الكلاس بنفس الاسم بس الـ signature مختلف.')+X('The <b>signature</b> = the name + the <b>number</b>, <b>types</b> and <b>order</b> of the parameters. The return type is <b>not</b> part of the signature.','الـ <b>signature</b> = الاسم + <b>عدد</b> و<b>أنواع</b> و<b>ترتيب</b> الـ parameters. والـ return type <b>مو</b> جزء منه.')+T([Xi('Pair of methods','الـ methods'),Xi('Valid overload?','overload صحيح؟')],[['add(int a, int b) / add(int a, int b, int c)',Xi('✓ different number','✓ عدد مختلف')],['add(int a, int b) / add(double a, double b)',Xi('✓ different types','✓ أنواع مختلفة')],['show(int a, String s) / show(String s, int a)',Xi('✓ different order','✓ ترتيب مختلف')],['int sum(int a) / double sum(int a)',Xi('✗ only the return type differs → compile error','✗ بس الـ return type مختلف ← compile error')]])+EX('Which method runs?','أي method تشتغل؟',J`
static void show(int x)    { System.out.println("int " + x); }
static void show(double x) { System.out.println("double " + x); }
// main:
show(7);
show(7.0);`,'Java picks the method whose parameter type matches the argument exactly: 7 is int, 7.0 is double. This choice is made at compile time.','الـ Java يختار الـ method اللي نوع الـ parameter حقها يطابق القيمة: 7 نوعها int و 7.0 نوعها double. والاختيار يصير وقت الـ compile.','int 7 · double 7.0')]],
[['o',J`
class Rect {
    int w, h;
    Rect() { w = 1; h = 1; }
    Rect(int s) { w = s; h = s; }
    Rect(int a, int b) { w = a; h = b; }
    int area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Rect r1 = new Rect();
        Rect r2 = new Rect(3);
        Rect r3 = new Rect(2, 5);
        System.out.println(r1.area() + r2.area() + r3.area());
    }
}`,'What is the output?',['1910','20','9','110'],1,'Areas: 1×1 = 1, 3×3 = 9, 2×5 = 10. The three are int values added together: 1 + 9 + 10 = 20 (there is no String before them).','المساحات: 1 و 9 و 10. كلها int فتنجمع: 1 + 9 + 10 = 20 (ما فيه String قبلهم عشان تنلصق).'],
['o',J`
public class Main {
    static int calc(int a, int b) { return a + b; }
    static double calc(double a, double b) { return a * b; }
    public static void main(String[] args) {
        System.out.println(calc(4, 3));
        System.out.println(calc(4.0, 3.0));
    }
}`,'What is the output?',['7 then 12.0','12 then 7.0','7 then 7.0','Compilation error'],0,'calc(4, 3) matches (int, int) → 4 + 3 = 7. calc(4.0, 3.0) matches (double, double) → 4.0 × 3.0 = 12.0.','calc(4, 3) يطابق (int, int) ← 7. و calc(4.0, 3.0) يطابق (double, double) ← 12.0.'],
['e',J`
public class Main {
    static int total(int a) { return a; }
    static double total(int a) { return a * 1.5; }
    public static void main(String[] args) {
        System.out.println(total(2));
    }
}`,'Find the error.',['Line 2: a method cannot return an int','Line 3: total(int) is already defined; changing only the return type is not overloading','Line 5: total must be called with an object','No error; it prints 2'],1,'Both methods have the same signature total(int). The return type does not count, so this is a duplicate method.','الاثنين لهم نفس الـ signature وهو total(int)، والـ return type ما ينحسب، فهي method مكرّرة.'],
['c','','Two overloaded methods must differ in:',['Their return type only','Their access modifier','The number, types or order of their parameters','Their names'],2,'Overloading = same name, different parameter list.','الـ overloading = نفس الاسم و parameters مختلفة.']]),
S('acc','Example: Account, Getters and Setters',[
['The Account Class',CODE(J`
public class Account {
    private String name;              // instance variable

    public void setName(String name) {   // set the name
        this.name = name;
    }
    public String getName() {            // get the name
        return name;
    }
}`,'Account.java')+X('<code>name</code> is <b>private</b>, so code outside the class cannot touch it directly. It is read and changed only through the public methods <code>getName</code> and <code>setName</code>.','<code>name</code> نوعه <b>private</b>، فالكود برّا الكلاس ما يقدر يوصله مباشرة. نقرأه ونغيّره بس عن طريق <code>getName</code> و <code>setName</code>.')],
['The Driver Class and its Output',CODE(J`
import java.util.Scanner;

public class AccountTest {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        Account myAccount = new Account();

        System.out.printf("Initial name is: %s%n%n", myAccount.getName());

        System.out.println("Please enter the name:");
        String theName = input.nextLine();
        myAccount.setName(theName);
        System.out.println();

        System.out.printf("Name in object myAccount is:%n%s%n", myAccount.getName());
    }
}`,'AccountTest.java')+OUT(J`
Initial name is: null

Please enter the name:
Jane Green

Name in object myAccount is:
Jane Green`)+X('Fields that are not given a value get a <b>default value</b>: <code>null</code> for objects such as String, <code>0</code> for int, <code>0.0</code> for double, <code>false</code> for boolean. In printf, <code>%s</code> is replaced by a String and <code>%n</code> prints a new line.','الـ fields اللي ما ناخذ لها قيمة تاخذ <b>قيمة افتراضية</b>: <code>null</code> للأوبجكتات مثل String، و <code>0</code> للـ int، و <code>0.0</code> للـ double، و <code>false</code> للـ boolean. وفي printf الـ <code>%s</code> مكانه String و <code>%n</code> سطر جديد.')+TRAP('Default values apply to fields only. A local variable inside a method has no default value: using it before giving it a value is a compile error.','القيم الافتراضية للـ fields بس. المتغيّر المحلي داخل الـ method ما له قيمة افتراضية، واستخدامه قبل ما تعطيه قيمة compile error.')]],
[['o',J`
class Account {
    private String name;
    private double balance;
    public String getName() { return name; }
    public double getBalance() { return balance; }
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        System.out.println(a.getName() + " " + a.getBalance());
    }
}`,'What is the output?',['null 0.0','0 0','"" 0.0','Compilation error'],0,'Fields get default values: String → null, double → 0.0.','الـ fields تاخذ قيم افتراضية: String ← null و double ← 0.0.'],
['e',J`
class Account {
    private String name;
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.name = "Ali";
        System.out.println("done");
    }
}`,'Find the error.',['Line 2: a field cannot be private','Line 7: name is private in Account, so it cannot be accessed from Main','Line 6: Account needs a constructor','No error; it prints done'],1,'private members are visible only inside their own class. Main must use a public setter instead.','الـ private يشوفه بس الكلاس نفسه. Main لازم يستخدم setter.'],
['e',J`
public class Main {
    public static void main(String[] args) {
        int count;
        count++;
        System.out.println(count);
    }
}`,'What happens?',['It prints 1','It prints 0','Compilation error: the local variable count might not have been initialized','Runtime error'],2,'Local variables have no default value. count is used before it gets a value.','المتغيّر المحلي ما له قيمة افتراضية، واستخدمنا count قبل ما نعطيه قيمة.']])
]},
{id:'mem',n:2,w:'Week 4',t:'References, Static Members, Visibility and Encapsulation',ar:'الـ References والـ static والـ Modifiers والـ Encapsulation',c:'purple',
one:['How Java stores objects (stack and heap), what a reference is, null and garbage collection, == versus equals(), static members, the four access modifiers, encapsulation with getters and setters, and how objects are passed to methods.','كيف الـ Java يخزّن الأوبجكتات (stack و heap)، ووش هو الـ reference، والـ null والـ garbage collection، والفرق بين == و equals()، والـ static، والـ access modifiers الأربعة، والـ encapsulation بالـ getters والـ setters، وكيف ننقل الأوبجكت للـ method.'],
L:[
S('stack','Stack, Heap and Reference Variables',[
['Stack vs Heap',T(['',Xi('Stack','Stack'),Xi('Heap','Heap')],[[Xi('Stores','يخزّن'),Xi('primitive variables (int, char, boolean …) and reference variables (addresses)','المتغيّرات الـ primitive (int و char و boolean …) والـ reference variables (العناوين)'),Xi('all objects created with <code>new</code>','كل الأوبجكتات اللي تنصنع بـ <code>new</code>')],[Xi('Order','الترتيب'),'LIFO (Last-In, First-Out)',Xi('dynamic allocation','حجز ديناميكي')],[Xi('Cleaned by','مين ينظّفه'),Xi('automatically when the method ends','تلقائيًا لما تخلص الـ method'),Xi('the Garbage Collector','الـ Garbage Collector')]])+X('<b>Analogy:</b> the stack is a pile of papers on a desk (one paper per method call, with its local variables written on it). The heap is a big warehouse of boxes (objects). A reference variable on the paper only holds the <b>location</b> of a box.','<b>تشبيه:</b> الـ stack زي كومة أوراق على المكتب (ورقة لكل method، مكتوب فيها متغيّراتها). والـ heap مستودع كبير فيه صناديق (الأوبجكتات). والـ reference اللي على الورقة فيه بس <b>مكان</b> الصندوق.')],
['Two References, One Object',CODE(J`
class Car {
    String model;
}
public class ReferenceExample {
    public static void main(String[] args) {
        Car c1 = new Car();
        c1.model = "Toyota";

        Car c2 = c1;            // copies the address, NOT the object
        c2.model = "Honda";

        System.out.println(c1.model);
    }
}`)+OUT('Honda')+FIG(SV(460,140,TX(40,35,'c1','k')+BX(65,20,70,30,'addr','2')+TX(40,105,'c2','k')+BX(65,90,70,30,'addr','2')+LNK(135,35,285,62)+LNK(135,105,285,80)+BX(288,40,150,62,'','')+TX(363,58,'Car object','k')+TX(363,84,'model = "Honda"')),'c1 and c2 point to the same Car object on the heap')+X('<code>Car c2 = c1;</code> does <b>not</b> create a new car. Both variables hold the same address, so a change through c2 is seen through c1.','<code>Car c2 = c1;</code> <b>ما</b> يصنع سيارة جديدة. الاثنين فيهم نفس العنوان، فأي تغيير عن طريق c2 يبان في c1.')],
['null, NullPointerException and Garbage Collection',D('null','A special value meaning the reference does not point to any object.','قيمة خاصة معناها إن المتغيّر ما يأشّر على أي أوبجكت.')+CODE(J`
Car c1 = new Car();
c1.model = "Ford";
c1 = null;        // the Ford object has no reference now →
                  // it is "eligible for garbage collection"
System.out.println(c1.model);   // NullPointerException at runtime`)+L([Xi('Calling a method or reading a field through a <code>null</code> reference throws <b>NullPointerException</b> (a <b>runtime</b> error).','لو استدعينا method أو قرينا field عن طريق reference قيمته <code>null</code> يطلع <b>NullPointerException</b> (خطأ وقت <b>التشغيل</b>).'),Xi('An object with no references left is <b>eligible for garbage collection</b>; the JVM may remove it later to free memory.','الأوبجكت اللي ما بقى له أي reference يصير <b>eligible for garbage collection</b>، والـ JVM ممكن يحذفه بعدين عشان يفضّي الذاكرة.'),Xi('A <b>field</b> of object type is <code>null</code> by default, but a <b>local</b> variable that is not initialised causes a <b>compile error</b> if used.','الـ <b>field</b> من نوع object قيمته الافتراضية <code>null</code>، أما المتغيّر <b>المحلي</b> اللي ما له قيمة فاستخدامه <b>compile error</b>.')])]],
[['o',J`
class Cup {
    int ml = 200;
}
public class Main {
    public static void main(String[] args) {
        Cup a = new Cup();
        Cup b = new Cup();
        Cup c = a;
        c.ml = 50;
        b.ml = 300;
        System.out.println(a.ml + " " + b.ml + " " + c.ml);
    }
}`,'What is the output?',['200 300 50','50 300 50','50 50 50','200 200 200'],1,'c = a, so a and c are one object (ml = 50). b is a different object (ml = 300).','c = a فـ a و c أوبجكت واحد (ml = 50)، و b أوبجكت ثاني (ml = 300).'],
['e',J`
class Car {
    String model;
    int len() { return model.length(); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        System.out.println(c.len());
    }
}`,'What happens when this program runs?',['It prints 0','It prints null','Runtime error: NullPointerException, because model is null in line 3','Compilation error in line 7'],2,'model was never given a value, so it is null. Calling model.length() on null throws a NullPointerException at runtime.','model ما أخذ قيمة فقيمته null، واستدعاء length() على null يطلع NullPointerException وقت التشغيل.'],
['c','','After the statement c1 = null; the object that c1 used to point to (with no other references) is:',['Deleted immediately by the compiler','Eligible for garbage collection','Copied to the stack','Still reachable through c1'],1,'An unreferenced object becomes eligible for garbage collection; the JVM removes it when it decides to.','الأوبجكت اللي ما له reference يصير eligible for garbage collection، والـ JVM يحذفه متى ما قرّر.']]),
S('eq','Object Equality: == vs equals()',[
['== compares addresses, equals() compares content',T(['',Xi('==','=='),Xi('equals()','equals()')],[[Xi('Primitives','الـ primitive'),Xi('compares the values','يقارن القيم'),Xi('not available','ما ينفع')],[Xi('Objects','الأوبجكتات'),Xi('compares the <b>addresses</b>: true only if both refer to the same object','يقارن <b>العناوين</b>: true بس لو الاثنين نفس الأوبجكت'),Xi('default (from Object) also compares addresses; String, Integer … override it to compare <b>content</b>','الافتراضي (من Object) يقارن العناوين بعد، بس String و Integer … عدّلوه (override) يقارن <b>المحتوى</b>')]])+CODE(J`
String s1 = new String("Java");
String s2 = new String("Java");
String s3 = s1;

System.out.println(s1 == s2);       // false (different addresses)
System.out.println(s1.equals(s2));  // true  (same content)
System.out.println(s1 == s3);       // true  (same address)
System.out.println(s3.equals(s1));  // true  (same content)`)+TRAP('For your own class, equals() returns false for two different objects with the same data, unless you override equals() yourself.','في الكلاس اللي تسويه بنفسك equals() يرجّع false لأوبجكتين مختلفين حتى لو بياناتهم نفسها، إلا إذا سويت override لـ equals().')]],
[['o',J`
public class Main {
    public static void main(String[] args) {
        String a = new String("OOP");
        String b = new String("OOP");
        String c = a;
        System.out.println((a == b) + " " + a.equals(b) + " " + (a == c));
    }
}`,'What is the output?',['true true true','false true true','false false true','true false false'],1,'a and b are two objects (== false) with the same text (equals true). c is the same object as a (== true).','a و b أوبجكتين (== false) بنفس النص (equals true)، و c نفس أوبجكت a (== true).'],
['o',J`
class Pt {
    int x;
    Pt(int x) { this.x = x; }
}
public class Main {
    public static void main(String[] args) {
        Pt p = new Pt(3);
        Pt q = new Pt(3);
        System.out.println(p.equals(q));
    }
}`,'What is the output?',['true','false','3','Compilation error'],1,'Pt does not override equals(), so the version from Object compares addresses. p and q are different objects → false.','Pt ما سوى override لـ equals()، فيستخدم نسخة Object اللي تقارن العناوين، و p و q أوبجكتين مختلفين ← false.']]),
S('lib','Using Classes from the Java Library',[
['Java Class Library, import, Scanner and Random',X('The <b>Java Class Library (JCL)</b> is a large collection of ready classes organised in <b>packages</b> (java.util, java.io, java.lang …). We use <code>import</code> to make a class available. Classes in <code>java.lang</code> (String, Math, System, Integer) need no import.','الـ <b>Java Class Library (JCL)</b> مجموعة كبيرة من الكلاسات الجاهزة مرتّبة في <b>packages</b> (java.util و java.io و java.lang …). نستخدم <code>import</code> عشان نقدر نستخدم الكلاس. كلاسات <code>java.lang</code> (String و Math و System و Integer) ما تحتاج import.')+CODE(J`
import java.util.Scanner;
import java.util.Random;

public class LibDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = in.nextLine();        // reads a whole line
        System.out.println("Hello, " + name + "!");

        Random dice = new Random();
        int roll = dice.nextInt(6) + 1;     // 0..5 + 1 → 1..6
        double d = dice.nextDouble();       // 0.0 ≤ d < 1.0
        System.out.println("You rolled a " + roll);
        in.close();
    }
}`)+T([Xi('Call','الاستدعاء'),Xi('Possible values','القيم الممكنة')],[['nextInt(6)','0, 1, 2, 3, 4, 5'],['nextInt(6) + 1','1 … 6'],['nextInt(10) + 5','5 … 14'],['nextDouble()','0.0 ≤ d < 1.0']])+TIP('Scanner and Random are in java.util.','Scanner و Random موجودين في java.util.')]],
[['c','','Which statement is needed before using Scanner?',['import java.io.Scanner;','import java.util.Scanner;','include java.util.Scanner;','package java.util.Scanner;'],1,'Scanner is in the package java.util.','Scanner موجود في java.util.'],
['c',J`
Random r = new Random();
int n = r.nextInt(4) + 2;`,'Which values can n have?',['0, 1, 2, 3','1, 2, 3, 4','2, 3, 4, 5','2, 3, 4, 5, 6'],2,'nextInt(4) gives 0 to 3; adding 2 gives 2 to 5.','nextInt(4) يعطي من 0 إلى 3، ونضيف 2 فيصير من 2 إلى 5.']]),
S('static','Static Variables, Constants and Methods',[
['What Does static Mean?',D('static','The member belongs to the class itself, not to any single object. It is shared by all objects and can be used with the class name.','العضو يتبع الكلاس نفسه مو أوبجكت معيّن. مشترك بين كل الأوبجكتات ونستخدمه باسم الكلاس.')+T(['',Xi('Static members','الـ static'),Xi('Instance members','الـ instance')],[[Xi('Belong to','يتبع'),Xi('the class','الكلاس'),Xi('each object','كل أوبجكت')],[Xi('Copies','النسخ'),Xi('one shared copy','نسخة وحدة مشتركة'),Xi('one copy per object','نسخة لكل أوبجكت')],[Xi('Accessed with','نوصله بـ'),'ClassName.member','objectName.member'],[Xi('Memory','الذاكرة'),Xi('allocated once when the class is loaded','ينحجز مرة وحدة لما الكلاس يتحمّل'),Xi('allocated for every new object','ينحجز لكل أوبجكت جديد')],[Xi('Can use','يقدر يستخدم'),Xi('only static members directly','الـ static بس مباشرة'),Xi('both static and instance members','الـ static والـ instance')]])+TRAP('A static method cannot use an instance field or call an instance method directly (there is no object). It must create an object first.','الـ static method ما تقدر تستخدم instance field أو instance method مباشرة (ما فيه أوبجكت)، لازم تصنع أوبجكت أول.')],
['Example: a Shared Counter',CODE(J`
class VisitorCounter {
    static int visitors = 0;       // shared by all objects
    String visitorName;            // one per object

    VisitorCounter(String name) {
        this.visitorName = name;
        visitors++;                // increments the shared counter
    }
    static int getVisitorCount() { return visitors; }
}
public class CounterTest {
    public static void main(String[] args) {
        new VisitorCounter("Alice");
        new VisitorCounter("Bob");
        new VisitorCounter("Charlie");
        System.out.println("Total visitors: " + VisitorCounter.visitors);
        System.out.println("Current count: " + VisitorCounter.getVisitorCount());
    }
}`)+OUT(J`
Total visitors: 3
Current count: 3`)+X('<b>Why is main static?</b> The JVM must call main before any object exists, so main belongs to the class: the JVM runs <code>MyProgram.main(args)</code>.','<b>ليش main نوعها static؟</b> الـ JVM لازم يشغّل main قبل ما يكون فيه أي أوبجكت، فـ main تتبع الكلاس: الـ JVM يشغّل <code>MyProgram.main(args)</code>.')],
['static final Constants',X('<code>static final</code> = a <b>constant</b>: one copy for the class (static) and its value cannot change after it is set (final). Constant names are written in <b>UPPER_SNAKE_CASE</b>, e.g. <code>Math.PI</code>.','<code>static final</code> = <b>ثابت (constant)</b>: نسخة وحدة للكلاس (static) وقيمته ما تتغيّر بعد ما تنحط (final). أسماء الثوابت تنكتب <b>UPPER_SNAKE_CASE</b> مثل <code>Math.PI</code>.')+CODE(J`
public class Constants {
    public static final double GRAVITY = 9.81;
    public static final String APP_NAME = "My Awesome App";

    public static void main(String[] args) {
        System.out.println("Gravity is: " + Constants.GRAVITY + " m/s^2");
        // Constants.GRAVITY = 10;   // compile error: cannot assign a value to final variable
    }
}`)+OUT('Gravity is: 9.81 m/s^2')]],
[['o',J`
class Ticket {
    static int sold = 0;
    int number;
    Ticket() { sold++; number = sold; }
}
public class Main {
    public static void main(String[] args) {
        Ticket a = new Ticket();
        Ticket b = new Ticket();
        Ticket c = new Ticket();
        System.out.println(a.number + " " + c.number + " " + Ticket.sold);
    }
}`,'What is the output?',['1 1 3','1 3 3','3 3 3','0 2 3'],1,'sold is shared: after a it is 1 (a.number = 1), after b 2, after c 3 (c.number = 3). Ticket.sold = 3.','sold مشترك: بعد a يصير 1 (a.number = 1)، وبعد b يصير 2، وبعد c يصير 3 (c.number = 3). و Ticket.sold = 3.'],
['e',J`
public class Main {
    int score = 10;
    public static void main(String[] args) {
        System.out.println(score);
    }
}`,'Find the error.',['Line 2: fields must be private','Line 4: a non-static field score cannot be referenced from the static method main','Line 3: main must not be static','No error; it prints 10'],1,'score is an instance field. main is static and has no object, so it cannot use score directly. Fix: new Main().score or make score static.','score هو instance field، و main نوعها static وما عندها أوبجكت، فما تقدر تستخدم score مباشرة. الحل: new Main().score أو نخلّي score static.'],
['e',J`
public class Main {
    static final int MAX = 5;
    public static void main(String[] args) {
        MAX = MAX + 1;
        System.out.println(MAX);
    }
}`,'What happens?',['It prints 6','It prints 5','Compilation error in line 4: cannot assign a value to final variable MAX','Runtime error'],2,'A final variable cannot be given a new value after it is initialised.','المتغيّر final ما نقدر نعطيه قيمة جديدة بعد ما ينحط.'],
['c','','Why is the main method declared static?',['So that it runs faster','So the JVM can call it without creating an object of the class','So it can access instance variables','Because all methods must be static'],1,'The JVM calls ClassName.main(args) before any object exists.','الـ JVM يشغّل ClassName.main(args) قبل ما يكون فيه أي أوبجكت.']]),
S('vis','Visibility (Access) Modifiers',[
['The Four Access Levels',T(['Modifier',Xi('Same class','نفس الكلاس'),Xi('Same package','نفس الـ package'),Xi('Subclass (other package)','subclass في package ثاني'),Xi('Everywhere','أي مكان')],[['<b>public</b>','✓','✓','✓','✓'],['<b>protected</b>','✓','✓','✓','✗'],['<b>default</b> (no modifier)','✓','✓','✗','✗'],['<b>private</b>','✓','✗','✗','✗']])+L([Xi('<b>public</b> – the open door: accessible from any class in any package.','<b>public</b> – الباب المفتوح: أي كلاس في أي package.'),Xi('<b>protected</b> – family and friends: same package + subclasses, even in another package.','<b>protected</b> – العائلة والأصحاب: نفس الـ package + الـ subclasses حتى لو في package ثاني.'),Xi('<b>default</b> (package-private) – the private club: only classes in the same package.','<b>default</b> (package-private) – النادي الخاص: بس الكلاسات اللي في نفس الـ package.'),Xi('<b>private</b> – the secret keeper: only inside the same class.','<b>private</b> – حافظ السر: بس داخل نفس الكلاس.')])+TIP('From most restrictive to least: private → default → protected → public.','من الأكثر تقييدًا للأقل: private ← default ← protected ← public.')]],
[['c','','Which modifier lets a member be used in the same package and in subclasses in other packages, but not by unrelated classes in other packages?',['private','default','protected','public'],2,'protected = package + subclasses.','protected = نفس الـ package + الـ subclasses.'],
['c','','A field is declared with no access modifier. Who can access it?',['Only its own class','Any class in the same package','Any class anywhere','Only subclasses'],1,'No modifier means default (package-private) access.','بدون modifier يعني default (package-private): بس نفس الـ package.'],
['c','','Which access modifier is the most restrictive?',['public','protected','default','private'],3,'private members are visible only inside their own class.','الـ private يشوفه بس الكلاس نفسه.']]),
S('enc','Data Field Encapsulation',[
['What is Encapsulation?',D('Encapsulation','Bundling the data (fields) and the methods that work on it into one class, and hiding the data from direct outside access.','نجمع البيانات (fields) والـ methods اللي تشتغل عليها في كلاس واحد، ونخفي البيانات عن الوصول المباشر من برّا.')+L([Xi('<b>How?</b> Make the fields <code>private</code>.','<b>كيف؟</b> نخلّي الـ fields نوعها <code>private</code>.'),Xi('<b>Then?</b> Give public <b>getters</b> (read) and <b>setters</b> (change, with validation).','<b>وبعدين؟</b> نعطي <b>getters</b> (للقراءة) و <b>setters</b> (للتغيير مع التحقّق) نوعها public.'),Xi('<b>Why?</b> To control access and keep the object always in a valid state.','<b>ليش؟</b> عشان نتحكّم بالوصول ويبقى الأوبجكت دايمًا بحالة صحيحة.')])+X('<b>Analogy:</b> you drive a car through the wheel and the pedals; you never touch the pistons directly. The engine is encapsulated.','<b>تشبيه:</b> تسوق السيارة بالدركسون والدواسات، وما تلمس المكينة من داخل. المكينة encapsulated.')],
['Getters and Setters with Validation',CODE(J`
public class Student {
    private int age;                  // hidden field

    public int getAge() { return age; }

    public void setAge(int age) {
        if (age > 0) {
            this.age = age;
        } else {
            System.out.println("Error: Age cannot be negative or zero.");
        }
    }
}
public class TestStudent {
    public static void main(String[] args) {
        Student s = new Student();
        s.setAge(25);
        System.out.println("Age: " + s.getAge());
        s.setAge(-5);                               // rejected
        System.out.println("Age after invalid set: " + s.getAge());
    }
}`)+OUT(J`
Age: 25
Error: Age cannot be negative or zero.
Age after invalid set: 25`)+TRAP('With encapsulation, s.age = 30; from another class is a compile error (age is private). The valid way is s.setAge(30);','مع الـ encapsulation كتابة s.age = 30; من كلاس ثاني compile error (لأن age نوعه private). الطريقة الصح s.setAge(30);')+TIP('Getter only (no setter) = read-only from outside; a private final field set in the constructor = assigned once and never changed.','getter بدون setter = قراءة بس من برّا. و private final field ينحط في الـ constructor = ينحط مرة وحدة وما يتغيّر.')]],
[['o',J`
class Tank {
    private int fuel;
    public void setFuel(int f) {
        if (f >= 0 && f <= 100) fuel = f;
    }
    public int getFuel() { return fuel; }
}
public class Main {
    public static void main(String[] args) {
        Tank t = new Tank();
        t.setFuel(70);
        t.setFuel(140);
        t.setFuel(-3);
        System.out.println(t.getFuel());
    }
}`,'What is the output?',['140','-3','70','0'],2,'Only 70 passes the check 0 ≤ f ≤ 100. The other two calls are ignored.','بس 70 ينجح في الشرط 0 ≤ f ≤ 100، والباقي ينرفض.'],
['f',J`
class Student {
    private int age;
    public void setAge(int age) {
        // ??? allow only ages from 18 to 60
    }
}`,'Which line correctly completes the setter?',['if (age >= 18 && age <= 60) this.age = age;','if (age >= 18 || age <= 60) this.age = age;','this.age = age;','if (age < 18 && age > 60) this.age = age;'],0,'Both conditions must be true, so we use &&. With || every number passes.','لازم الشرطين يتحقّقون مع بعض فنستخدم &&. مع || أي رقم ينجح.'],
['c','','Which design follows encapsulation best?',['public int age;','private int age; public int getAge() { return age; }','int age = 25;','static int age;'],1,'A private field with a public accessor.','field نوعه private مع getter نوعه public.']]),
S('pass','Passing Objects to Methods (Pass by Value)',[
['Java is Always Pass-by-Value',T([Xi('Passed','اللي ننقله'),Xi('What the method receives','وش توصل للـ method'),Xi('Effect on the caller','التأثير على الأصل')],[[Xi('a primitive','primitive'),Xi('a copy of the value','نسخة من القيمة'),Xi('the original variable never changes','المتغيّر الأصلي ما يتغيّر أبدًا')],[Xi('an object','object'),Xi('a copy of the reference (address)','نسخة من العنوان'),Xi('the method CAN change the object’s fields, but CANNOT make the caller’s variable point to another object','الـ method تقدر تغيّر fields الأوبجكت، بس ما تقدر تخلّي متغيّر الأصل يأشّر على أوبجكت ثاني')]])+CODE(J`
public static void modify(int number) { number = 100; }   // changes the copy only
// main: int x = 50; modify(x); System.out.println(x);   → 50`)],
['The Classic Exam Question',CODE(J`
class Person {
    String name;
}
public class PassObject {
    static void modifyObject(Person p) {
        p.name = "Ali";        // changes the real object
        p = new Person();      // p now points to a NEW object (local copy only)
        p.name = "New Person"; // changes the new object, not person1
    }
    public static void main(String[] args) {
        Person person1 = new Person();
        person1.name = "Initial Name";
        modifyObject(person1);
        System.out.println(person1.name);
    }
}`)+OUT('Ali')+X('Trace: p receives a copy of person1’s address → p.name = "Ali" changes the shared object → p = new Person() moves only the copy → person1 still points to the first object, whose name is "Ali".','التتبّع: p ياخذ نسخة من عنوان person1 ← p.name = "Ali" يغيّر الأوبجكت المشترك ← p = new Person() يحرّك النسخة بس ← person1 لسه يأشّر على الأوبجكت الأول واسمه "Ali".')]],
[['o',J`
public class Main {
    static void add(int n) { n = n + 10; }
    public static void main(String[] args) {
        int v = 5;
        add(v);
        System.out.println(v);
    }
}`,'What is the output?',['15','5','10','Compilation error'],1,'The method changes a copy of v, so v stays 5.','الـ method تغيّر نسخة من v، فـ v تبقى 5.'],
['o',J`
class Box {
    int value;
}
public class Main {
    static void change(Box b) {
        b.value = 8;
        b = new Box();
        b.value = 99;
    }
    public static void main(String[] args) {
        Box x = new Box();
        x.value = 1;
        change(x);
        System.out.println(x.value);
    }
}`,'What is the output?',['1','8','99','0'],1,'b.value = 8 changes x’s object. After b = new Box(), b points to another object, so 99 does not affect x.','b.value = 8 يغيّر أوبجكت x. بعد b = new Box() صار b يأشّر على أوبجكت ثاني فالـ 99 ما تأثّر على x.'],
['c','','In Java, when an object is passed to a method, what is passed?',['The whole object is copied','A copy of the reference to the object','The object is moved to the method','Nothing; objects cannot be passed'],1,'Java passes everything by value; for objects the value is the reference.','الـ Java ينقل كل شي by value، وفي الأوبجكت القيمة هي العنوان.']])
]},
{id:'arr',n:3,w:'Week 5',t:'Arrays of Objects, Immutable Objects, Scope and this',ar:'مصفوفة الأوبجكتات والـ Immutable والـ Scope و this',c:'teal',
one:['Primitive vs reference types, arrays of objects and the for-each loop, immutable classes, the scope of variables, and the this reference.','الفرق بين الـ primitive والـ reference، ومصفوفة الأوبجكتات وحلقة for-each، والكلاسات الـ immutable، ومدى المتغيّرات (scope)، والـ this.'],
L:[
S('prim','Primitive vs Non-Primitive Data Types',[
['Two Families of Types',T(['',Xi('Primitive','Primitive'),Xi('Non-primitive (reference)','Non-primitive (reference)')],[[Xi('Examples','أمثلة'),'int, double, char, boolean, byte, short, long, float','String, arrays, classes, interfaces'],[Xi('Stores','يخزّن'),Xi('the value itself','القيمة نفسها'),Xi('a reference (address) to an object','عنوان لأوبجكت')],[Xi('Size','الحجم'),Xi('fixed, fast','ثابت وسريع'),Xi('can vary','ممكن يختلف')],[Xi('Methods','methods'),Xi('none (value only)','ما لها (قيمة بس)'),Xi('has methods, e.g. name.length()','لها methods مثل name.length()')],['null',Xi('cannot be null','ما يكون null'),Xi('can be null','ممكن يكون null')],[Xi('Name style','طريقة الكتابة'),Xi('lower case: int','حروف صغيرة: int'),Xi('starts with a capital: String','يبدأ بحرف كبير: String')]])+CODE(J`
int x = 10;                  // primitive
double y = 20.5;             // primitive
String name = "Ali";         // object of class String
int[] numbers = {1, 2, 3};   // an array is an object
System.out.println("numbers[0] = " + numbers[0]);   // numbers[0] = 1`)+T([Xi('Array / field type','النوع'),Xi('Default value','القيمة الافتراضية')],[['int, long, short, byte','0'],['double, float','0.0'],['boolean','false'],['char',"'\\u0000'"],['String / any object','null']])]],
[['c','','Which of the following is NOT a primitive type?',['int','boolean','char','String'],3,'String is a class, so it is a reference (non-primitive) type.','String كلاس، فهو reference type.'],
['o',J`
public class Main {
    public static void main(String[] args) {
        double[] d = new double[3];
        boolean[] b = new boolean[2];
        String[] s = new String[2];
        System.out.println(d[1] + " " + b[0] + " " + s[1]);
    }
}`,'What is the output?',['0 false null','0.0 false null','0.0 true ""','Compilation error'],1,'New arrays are filled with default values: 0.0 for double, false for boolean, null for String.','المصفوفة الجديدة تتعبّى بالقيم الافتراضية: 0.0 و false و null.']]),
S('aoo','Arrays of Objects and the for-each Loop',[
['Normal Array vs Array of Objects',T(['',Xi('Normal (primitive) array','مصفوفة primitive'),Xi('Array of objects','مصفوفة أوبجكتات')],[[Xi('Each element holds','كل خانة فيها'),Xi('the actual value','القيمة نفسها'),Xi('a reference to an object','عنوان أوبجكت')],[Xi('Example','مثال'),'<code>int[] nums = {1, 2, 3};</code>','<code>Student[] list = new Student[3];</code>'],[Xi('After creation','بعد الإنشاء'),Xi('elements are 0','الخانات 0'),Xi('elements are <b>null</b>; each object must be created with new','الخانات <b>null</b>، ولازم ننشئ كل أوبجكت بـ new')]])+CODE(J`
class Student {
    String name;
    int age;
    Student(String n, int a) { name = n; age = a; }
    void display() { System.out.println(name + " - " + age); }
}
public class TestArray {
    public static void main(String[] args) {
        Student[] list = new Student[3];     // 3 references, all null
        list[0] = new Student("Ali", 20);
        list[1] = new Student("Sara", 22);
        list[2] = new Student("Omar", 21);
        for (Student s : list) {
            s.display();
        }
    }
}`)+OUT(J`
Ali - 20
Sara - 22
Omar - 21`)+TRAP('new Student[3] creates the array only, NOT three students. Calling list[0].display() before list[0] = new Student(...) throws NullPointerException.','new Student[3] يصنع المصفوفة بس، مو ثلاث طلاب. لو شغّلنا list[0].display() قبل list[0] = new Student(...) يطلع NullPointerException.')],
['The Enhanced for (for-each) Loop',X('Syntax: <code>for (Type element : array) { … }</code>. It visits every element from the first to the last, without an index counter. It is ideal for reading elements or calling a method on each object.','الشكل: <code>for (Type element : array) { … }</code>. يمر على كل عنصر من الأول للأخير بدون عدّاد، وهو ممتاز للقراءة أو استدعاء method لكل أوبجكت.')+CODE(J`
int[] marks = {80, 90, 100};
int sum = 0;
for (int m : marks) sum += m;
System.out.println(sum);          // 270
System.out.println(marks.length); // 3  (length is a field, no brackets)`)+TIP('Array length: arr.length (no parentheses). String length: s.length(). ArrayList size: list.size().','طول المصفوفة arr.length بدون أقواس، وطول النص s.length()، وحجم الـ ArrayList هو list.size().')+L([Xi('Arrays have a <b>fixed size</b>; it cannot change after creation.','المصفوفة <b>حجمها ثابت</b> وما يتغيّر بعد الإنشاء.'),Xi('Valid declarations: <code>int[] a = new int[5];</code> and <code>int a[] = new int[5];</code>. Invalid: <code>int a[5];</code>','طرق صحيحة: <code>int[] a = new int[5];</code> و <code>int a[] = new int[5];</code>. وغلط: <code>int a[5];</code>'),Xi('An index outside 0 … length−1 throws <b>ArrayIndexOutOfBoundsException</b> at runtime.','أي index برّا 0 … length−1 يطلع <b>ArrayIndexOutOfBoundsException</b> وقت التشغيل.')])]],
[['o',J`
class Car {
    String model;
    Car(String m) { model = m; }
}
public class Main {
    public static void main(String[] args) {
        Car[] cars = new Car[3];
        cars[0] = new Car("Kia");
        cars[2] = new Car("BMW");
        int count = 0;
        for (Car c : cars) {
            if (c != null) count++;
        }
        System.out.println(count);
    }
}`,'What is the output?',['3','2','1','NullPointerException'],1,'Only cars[0] and cars[2] were created; cars[1] is still null, and the if skips it.','انصنع بس cars[0] و cars[2]، و cars[1] لسه null والـ if يتخطّاه.'],
['e',J`
class Item {
    int price = 5;
}
public class Main {
    public static void main(String[] args) {
        Item[] items = new Item[2];
        items[0] = new Item();
        System.out.println(items[0].price + items[1].price);
    }
}`,'What happens?',['It prints 10','It prints 5','Runtime error: NullPointerException, because items[1] is null','Compilation error in line 6'],2,'items[1] was never created with new, so items[1].price reads a field through null.','items[1] ما انصنع بـ new، فقراءة price منه تكون عن طريق null.'],
['e',J`
public class Main {
    public static void main(String[] args) {
        int[] a = {4, 8, 12};
        for (int i = 0; i <= a.length; i++) {
            System.out.print(a[i] + " ");
        }
    }
}`,'What happens?',['It prints 4 8 12','It prints 4 8 12 then throws ArrayIndexOutOfBoundsException','Compilation error in line 4','It prints 4 8'],1,'i goes 0, 1, 2, 3. a[3] does not exist (the last index is 2), so after printing three numbers the program throws ArrayIndexOutOfBoundsException. Fix: i < a.length.','i تمشي 0 و 1 و 2 و 3. ما فيه a[3] (آخر index هو 2)، فبعد ما يطبع الثلاث أرقام يطلع ArrayIndexOutOfBoundsException. التصحيح: i < a.length.'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, 5, 6}};
        System.out.println(grid[1][0] + grid[0][2]);
    }
}`,'What is the output?',['7','5','43','6'],0,'grid[1][0] = 4 (row 1, column 0) and grid[0][2] = 3. Both are int: 4 + 3 = 7.','grid[1][0] = 4 و grid[0][2] = 3، والاثنين int فـ 4 + 3 = 7.']]),
S('imm','Immutable Objects and Classes',[
['Rules of an Immutable Class',D('Immutable object','An object whose state cannot be changed after it is created. Example: String.','أوبجكت حالته ما تتغيّر بعد ما ينصنع. مثال: String.')+L([Xi('Declare the class <code>final</code> (no subclass can change it).','نخلّي الكلاس <code>final</code> (ما يقدر أحد يورث منه ويغيّره).'),Xi('All fields are <code>private final</code>.','كل الـ fields نوعها <code>private final</code>.'),Xi('<b>No setters</b>; the constructor sets the fields once.','<b>ما فيه setters</b>، والـ constructor يحط القيم مرة وحدة.'),Xi('Benefit: reliable and thread-safe.','الفايدة: موثوق وآمن مع الـ threads.')])+CODE(J`
public final class ImmutablePerson {
    private final String name;
    private final int age;

    public ImmutablePerson(String name, int age) {
        this.name = name;
        this.age = age;
    }
    public String getName() { return name; }
    public int getAge() { return age; }
}
// ImmutablePerson p = new ImmutablePerson("Ali", 30);
// System.out.println(p.getName() + " - " + p.getAge());   → Ali - 30
// p.age = 35;   // compile error (private final, and no setter)`)+EX('Strings are immutable: what is printed?','الـ String نوعه immutable: وش ينطبع؟',J`
String s = "java";
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);`,'toUpperCase() returns a NEW string and does not change s. Only when we assign the result back to s does s refer to "JAVA".','toUpperCase() يرجّع String جديد وما يغيّر s. بس لما نحط النتيجة في s يصير s يأشّر على "JAVA".','java · JAVA')]],
[['c','','Which is a necessary feature of an immutable class?',['All fields are public','It provides setter methods','Its fields are private final and it has no setters','All fields are static'],2,'Immutable = fields set once (private final) and no way to change them.','Immutable = الـ fields تنحط مرة وحدة (private final) وما فيه طريقة لتغييرها.'],
['e',J`
final class Money {
    private final int amount;
    Money(int a) { amount = a; }
    void add(int x) { amount = amount + x; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println("ok");
    }
}`,'Find the error.',['Line 1: a class cannot be final','Line 4: cannot assign a value to final variable amount','Line 3: final fields cannot be set in a constructor','No error; it prints ok'],1,'A final field can be assigned only once (in the constructor). Changing it in add() is a compile error.','الـ final field نعطيه قيمة مرة وحدة (في الـ constructor)، وتغييره في add() compile error.'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String a = "hi";
        String b = a;
        a = a + "!";
        System.out.println(a + " " + b);
    }
}`,'What is the output?',['hi! hi!','hi! hi','hi hi','hi hi!'],1,'a + "!" makes a new String "hi!" and a points to it. b still points to the old "hi" (Strings cannot change).','a + "!" يصنع String جديد "hi!" و a يأشّر عليه، و b لسه يأشّر على "hi" القديم.']]),
S('scope','The Scope of Variables',[
['Where Can a Variable Be Used?',D('Scope','The part of the program where a variable can be accessed.','الجزء من البرنامج اللي نقدر نستخدم فيه المتغيّر.')+T([Xi('Kind','النوع'),Xi('Declared in','وين ينعرّف'),Xi('Lives / visible','وين يعيش')],[['Local',Xi('inside a method','داخل method'),Xi('only inside that method, after its declaration','داخل الـ method بس، بعد تعريفه')],['Instance',Xi('in the class, without static','في الكلاس بدون static'),Xi('each object has its own copy','كل أوبجكت له نسخته')],['Static',Xi('in the class, with static','في الكلاس مع static'),Xi('one copy shared by all objects','نسخة وحدة مشتركة')],['Block',Xi('inside { } of if / for / while','داخل { } حق if أو for أو while'),Xi('only inside those braces','داخل الأقواس بس')]])+CODE(J`
class ScopeExample {
    int instanceVar = 10;        // instance variable
    static int staticVar = 20;   // static variable

    void showScope() {
        int localVar = 5;        // local variable
        if (localVar > 0) {
            int blockVar = 7;    // block variable
            System.out.println(blockVar);
        }
        // System.out.println(blockVar);   // compile error: cannot find symbol
        System.out.println(localVar);
    }
}`)+TRAP('A for-loop counter declared as for (int i = 0; …) does not exist after the loop.','عدّاد الـ for اللي ينعرّف داخل for (int i = 0; …) ما يكون موجود بعد الـ loop.')]],
[['e',J`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            int sq = i * i;
        }
        System.out.println(sq);
    }
}`,'Find the error.',['Line 3: i must be declared before the loop','Line 6: sq cannot be found here because it was declared inside the loop block','Line 4: int cannot be multiplied','No error; it prints 4'],1,'sq is a block variable of the loop; it does not exist after the closing brace.','sq متغيّر block داخل الـ loop، وما يكون موجود بعد القوس.'],
['o',J`
public class Main {
    static int x = 1;
    public static void main(String[] args) {
        int x = 5;
        System.out.println(x + Main.x);
    }
}`,'What is the output?',['2','6','10','15'],1,'Inside main the local x (5) hides the static x; Main.x still means the static one (1). 5 + 1 = 6.','داخل main الـ x المحلي (5) يغطّي على الـ static، و Main.x يقصد الـ static (1). 5 + 1 = 6.']]),
S('this','The this Reference',[
['What is this?',D('this','A reference to the current object (the object whose method or constructor is running).','مرجع للأوبجكت الحالي (الأوبجكت اللي الـ method أو الـ constructor حقه شغّال الحين).')+L([Xi('Resolves ambiguity when a parameter has the same name as a field: <code>this.name = name;</code>','يحل اللبس لما يكون اسم الـ parameter نفس اسم الـ field: <code>this.name = name;</code>'),Xi('Can pass the current object as a parameter.','نقدر ننقل الأوبجكت الحالي كـ parameter.'),Xi('<code>this(…)</code> calls another constructor of the same class (it must be the first statement).','<code>this(…)</code> يستدعي constructor ثاني من نفس الكلاس (لازم يكون أول سطر).')])+CODE(J`
class Student {
    String name;
    int age;
    Student(String name, int age) {
        this.name = name;   // field = parameter
        this.age = age;
    }
    void printInfo() {
        System.out.println("Name: " + this.name + ", Age: " + this.age);
    }
}
// new Student("Ali", 25).printInfo();   → Name: Ali, Age: 25`)],
['The Missing this Bug',EX('What is printed?','وش ينطبع؟',J`
class Student {
    String name;
    Student(String name) {
        name = name;       // no this!
    }
}
// main:
Student s = new Student("Sara");
System.out.println(s.name);`,'Inside the constructor, name refers to the parameter. name = name just copies the parameter into itself; the field is never set and keeps its default value null.','داخل الـ constructor الاسم name يقصد الـ parameter، فـ name = name ينسخ الـ parameter على نفسه، والـ field ما يتغيّر ويبقى null.','null')+TIP('Fix: this.name = name;','التصحيح: this.name = name;')]],
[['o',J`
class Player {
    String name;
    int level;
    Player(String name, int level) {
        name = name;
        this.level = level;
    }
}
public class Main {
    public static void main(String[] args) {
        Player p = new Player("Nora", 7);
        System.out.println(p.name + " " + p.level);
    }
}`,'What is the output?',['Nora 7','null 7','Nora 0','null 0'],1,'name = name assigns the parameter to itself (the field stays null), but this.level = level sets the field.','name = name يحط الـ parameter في نفسه (الـ field يبقى null)، بس this.level = level يحط الـ field صح.'],
['o',J`
class Box {
    int w, h;
    Box() { this(2); }
    Box(int s) { this(s, s); }
    Box(int w, int h) { this.w = w; this.h = h; }
}
public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        System.out.println(b.w * b.h);
    }
}`,'What is the output?',['0','2','4','Compilation error'],2,'Box() calls this(2) → Box(2) calls this(2, 2) → w = 2, h = 2 → 2 × 2 = 4.','Box() يستدعي this(2) ← Box(2) يستدعي this(2, 2) ← w = 2 و h = 2 ← 4.'],
['c','','What does the keyword this refer to?',['The parent class','The current object','A static variable','The main method'],1,'this = the object on which the method or constructor is running.','this = الأوبجكت اللي الـ method شغّالة عليه.']])
]},
{id:'oot',n:4,w:'Week 6',t:'OO Thinking, Class Relationships and Collections',ar:'التفكير بالأوبجكتات والعلاقات بين الكلاسات والـ Collections',c:'orange',
one:['Think in objects (fields + behaviours), abstraction and encapsulation, the four class relationships (association, aggregation, composition, inheritance), arrays vs ArrayList, and the Collections framework (List, Set, Map).','نفكّر بالأوبجكتات (fields + behaviours)، والـ abstraction والـ encapsulation، والعلاقات الأربع (association و aggregation و composition و inheritance)، والفرق بين المصفوفة والـ ArrayList، والـ Collections (List و Set و Map).'],
L:[
S('think','Object-Oriented Thinking, Abstraction and Encapsulation',[
['Thinking in Objects',D('Object-Oriented Thinking','Designing software by modelling real-world entities as objects that have attributes (fields) and behaviours (methods).','نصمّم البرنامج بتمثيل الأشياء الحقيقية كأوبجكتات، لكل واحد attributes (fields) و behaviours (methods).')+T([Xi('Step','الخطوة'),Xi('Car example','مثال السيارة')],[[Xi('1. Identify classes (nouns)','١. حدّد الكلاسات (الأسماء)'),'Car, Engine, Driver'],[Xi('2. Define attributes (state)','٢. حدّد الـ attributes (الحالة)'),'model, color, year, speed, fuelLevel'],[Xi('3. Define methods (behaviour)','٣. حدّد الـ methods (السلوك)'),'start(), stop(), accelerate(), brake()'],[Xi('4. Establish relationships','٤. حدّد العلاقات'),Xi('a Driver drives a Car; a Car has an Engine','الـ Driver يسوق Car، والـ Car فيها Engine')]])+X('The <b>four OOP principles</b>: Encapsulation, Abstraction, Inheritance and Polymorphism. (Recursion is <b>not</b> one of them.) Benefits: models the real world naturally, reusability, modularity and easy maintenance.','<b>مبادئ الـ OOP الأربعة</b>: Encapsulation و Abstraction و Inheritance و Polymorphism. (الـ Recursion <b>مو</b> منها.) والفايدة: يمثّل الواقع بشكل طبيعي، وإعادة الاستخدام، والتقسيم، وسهولة الصيانة.')],
['Abstraction vs Encapsulation',T(['',Xi('Abstraction','Abstraction'),Xi('Encapsulation','Encapsulation')],[[Xi('Idea','الفكرة'),Xi('hide the implementation details, show only the essential features: what it does, not how','نخفي التفاصيل الداخلية ونوضّح الأشياء المهمة بس: وش يسوي مو كيف يسويه'),Xi('bundle data + methods in one class and hide the data','نجمع البيانات والـ methods في كلاس ونخفي البيانات')],[Xi('How in Java','كيف في Java'),Xi('abstract classes and interfaces','abstract classes و interfaces'),Xi('private fields + public getters/setters','private fields مع getters و setters نوعها public')],[Xi('Analogy','تشبيه'),Xi('you use the steering wheel without knowing how the engine works','تستخدم الدركسون بدون ما تعرف كيف تشتغل المكينة'),Xi('the engine is closed; you control it only through pedals','المكينة مقفلة وتتحكّم فيها بالدواسات بس')]])+CODE(J`
class Car {
    private String model;           // hidden state
    private int speed;
    public Car(String model) { this.model = model; this.speed = 0; }
    public String getModel() { return model; }
    public int getSpeed() { return speed; }
    public void accelerate() { speed += 10; }
    public void brake() { speed -= 10; }
}
// Car car1 = new Car("Toyota");
// car1.accelerate(); car1.accelerate(); car1.brake();
// System.out.println(car1.getSpeed());   → 10`)]],
[['c','','Which of the following is NOT one of the four OOP principles?',['Encapsulation','Polymorphism','Recursion','Inheritance'],2,'The four principles are encapsulation, abstraction, inheritance and polymorphism.','المبادئ الأربعة: encapsulation و abstraction و inheritance و polymorphism.'],
['c','','“Hiding implementation details and showing only the essential features” describes:',['Abstraction','Inheritance','Overloading','Composition'],0,'That is the definition of abstraction.','هذا تعريف الـ abstraction.'],
['o',J`
class Car {
    private int speed;
    public void accelerate() { speed += 10; }
    public void brake() { speed -= 10; }
    public int getSpeed() { return speed; }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.accelerate(); c.accelerate(); c.accelerate();
        c.brake();
        System.out.println("Speed: " + c.getSpeed());
    }
}`,'What is the output?',['Speed: 30','Speed: 20','Speed: 10','Speed: 40'],1,'0 + 10 + 10 + 10 − 10 = 20.','0 + 10 + 10 + 10 − 10 = 20.']]),
S('rel','Class Relationships',[
['The Four Relationships',T([Xi('Relationship','العلاقة'),Xi('Meaning','المعنى'),Xi('Example','مثال'),Xi('Part lives alone?','الجزء يعيش لحاله؟')],[['<b>Association</b>','“uses a”',Xi('Teacher uses a Pen','المدرّس يستخدم قلم'),Xi('yes, no ownership','إيه، ما فيه ملكية')],['<b>Aggregation</b>','“has a” (weak)',Xi('Library has Books','المكتبة فيها كتب'),Xi('yes, books exist without the library','إيه، الكتب تعيش بدون المكتبة')],['<b>Composition</b>','“has a” (strong)',Xi('Car has an Engine','السيارة فيها مكينة'),Xi('no, the engine dies with the car','لا، المكينة تموت مع السيارة')],['<b>Inheritance</b>','“is a”',Xi('Student is a Person','الطالب هو شخص'),Xi('parent / child hierarchy','أب وابن')]])+TIP('HAS-A = composition/aggregation. IS-A = inheritance (extends). A Course that holds a list of Students is aggregation.','HAS-A = composition أو aggregation. و IS-A = inheritance (extends). والـ Course اللي فيه قائمة Students يعتبر aggregation.')],
['Each Relationship in Code',CODE(J`
// Association: Teacher USES a Pen (received as a parameter)
class Pen { void write() { System.out.println("Writing..."); } }
class Teacher { void usePen(Pen p) { p.write(); } }

// Aggregation: Library HAS Books that are created outside it
class Book { String title; Book(String t) { title = t; } }
class Library {
    List<Book> books = new ArrayList<>();
    void addBook(Book b) { books.add(b); }
}

// Composition: Car creates and owns its Engine
class Engine { Engine() { System.out.println("Engine created"); } }
class Car {
    private Engine engine;
    Car() { engine = new Engine(); }   // engine is born with the car
}

// Inheritance: Student IS A Person
class Person { String name; }
class Student extends Person { int studentId; }`)+X('<b>How to tell them apart in code:</b> the object comes in as a parameter → association; it is created outside and added → aggregation; it is created inside the constructor → composition; the class uses <code>extends</code> → inheritance.','<b>كيف نفرّقهم في الكود:</b> الأوبجكت يجي كـ parameter ← association، ينصنع برّا وينضاف ← aggregation، ينصنع داخل الـ constructor ← composition، الكلاس يستخدم <code>extends</code> ← inheritance.')]],
[['c','','A House contains Rooms; if the house is destroyed the rooms are destroyed too. Which relationship is this?',['Association','Aggregation','Composition','Inheritance'],2,'Strong “has-a”: the part cannot exist without the whole.','HAS-A قوية: الجزء ما يعيش بدون الكل.'],
['c','','A Team has Players who can move to other teams. Which relationship is this?',['Composition','Aggregation','Inheritance','None'],1,'Weak “has-a”: players exist independently of the team.','HAS-A ضعيفة: اللاعبين يعيشون بدون الفريق.'],
['o',J`
class Engine {
    Engine() { System.out.print("E"); }
}
class Car {
    private Engine engine;
    Car() {
        System.out.print("C");
        engine = new Engine();
    }
}
public class Main {
    public static void main(String[] args) {
        new Car();
        new Car();
    }
}`,'What is the output?',['CE','CECE','ECEC','CC'],1,'Each Car prints C and then creates its own Engine, which prints E. Two cars → CECE.','كل Car يطبع C وبعدين يصنع Engine خاصة فيه تطبع E. سيارتين ← CECE.'],
['c','','Which keyword shows an IS-A relationship between two classes?',['implements','new','extends','import'],2,'class Student extends Person means a Student is a Person.','class Student extends Person يعني Student is a Person.']]),
S('coll','Arrays vs ArrayList and the Collections Framework',[
['Array vs Array of Objects vs ArrayList',T([Xi('Feature','الخاصية'),Xi('Array (primitive)','مصفوفة primitive'),Xi('Array of objects','مصفوفة أوبجكتات'),'ArrayList'],[[Xi('Stores','يخزّن'),Xi('primitive values','قيم primitive'),Xi('object references','عناوين أوبجكتات'),Xi('objects only','أوبجكتات بس')],[Xi('Size','الحجم'),Xi('fixed','ثابت'),Xi('fixed','ثابت'),Xi('<b>dynamic</b> (grows / shrinks)','<b>متغيّر</b> (يكبر ويصغر)')],['Methods',Xi('none (manual)','ما فيه'),Xi('none (manual)','ما فيه'),'add(), remove(), get(), size(), contains()'],[Xi('Flexibility','المرونة'),'Low','Low','High']])+CODE(J`
import java.util.ArrayList;

ArrayList<String> names = new ArrayList<>();
names.add("Ali");
names.add("Sara");
names.add("Omar");
names.remove("Sara");
System.out.println(names);            // [Ali, Omar]
System.out.println(names.size());     // 2
System.out.println(names.get(1));     // Omar
System.out.println(names.contains("Ali"));   // true`)],
['Collection Interfaces: List, Set and Map',T(['Interface',Xi('Meaning','المعنى'),Xi('Example class','كلاس مثال')],[['Collection&lt;E&gt;',Xi('the root interface','الـ interface الأساسي'),''],['List&lt;E&gt;',Xi('ordered, allows duplicates, index access','مرتّب، يسمح بالتكرار، ونوصل بالـ index'),'ArrayList'],['Set&lt;E&gt;',Xi('no duplicates','ما يسمح بالتكرار'),'HashSet'],['Map&lt;K,V&gt;',Xi('key → value pairs; keys are unique','أزواج مفتاح ← قيمة، والمفتاح ما يتكرّر'),'HashMap']])+CODE(J`
import java.util.HashMap;
import java.util.Map;

Map<String, Integer> ages = new HashMap<>();
ages.put("Ali", 25);
ages.put("Sara", 22);
ages.put("Ali", 26);                           // same key → value replaced
System.out.println("Ali's age: " + ages.get("Ali"));   // 26
System.out.println(ages.size());                        // 2`)+T(['Keyword',Xi('Used for','نستخدمه لـ'),Xi('Example','مثال')],[['extends',Xi('a class inherits from a class (or an interface from an interface)','كلاس يورث من كلاس (أو interface من interface)'),'class Car extends Vehicle'],['implements',Xi('a class implements the methods of an interface','كلاس ينفّذ methods الـ interface'),'class Dog implements Animal']])+FIX('The slide says “extends: inherit from a class or interface”. To be exact: a <b>class</b> extends a class, an <b>interface</b> extends an interface, and a class <b>implements</b> an interface.','السلايد يقول «extends: نورث من class أو interface». الأدق: الـ <b>class</b> يسوي extends لـ class، والـ <b>interface</b> يسوي extends لـ interface، والـ class يسوي <b>implements</b> لـ interface.')]],
[['o',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("A");
        list.add("B");
        list.add("C");
        list.remove(0);
        list.add("D");
        System.out.println(list + " " + list.size());
    }
}`,'What is the output?',['[A, B, C, D] 4','[B, C, D] 3','[A, C, D] 3','[B, C] 2'],1,'remove(0) removes the element at index 0 ("A"). Then "D" is added at the end → [B, C, D], size 3.','remove(0) يشيل العنصر اللي في index 0 وهو "A"، وبعدين ننضاف "D" في الآخر ← [B, C, D] وحجمها 3.'],
['o',J`
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        HashSet<Integer> set = new HashSet<>();
        set.add(4);
        set.add(7);
        set.add(4);
        set.add(7);
        set.add(1);
        System.out.println(set.size());
    }
}`,'What is the output?',['5','3','2','4'],1,'A Set ignores duplicates: {4, 7, 1} → 3 elements.','الـ Set يتجاهل المكرّر: {4, 7, 1} ← 3 عناصر.'],
['o',J`
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> m = new HashMap<>();
        m.put("x", 1);
        m.put("y", 2);
        m.put("x", 5);
        System.out.println(m.get("x") + m.get("y"));
    }
}`,'What is the output?',['3','7','12','52'],1,'put("x", 5) replaces the old value of key x. get("x") = 5 and get("y") = 2; both are Integer, so 5 + 2 = 7.','put("x", 5) يبدّل القيمة القديمة، فـ get("x") = 5 و get("y") = 2، والاثنين أرقام فـ 7.'],
['c','','What is the main advantage of ArrayList<String> over String[]?',['It is always faster','It can grow and shrink dynamically','It can store primitives directly','It uses less memory'],1,'An array has a fixed size; an ArrayList resizes itself.','المصفوفة حجمها ثابت، والـ ArrayList يتغيّر حجمه.']])
]},
{id:'wb',n:5,w:'Week 7',t:'Designing Classes, Wrapper Classes and Big Numbers',ar:'تصميم الكلاس والـ Wrapper Classes والأرقام الكبيرة',c:'yellow',
one:['Week 7 (Big Numbers part 2) designs a full class (the Course class), processes primitive data as objects with wrapper classes and autoboxing, and handles very large or very precise values with BigInteger and BigDecimal.','أسبوع 7 (Big Numbers part 2): نصمّم كلاس كامل (Course)، ونتعامل مع الـ primitive كأوبجكت بالـ wrapper classes والـ autoboxing، ونستخدم BigInteger و BigDecimal للأرقام الكبيرة جدًا أو الدقيقة.'],
L:[
S('course','Designing a Class: the Course Class',[
['Class Design Checklist',X('When we design a class we decide: <b>1.</b> its name (a noun), <b>2.</b> its <b>private</b> fields (the data), <b>3.</b> a <b>constructor</b> that gives every field a starting value, <b>4.</b> <b>public</b> getters (and setters only when a change is allowed) and <b>5.</b> the behaviour methods. This is the same pattern the doctor uses in most exam code.','لما نصمّم كلاس نحدّد: <b>١.</b> اسمه (اسم شي)، <b>٢.</b> الـ fields نوعها <b>private</b> (البيانات)، <b>٣.</b> <b>constructor</b> يعطي كل field قيمة أولى، <b>٤.</b> getters نوعها <b>public</b> (و setters بس لو مسموح التغيير)، <b>٥.</b> الـ methods اللي تمثّل السلوك. وهذا نفس الأسلوب اللي يستخدمه الدكتور في أغلب أكواد الاختبار.')+CODE(J`
class Course {
    // private fields (attributes)
    private String courseName;
    private int credits;

    // constructor initializes attributes
    public Course(String name, int credits) {
        this.courseName = name;
        this.credits = credits;
    }

    // getter methods provide controlled access
    public String getCourseName() { return courseName; }
    public int getCredits() { return credits; }
}`,'Course.java')+TIP('There is no setter here, so after the object is created its name and credits cannot be changed from outside: the data is protected (encapsulation).','ما فيه setter هنا، فبعد ما ننشئ الأوبجكت ما نقدر نغيّر الاسم والساعات من برّا: البيانات محمية (encapsulation).')],
['Using the Course Class with Students',EX('What does this program print?','وش يطبع هالبرنامج؟',J`
import java.util.ArrayList;

class Course {
    private String courseName;
    private int credits;
    private ArrayList<String> students = new ArrayList<>();
    public Course(String name, int credits) { courseName = name; this.credits = credits; }
    public void addStudent(String s) { students.add(s); }
    public int getNumberOfStudents() { return students.size(); }
    public String getCourseName() { return courseName; }
}
// main:
Course c = new Course("CS2106", 3);
c.addStudent("Ali");
c.addStudent("Sara");
c.addStudent("Omar");
System.out.println(c.getCourseName() + ": " + c.getNumberOfStudents());`,'The constructor sets the name to CS2106. Three students are added to the ArrayList, so size() returns 3.','الـ constructor يخلّي الاسم CS2106، وننضيف 3 طلاب للـ ArrayList، فـ size() ترجّع 3.','CS2106: 3')+X('A Course <b>has</b> students (has-a). The students can exist without the course, so this is <b>aggregation</b>.','الـ Course <b>فيه</b> طلاب (has-a)، والطلاب يعيشون بدون الكورس، فهذي <b>aggregation</b>.')]],
[['o',J`
class Course {
    private String name;
    private int credits;
    public Course(String name, int credits) { this.name = name; this.credits = credits; }
    public int getCredits() { return credits; }
}
public class Main {
    public static void main(String[] args) {
        Course[] plan = { new Course("CS2106", 3), new Course("CS2104", 3), new Course("ENG213", 2) };
        int total = 0;
        for (Course c : plan) total += c.getCredits();
        System.out.println("Total credits: " + total);
    }
}`,'What is the output?',['Total credits: 8','Total credits: 332','Total credits: 3','Compilation error'],0,'3 + 3 + 2 = 8. total is an int, so the numbers are added before joining the text.','3 + 3 + 2 = 8. و total نوعه int فتنجمع الأرقام قبل ما تنلصق بالنص.'],
['e',J`
class Course {
    private int credits;
    public Course(int credits) { this.credits = credits; }
}
public class Main {
    public static void main(String[] args) {
        Course c = new Course(3);
        System.out.println(c.credits);
    }
}`,'Find the error.',['Line 3: a constructor cannot use this','Line 8: credits has private access in Course; add a getter getCredits()','Line 7: new Course needs two arguments','No error; it prints 3'],1,'private fields can be read only inside their class. The fix is a public getter.','الـ private ينقرأ داخل كلاسه بس، والحل getter نوعه public.'],
['c','','In a well-designed class, fields should normally be ____ and accessed through ____ methods.',['public / private','private / public','static / final','protected / static'],1,'Hide the data (private) and expose controlled access (public getters/setters).','نخفي البيانات (private) ونعطي وصول مضبوط بـ getters و setters نوعها public.']]),
S('wrap','Wrapper Classes, Autoboxing and Unboxing',[
['Processing Primitive Data as Objects',D('Wrapper class','A class that wraps a primitive value inside an object.','كلاس يغلّف قيمة primitive داخل أوبجكت.')+T(['Primitive','Wrapper'],[['int','<b>Integer</b>'],['char','<b>Character</b>'],['double','Double'],['boolean','Boolean'],['long','Long'],['float','Float'],['byte','Byte'],['short','Short']])+L([Xi('Needed because collections (ArrayList, HashMap …) store <b>objects only</b>.','نحتاجها لأن الـ collections (ArrayList و HashMap …) تخزّن <b>أوبجكتات بس</b>.'),Xi('Useful methods: <code>Integer.parseInt("123")</code> → 123, <code>Double.toString(3.14)</code> → "3.14".','methods مفيدة: <code>Integer.parseInt("123")</code> ← 123، و <code>Double.toString(3.14)</code> ← "3.14".')])+CODE(J`
Integer number = 10;          // autoboxing:  int → Integer
int n = number;               // unboxing:    Integer → int

ArrayList<Integer> list = new ArrayList<>();
list.add(5);                  // 5 is autoboxed to Integer
int first = list.get(0);      // unboxed back to int`)+T([Xi('Term','المصطلح'),Xi('Direction','الاتجاه')],[['<b>Autoboxing</b>','primitive → wrapper'],['<b>Unboxing</b>','wrapper → primitive']])+TRAP('ArrayList<int> is a compile error; write ArrayList<Integer>.','كتابة ArrayList<int> تطلع compile error، والصح ArrayList<Integer>.')]],
[['o',J`
public class Main {
    public static void main(String[] args) {
        int a = 10;
        Integer b = a;
        a = 20;
        System.out.println(b);
    }
}`,'What is the output?',['10','20','null','Compilation error'],0,'b got its own Integer holding 10 (autoboxing). Changing a later does not change b.','b أخذ Integer خاص فيه قيمته 10، وتغيير a بعدين ما يأثّر عليه.'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String s = "25";
        int x = Integer.parseInt(s);
        System.out.println(x + 5);
        System.out.println(s + 5);
    }
}`,'What is the output?',['30 then 30','30 then 255','255 then 30','Compilation error'],1,'x is the number 25, so x + 5 = 30. s is still the text "25", so s + 5 joins text: "255".','x رقم 25 فـ x + 5 = 30. و s لسه نص "25" فـ s + 5 يلصق النص: "255".'],
['e',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<int> nums = new ArrayList<>();
        nums.add(3);
        System.out.println(nums);
    }
}`,'Find the error.',['Line 1: wrong import','Line 4: a generic type cannot be a primitive; use ArrayList<Integer>','Line 5: add() does not exist','No error; it prints [3]'],1,'Collections store objects only, so the type argument must be the wrapper Integer.','الـ collections تخزّن أوبجكتات بس، فلازم نكتب Integer.']]),
S('big','Big Numbers: BigInteger and BigDecimal',[
['Beyond the Limits of int and long',T(['Type',Xi('Size','الحجم'),Xi('Max value','أكبر قيمة')],[['int','32-bit','2,147,483,647'],['long','64-bit','9,223,372,036,854,775,807']])+X('For larger or more precise values use <b>BigInteger</b> (integers of any size) and <b>BigDecimal</b> (exact decimals, e.g. money) from the <code>java.math</code> package. They are objects: use methods <code>add</code>, <code>subtract</code>, <code>multiply</code>, <code>divide</code> instead of + − × ÷.','للأرقام الأكبر أو الأدق نستخدم <b>BigInteger</b> (أرقام صحيحة بأي حجم) و <b>BigDecimal</b> (كسور دقيقة مثل الفلوس) من package <code>java.math</code>. هي أوبجكتات فنستخدم <code>add</code> و <code>subtract</code> و <code>multiply</code> و <code>divide</code> بدل + − × ÷.')+CODE(J`
import java.math.BigInteger;
import java.math.BigDecimal;

BigInteger a = new BigInteger("12345678901234567890");
BigInteger b = new BigInteger("98765432109876543210");
System.out.println(a.add(b));          // 111111111011111111100

BigDecimal price = new BigDecimal("19.99");
BigDecimal tax = new BigDecimal("0.08");
BigDecimal total = price.add(price.multiply(tax));
System.out.println(total);             // 21.5892`)+X('19.99 × 0.08 = 1.5992, and 19.99 + 1.5992 = 21.5892. With tax 0.05 the total is 20.9895.','19.99 × 0.08 = 1.5992، و 19.99 + 1.5992 = 21.5892. ولو الضريبة 0.05 يطلع 20.9895.')+TIP('To store an integer larger than long, use BigInteger (not Long or Double).','عشان تخزّن رقم صحيح أكبر من long استخدم BigInteger (مو Long ولا Double).')]],
[['c','','Which class should store an integer larger than the maximum value of long?',['Integer','Long','BigInteger','Double'],2,'BigInteger has no fixed size limit.','BigInteger ما له حد للحجم.'],
['o',J`
import java.math.BigDecimal;
public class Main {
    public static void main(String[] args) {
        BigDecimal p = new BigDecimal("10.50");
        BigDecimal q = new BigDecimal("2");
        System.out.println(p.multiply(q));
    }
}`,'What is the output?',['21','21.0','21.00','Compilation error'],2,'BigDecimal keeps the scale: 10.50 has 2 decimal places, 2 has 0, so the product has 2 decimal places: 21.00.','الـ BigDecimal يحافظ على عدد الخانات: 10.50 فيها خانتين و 2 ما فيها، فالناتج فيه خانتين: 21.00.'],
['e',J`
import java.math.BigInteger;
public class Main {
    public static void main(String[] args) {
        BigInteger a = new BigInteger("100");
        BigInteger b = new BigInteger("5");
        System.out.println(a + b);
    }
}`,'What happens?',['It prints 105','It prints 1005','Compilation error in line 6: the + operator is not defined for BigInteger + BigInteger','Runtime error'],2,'BigInteger is an object; use a.add(b). The + operator works on objects only when one side is a String.','BigInteger أوبجكت، فنستخدم a.add(b). علامة + ما تشتغل مع الأوبجكتات إلا لو واحد منهم String.']])
]},
{id:'inh',n:6,w:'Week 8',t:'Inheritance: Superclass and Subclass',ar:'الوراثة: Superclass و Subclass',c:'green',
one:['A subclass gets the fields and methods of its superclass with extends (IS-A). We study super, constructor chaining, access modifiers in inheritance, overriding vs overloading, final classes and methods, and the Object class.','الـ subclass ياخذ fields و methods الـ superclass بـ extends (علاقة IS-A). ندرس super، وترتيب تشغيل الـ constructors، والـ modifiers مع الوراثة، والفرق بين overriding و overloading، والـ final، وكلاس Object.'],
L:[
S('basic','What is Inheritance?',[
['Definition and Benefits',D('Inheritance','A mechanism in which one class (subclass / child) acquires the fields and methods of another class (superclass / parent).','طريقة يأخذ فيها كلاس (subclass أو child) الـ fields والـ methods حقت كلاس ثاني (superclass أو parent).')+FIG(SV(440,140,BX(60,10,110,34,'Animal','2')+BX(10,96,90,34,'Dog')+BX(130,96,90,34,'Cat')+LNK(55,96,100,46,'tri6')+LNK(175,96,130,46,'tri6')+BX(280,10,110,34,'Vehicle','2')+BX(250,96,80,34,'Car')+BX(350,96,80,34,'Bike')+LNK(290,96,320,46,'tri6')+LNK(390,96,355,46,'tri6')),'Dog is an Animal · Car is a Vehicle (the hollow triangle points to the parent)')+L([Xi('<b>Code reusability</b>: write common code once in the parent; every child gets it.','<b>إعادة الاستخدام</b>: نكتب الكود المشترك مرة وحدة في الأب وكل الأبناء ياخذونه.'),Xi('<b>Easy maintenance</b>: fix a bug once in the parent.','<b>سهولة الصيانة</b>: نصلّح الخطأ مرة وحدة في الأب.'),Xi('Models a true <b>IS-A</b> relationship and builds a class hierarchy.','يمثّل علاقة <b>IS-A</b> حقيقية ويبني تسلسل للكلاسات.')])+TRAP('Java supports single inheritance for classes: a class can extend only ONE class (but it can implement many interfaces).','الـ Java تدعم وراثة وحدة للكلاسات: الكلاس يسوي extends لكلاس <b>واحد</b> بس (بس يقدر يسوي implements لأكثر من interface).')],
['Basic Syntax',CODE(J`
class Animal {                       // superclass
    String name;
    public void eat() { System.out.println(name + " is eating"); }
}
class Dog extends Animal {           // subclass: gets name and eat()
    public void bark() { System.out.println(name + " is barking"); }
}
class Cat extends Animal {
    public void meow() { System.out.println(name + " is meowing"); }
}
// Dog d = new Dog(); d.name = "Rex"; d.eat(); d.bark();
//   → Rex is eating
//   → Rex is barking`)+T([Xi('Is it inherited?','ينورث؟'),'']
,[['public / protected fields and methods','✓'],[Xi('default members (same package only)','الـ default (في نفس الـ package بس)'),'✓'],[Xi('private members','الـ private'),Xi('✗ not directly accessible','✗ ما نوصله مباشرة')],[Xi('constructors','الـ constructors'),Xi('✗ never inherited (called with super)','✗ ما تنورث أبدًا (نستدعيها بـ super)')]])+TIP('Every class automatically extends java.lang.Object if it extends nothing else.','أي كلاس ما يسوي extends لأحد يورث تلقائيًا من java.lang.Object.')]],
[['o',J`
class Vehicle {
    String brand = "Kia";
    void start() { System.out.println(brand + " is starting"); }
}
class Car extends Vehicle {
    void honk() { System.out.println(brand + " is honking"); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();
        c.honk();
    }
}`,'What is the output?',['Kia is starting then Kia is honking','Only Kia is honking','null is starting then null is honking','Compilation error: Car has no start()'],0,'Car inherits brand and start() from Vehicle, and adds honk().','Car يورث brand و start() من Vehicle ويضيف honk().'],
['e',J`
class A { }
class B { }
class C extends A, B { }
public class Main {
    public static void main(String[] args) {
        System.out.println("ok");
    }
}`,'Find the error.',['Line 1: an empty class is not allowed','Line 3: a class cannot extend more than one class','Line 5: main must be in class C','No error; it prints ok'],1,'Java classes have single inheritance; use interfaces for multiple types.','الكلاس في Java يورث من كلاس واحد بس، وللتعدّد نستخدم interfaces.'],
['c','','Which statement about Java inheritance is FALSE?',['A class can extend only one superclass','All classes implicitly inherit from Object','Private members of the superclass are directly accessible in the subclass','A subclass can itself be a superclass of another class'],2,'private members are not visible in the subclass.','الـ private ما يبان في الـ subclass.']]),
S('super','The super Keyword and Constructor Chaining',[
['super() and super.method()',T([Xi('Use','الاستخدام'),Xi('Meaning','المعنى')],[['<code>super(args)</code>',Xi('call the parent constructor; must be the <b>first statement</b> in the child constructor','نستدعي constructor الأب، ولازم يكون <b>أول سطر</b> في constructor الابن')],['<code>super.method()</code>',Xi('call the parent version of an overridden method','نستدعي نسخة الأب من method سوينا لها override')],['<code>super.field</code>',Xi('use the parent field when the child hides it','نستخدم field الأب لو الابن عنده field بنفس الاسم')]])+CODE(J`
class Animal {
    String name;
    public Animal(String name) { this.name = name; }
    public void makeSound() { System.out.println("Animal makes a sound"); }
}
class Dog extends Animal {
    String breed;
    public Dog(String name, String breed) {
        super(name);                 // 1st statement: parent constructor
        this.breed = breed;
    }
    @Override
    public void makeSound() {
        super.makeSound();           // parent version first
        System.out.println("Dog barks: Woof Woof!");
    }
}
// new Dog("Buddy", "Golden Retriever").makeSound();`)+OUT(J`
Animal makes a sound
Dog barks: Woof Woof!`)],
['Constructor Chaining (the order)',X('When an object of a subclass is created, the <b>parent constructor always runs first</b>, then the child’s. If the child does not write super(…), Java inserts <code>super();</code> automatically.','لما ننشئ أوبجكت من الـ subclass يشتغل <b>constructor الأب أول دايمًا</b> وبعدين حق الابن. ولو الابن ما كتب super(…) الـ Java يضيف <code>super();</code> تلقائيًا.')+EX('What is printed by new C()?','وش يطبع new C()؟',J`
class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }`,'C() first calls B(), which first calls A(). A prints, then B, then C.','C() يستدعي B() أول، و B() يستدعي A() أول. فـ A يطبع ثم B ثم C.','ABC')+TRAP('Common error: the parent has only Animal(String name). If the child constructor does not call super(name), Java tries super() which does not exist → compile error.','خطأ مشهور: الأب فيه بس Animal(String name). لو constructor الابن ما استدعى super(name) الـ Java يحاول super() وهي مو موجودة ← compile error.')]],
[['o',J`
class Base {
    Base() { System.out.print("1"); }
}
class Mid extends Base {
    Mid() { System.out.print("2"); }
}
class Top extends Mid {
    Top() { System.out.print("3"); }
}
public class Main {
    public static void main(String[] args) {
        new Top();
    }
}`,'What is the output?',['321','123','3','13'],1,'Constructors run from the top of the hierarchy down: Base, Mid, Top.','الـ constructors تشتغل من الأعلى للأسفل: Base ثم Mid ثم Top.'],
['e',J`
class Animal {
    String name;
    Animal(String name) { this.name = name; }
}
class Dog extends Animal {
    Dog(String name) {
        System.out.println("Dog created");
    }
}
public class Main {
    public static void main(String[] args) {
        new Dog("Rex");
    }
}`,'Find the error.',['Line 3: this.name is not allowed','Line 6: Dog(String) must call super(name); Animal has no no-argument constructor','Line 12: new Dog needs two arguments','No error; it prints Dog created'],1,'Java inserts super() automatically, but Animal() does not exist. Add super(name); as the first line.','الـ Java يضيف super() تلقائيًا، بس Animal() مو موجودة. الحل نكتب super(name); أول سطر.'],
['o',J`
class Parent {
    void show() { System.out.print("Parent "); }
}
class Child extends Parent {
    void show() {
        super.show();
        System.out.print("Child");
    }
}
public class Main {
    public static void main(String[] args) {
        new Child().show();
    }
}`,'What is the output?',['Child','Parent','Parent Child','Child Parent'],2,'super.show() prints the parent part first, then the child part.','super.show() يطبع جزء الأب أول ثم جزء الابن.'],
['e',J`
class A {
    A(int x) { }
}
class B extends A {
    B() {
        System.out.println("B");
        super(5);
    }
}
public class Main {
    public static void main(String[] args) { new B(); }
}`,'Find the error.',['Line 2: a constructor cannot have parameters','Line 7: the call to super must be the first statement in the constructor','Line 11: new B() needs an argument','No error'],1,'super(…) has to be the very first statement.','super(…) لازم يكون أول سطر.']]),
S('acc','Access Modifiers in Inheritance',[
['Who Can the Subclass See?',T(['Modifier',Xi('Can the subclass use it?','الـ subclass يقدر يستخدمه؟')],[['public',Xi('yes, always','إيه دايمًا')],['protected',Xi('yes, in any subclass','إيه، في أي subclass')],['default',Xi('only if the subclass is in the same package','بس لو في نفس الـ package')],['private',Xi('no, never','لا، أبدًا')]])+CODE(J`
public class Parent {
    public String publicVar = "Anyone can see me";
    protected String protectedVar = "Children can see me";
    private String privateVar = "Only I can see me";
}
public class Child extends Parent {
    public void test() {
        System.out.println(publicVar);     // OK
        System.out.println(protectedVar);  // OK
        // System.out.println(privateVar); // ERROR: privateVar has private access
    }
}`)+TIP('A subclass cannot override a private method (it is not visible to it). If it writes a method with the same name it is a brand new method.','الـ subclass ما يقدر يسوي override لـ private method لأنها ما تبان له. ولو كتب method بنفس الاسم تصير method جديدة.')]],
[['o',J`
class Parent {
    protected int x = 10;
}
class Child extends Parent {
    void display() { System.out.println(x * 2); }
}
public class Main {
    public static void main(String[] args) {
        new Child().display();
    }
}`,'What is the output?',['10','20','0','Compilation error'],1,'protected members are inherited, so x = 10 is visible: 10 × 2 = 20.','الـ protected ينورث، فـ x = 10 يبان: 10 × 2 = 20.'],
['e',J`
class Bank {
    private double balance = 500;
}
class MyBank extends Bank {
    void print() { System.out.println(balance); }
}
public class Main {
    public static void main(String[] args) { new MyBank().print(); }
}`,'Find the error.',['Line 2: double cannot be 500','Line 5: balance has private access in Bank','Line 4: extends is not allowed here','No error; it prints 500.0'],1,'private fields are not accessible in the subclass; use protected or a getter.','الـ private ما يبان في الـ subclass، نستخدم protected أو getter.']]),
S('ovr','Method Overriding vs Method Overloading',[
['Method Overriding',D('Overriding','A subclass provides its own version of a method that already exists in the superclass, with the same name, same parameters and same (or covariant) return type.','الـ subclass يكتب نسخته الخاصة من method موجودة في الـ superclass بنفس الاسم ونفس الـ parameters ونفس الـ return type (أو نوع ابن له).')+CODE(J`
class Vehicle {
    public void start() { System.out.println("Vehicle starting"); }
}
class Car extends Vehicle {
    @Override
    public void start() { System.out.println("Car starting with key"); }
}
class Bike extends Vehicle {
    @Override
    public void start() { System.out.println("Bike starting with pedal"); }
}
// Vehicle v1 = new Car();   v1.start();   → Car starting with key
// Vehicle v2 = new Bike();  v2.start();   → Bike starting with pedal`)+L([Xi('<b>@Override</b> is optional, but it makes the compiler check that the method really overrides a parent method, prevents mistakes, and makes the code easier to read.','<b>@Override</b> مو إجباري، بس يخلّي الـ compiler يتأكّد إن الـ method فعلًا تسوي override، ويمنع الأخطاء، ويسهّل القراءة.'),Xi('You cannot reduce visibility: a public method cannot be overridden as private.','ما نقدر نقلّل الصلاحية: public ما تصير private في الـ override.'),Xi('static, final and private methods cannot be overridden.','الـ static والـ final والـ private ما نقدر نسوي لها override.')])],
['Overloading and the Comparison',CODE(J`
public class Vehicle {
    int speed;
    public void accelerate()               { speed += 10;     System.out.println("Speed: " + speed); }
    public void accelerate(int amount)     { speed += amount; System.out.println("Speed: " + speed); }
    public void accelerate(int amount, String msg) {
        speed += amount; System.out.println(msg + " Speed: " + speed);
    }
}
// Vehicle v = new Vehicle();
// v.accelerate();            → Speed: 10
// v.accelerate(20);          → Speed: 30
// v.accelerate(15, "Fast!"); → Fast! Speed: 45`)+T(['',Xi('Overriding','Overriding'),Xi('Overloading','Overloading')],[[Xi('Where','وين'),Xi('parent and child (two classes)','أب وابن (كلاسين)'),Xi('same class (or inherited)','نفس الكلاس')],[Xi('Signature','الـ signature'),Xi('the same','نفسه'),Xi('different parameters','parameters مختلفة')],[Xi('Decided at','يتقرّر وقت'),Xi('<b>runtime</b> (dynamic binding)','<b>التشغيل</b> (dynamic binding)'),Xi('<b>compile time</b>','<b>الـ compile</b>')],[Xi('Purpose','الهدف'),Xi('change behaviour','يغيّر السلوك'),Xi('add options','يضيف خيارات')]])+X('<b>Analogy:</b> overriding = the child says the same words with a different accent; overloading = the same person talks in different conversations.','<b>تشبيه:</b> الـ overriding = الابن يقول نفس الكلام بلهجة مختلفة، والـ overloading = نفس الشخص يتكلّم في محادثات مختلفة.')+TRAP('If a subclass writes run(String msg) while the parent has run(), that is overloading, NOT overriding; calling run() still uses the parent version.','لو الـ subclass كتب run(String msg) والأب عنده run()، هذا overloading مو overriding، واستدعاء run() يشغّل نسخة الأب.')]],
[['o',J`
class Vehicle {
    void run() { System.out.print("Vehicle runs"); }
}
class Car extends Vehicle {
    void run(String msg) { System.out.print("Car runs " + msg); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.run();
    }
}`,'What is the output?',['Vehicle runs','Car runs','Car runs null','Compilation error'],0,'run(String) is a new overloaded method. run() with no argument is the one inherited from Vehicle.','run(String) method جديدة (overload). و run() بدون parameter هي اللي ورثها من Vehicle.'],
['o',J`
class Calc {
    int calc(int a, int b) { return a + b; }
    double calc(double a, double b) { return a * b; }
}
class SciCalc extends Calc {
    @Override
    int calc(int a, int b) { return a - b; }
    int calc(int a, int b, int c) { return a + b + c; }
}
public class Main {
    public static void main(String[] args) {
        SciCalc s = new SciCalc();
        System.out.println(s.calc(9, 4) + " " + s.calc(2.0, 3.0) + " " + s.calc(1, 2, 3));
    }
}`,'What is the output?',['13 6.0 6','5 6.0 6','5 5.0 6','Compilation error'],1,'calc(int, int) is overridden → 9 − 4 = 5. calc(double, double) is inherited → 2.0 × 3.0 = 6.0. calc(int, int, int) is a new overload → 6.','calc(int, int) سويناها override ← 5. و calc(double, double) موروثة ← 6.0. و calc بثلاث parameters overload جديدة ← 6.'],
['e',J`
class Animal {
    public void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    @Override
    public void speek() { System.out.println("Woof"); }
}
public class Main {
    public static void main(String[] args) { new Dog().speak(); }
}`,'Find the error.',['Line 2: speak must be abstract','Lines 5–6: the method speek does not override any parent method (typo), so @Override causes a compile error','Line 9: speak() is private','No error; it prints Woof'],1,'@Override makes the compiler check the parent: there is no speek() in Animal.','الـ @Override يخلّي الـ compiler يدوّر في الأب، وما فيه speek() في Animal.'],
['c','','Method overloading is resolved at ____ and method overriding is resolved at ____.',['runtime / compile time','compile time / runtime','compile time / compile time','runtime / runtime'],1,'Overloading: the compiler picks by the parameter types. Overriding: the JVM picks by the real object.','الـ overloading الـ compiler يختار حسب الأنواع، والـ overriding الـ JVM يختار حسب الأوبجكت الحقيقي.']]),
S('fin','final, abstract (intro) and the Object Class',[
['final Classes and final Methods',T([Xi('Applied to','على'),Xi('Effect','التأثير')],[[Xi('a variable','متغيّر'),Xi('its value cannot change (constant)','قيمته ما تتغيّر')],[Xi('a method','method'),Xi('cannot be <b>overridden</b>','ما نقدر نسوي لها <b>override</b>')],[Xi('a class','كلاس'),Xi('cannot be <b>extended</b> (no subclasses), e.g. String','ما نقدر <b>نورث منه</b>، مثل String')]])+CODE(J`
public final class MathConstants {          // no subclasses allowed
    public static final double PI = 3.14159;
}
public class Animal {
    public final void breathe() { System.out.println("Breathing..."); }
    public void makeSound() { System.out.println("Animal sound"); }
}
public class Dog extends Animal {
    // can override makeSound()
    // CANNOT override breathe() — it is final
}`)+TRAP('A class cannot be both abstract and final: abstract needs subclasses, final forbids them.','الكلاس ما يكون abstract و final مع بعض: الـ abstract يحتاج أبناء والـ final يمنعهم.')],
['The Object Class: toString() and equals()',X('Every class is a child of <code>Object</code>, so every object has <code>toString()</code>, <code>equals()</code>, <code>hashCode()</code> and <code>getClass()</code>. We usually override toString() and equals(). No method of Object <b>must</b> be overridden; they all have default versions.','كل كلاس ابن لـ <code>Object</code>، فأي أوبجكت عنده <code>toString()</code> و <code>equals()</code> و <code>hashCode()</code> و <code>getClass()</code>. عادة نسوي override لـ toString() و equals()، وما فيه method من Object <b>لازم</b> نعدّلها لأن لها نسخ افتراضية.')+CODE(J`
abstract class Animal {
    protected String name;
    protected int age;
    Animal(String name, int age) { this.name = name; this.age = age; }
    abstract void makeSound();
    void sleep() { System.out.println(name + " is sleeping"); }
    @Override
    public String toString() { return name + " (" + age + " years old)"; }
}
class Dog extends Animal {
    Dog(String name, int age) { super(name, age); }
    void makeSound() { System.out.println(name + " says: Woof Woof!"); }
}
// Dog dog = new Dog("Buddy", 3);
// System.out.println(dog);    // println calls toString() automatically
// dog.makeSound(); dog.sleep();`)+OUT(J`
Buddy (3 years old)
Buddy says: Woof Woof!
Buddy is sleeping`)]],
[['e',J`
class Shape {
    final void draw() { System.out.println("Shape"); }
}
class Circle extends Shape {
    void draw() { System.out.println("Circle"); }
}
public class Main {
    public static void main(String[] args) { new Circle().draw(); }
}`,'Find the error.',['Line 2: final methods cannot print','Line 5: draw() in Circle cannot override draw() in Shape because it is final','Line 4: Circle cannot extend Shape','No error; it prints Circle'],1,'A final method cannot be overridden.','الـ final method ما نقدر نسوي لها override.'],
['e',J`
final class Config { }
class MyConfig extends Config { }
public class Main {
    public static void main(String[] args) { System.out.println("ok"); }
}`,'Find the error.',['Line 1: a final class must have methods','Line 2: cannot inherit from final Config','Line 4: main cannot be in this class','No error; it prints ok'],1,'A final class cannot be extended.','الكلاس final ما نقدر نورث منه.'],
['o',J`
class Pet {
    String name;
    Pet(String n) { name = n; }
    @Override
    public String toString() { return "Pet:" + name; }
}
public class Main {
    public static void main(String[] args) {
        Pet p = new Pet("Mimi");
        System.out.println(p);
        System.out.println("My " + p);
    }
}`,'What is the output?',['Pet:Mimi then My Pet:Mimi','Mimi then My Mimi','Pet@1b6d3586 then My Pet@1b6d3586','Compilation error'],0,'println(p) and string joining both call toString() automatically.','println(p) ولصق النص الاثنين يستدعون toString() تلقائيًا.']])
]},
{id:'poly',n:7,w:'Week 9',t:'Polymorphism, Dynamic Binding, Casting and equals()',ar:'تعدّد الأشكال والربط الديناميكي والـ Casting و equals()',c:'pink',
one:['Polymorphism lets a parent reference hold any child object, and the overridden method of the real object runs (dynamic binding). We also study static binding, upcasting, downcasting, instanceof, ClassCastException and overriding equals().','الـ polymorphism يخلّي reference من نوع الأب يمسك أي أوبجكت ابن، والـ method اللي تشتغل هي حقت الأوبجكت الحقيقي (dynamic binding). وندرس الـ static binding، والـ upcasting والـ downcasting، و instanceof، و ClassCastException، و override لـ equals().'],
L:[
S('poly','What is Polymorphism?',[
['Many Forms',D('Polymorphism','“Many forms”: one interface (one method call) behaves differently depending on the actual object.','«أشكال كثيرة»: نفس الاستدعاء يتصرّف بشكل مختلف حسب الأوبجكت الحقيقي.')+X('<b>Real life:</b> the power button of one remote works for a TV, an AC or a DVD, but each device does something different.','<b>من الواقع:</b> زر التشغيل في الريموت يشتغل مع التلفزيون والمكيّف والـ DVD، بس كل جهاز يسوي شي مختلف.')+CODE(J`
class Animal { public void makeSound() { System.out.println("Some sound..."); } }
class Dog extends Animal {
    @Override public void makeSound() { System.out.println("Woof Woof!"); }
}
class Cat extends Animal {
    @Override public void makeSound() { System.out.println("Meow Meow!"); }
}
public class TestPoly {
    public static void main(String[] args) {
        Animal a1 = new Dog();    // parent reference, child object
        Animal a2 = new Cat();
        a1.makeSound();
        a2.makeSound();
    }
}`)+OUT(J`
Woof Woof!
Meow Meow!`)],
['Polymorphic Arrays',X('We can store different children in one array of the parent type and call the same method on each. Adding a new subclass later needs no change to this loop.','نقدر نخزّن أبناء مختلفين في مصفوفة من نوع الأب ونستدعي نفس الـ method لكل واحد. ولو أضفنا subclass جديد بعدين ما نحتاج نغيّر الـ loop.')+CODE(J`
Shape[] shapes = { new Circle(), new Square(), new Circle() };
for (Shape s : shapes) {
    s.draw();     // each object runs its own draw()
}`)+L([Xi('Benefits: flexibility, reusability, easy to extend, easier maintenance.','الفوايد: مرونة، وإعادة استخدام، وسهولة الإضافة، وسهولة الصيانة.'),Xi('“Increased memory usage” is NOT a benefit of polymorphism.','«زيادة استهلاك الذاكرة» <b>مو</b> من فوايد الـ polymorphism.')])]],
[['o',J`
class Shape { void draw() { System.out.print("S"); } }
class Circle extends Shape { void draw() { System.out.print("C"); } }
class Square extends Shape { void draw() { System.out.print("Q"); } }
public class Main {
    public static void main(String[] args) {
        Shape[] arr = { new Circle(), new Shape(), new Square(), new Circle() };
        for (Shape s : arr) s.draw();
    }
}`,'What is the output?',['SSSS','CSQC','CQC','Compilation error'],1,'Each element runs the draw() of its real class: Circle → C, Shape → S, Square → Q, Circle → C.','كل عنصر يشغّل draw() حق كلاسه الحقيقي: C ثم S ثم Q ثم C.'],
['o',J`
class Parent { void show() { System.out.print("Mom"); } }
class Child extends Parent { void show() { System.out.print("Baby"); } }
public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.show();
    }
}`,'What is the output?',['Mom','Baby','MomBaby','Compilation error'],1,'The reference type is Parent but the object is a Child, so Child’s show() runs.','نوع المتغيّر Parent بس الأوبجكت Child، فتشتغل show() حقت Child.'],
['c','','Which of these is NOT a benefit of polymorphism?',['Code flexibility','Easier maintenance','Increased memory usage','Code reusability'],2,'Polymorphism is about flexibility and reuse, not memory.','الـ polymorphism عن المرونة وإعادة الاستخدام مو الذاكرة.']]),
S('bind','Dynamic Binding vs Static Binding',[
['When is the Method Chosen?',D('Dynamic (late) binding','The method to call is chosen at runtime according to the real type of the object.','الـ method اللي تشتغل تتحدّد وقت التشغيل حسب نوع الأوبجكت الحقيقي.')+T(['',Xi('Static binding','Static binding'),Xi('Dynamic binding','Dynamic binding')],[[Xi('Decided at','يتقرّر'),Xi('compile time','وقت الـ compile'),Xi('runtime','وقت التشغيل')],[Xi('Used for','يُستخدم لـ'),Xi('static, final and private methods, overloading, and fields','الـ static والـ final والـ private، والـ overloading، والـ fields'),Xi('overridden instance methods','الـ methods اللي عليها override')],[Xi('Based on','يعتمد على'),Xi('the reference (declared) type','نوع المتغيّر'),Xi('the object (actual) type','نوع الأوبجكت')],[Xi('Speed / design','السرعة والتصميم'),Xi('faster','أسرع'),Xi('more flexible','أكثر مرونة')]])+TIP('Method resolution = the process of finding which method to call based on the object type.','الـ method resolution = عملية تحديد أي method تشتغل حسب نوع الأوبجكت.')],
['Fields and Static Methods are NOT Polymorphic',EX('What is printed?','وش ينطبع؟',J`
class A {
    int x = 10;
    static void who() { System.out.print("A "); }
    void hi() { System.out.print("hiA "); }
}
class B extends A {
    int x = 20;
    static void who() { System.out.print("B "); }
    void hi() { System.out.print("hiB "); }
}
// main:
A a = new B();
System.out.print(a.x + " ");
a.who();
a.hi();`,'Fields use the reference type (A) → 10. Static methods are hidden, not overridden, so they also use the reference type → A. Only the instance method hi() is dynamically bound → hiB.','الـ fields تعتمد على نوع المتغيّر (A) ← 10. والـ static ما ينسوّى لها override (اسمها hiding) فتعتمد على نوع المتغيّر بعد ← A. بس الـ instance method hi() تشتغل بالـ dynamic binding ← hiB.','10 A hiB')+TRAP('A static method with the same name in the child is called method hiding (shadowing), not overriding.','static method بنفس الاسم في الابن اسمها method hiding (أو shadowing) مو overriding.')]],
[['o',J`
class A { public int x = 10; }
class B extends A { public int x = 20; }
public class Main {
    public static void main(String[] args) {
        A a = new B();
        B b = new B();
        System.out.println(a.x + " " + b.x);
    }
}`,'What is the output?',['20 20','10 20','10 10','Compilation error'],1,'Fields are not polymorphic: a.x uses type A (10), b.x uses type B (20).','الـ fields ما فيها polymorphism: a.x من A (10) و b.x من B (20).'],
['o',J`
class A { public static void display() { System.out.print("A"); } }
class B extends A { public static void display() { System.out.print("B"); } }
public class Main {
    public static void main(String[] args) {
        A a = new B();
        a.display();
        B.display();
    }
}`,'What is the output?',['BB','AB','AA','BA'],1,'Static methods use the reference type: a is declared A → "A". B.display() → "B".','الـ static تعتمد على نوع المتغيّر: a نوعه A ← "A"، و B.display() ← "B".'],
['c','','Dynamic binding is used for:',['static methods','private methods','overridden instance methods','final methods'],2,'Only overridable instance methods are bound at runtime.','بس الـ instance methods اللي تنعدّل تتربط وقت التشغيل.']]),
S('cast','Casting Objects and the instanceof Operator',[
['Upcasting and Downcasting',T(['',Xi('Upcasting','Upcasting'),Xi('Downcasting','Downcasting')],[[Xi('Direction','الاتجاه'),'Child → Parent','Parent → Child'],[Xi('Syntax','الطريقة'),Xi('implicit: <code>Animal a = dog;</code>','تلقائي: <code>Animal a = dog;</code>'),Xi('explicit: <code>Dog d = (Dog) a;</code>','صريح: <code>Dog d = (Dog) a;</code>')],[Xi('Safe?','آمن؟'),Xi('always safe (every Dog is an Animal)','آمن دايمًا (كل Dog هو Animal)'),Xi('only if the object really is a Dog, otherwise <b>ClassCastException</b>','بس لو الأوبجكت فعلًا Dog، غير كذا <b>ClassCastException</b>')],[Xi('After it','بعده'),Xi('you can call only methods declared in the parent type','تقدر تستدعي بس methods الأب'),Xi('you can call the child’s own methods','تقدر تستدعي methods الابن')]])+CODE(J`
Animal a = new Dog();          // upcasting (automatic)
// a.fetch();                  // compile error: Animal has no fetch()
Dog d = (Dog) a;               // downcasting (explicit) – OK, a is a Dog
d.fetch();

Animal c = new Cat();
Dog wrong = (Dog) c;           // compiles, but ClassCastException at runtime`)],
['instanceof: Check Before You Downcast',D('instanceof','An operator that checks whether an object is an instance of a class (or of one of its subclasses / an interface it implements).','operator يتأكّد إذا الأوبجكت من نوع كلاس معيّن (أو من أبنائه أو من interface يطبّقه).')+CODE(J`
Animal a = new Dog();
if (a instanceof Dog) {
    Dog d = (Dog) a;           // safe
    System.out.println("a is a Dog");
} else {
    System.out.println("a is NOT a Dog");
}`)+OUT('a is a Dog')+T([Xi('Expression (Dog extends Animal)','العبارة (Dog يورث Animal)'),Xi('Result','النتيجة')],[['new Dog() instanceof Dog','true'],['new Dog() instanceof Animal','true'],['new Dog() instanceof Object','true'],['new Animal() instanceof Dog','false'],['new GregorianCalendar() instanceof Calendar','true']])]],
[['e',J`
class Animal { }
class Dog extends Animal { }
class Cat extends Animal { }
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        Dog d = (Dog) a;
        System.out.println("done");
    }
}`,'What happens?',['It prints done','Compilation error in line 7','Runtime error: ClassCastException in line 7, because the object is a Cat','Runtime error: NullPointerException'],2,'The cast compiles (Dog is a subclass of Animal), but at runtime the object is a Cat, not a Dog.','الـ cast يمر في الـ compile (لأن Dog ابن Animal)، بس وقت التشغيل الأوبجكت Cat مو Dog.'],
['e',J`
class Animal { void eat() { } }
class Dog extends Animal { void fetch() { System.out.println("fetch"); } }
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.fetch();
    }
}`,'Find the error.',['Line 5: a Dog cannot be stored in an Animal variable','Line 6: cannot find symbol fetch() in type Animal; cast first: ((Dog) a).fetch()','Line 2: eat() needs a body','No error; it prints fetch'],1,'The compiler checks the reference type. Animal has no fetch(), even though the object is a Dog.','الـ compiler يشيك على نوع المتغيّر، و Animal ما فيه fetch() حتى لو الأوبجكت Dog.'],
['o',J`
class Vehicle { }
class Car extends Vehicle { }
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Vehicle();
        Car c = new Car();
        System.out.println((c instanceof Vehicle) + " " + (v instanceof Car));
    }
}`,'What is the output?',['true true','true false','false true','false false'],1,'A Car is a Vehicle → true. A plain Vehicle is not a Car → false.','Car هو Vehicle ← true. و Vehicle العادي مو Car ← false.'],
['c','','Which statement is TRUE?',['Upcasting needs an explicit cast','Downcasting is always safe','Upcasting is implicit; downcasting needs an explicit cast','Upcasting gives access to subclass-only methods'],2,'Child → parent happens automatically; parent → child must be written (Type).','من الابن للأب تلقائي، ومن الأب للابن لازم نكتب (Type).']]),
S('equals','The equals() Method',[
['Overriding equals() for Your Own Class',X('<code>==</code> compares references. The default <code>equals()</code> from Object also compares references. To compare the <b>data</b>, override equals():','<code>==</code> يقارن العناوين، و <code>equals()</code> الافتراضية من Object تقارن العناوين بعد. عشان نقارن <b>البيانات</b> نسوي override لـ equals():')+CODE(J`
class Student {
    String name;
    int id;
    Student(String name, int id) { this.name = name; this.id = id; }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;                   // same object
        if (!(obj instanceof Student)) return false;    // different type
        Student s = (Student) obj;                      // downcast
        return this.id == s.id && this.name.equals(s.name);
    }
}
// Student s1 = new Student("Ali", 101);
// Student s2 = new Student("Ali", 101);
// System.out.println(s1 == s2);        → false
// System.out.println(s1.equals(s2));   → true`)+TRAP('The parameter must be Object. Writing equals(Student s) is overloading, not overriding.','الـ parameter لازم يكون Object. لو كتبنا equals(Student s) يصير overloading مو overriding.')]],
[['o',J`
class Book {
    String isbn;
    Book(String i) { isbn = i; }
    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Book)) return false;
        return isbn.equals(((Book) o).isbn);
    }
}
public class Main {
    public static void main(String[] args) {
        Book a = new Book("111");
        Book b = new Book("111");
        Book c = new Book("222");
        System.out.println((a == b) + " " + a.equals(b) + " " + a.equals(c));
    }
}`,'What is the output?',['true true false','false true false','false false false','false true true'],1,'a and b are different objects (== false) with the same isbn (equals true). c has another isbn (false).','a و b أوبجكتين مختلفين (== false) بنفس الـ isbn (equals true)، و c الـ isbn حقه مختلف (false).'],
['c','','What does the default equals() method of the Object class compare?',['The field values','The class names','The memory addresses (references)','It always returns true'],2,'Object.equals() is the same as ==.','Object.equals() نفس ==.']])
]},
{id:'abs',n:8,w:'Week 10',t:'Abstract Classes, the Number Class and the Calendar Class',ar:'الـ Abstract Classes ومثال Number و Calendar',c:'red',
one:['An abstract class is an incomplete class that cannot be instantiated; it can mix abstract and concrete methods, and every concrete subclass must implement its abstract methods. Case studies: the abstract Number class and Calendar / GregorianCalendar.','الـ abstract class كلاس ناقص ما نقدر نسوي منه new، وفيه methods abstract وعادية، وأي ابن عادي لازم ينفّذ الـ abstract methods. والأمثلة: كلاس Number الـ abstract، و Calendar و GregorianCalendar.'],
L:[
S('abs','Abstract Classes and Abstract Methods',[
['What is an Abstract Class?',D('Abstract class','A class declared with the keyword abstract. It cannot be instantiated and is used as a base (parent) for other classes.','كلاس نكتب قبله abstract، ما نقدر نسوي منه أوبجكت بـ new، ونستخدمه أب لكلاسات ثانية.')+D('Abstract method','A method with no body (only a signature ending with ;). Every concrete subclass must override it.','method بدون جسم (بس التوقيع وينتهي بـ ;)، وأي subclass عادي لازم يسوي لها override.')+CODE(J`
abstract class Shape {
    String color;                          // fields are allowed
    Shape(String color) { this.color = color; }   // constructors are allowed
    abstract double area();                // abstract: no body
    void show() {                          // concrete method
        System.out.println(color + " shape, area = " + area());
    }
}
class Circle extends Shape {
    double r;
    Circle(String c, double r) { super(c); this.r = r; }
    @Override double area() { return 3.14 * r * r; }
}
// Shape s = new Shape("red");       // ERROR: Shape is abstract
// Shape s = new Circle("red", 2);   // OK (upcasting)
// s.show();                          → red shape, area = 12.56`)],
['The Rules of Abstract Classes',T([Xi('Rule','القاعدة'),Xi('Detail','التفصيل')],[[Xi('1. No objects','١. ما فيه أوبجكت'),Xi('<code>new AbstractClass()</code> is a compile error','<code>new AbstractClass()</code> يطلع compile error')],[Xi('2. Abstract method → abstract class','٢. abstract method ← الكلاس abstract'),Xi('if a class has even one abstract method, the class must be declared abstract','لو الكلاس فيه abstract method وحدة بس لازم يكون abstract')],[Xi('3. Subclass obligation','٣. واجب الابن'),Xi('a subclass must implement ALL abstract methods, or be abstract itself','الابن لازم ينفّذ كل الـ abstract methods أو يصير هو abstract')],[Xi('4. Can have','٤. يقدر يحتوي'),Xi('fields, constructors, concrete and static methods','fields و constructors و methods عادية و static')],[Xi('5. May have zero abstract methods','٥. ممكن بدون abstract methods'),Xi('an abstract class is allowed with no abstract methods','مسموح abstract class ما فيه ولا abstract method')],[Xi('6. Used as a type','٦. يُستخدم كنوع'),Xi('<code>Shape[] arr = new Shape[10];</code> is fine (an array of references)','<code>Shape[] arr = new Shape[10];</code> عادي (مصفوفة references)')]])+TRAP('abstract methods cannot be private, static or final: they must be overridden.','الـ abstract method ما تكون private ولا static ولا final لأنها لازم تنعدّل.')+TIP('Why does an abstract class have a constructor? To initialise its fields when a subclass calls super(…).','ليش الـ abstract class فيه constructor؟ عشان يجهّز الـ fields لما الابن يستدعي super(…).')]],
[['e',J`
abstract class Animal {
    abstract void sound();
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal();
        a.sound();
    }
}`,'Find the error.',['Line 2: an abstract method needs a body','Line 6: Animal is abstract; cannot be instantiated','Line 7: sound() is private','No error'],1,'You cannot create an object from an abstract class.','ما نقدر نسوي أوبجكت من abstract class.'],
['e',J`
abstract class Shape {
    abstract double area();
    abstract double perimeter();
}
class Square extends Shape {
    double s = 2;
    double area() { return s * s; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Square().area());
    }
}`,'Find the error.',['Line 2: abstract methods must be public','Line 5: Square is not abstract and does not override the abstract method perimeter()','Line 7: area() cannot be overridden','No error; it prints 4.0'],1,'A concrete subclass must implement every abstract method. Fix: add perimeter() or make Square abstract.','الابن العادي لازم ينفّذ كل الـ abstract methods. الحل: نضيف perimeter() أو نخلّي Square abstract.'],
['e',J`
class Device {
    abstract void turnOn();
}
public class Main {
    public static void main(String[] args) { System.out.println("x"); }
}`,'Find the error.',['Line 1: Device must be declared abstract because it has an abstract method','Line 2: void is not allowed','Line 5: main must be abstract','No error'],0,'Any class containing an abstract method must itself be abstract.','أي كلاس فيه abstract method لازم يكون abstract.'],
['o',J`
abstract class Employee {
    String name;
    Employee(String n) { name = n; System.out.print("E "); }
    abstract double pay();
}
class Manager extends Employee {
    Manager(String n) { super(n); System.out.print("M "); }
    double pay() { return 5000; }
}
public class Main {
    public static void main(String[] args) {
        Employee e = new Manager("Sara");
        System.out.println(e.name + " " + e.pay());
    }
}`,'What is the output?',['M E Sara 5000.0','E M Sara 5000.0','E M Sara 5000','Compilation error: an abstract class cannot have a constructor'],1,'The abstract parent constructor runs first (E), then the child (M). pay() returns a double → 5000.0.','constructor الأب الـ abstract يشتغل أول (E) ثم الابن (M)، و pay() ترجع double ← 5000.0.']]),
S('num','Case Studies: the Number Class and the Calendar Class',[
['The Abstract Class Number',X('<code>java.lang.Number</code> is an abstract class. It is the parent of the numeric wrapper classes and of BigInteger and BigDecimal. Its abstract methods include <code>intValue()</code>, <code>longValue()</code>, <code>floatValue()</code> and <code>doubleValue()</code>.','<code>java.lang.Number</code> كلاس abstract، وهو أب للـ wrappers الرقمية و BigInteger و BigDecimal. ومن الـ abstract methods حقته <code>intValue()</code> و <code>longValue()</code> و <code>floatValue()</code> و <code>doubleValue()</code>.')+FIG(SV(540,140,BX(210,8,120,32,'Number','2')+['Integer','Double','Long','Float','BigInteger','BigDecimal'].map((n,i)=>BX(4+i*89,98,86,32,n)+LNK(47+i*89,98,220+i*20,42,'tri6')).join('')),'Number is the abstract parent of all numeric classes')+TRAP('compareTo() is NOT declared in Number (it comes from the Comparable interface).','compareTo() <b>مو</b> من methods الـ Number (تجي من interface اسمه Comparable).')+CODE(J`
class MyNumber extends Number {
    private double value;
    MyNumber(double v) { value = v; }
    public int intValue()       { return (int) value; }
    public long longValue()     { return (long) value; }
    public float floatValue()   { return (float) value; }
    public double doubleValue() { return value; }
}
// Number n = new MyNumber(12.34);
// System.out.println(n.intValue());     → 12
// System.out.println(n.doubleValue());  → 12.34`)],
['Calendar and GregorianCalendar',X('<code>java.util.Calendar</code> is an abstract class; <code>GregorianCalendar</code> is its concrete subclass. So <code>new GregorianCalendar() instanceof Calendar</code> is <b>true</b>.','<code>java.util.Calendar</code> كلاس abstract و <code>GregorianCalendar</code> ابن عادي له. فـ <code>new GregorianCalendar() instanceof Calendar</code> يطلع <b>true</b>.')+CODE(J`
import java.util.*;

Calendar cal = new GregorianCalendar();        // upcasting
cal.set(2025, Calendar.DECEMBER, 25);
System.out.println(cal.get(Calendar.YEAR));          // 2025
System.out.println(cal.get(Calendar.MONTH));         // 11  (months start at 0)
System.out.println(cal.get(Calendar.DAY_OF_MONTH));  // 25`)+TRAP('Calendar.MONTH is 0-based: JANUARY = 0 … DECEMBER = 11.','الشهر في Calendar يبدأ من 0: يناير = 0 … ديسمبر = 11.')]],
[['o',J`
import java.util.*;
public class Main {
    public static void main(String[] args) {
        Calendar c = new GregorianCalendar(2026, Calendar.MARCH, 10);
        System.out.println(c.get(Calendar.MONTH) + " " + (c instanceof Calendar));
    }
}`,'What is the output?',['3 true','2 true','2 false','Compilation error: Calendar is abstract'],1,'MARCH = 2 (January = 0). A GregorianCalendar is a Calendar → true.','مارس = 2 (يناير = 0). و GregorianCalendar هو Calendar ← true.'],
['o',J`
public class Main {
    public static void main(String[] args) {
        Number n = Double.valueOf(9.5);
        System.out.println(n.intValue() + n.doubleValue());
    }
}`,'What is the output?',['18.5','19.0','18','Compilation error'],0,'intValue() cuts 9.5 to 9 (no rounding) and doubleValue() is 9.5 → 9 + 9.5 = 18.5.','intValue() يقص 9.5 إلى 9 (بدون تقريب)، و doubleValue() = 9.5 ← 9 + 9.5 = 18.5.'],
['c','','Which method is NOT defined in the abstract class Number?',['intValue()','doubleValue()','compareTo()','longValue()'],2,'compareTo() comes from Comparable.','compareTo() من Comparable.']])
]},
{id:'ifc',n:9,w:'Week 11',t:'Interfaces, and When to Use an Interface or an Abstract Class',ar:'الـ Interfaces، ومتى نستخدم Interface أو Abstract Class',c:'teal',
one:['An interface is a pure contract of what a class can do: its methods are public abstract and its variables are public static final. A class extends one class but can implement many interfaces. We compare interfaces with abstract classes and combine both.','الـ interface عقد «وش يقدر الكلاس يسوي»: الـ methods فيه public abstract والمتغيّرات public static final. الكلاس يورث كلاس واحد بس يطبّق أكثر من interface. ونقارن بين الـ interface والـ abstract class ونستخدمهم مع بعض.'],
L:[
S('intf','Interfaces',[
['What is an Interface?',D('Interface','A reference type that defines a set of methods a class must implement: a contract of what a class can do. It is written with the keyword interface and used with implements.','نوع يحدّد مجموعة methods لازم الكلاس ينفّذها: عقد «وش يقدر يسوي». نكتبه بـ interface ونستخدمه بـ implements.')+T([Xi('Inside an interface','داخل الـ interface'),Xi('Automatically','تلقائيًا يكون')],[[Xi('methods (without body)','الـ methods (بدون جسم)'),'<b>public abstract</b>'],[Xi('variables','المتغيّرات'),Xi('<b>public static final</b> (constants, must be initialised)','<b>public static final</b> (ثوابت ولازم نعطيها قيمة)')],[Xi('constructors','constructors'),Xi('<b>not allowed</b>','<b>ممنوع</b>')],[Xi('default methods (Java 8+)','default methods'),Xi('have a body; a class may override them','لها جسم، والكلاس يقدر يعدّلها')],[Xi('objects','أوبجكت'),Xi('<code>new MyInterface()</code> is an error','<code>new MyInterface()</code> خطأ')]])+CODE(J`
interface Raceable {
    int MAX_SPEED = 300;              // public static final
    void race();                      // public abstract
}
interface MusicPlayer {
    void playMusic();
}
class SportsCar implements Raceable, MusicPlayer {   // many interfaces
    public void race()      { System.out.println("Racing at " + MAX_SPEED); }
    public void playMusic() { System.out.println("Playing music"); }
}`)+TRAP('Methods that implement an interface must be public. Writing void race() without public reduces visibility → compile error.','الـ methods اللي تنفّذ interface لازم تكون public. لو كتبنا void race() بدون public نقلّل الصلاحية ← compile error.')],
['Multiple Interfaces, default Methods and Interface Inheritance',CODE(J`
interface I1 { default void display() { System.out.println("I1"); } }
interface I2 { default void display() { System.out.println("I2"); } }
class C implements I1, I2 {
    // both have display(): C MUST override it to resolve the conflict
    public void display() { I1.super.display(); }      // choose I1
}
// new C().display();   → I1

interface A { void a(); }
interface B extends A { void b(); }        // an interface EXTENDS an interface
class Impl implements B {
    public void a() { System.out.print("A"); }
    public void b() { System.out.print("B"); }
}
// Impl x = new Impl(); x.a(); x.b();   → AB`)+T(['',Xi('Relationship','العلاقة'),Xi('Keyword','الكلمة')],[['class → class','is-a','extends (<b>one</b>)'],['class → interface','can-do','implements (<b>many</b>)'],['interface → interface','is-a','extends (<b>many</b>)']])+TIP('Interface = “can-do” (a Bird can fly). Abstract class = “is-a” (a Dog is an Animal).','الـ interface = «يقدر يسوي» (الطير يقدر يطير). والـ abstract class = «هو» (الكلب هو حيوان).')]],
[['e',J`
interface Flyable {
    void fly();
}
class Bird implements Flyable {
    void fly() { System.out.println("Flying"); }
}
public class Main {
    public static void main(String[] args) { new Bird().fly(); }
}`,'Find the error.',['Line 2: fly() needs a body','Line 5: fly() must be public; it cannot reduce the visibility of the interface method','Line 4: a class cannot implement an interface','No error; it prints Flying'],1,'Interface methods are public, so the implementation must be public too.','methods الـ interface نوعها public، فلازم التنفيذ يكون public.'],
['e',J`
interface Config {
    int SIZE = 10;
}
public class Main {
    public static void main(String[] args) {
        Config.SIZE = 20;
        System.out.println(Config.SIZE);
    }
}`,'Find the error.',['Line 2: interfaces cannot have variables','Line 6: cannot assign a value to final variable SIZE','Line 7: SIZE is private','No error; it prints 20'],1,'Interface variables are public static final constants.','متغيّرات الـ interface ثوابت public static final.'],
['o',J`
interface Greeter {
    default void greet() { System.out.print("Hello "); }
    void name();
}
class Ahmed implements Greeter {
    public void name() { System.out.print("Ahmed"); }
}
public class Main {
    public static void main(String[] args) {
        Greeter g = new Ahmed();
        g.greet();
        g.name();
    }
}`,'What is the output?',['Ahmed','Hello Ahmed','Hello','Compilation error: greet() is not implemented'],1,'greet() is a default method, inherited as is. name() is implemented in Ahmed.','greet() default فتنورث زي ما هي، و name() منفّذة في Ahmed.'],
['o',J`
interface X { default void show() { System.out.print("X"); } }
interface Y { default void show() { System.out.print("Y"); } }
class Z implements X, Y {
    public void show() {
        Y.super.show();
        X.super.show();
    }
}
public class Main {
    public static void main(String[] args) { new Z().show(); }
}`,'What is the output?',['XY','YX','Y','Compilation error'],1,'Z overrides show() and calls Y’s version first, then X’s.','Z عدّل show() ويستدعي نسخة Y أول ثم X.']]),
S('vs','Abstract Class vs Interface, and Combining Them',[
['The Comparison Table',T([Xi('Feature','الخاصية'),'Abstract class','Interface'],[[Xi('Keyword','الكلمة'),'abstract class / extends','interface / implements'],[Xi('Methods','الـ methods'),Xi('abstract and concrete','abstract وعادية'),Xi('abstract (plus default / static)','abstract (ومعها default و static)')],[Xi('Variables','المتغيّرات'),Xi('any kind (instance, static, final…)','أي نوع'),Xi('only public static final constants','بس ثوابت public static final')],[Xi('Constructors','الـ constructors'),Xi('yes','إيه'),Xi('no','لا')],[Xi('Access modifiers','الصلاحيات'),Xi('any (private, protected…)','أي واحد'),Xi('public','public')],[Xi('Inheritance','الوراثة'),Xi('a class extends ONE','الكلاس يورث واحد بس'),Xi('a class implements MANY','الكلاس يطبّق أكثر من واحد')],[Xi('Relationship','العلاقة'),'is-a','can-do'],[Xi('Use when','نستخدمه لما'),Xi('classes share code and state','الكلاسات تشترك في كود وبيانات'),Xi('unrelated classes share a capability','كلاسات مختلفة تشترك في قدرة')]])],
['Extending and Implementing Together',X('A class can <b>extend one class and implement interfaces at the same time</b>. The order is fixed: <code>extends</code> first, then <code>implements</code>.','الكلاس يقدر <b>يورث كلاس ويطبّق interfaces مع بعض</b>، والترتيب ثابت: <code>extends</code> أول ثم <code>implements</code>.')+CODE(J`
abstract class Vehicle {
    protected int speed;
    abstract void accelerate();
    void showSpeed() { System.out.println("Speed: " + speed); }
}
interface SmartFeatures { void autoPark(); }

class SportsCar extends Vehicle {
    void accelerate() { speed += 50; }
}
class FamilyCar extends Vehicle {
    void accelerate() { speed += 20; }
}
class SmartCar extends Vehicle implements SmartFeatures {
    void accelerate() { speed += 30; }
    public void autoPark() { System.out.println("Parking automatically"); }
}
// Vehicle[] cars = { new SportsCar(), new FamilyCar(), new SmartCar() };
// for (Vehicle v : cars) { v.accelerate(); v.accelerate(); v.showSpeed(); }`)+OUT(J`
Speed: 100
Speed: 40
Speed: 60`)+TRAP('class A implements I extends B is a syntax error: extends must come first.','class A implements I extends B خطأ: extends لازم يجي أول.')]],
[['e',J`
interface Camera { void photo(); }
class Phone { }
class SmartPhone implements Camera extends Phone {
    public void photo() { System.out.println("click"); }
}
public class Main {
    public static void main(String[] args) { new SmartPhone().photo(); }
}`,'Find the error.',['Line 1: interface methods need bodies','Line 3: extends must come before implements','Line 4: photo() must be static','No error'],1,'The correct order: class SmartPhone extends Phone implements Camera.','الترتيب الصح: class SmartPhone extends Phone implements Camera.'],
['o',J`
abstract class Vehicle {
    protected int speed;
    abstract void accelerate();
}
class Sports extends Vehicle { void accelerate() { speed += 50; } }
class Family extends Vehicle { void accelerate() { speed += 20; } }
public class Main {
    public static void main(String[] args) {
        Vehicle[] v = { new Sports(), new Family() };
        int total = 0;
        for (Vehicle x : v) {
            x.accelerate();
            x.accelerate();
            total += x.speed;
        }
        System.out.println(total);
    }
}`,'What is the output?',['70','140','100','40'],1,'Sports: 50 + 50 = 100. Family: 20 + 20 = 40. Total = 140.','Sports: 50 + 50 = 100. و Family: 20 + 20 = 40. المجموع = 140.'],
['c','','Which statement is TRUE?',['An interface can have a constructor','An abstract class can implement an interface without implementing its methods','A class can extend two abstract classes','Interface variables can be changed by the implementing class'],1,'An abstract class may leave interface methods unimplemented; its concrete subclasses must implement them.','الـ abstract class يقدر يخلّي methods الـ interface بدون تنفيذ، والأبناء العاديين لازم ينفّذونها.'],
['c','','A Bird, an Airplane and a Superhero are unrelated but can all fly(). The best design is:',['Make them extend one abstract class Flyer','Create an interface Flyable that each class implements','Make Airplane extend Bird','Copy fly() into each class without any type'],1,'Unrelated classes sharing one capability → an interface (can-do).','كلاسات ما بينها علاقة وتشترك في قدرة ← interface.']])
]},
{id:'uml',n:10,w:'Week 12',t:'UML: Unified Modeling Language',ar:'الـ UML: لغة النمذجة الموحّدة',c:'indigo',
one:['UML is a standard graphical language to specify, visualise, construct and document a software system. The five common diagrams: use case, class, sequence, collaboration and state. For the exam, know the symbols: actor, boundary, include and extend; + − #; multiplicity; the hollow triangle (generalization), the filled diamond (composition) and the hollow diamond (aggregation).','الـ UML لغة رسومية عالمية نوصف ونرسم ونوثّق فيها النظام. أشهر خمس رسومات: use case و class و sequence و collaboration و state. وللاختبار احفظ الرموز: actor و boundary و include و extend، و + − #، والـ multiplicity، والمثلث الفاضي (generalization)، والمعيّن المعبّى (composition)، والمعيّن الفاضي (aggregation).'],
L:[
S('intro','What is UML and Why We Use It',[
['Unified · Modeling · Language',T([Xi('Word','الكلمة'),Xi('Meaning','المعنى')],[['<b>Unified</b>',Xi('a world standard, managed by the Object Management Group (OMG)','معيار عالمي تديره منظمة OMG')],['<b>Modeling</b>',Xi('describing a software system at a high level of abstraction','وصف النظام بمستوى تجريد عالي')],['<b>Language</b>',Xi('a way to express ideas, <b>not a methodology</b>','طريقة نعبّر فيها عن الأفكار، <b>مو منهجية</b>')]])+X('UML is an industry-standard <b>graphical</b> language for <b>specifying, visualizing, constructing and documenting</b> the artifacts of software systems. It uses mostly graphical notations to express the OO analysis and design.','الـ UML لغة <b>رسومية</b> معتمدة عشان <b>نحدّد ونتخيّل ونبني ونوثّق</b> أجزاء النظام، وتستخدم رسومات توضّح التحليل والتصميم بأسلوب OO.')],
['Why UML? Versions and Diagram Types',L([Xi('Graphical notation is clearer than natural language (imprecise) and code (too detailed).','الرسم أوضح من الكلام العادي (غير دقيق) ومن الكود (تفاصيله كثيرة).'),Xi('Helps acquire an overall view of the system.','يعطي نظرة عامة على النظام.'),Xi('<b>Not dependent on any one language or technology.</b>','<b>ما يعتمد على لغة برمجة أو تقنية معيّنة.</b>'),Xi('Moves us from fragmentation to standardization.','ينقلنا من التشتّت للتوحيد.')])+T([Xi('Year','السنة'),Xi('Version','الإصدار')],[['1995','Unified Method 0.8 (Booch + OMT)'],['1996','UML 0.9 & 0.91'],['1997','UML 1.0, 1.1'],['1999','UML 1.3'],['2001','UML 1.4'],['2003','UML 2.0']])+T([Xi('Diagram','الرسمة'),Xi('Shows','توضّح'),Xi('Kind','النوع')],[['Use Case',Xi('what users (actors) do with the system: requirements','وش يسوي المستخدمين مع النظام: المتطلبات'),Xi('behaviour','سلوك')],['Class',Xi('classes, attributes, operations and relationships','الكلاسات وبياناتها وعملياتها وعلاقاتها'),Xi('<b>structure (static)</b>','<b>هيكل (ثابت)</b>')],['Sequence',Xi('messages between objects ordered in <b>time</b>','الرسائل بين الأوبجكتات بترتيب <b>الوقت</b>'),Xi('interaction','تفاعل')],['Collaboration',Xi('the same messages, focusing on the objects/links','نفس الرسائل بس التركيز على الأوبجكتات وروابطها'),Xi('interaction','تفاعل')],['State',Xi('the states of ONE object during its life','حالات أوبجكت واحد خلال حياته'),Xi('behaviour','سلوك')]])+TIP('These are only the most widely used subset of the UML diagrams.','هذي بس أشهر مجموعة من رسومات الـ UML مو كلها.')]],
[['c','','UML stands for:',['Universal Machine Language','Unified Modeling Language','Unified Method Logic','User Model Language'],1,'Unified Modeling Language.','Unified Modeling Language.'],
['c','','Which statement about UML is TRUE?',['It is a programming language like Java','It is a methodology for managing projects','It is a graphical language that does not depend on any programming language','It can be used only with Java'],2,'UML is a language for expressing design, independent of any technology.','الـ UML لغة للتعبير عن التصميم وما تعتمد على أي تقنية.'],
['c','','Which UML diagram shows the static structure of a system?',['Sequence diagram','State diagram','Class diagram','Use case diagram'],2,'The class diagram shows classes and their relationships (structure).','الـ class diagram يوضّح الكلاسات وعلاقاتها (الهيكل).']]),
S('usecase','Use Case Diagrams',[
['Actors, Use Cases and the System Boundary',(()=>{const A=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="9" class="r"/><line x1="${x}" y1="${y+9}" x2="${x}" y2="${y+34}" class="ln"/><line x1="${x-14}" y1="${y+18}" x2="${x+14}" y2="${y+18}" class="ln"/><line x1="${x}" y1="${y+34}" x2="${x-11}" y2="${y+52}" class="ln"/><line x1="${x}" y1="${y+34}" x2="${x+11}" y2="${y+52}" class="ln"/>`+TX(x,y+66,n,'s');const E=(x,y,t)=>`<ellipse cx="${x}" cy="${y}" rx="70" ry="20" class="r3"/>`+TX(x,y,t,'s');return FIG(SV(520,250,`<rect x="150" y="14" width="220" height="226" rx="4" class="r"/>`+TX(260,32,'Library System','k')+E(260,78,'Borrow')+E(260,138,'Order Title')+E(260,198,'Fine Remittance')+A(60,80,'Client')+A(460,60,'Employee')+A(460,160,'Supervisor')+`<line x1="76" y1="100" x2="190" y2="80" class="ln"/><line x1="76" y1="104" x2="190" y2="136" class="ln"/><line x1="76" y1="108" x2="196" y2="192" class="ln"/><line x1="444" y1="80" x2="330" y2="80" class="ln"/><line x1="444" y1="180" x2="326" y2="198" class="ln"/>`),'A use-case diagram: actors outside, use cases (ovals) inside the system boundary')})()+T([Xi('Element','العنصر'),Xi('Symbol','الرمز'),Xi('Meaning','المعنى')],[['<b>Actor</b>',Xi('stick figure','رجل عصا'),Xi('a role a user plays with the system: a person, another system or a device (e.g. a robot)','دور يلعبه المستخدم مع النظام: شخص أو نظام ثاني أو جهاز (مثل روبوت)')],['<b>Use case</b>',Xi('oval','بيضاوي'),Xi('a set of scenarios describing an interaction between a user and the system','مجموعة سيناريوهات تفاعل بين المستخدم والنظام')],['<b>System boundary</b>',Xi('rectangle','مستطيل'),Xi('separates the actors (outside) from the system (inside)','يفصل الـ actors (برّا) عن النظام (داخل)')],['<b>Association</b>',Xi('solid line','خط متصل'),Xi('communication between an actor and a use case','تواصل بين actor و use case')]])+X('A use-case diagram captures <b>user requirements</b> and is a contract between the end users and the developers.','الـ use-case diagram يجمع <b>متطلبات المستخدم</b> وهو عقد بين المستخدم والمبرمجين.')],
['Generalization, «include» and «extend»',T([Xi('Relationship','العلاقة'),Xi('Notation','الرسم'),Xi('Meaning','المعنى')],[['<b>Generalization</b>',Xi('solid line, hollow triangle towards the <b>parent</b> use case','خط متصل ومثلث فاضي باتجاه <b>الأب</b>'),Xi('a special version of a general use case','نسخة خاصة من use case عام')],['<b>«include»</b>',Xi('dashed arrow from the <b>base</b> to the <b>included</b> case','سهم متقطّع من <b>الأساسي</b> للـ <b>included</b>'),Xi('a common chunk of behaviour used by several use cases (always happens)','سلوك مشترك بين أكثر من use case (يصير دايمًا)')],['<b>«extend»</b>',Xi('dashed arrow from the <b>extending</b> case towards the <b>base</b>','سهم متقطّع من <b>الإضافي</b> باتجاه <b>الأساسي</b>'),Xi('optional behaviour added at an extension point of the base (sometimes happens)','سلوك اختياري ينضاف عند extension point (يصير أحيانًا)')]])+FIG(SV(520,200,(()=>{const E=(x,y,t)=>`<ellipse cx="${x}" cy="${y}" rx="78" ry="20" class="r3"/>`+TX(x,y,t,'s');return E(100,40,'Make Appointment')+E(100,160,'Request Medication')+E(300,100,'Check Patient Record')+LNK(160,52,240,84,'ah6',' d')+LNK(160,148,240,116,'ah6',' d')+TX(196,82,'«include»','s')+TX(196,118,'«include»','s')+E(440,40,'Pay Bill')+E(440,170,'Defer Payment')+LNK(440,150,440,62,'ah6',' d')+TX(478,105,'«extend»','s')})()),'Clinic: both cases include Check Patient Record; Defer Payment extends Pay Bill')+TIP('Arrow direction: include → points to the included (sub-task). extend → points to the base case. Pay Bill (parent) ← Bill Insurance (child) is generalization.','اتجاه السهم: include ← يأشّر على الجزء المشمول. extend ← يأشّر على الأساسي. و Pay Bill (أب) ← Bill Insurance (ابن) هذي generalization.')]],
[['c','','In a use-case diagram, an actor is:',['Always a human user','A role played by a user or an external system that interacts with the system','A class in the code','A method of the system'],1,'An actor is a role; it can be a person, another system or a device.','الـ actor دور، ممكن يكون شخص أو نظام أو جهاز.'],
['c','','Both “Withdraw Cash” and “Transfer Money” always need “Verify PIN”. Which relationship should be used?',['«extend»','«include»','generalization','composition'],1,'A shared sub-task that always happens → «include».','جزء مشترك يصير دايمًا ← «include».'],
['c','','“Print Receipt” is an optional step that may be added to “Withdraw Cash”. Which relationship is this?',['«include»','«extend»','association','aggregation'],1,'Optional behaviour added to a base use case → «extend».','سلوك اختياري ينضاف للأساسي ← «extend».'],
['c','','What does the rectangle around the use cases represent?',['An actor','The system boundary','A class','A package of code'],1,'The rectangle is the system boundary.','المستطيل هو حدود النظام.']]),
S('class','Class Diagrams and Relationships',[
['The Class Box and Visibility',FIG(SV(440,150,UC(20,10,170,'Account_Name',['- Customer_Name','- Balance'],['+ addFunds( )','+ withDraw( )','+ transfer( )'])+TX(300,24,'← Name','l')+TX(300,60,'← Attributes','l')+TX(300,112,'← Operations','l')),'Three compartments: name, attributes, operations')+T([Xi('Symbol','الرمز'),Xi('Visibility','الصلاحية'),Xi('Java','في Java')],[['<b>+</b>','Public (everyone)','public'],['<b>#</b>','Protected (friends and derived)','protected'],['<b>−</b>','Private (no one else)','private']])+TIP('By default, attributes are hidden (−) and operations are visible (+). This is encapsulation on paper.','بالعادة الـ attributes مخفية (−) والـ operations ظاهرة (+)، وهذا الـ encapsulation على الورق.')+EX('Write the Java for this UML box: − name: String, + getName(): String','اكتب كود Java لهالـ UML: − name: String و + getName(): String',J`
public class Student {
    private String name;               // − name : String
    public String getName() {          // + getName() : String
        return name;
    }
}`,'− becomes private and + becomes public. In UML the type comes after the colon.','− تصير private و + تصير public، والنوع في الـ UML يجي بعد النقطتين.','− → private · + → public · # → protected')],
['Generalization, Association and Multiplicity',FIG(SV(520,160,BX(200,8,120,32,'Customer','2')+BX(90,110,140,32,'Regular Customer')+BX(290,110,140,32,'Loyalty Customer')+LNK(160,110,240,42,'tri6')+LNK(360,110,280,42,'tri6')),'Generalization: a hollow triangle pointing to the parent (inheritance, is-a)')+T([Xi('Multiplicity','الـ Multiplicity'),Xi('Meaning','المعنى')],[['1',Xi('one and only one','واحد بس')],['0..1',Xi('zero or one','صفر أو واحد')],['M..N',Xi('from M to N','من M إلى N')],['*',Xi('zero to any positive integer','من صفر لأي عدد')],['0..*',Xi('zero to any positive integer','من صفر لأي عدد')],['1..*',Xi('one or more','واحد أو أكثر')]])+FIG(SV(520,90,BX(20,30,120,34,'Student')+BX(380,30,120,34,'Course')+`<line x1="140" y1="47" x2="380" y2="47" class="ln"/>`+TX(160,36,'*','s')+TX(360,36,'4','s')+TX(190,62,'has','s')+TX(330,62,'enrolls','s')),'A student enrolls in 4 courses; a course has many (*) students')+CODE(J`
class Student {
    Course[] enrolls = new Course[4];   // multiplicity 4
}
class Course {
    Student[] have;                     // multiplicity * (many)
}`)+X('An association has two ends, each with a <b>role name</b> (e.g. enrolls), a <b>multiplicity</b> (e.g. 1, *) and <b>navigability</b> (one-way or two-way).','الـ association له طرفين، ولكل طرف <b>اسم دور</b> (مثل enrolls) و <b>multiplicity</b> (مثل 1 و *) و <b>اتجاه</b> (طرف واحد أو الطرفين).')],
['Composition vs Aggregation',FIG(SV(520,170,BX(40,10,150,32,'Chess Board','2')+BX(40,120,150,32,'Square (64)')+`<line x1="115" y1="120" x2="115" y2="66" class="ln"/><polygon points="115,42 107,54 115,66 123,54" fill="currentColor"/>`+TX(160,90,'composition','s')+BX(320,10,150,32,'Bag','2')+BX(280,120,100,32,'Apples')+BX(410,120,100,32,'Milk')+[340,450].map(x=>`<line x1="${x}" y1="120" x2="${x}" y2="66" class="ln"/><polygon points="${x},42 ${x-8},54 ${x},66 ${x+8},54" fill="#fff" stroke="currentColor" stroke-width="2"/>`).join('')+TX(395,90,'aggregation','s')),'Filled diamond = composition · hollow diamond = aggregation (the diamond sits at the whole)')+T(['',Xi('Composition','Composition'),Xi('Aggregation','Aggregation')],[[Xi('Symbol','الرمز'),Xi('<b>filled</b> diamond ◆ at the whole','معيّن <b>معبّى</b> ◆ عند الكل'),Xi('<b>hollow</b> diamond ◇ at the whole','معيّن <b>فاضي</b> ◇ عند الكل')],[Xi('Strength','القوة'),Xi('strong “has-a”','HAS-A قوية'),Xi('weak “has-a”','HAS-A ضعيفة')],[Xi('Owners','المالك'),Xi('a part belongs to only ONE whole','الجزء له مالك واحد بس'),Xi('a part may be shared','الجزء ممكن ينشارك')],[Xi('Lifetime','العمر'),Xi('the parts die with the whole','الأجزاء تموت مع الكل'),Xi('the parts live independently','الأجزاء تعيش لحالها')],[Xi('Example','مثال'),Xi('chess board and squares; car and its engine','رقعة الشطرنج والمربعات، والسيارة ومكينتها'),Xi('bag and apples; course and students','الكيس والتفاح، والكورس والطلاب')]])+TRAP('The diamond is drawn at the WHOLE (container) end, not at the part.','المعيّن ينرسم عند طرف <b>الكل</b> مو عند الجزء.')]],
[['c','','In a UML class diagram, the symbol # before an attribute means:',['public','private','protected','static'],2,'+ public, − private, # protected.','+ public و − private و # protected.'],
['c','','A filled (black) diamond on an association line represents:',['Aggregation','Composition','Generalization','Dependency'],1,'Filled diamond = composition; hollow diamond = aggregation.','المعيّن المعبّى = composition، والفاضي = aggregation.'],
['c','','The multiplicity 1..* means:',['Exactly one','Zero or one','At least one (one or more)','Zero or more'],2,'1..* = one or more.','1..* = واحد أو أكثر.'],
['c','','A line with a hollow triangle pointing to class Vehicle from class Car means:',['Car is composed of Vehicle','Car inherits from Vehicle (generalization)','Vehicle uses Car','Car and Vehicle are aggregated'],1,'Hollow triangle = generalization; the triangle points to the parent.','المثلث الفاضي = generalization ويأشّر على الأب.'],
['f',J`
// UML:  BankAccount
//       - balance : double
//       + deposit(amount : double) : void
public class BankAccount {
    ____ double balance;
    ____ void deposit(double amount) { balance += amount; }
}`,'Fill the two blanks to match the UML box.',['public / private','private / public','protected / public','private / protected'],1,'− → private (the field) and + → public (the method).','− ← private للـ field، و + ← public للـ method.']]),
S('inter','CRC Cards, Interaction Diagrams and State Diagrams',[
['CRC Card',T([Xi('Part','الجزء'),Xi('Meaning','المعنى')],[['<b>C</b>lass',Xi('the name of the class','اسم الكلاس')],['<b>R</b>esponsibility',Xi('what the class knows and does','وش يعرف الكلاس ووش يسوي')],['<b>C</b>ollaborator',Xi('other classes it works with','الكلاسات اللي يتعاون معها')]])+X('CRC cards make it easy to describe how classes work by moving cards around, so we can quickly consider alternatives.','بطاقات CRC تسهّل وصف شغل الكلاسات بتحريك البطاقات، فنجرّب بدائل بسرعة.')],
['Sequence Diagrams',FIG(SV(520,230,[['Caller',70],['Phone',260],['Recipient',450]].map(([n,x])=>BX(x-50,8,100,28,n)+`<line x1="${x}" y1="36" x2="${x}" y2="222" class="ln d"/>`).join('')+LNK(70,60,258,60)+TX(165,52,'picks up','s')+LNK(260,86,72,86)+TX(165,78,'dial tone','s')+LNK(70,112,258,112)+TX(165,104,'dial','s')+LNK(260,138,72,138)+TX(165,130,'ring notification','s')+LNK(260,138,448,138)+TX(355,130,'ring','s')+LNK(450,170,262,170)+TX(355,162,'picks up','s')+LNK(260,200,72,200)+TX(165,192,'hello','s')),'Make a phone call: objects across the top, time flows down')+T([Xi('Element','العنصر'),Xi('Meaning','المعنى')],[[Xi('Lifeline (dashed vertical line)','خط الحياة (خط عمودي متقطّع)'),Xi('the object’s life over time','حياة الأوبجكت مع الوقت')],[Xi('Message (arrow)','رسالة (سهم)'),Xi('a call from one object to another; vertical order = time order','استدعاء من أوبجكت لثاني، والترتيب من فوق لتحت = ترتيب الوقت')],[Xi('Self-call','Self-call'),Xi('a message an object sends to itself','رسالة يرسلها الأوبجكت لنفسه')],[Xi('[condition] msg()','[condition] msg()'),Xi('sent only if the condition is true','تنرسل بس لو الشرط صحيح')],[Xi('*[for each] msg()','*[for each] msg()'),Xi('iteration (repeated)','تكرار')],[Xi('Activation bar (thin rectangle)','مستطيل التفعيل'),Xi('when the object is active','وقت ما الأوبجكت شغّال')],[Xi('Create message','رسالة إنشاء'),Xi('the object’s life starts there','حياة الأوبجكت تبدأ هنا')],[Xi('X on the lifeline','علامة X'),Xi('deletion: the object’s life ends','حذف: حياة الأوبجكت تنتهي')]])],
['Collaboration Diagrams and State Diagrams',X('A <b>collaboration diagram</b> is equivalent to a sequence diagram (same messages, numbered 1, 2, 3 …). Use a <b>sequence</b> diagram when the transfer of information over time is the focus; use a <b>collaboration</b> diagram when concentrating on the classes/objects and their links.','الـ <b>collaboration diagram</b> يساوي الـ sequence diagram (نفس الرسائل مرقّمة 1، 2، 3 …). نستخدم الـ <b>sequence</b> لما التركيز على تبادل المعلومات مع الوقت، والـ <b>collaboration</b> لما التركيز على الكلاسات وروابطها.')+FIG(SV(520,110,`<circle cx="24" cy="55" r="9" fill="currentColor"/>`+LNK(33,55,110,55)+TX(72,44,'created','s')+BX(112,36,110,38,'Unpaid','3')+LNK(222,55,300,55)+TX(261,44,'paying','s')+BX(302,36,110,38,'Paid','3')+LNK(412,55,480,55)+`<circle cx="494" cy="55" r="11" class="r"/><circle cx="494" cy="55" r="6" fill="currentColor"/>`+TX(448,80,'destroyed','s')),'State diagram (billing): start ● → Unpaid → Paid → end ◉')+X('A <b>state diagram</b> shows the sequence of <b>states</b> an object goes through during its life cycle in response to events (e.g. a traffic light: Red → Green → Yellow → Red). Parts: states (rounded boxes), transitions (arrows), events (labels), start and end points.','الـ <b>state diagram</b> يوضّح <b>الحالات</b> اللي يمر فيها أوبجكت واحد خلال حياته بسبب أحداث (مثل الإشارة: أحمر ← أخضر ← أصفر ← أحمر). وأجزاؤه: الحالات (مستطيلات دائرية) والانتقالات (أسهم) والأحداث (كتابة على السهم) والبداية والنهاية.')+T([Xi('UML tool','الأداة'),Xi('Note','ملاحظة')],[['ArgoUML',Xi('free, open source','مجانية')],['Rational Rose','IBM'],['UML Studio 7.1',Xi('Pragsoft, handles very large models','Pragsoft، تتحمّل نماذج كبيرة جدًا')]])]],
[['c','','Which diagram shows the messages between objects ordered in time?',['Class diagram','Sequence diagram','State diagram','Use case diagram'],1,'Sequence diagrams show the time order of messages, top to bottom.','الـ sequence يوضّح ترتيب الرسائل بالوقت من فوق لتحت.'],
['c','','An X at the bottom of a lifeline in a sequence diagram means:',['The object is created','The message failed','The object is deleted (its life ends)','A self-call'],2,'X = deletion of the object.','X = حذف الأوبجكت.'],
['c','','Which diagram describes the different states ONE object goes through during its life?',['Collaboration diagram','State diagram','Class diagram','Sequence diagram'],1,'State diagram = states and transitions of one object.','الـ state diagram = حالات وانتقالات أوبجكت واحد.'],
['c','','In a CRC card, the letters stand for:',['Class, Return, Constructor','Class, Responsibility, Collaborator','Code, Relation, Class','Constructor, Reference, Collaboration'],1,'Class – Responsibility – Collaborator.','Class – Responsibility – Collaborator.']])
]}
];

/* ===== Question Bank =====  item: [kind, code, question, options, correct, steps EN ('|' separated), steps AR ('|' separated), final?] */
const QB=[
{id:'b1',t:'Java Basics, Classes and Constructors',ar:'أساسيات Java والكلاس والـ Constructor',ch:'cls',q:[
['c','','Which is the correct signature of the main method that the JVM starts from?',['public void main(String args)','public static void main(String[] args)','static public int main(String[] args)','public static main(String[] args)'],1,'main must be public (the JVM calls it from outside)|static (no object exists yet)|void (returns nothing) and takes String[]','لازم public (الـ JVM يستدعيها من برّا)|و static (ما فيه أوبجكت لسه)|و void وتاخذ String[]'],
['o',J`
public class Main {
    public static void main(String[] args) {
        System.out.println("Java" + 10 + 20);
        System.out.println(10 + 20 + "Java");
    }
}`,'What is the output?',['Java30 then 30Java','Java1020 then 30Java','Java1020 then 1020Java','Java30 then 1020Java'],1,'+ is evaluated from left to right|"Java" + 10 → "Java10" (text), then + 20 → "Java1020"|10 + 20 = 30 first (both numbers), then + "Java" → "30Java"','الـ + يتنفّذ من اليسار لليمين|"Java" + 10 ← "Java10" نص، وبعدين + 20 ← "Java1020"|10 + 20 = 30 أول (أرقام)، وبعدين + "Java" ← "30Java"'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int a = 17, b = 5;
        System.out.println(a / b + " " + a % b + " " + (double) a / b);
    }
}`,'What is the output?',['3.4 2 3.4','3 2 3.4','3 2 3.0','3 3 3.4'],1,'int / int gives an int: 17 / 5 = 3|17 % 5 = remainder 2|(double) a makes the division decimal: 17.0 / 5 = 3.4','int على int يطلع int: 17 / 5 = 3|17 % 5 = الباقي 2|(double) a يخلّي القسمة عشرية: 17.0 / 5 = 3.4'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int i = 10;
        do {
            System.out.print(i + " ");
            i++;
        } while (i < 5);
    }
}`,'What is the output?',['Nothing','10','10 11 12 13 14','An infinite loop'],1,'A do-while runs its body first, then checks the condition|prints 10, i becomes 11|11 < 5 is false → stop','الـ do-while يشغّل الجسم أول وبعدين يشيك الشرط|يطبع 10 و i تصير 11|11 < 5 خطأ ← يوقف'],
['c','','Which statement about String in Java is TRUE?',['String is a primitive type','String is a class (a reference type)','String values can be compared only with ==','String is declared in java.util'],1,'String is a class in java.lang|so a String variable holds a reference|compare text with equals()','String كلاس في java.lang|فمتغيّر String يحمل reference|ونقارن النص بـ equals()'],
['c','','The Scanner class belongs to which package?',['java.lang','java.io','java.util','java.text'],2,'Scanner is in java.util, so we write import java.util.Scanner;','Scanner في java.util فنكتب import java.util.Scanner;'],
['c','','Which keyword is used to create a new object?',['class','this','new','create'],2,'new allocates memory and calls the constructor','new يحجز ذاكرة ويشغّل الـ constructor'],
['o',J`
class Lamp {
    boolean on;
    int watts;
    String label;
}
public class Main {
    public static void main(String[] args) {
        Lamp l = new Lamp();
        System.out.println(l.on + " " + l.watts + " " + l.label);
    }
}`,'What is the output?',['false 0 null','true 0 null','false 0 ""','Compilation error: fields are not initialised'],0,'Fields get default values automatically|boolean → false, int → 0, reference (String) → null','الـ fields تاخذ قيم افتراضية|boolean ← false و int ← 0 و String ← null'],
['e',J`
public class Main {
    public static void main(String[] args) {
        int count;
        count++;
        System.out.println(count);
    }
}`,'Find the error.',['Line 3: int cannot be declared without a value','Line 4: variable count might not have been initialized','Line 5: println cannot print int','No error; it prints 1'],1,'Local variables (inside a method) get NO default value|using count before giving it a value is a compile error','المتغيّرات المحلية (داخل method) ما لها قيمة افتراضية|استخدام count قبل ما نعطيه قيمة يطلع compile error'],
['o',J`
class Box {
    int w, h;
    Box() { this(2, 3); }
    Box(int s) { this(s, s); }
    Box(int w, int h) { this.w = w; this.h = h; }
    int area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Box().area() + new Box(4).area() + new Box(1, 5).area());
    }
}`,'What is the output?',['6165','27','22','Compilation error'],1,'Box() → this(2, 3) → area 6|Box(4) → this(4, 4) → area 16|Box(1, 5) → area 5|they are all int, so 6 + 16 + 5 = 27','Box() ← this(2, 3) ← المساحة 6|Box(4) ← this(4, 4) ← 16|Box(1, 5) ← 5|كلها int فـ 6 + 16 + 5 = 27'],
['e',J`
class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
}
public class Main {
    public static void main(String[] args) {
        Point p = new Point();
        System.out.println(p.x);
    }
}`,'Find the error.',['Line 3: a constructor cannot use this','Line 7: constructor Point() is not defined; the class has only Point(int, int)','Line 8: x is private','No error; it prints 0'],1,'Java gives a default constructor ONLY if the class has no constructor at all|Point already has Point(int, int), so Point() does not exist','الـ Java يعطي default constructor بس لو الكلاس ما فيه أي constructor|Point فيه Point(int, int) فـ Point() مو موجودة'],
['c','','Which statement about constructors is TRUE?',['A constructor must have the return type void','A constructor has the same name as the class and no return type','A class can have only one constructor','Constructors are inherited by subclasses'],1,'Same name as the class|no return type (not even void)|can be overloaded|never inherited','نفس اسم الكلاس|بدون return type ولا حتى void|ينسوّى له overload|وما ينورث'],
['e',J`
class Car {
    String model;
    public void Car(String m) { model = m; }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car("BMW");
        System.out.println(c.model);
    }
}`,'Find the error.',['Line 2: String cannot be a field','Line 7: no constructor Car(String) exists, because void Car(String) is a method, not a constructor','Line 8: model is private','No error; it prints BMW'],1,'Adding void turns the “constructor” into an ordinary method named Car|so the only constructor is the default Car()|new Car("BMW") → compile error','إضافة void تخلّي الـ constructor method عادية اسمها Car|فما فيه غير Car() الافتراضي|و new Car("BMW") ← compile error'],
['o',J`
class Counter {
    int n;
    Counter() { n = 5; }
    void inc() { n++; }
}
public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.inc(); a.inc(); b.inc();
        System.out.println(a.n + "," + b.n);
    }
}`,'What is the output?',['7,6','6,6','8,8','7,7'],0,'Each object has its own copy of n (instance variable)|a: 5 → 6 → 7|b: 5 → 6','كل أوبجكت عنده نسخته من n|a: 5 ← 6 ← 7|b: 5 ← 6'],
['o',J`
public class Main {
    static void print(int x)    { System.out.print("int "); }
    static void print(double x) { System.out.print("double "); }
    static void print(String x) { System.out.print("String "); }
    public static void main(String[] args) {
        print(5);
        print(5.0);
        print("5");
        print('5');
    }
}`,'What is the output?',['int double String String','int double String int','int int String int','Compilation error: ambiguous call'],1,'Overloading picks by the argument type at compile time|5 → int, 5.0 → double, "5" → String|a char has no exact match; it is widened to int → int','الـ overloading يختار حسب نوع الـ argument وقت الـ compile|5 ← int و 5.0 ← double و "5" ← String|الـ char ما له نسخة فيتوسّع لـ int ← int'],
['e',J`
public class Main {
    static int sum(int a, int b) { return a + b; }
    static double sum(int a, int b) { return a + b; }
    public static void main(String[] args) {
        System.out.println(sum(1, 2));
    }
}`,'Find the error.',['Line 2: static methods cannot return int','Line 3: method sum(int, int) is already defined; return type alone cannot overload','Line 5: sum needs three arguments','No error; it prints 3'],1,'Overloaded methods must differ in their PARAMETER list|changing only the return type is not allowed','الـ overloading لازم يختلف في الـ parameters|تغيير نوع الإرجاع بس ممنوع'],
['o',J`
class Circle {
    double radius;
    Circle() { radius = 1; }
    Circle(double r) { radius = r; }
    double area() { return radius * radius * 3; }
}
public class Main {
    public static void main(String[] args) {
        Circle c1 = new Circle();
        Circle c2 = new Circle(2);
        c1.radius = 3;
        System.out.println(c1.area() + " " + c2.area());
    }
}`,'What is the output?',['3.0 12.0','27.0 12.0','27.0 27.0','9.0 12.0'],1,'c1 starts with 1, then radius = 3 → 3 × 3 × 3 = 27.0|c2 has radius 2 → 2 × 2 × 3 = 12.0','c1 يبدأ بـ 1 وبعدين radius = 3 ← 27.0|c2 نصف قطره 2 ← 12.0'],
['c','','What is the main benefit of classes in OOP?',['Faster hardware','Reusability: one blueprint creates many objects','They remove the need for methods','They avoid using memory'],1,'A class is written once and reused to create many objects','الكلاس ينكتب مرة وينستخدم لإنشاء أوبجكتات كثيرة'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int[] arr = new int[3];
        String[] s = new String[2];
        arr[1] = 7;
        System.out.println(arr[0] + arr[1] + " " + s[0]);
    }
}`,'What is the output?',['07 null','7 null','7 ""','Runtime error: NullPointerException'],1,'int array elements start at 0; String array elements start at null|arr[0] + arr[1] = 0 + 7 = 7 (numbers first)|then + " " + null → "7 null"','عناصر مصفوفة int تبدأ بـ 0 و String تبدأ بـ null|0 + 7 = 7 أول|وبعدين "7 null"'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int[][] m = { {1, 2, 3}, {4, 5, 6} };
        System.out.println(m[0][1] + m[1][2] + " " + m.length + " " + m[1].length);
    }
}`,'What is the output?',['8 2 3','26 2 3','8 3 2','7 2 3'],0,'m[0][1] = 2 (row 0, column 1) and m[1][2] = 6|2 + 6 = 8|m.length = number of rows = 2|m[1].length = columns in row 1 = 3','m[0][1] = 2 و m[1][2] = 6|2 + 6 = 8|m.length = عدد الصفوف = 2|m[1].length = عدد الأعمدة = 3'],
['c','','Which array declaration is INVALID in Java?',['int[] a = new int[5];','int a[] = new int[5];','int[] a = {1, 2, 3};','int a[5] = new int[];'],3,'Java never puts the size in the declaration|the size goes after new: new int[5]','الـ Java ما يحط الحجم في التعريف|الحجم يجي بعد new: new int[5]'],
['e',J`
public class Main {
    public static void main(String[] args) {
        int[] nums = {4, 8, 15};
        for (int i = 0; i <= nums.length; i++) {
            System.out.print(nums[i] + " ");
        }
    }
}`,'What happens?',['It prints 4 8 15','Compilation error in line 4','It prints 4 8 15 and then throws ArrayIndexOutOfBoundsException (index 3)','It prints nothing'],2,'Valid indexes are 0, 1, 2|i <= 3 also tries nums[3]|→ ArrayIndexOutOfBoundsException at runtime','الـ indexes الصح 0 و 1 و 2|الشرط i <= 3 يجرّب nums[3]|← ArrayIndexOutOfBoundsException وقت التشغيل'],
['c','','Which of these is a valid Java identifier (variable name)?',['2total','total_2','total-2','class'],1,'Names cannot start with a digit, contain - or be a keyword','الاسم ما يبدأ برقم، وما فيه -، وما يكون keyword'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int x = 5;
        int y = x++ + ++x;
        System.out.println(x + " " + y);
    }
}`,'What is the output?',['7 12','7 11','6 11','7 13'],0,'x++ gives 5 then x becomes 6|++x makes x 7 and gives 7|y = 5 + 7 = 12 and x = 7','x++ يعطي 5 وبعدين x تصير 6|++x يخلّي x = 7 ويعطي 7|y = 5 + 7 = 12 و x = 7'],
['c','','To use ArrayList in your file you must write:',['import java.lang.ArrayList;','import java.util.ArrayList;','include ArrayList;','using java.util.ArrayList;'],1,'ArrayList is in java.util, and Java uses the import keyword','ArrayList في java.util ونستخدم import']
]},
{id:'b2',t:'Memory, equals, static, Modifiers, Encapsulation',ar:'الذاكرة و equals و static والصلاحيات والتغليف',ch:'mem',q:[
['o',J`
class Car {
    String brand;
    Car(String b) { brand = b; }
}
public class Main {
    public static void main(String[] args) {
        Car c1 = new Car("Kia");
        Car c2 = c1;
        c2.brand = "Lexus";
        System.out.println(c1.brand);
    }
}`,'What is the output?',['Kia','Lexus','null','Compilation error'],1,'c2 = c1 copies the reference, not the object|both point to the same Car on the heap|changing through c2 is seen through c1','c2 = c1 ينسخ العنوان مو الأوبجكت|الاثنين يأشّرون على نفس الـ Car|فالتغيير من c2 يبان في c1'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String a = new String("CS");
        String b = new String("CS");
        String c = a;
        System.out.println((a == b) + " " + a.equals(b) + " " + (a == c));
    }
}`,'What is the output?',['true true true','false true true','false false true','false true false'],1,'new makes two different objects → a == b is false|equals compares the text → true|c = a is the same reference → true','new يصنع أوبجكتين مختلفين ← a == b خطأ|equals يقارن النص ← true|c = a نفس العنوان ← true'],
['e',J`
class Person {
    String name;
}
public class Main {
    public static void main(String[] args) {
        Person p = null;
        System.out.println(p.name.length());
    }
}`,'What happens?',['It prints 0','Compilation error in line 7','Runtime error: NullPointerException in line 7','It prints null'],2,'p refers to no object|using p.name on null throws NullPointerException at runtime (it compiles fine)','p ما يأشّر على أي أوبجكت|استخدام p.name على null يرمي NullPointerException وقت التشغيل'],
['o',J`
class Visitor {
    static int count = 0;
    int id;
    Visitor() { count++; id = count; }
}
public class Main {
    public static void main(String[] args) {
        Visitor a = new Visitor();
        Visitor b = new Visitor();
        Visitor c = new Visitor();
        System.out.println(a.id + " " + c.id + " " + Visitor.count + " " + a.count);
    }
}`,'What is the output?',['1 3 3 3','1 1 1 1','3 3 3 3','1 3 3 1'],0,'count is static: ONE copy shared by all objects|each constructor adds 1 and saves the current value in id|a.id = 1, c.id = 3, count = 3 (a.count is the same variable)','count static يعني نسخة وحدة مشتركة|كل constructor يزيد 1 ويحفظ القيمة في id|a.id = 1 و c.id = 3 و count = 3'],
['e',J`
public class Main {
    int total = 10;
    public static void main(String[] args) {
        System.out.println(total);
    }
}`,'Find the error.',['Line 2: fields must be static','Line 4: non-static variable total cannot be referenced from a static context','Line 3: main cannot be static','No error; it prints 10'],1,'main is static: it runs without an object|total belongs to an object|fix: make it static or create new Main().total','main static يشتغل بدون أوبجكت|total ملك للأوبجكت|الحل نخلّيه static أو new Main().total'],
['c','','Which statement about a static method is TRUE?',['It can use this','It can directly use instance variables','It can be called with the class name without creating an object','It is copied into every object'],2,'static belongs to the class: ClassName.method()|no this, no direct access to instance fields','الـ static ملك الكلاس: ClassName.method()|ما فيه this ولا وصول مباشر للـ instance fields'],
['e',J`
public class Main {
    static final double RATE = 0.15;
    public static void main(String[] args) {
        RATE = 0.2;
        System.out.println(RATE);
    }
}`,'Find the error.',['Line 2: a constant must be int','Line 4: cannot assign a value to final variable RATE','Line 5: RATE is private','No error; it prints 0.2'],1,'final means the value can be set only once','final يعني القيمة تنحط مرة وحدة بس'],
['o',J`
class Student {
    private int age;
    public void setAge(int a) {
        if (a > 0 && a < 120) age = a;
    }
    public int getAge() { return age; }
}
public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setAge(25);
        s.setAge(-5);
        s.setAge(200);
        System.out.println(s.getAge());
    }
}`,'What is the output?',['-5','200','25','0'],2,'setAge(25) is valid → age = 25|-5 and 200 fail the check → age stays 25|this is the benefit of encapsulation (validation)','setAge(25) صحيح ← 25|-5 و 200 ما يمرّون الشرط ← تبقى 25|وهذي فايدة الـ encapsulation'],
['e',J`
class Account {
    private double balance = 100;
}
public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.balance = 500;
        System.out.println("done");
    }
}`,'Find the error.',['Line 2: double fields need a constructor','Line 7: balance has private access in Account','Line 6: new Account() needs an argument','No error; it prints done'],1,'private = visible only inside its own class|use a public setter/deposit method instead','private يبان داخل كلاسه بس|نستخدم setter أو deposit'],
['c','','A field that must be visible in the same package and in subclasses in other packages, but not to everyone, should be:',['private','default (no modifier)','protected','public'],2,'protected = same package + subclasses anywhere','protected = نفس الـ package + الأبناء بأي مكان'],
['c','','Order the access modifiers from the MOST restrictive to the LEAST restrictive:',['public, protected, default, private','private, default, protected, public','private, protected, default, public','default, private, protected, public'],1,'private (class only) → default (package) → protected (package + subclasses) → public (everyone)','private (الكلاس) ← default (الـ package) ← protected (الـ package + الأبناء) ← public (الكل)'],
['o',J`
public class Main {
    static void change(int x) { x = 99; }
    static void change(int[] a) { a[0] = 99; }
    public static void main(String[] args) {
        int n = 1;
        int[] arr = {1, 2};
        change(n);
        change(arr);
        System.out.println(n + " " + arr[0]);
    }
}`,'What is the output?',['99 99','1 99','1 1','99 1'],1,'Java passes by value|for int the value is copied → n stays 1|for an array the reference is copied → the method changes the same array → 99','الـ Java تمرّر القيمة|للـ int تنسخ القيمة ← n تبقى 1|للمصفوفة ينسخ العنوان ← نفس المصفوفة تتغيّر ← 99'],
['o',J`
class Person {
    String name;
    Person(String n) { name = n; }
}
public class Main {
    static void rename(Person p) {
        p.name = "Omar";
        p = new Person("Khalid");
        p.name = "Fahad";
    }
    public static void main(String[] args) {
        Person x = new Person("Ali");
        rename(x);
        System.out.println(x.name);
    }
}`,'What is the output?',['Ali','Omar','Khalid','Fahad'],1,'p starts as a copy of x’s reference → p.name = "Omar" changes x’s object|p = new Person(…) points p to a NEW object; x is not affected|so x.name = "Omar"','p نسخة من عنوان x ← p.name = "Omar" يغيّر أوبجكت x|p = new Person(…) يخلّي p يأشّر على أوبجكت جديد وما يأثّر على x|فالناتج Omar'],
['o',J`
public class Main {
    static void swap(int a, int b) { int t = a; a = b; b = t; }
    public static void main(String[] args) {
        int a = 3, b = 8;
        swap(a, b);
        System.out.println(a + " " + b);
    }
}`,'What is the output?',['8 3','3 8','3 3','8 8'],1,'swap receives copies of the values|swapping the copies does not change main’s a and b','swap ياخذ نسخ من القيم|تبديل النسخ ما يغيّر a و b حقت main'],
['c','','When does an object become eligible for garbage collection?',['When its method returns','When no reference points to it anymore','When it is declared final','When main starts'],1,'The garbage collector frees objects that are no longer reachable','الـ garbage collector يحذف الأوبجكتات اللي ما عاد فيه عنوان يأشّر عليها'],
['c','','Where are objects stored, and where are local variables stored?',['Both on the stack','Objects on the heap, local variables on the stack','Objects on the stack, local variables on the heap','Both on the heap'],1,'new objects live on the heap|local variables and references live on the stack','الأوبجكتات في الـ heap|والمتغيّرات المحلية والـ references في الـ stack'],
['o',J`
import java.util.Random;
public class Main {
    public static void main(String[] args) {
        Random r = new Random();
        int x = r.nextInt(6);
        System.out.println(x >= 0 && x <= 5);
    }
}`,'What is the output?',['true','false','It changes every run','Compilation error'],0,'nextInt(6) returns 0, 1, 2, 3, 4 or 5|the condition is always true','nextInt(6) يرجّع من 0 إلى 5|فالشرط دايمًا true'],
['o',J`
class Temp {
    static int shared = 0;
    int own = 0;
    void add() { shared++; own++; }
}
public class Main {
    public static void main(String[] args) {
        Temp a = new Temp(), b = new Temp();
        a.add(); a.add(); b.add();
        System.out.println(a.shared + " " + a.own + " " + b.shared + " " + b.own);
    }
}`,'What is the output?',['2 2 1 1','3 2 3 1','3 3 3 3','1 2 1 1'],1,'shared is one variable for everybody: 3 calls → 3|own is per object: a → 2, b → 1','shared متغيّر واحد للكل: 3 مرات ← 3|own لكل أوبجكت: a ← 2 و b ← 1'],
['c','','Encapsulation is mainly achieved by:',['Making all fields public','Making fields private and providing public getters and setters','Using only static methods','Writing all the code in main'],1,'Hide the data (private) and control access with methods','نخفي البيانات (private) ونتحكّم بالوصول بـ methods'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String s1 = "Hi";
        String s2 = "Hi";
        String s3 = s1 + "";
        System.out.println(s1.equals(s3) + " " + s1.equals(s2));
    }
}`,'What is the output?',['true true','false true','true false','false false'],0,'equals compares the characters|all three contain "Hi" → true and true','equals يقارن الحروف|الثلاثة فيها "Hi" ← true و true']
]},
{id:'b3',t:'Arrays of Objects, this, Immutable, Scope',ar:'مصفوفة الأوبجكتات و this والـ Immutable والـ Scope',ch:'arr',q:[
['e',J`
class Student {
    String name;
    Student(String n) { name = n; }
}
public class Main {
    public static void main(String[] args) {
        Student[] list = new Student[3];
        list[0] = new Student("Ali");
        System.out.println(list[1].name);
    }
}`,'What happens?',['It prints Ali','It prints null','Runtime error: NullPointerException, because list[1] is null','Compilation error'],2,'new Student[3] creates 3 EMPTY references (null), not 3 students|only list[0] got an object|list[1].name → NullPointerException','new Student[3] يصنع 3 مراجع فاضية (null) مو 3 طلاب|بس list[0] أخذ أوبجكت|list[1].name ← NullPointerException'],
['o',J`
class Item {
    int price;
    Item(int p) { price = p; }
}
public class Main {
    public static void main(String[] args) {
        Item[] cart = { new Item(10), new Item(25), new Item(5) };
        int total = 0;
        for (Item it : cart) total += it.price;
        System.out.println(total + " " + cart.length);
    }
}`,'What is the output?',['40 3','40 2','1025 3','35 3'],0,'for-each visits every object|10 + 25 + 5 = 40 and there are 3 items','الـ for-each يمر على كل أوبجكت|10 + 25 + 5 = 40 وعددهم 3'],
['o',J`
class Person {
    String name;
    int age;
    Person(String name, int age) { this.name = name; this.age = age; }
}
public class Main {
    public static void main(String[] args) {
        Person[] p = { new Person("Ali", 25), new Person("Sara", 30) };
        for (Person x : p) System.out.println(x.name + " - " + x.age);
    }
}`,'What is the output?',['Ali - 25 then Sara - 30','null - 0 then null - 0','Ali - 30 then Sara - 25','Compilation error'],0,'this.name = name stores the parameter in the field|each object prints its own data','this.name = name يحفظ الـ parameter في الـ field|كل أوبجكت يطبع بياناته'],
['o',J`
class Person {
    String name;
    Person(String name) { name = name; }
}
public class Main {
    public static void main(String[] args) {
        Person p = new Person("Nora");
        System.out.println(p.name);
    }
}`,'What is the output?',['Nora','null','name','Compilation error'],1,'Inside the constructor, name refers to the PARAMETER (it shadows the field)|name = name assigns the parameter to itself|the field keeps its default null → fix with this.name = name','داخل الـ constructor كلمة name تعني الـ parameter|name = name تعطي الـ parameter لنفسه|والـ field يبقى null ← الحل this.name = name'],
['e',J`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            int sq = i * i;
        }
        System.out.println(sq);
    }
}`,'Find the error.',['Line 3: i must be declared outside','Line 6: cannot find symbol sq; it only exists inside the loop block','Line 4: int cannot be multiplied','No error; it prints 4'],1,'A variable lives only inside the { } block where it is declared (its scope)','المتغيّر يعيش بس داخل الـ { } اللي انعرّف فيها'],
['o',J`
public class Main {
    static int x = 50;
    public static void main(String[] args) {
        int x = 7;
        System.out.println(x + Main.x);
    }
}`,'What is the output?',['100','57','14','Compilation error: x is already defined'],1,'The local x (7) hides the static field inside main|Main.x still reaches the field (50)|7 + 50 = 57','الـ x المحلي (7) يغطّي الـ field داخل main|Main.x يوصل للـ field (50)|7 + 50 = 57'],
['c','','Which is needed to make a class immutable?',['Public fields','Setter methods for every field','private final fields, no setters, and the class declared final','Only static methods'],2,'Make the fields private final, set them once in the constructor, give no setters, and declare the class final so no subclass can change it','نخلّي الـ fields نوعها private final وننطيها قيمة في الـ constructor، بدون setters، والكلاس final'],
['e',J`
final class Point {
    private final int x;
    Point(int x) { this.x = x; }
    void move() { x = x + 1; }
}
public class Main {
    public static void main(String[] args) { System.out.println("ok"); }
}`,'Find the error.',['Line 1: a final class cannot have a constructor','Line 4: cannot assign a value to final variable x','Line 3: this cannot be used with final fields','No error'],1,'A final field can be assigned only once (in the constructor)','الـ final field ينعطى قيمة مرة وحدة بس (في الـ constructor)'],
['o',J`
class Car {
    String brand;
    int year;
    Car(String brand) { this(brand, 2020); }
    Car(String brand, int year) { this.brand = brand; this.year = year; }
    void show() { System.out.println("Car: " + brand + ", Year: " + year); }
}
public class Main {
    public static void main(String[] args) {
        new Car("Toyota").show();
        new Car("Honda", 2024).show();
    }
}`,'What is the output?',['Car: Toyota, Year: 0 then Car: Honda, Year: 2024','Car: Toyota, Year: 2020 then Car: Honda, Year: 2024','Car: null, Year: 2020 then Car: Honda, Year: 2024','Compilation error'],1,'this(brand, 2020) calls the other constructor with a default year|the second car uses its own year','this(brand, 2020) يستدعي الـ constructor الثاني بسنة افتراضية|والسيارة الثانية تستخدم سنتها'],
['e',J`
class Box {
    int size;
    Box() {
        System.out.println("creating");
        this(10);
    }
    Box(int s) { size = s; }
}
public class Main {
    public static void main(String[] args) { new Box(); }
}`,'Find the error.',['Line 3: a constructor cannot print','Line 5: call to this must be the first statement in the constructor','Line 7: size must be final','No error'],1,'this(…) and super(…) must be the very first statement','this(…) و super(…) لازم يكونون أول سطر'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String[] names = {"Ali", "Sara", "Omar"};
        for (String n : names) n = n.toUpperCase();
        System.out.println(names[0]);
    }
}`,'What is the output?',['ALI','Ali','null','Compilation error'],1,'n is a local copy of each reference|n = n.toUpperCase() changes only n, not the array|Strings are immutable anyway','n نسخة محلية من كل عنصر|n = … يغيّر n بس مو المصفوفة|والـ String أصلًا immutable'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String s = "java";
        s.toUpperCase();
        String t = s.concat("!");
        System.out.println(s + " " + t);
    }
}`,'What is the output?',['JAVA java!','java java!','JAVA JAVA!','java! java!'],1,'String is immutable: methods return a NEW string|s.toUpperCase() result is ignored → s stays "java"|t = "java!"','الـ String immutable: الـ methods ترجّع نص جديد|نتيجة toUpperCase() ما انحفظت ← s تبقى "java"|t = "java!"'],
['c','','What does the keyword this refer to?',['The parent class','The current object','The main method','A static variable'],1,'this = a reference to the object whose method or constructor is running','this = عنوان الأوبجكت اللي الـ method أو الـ constructor شغّال عليه'],
['o',J`
class Node {
    int v;
    Node(int v) { this.v = v; }
    Node bigger(Node o) { return this.v >= o.v ? this : o; }
}
public class Main {
    public static void main(String[] args) {
        Node a = new Node(4), b = new Node(9);
        System.out.println(a.bigger(b).v + " " + b.bigger(a).v);
    }
}`,'What is the output?',['4 9','9 9','9 4','4 4'],1,'a.bigger(b): 4 >= 9 false → returns b (9)|b.bigger(a): 9 >= 4 true → returns this = b (9)','a.bigger(b): 4 >= 9 خطأ ← يرجّع b (9)|b.bigger(a): 9 >= 4 صح ← يرجّع this = b (9)'],
['c','','Which is a primitive type in Java?',['String','Integer','char','ArrayList'],2,'The 8 primitives: byte, short, int, long, float, double, char, boolean','الـ primitives الثمانية: byte و short و int و long و float و double و char و boolean'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;
        b[2] = 30;
        int[] c = {1, 2, 30};
        System.out.println(a[2] + " " + (a == b) + " " + (a == c));
    }
}`,'What is the output?',['3 true false','30 true false','30 true true','30 false false'],1,'b = a shares the same array → a[2] = 30 and a == b is true|c is a different array (same values) → a == c is false','b = a نفس المصفوفة ← a[2] = 30 و a == b صح|c مصفوفة ثانية ← a == c خطأ']
]},
{id:'b4',t:'Relationships, Wrappers, Collections, Big Numbers',ar:'العلاقات والـ Wrappers والـ Collections والأرقام الكبيرة',ch:'oot',q:[
['c','','A Course object holds a list of Student objects; students still exist if the course is cancelled. Which relationship is this?',['Inheritance','Composition','Aggregation','No relationship'],2,'Course has Students (has-a)|students live without the course → weak → aggregation','الكورس فيه طلاب (has-a)|الطلاب يعيشون بدون الكورس ← ضعيفة ← aggregation'],
['c','','Book, DVD and Magazine all share id, title and checkOut(). The best design is:',['Copy the code into each class','Make a parent class LibraryItem and let them extend it','Make LibraryItem a field inside each class','Use three unrelated interfaces with fields'],1,'Common data and behaviour + “is-a” (a Book is a LibraryItem) → inheritance','بيانات وسلوك مشترك + «is-a» ← inheritance'],
['c','','A Human has a Heart that cannot exist outside that human. Which relationship is this?',['Association','Aggregation','Composition','Generalization'],2,'The part dies with the whole → composition','الجزء يموت مع الكل ← composition'],
['c','','Which relationship describes “a Driver uses a Car” (neither owns the other)?',['Association','Composition','Inheritance','Aggregation'],0,'Uses-a with no ownership → association','يستخدم بدون ملكية ← association'],
['o',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.remove(Integer.valueOf(10));
        list.remove(0);
        System.out.println(list);
    }
}`,'What is the output?',['[30]','[20]','[10, 30]','[20, 30]'],0,'remove(Integer.valueOf(10)) removes the VALUE 10 → [20, 30]|remove(0) removes the element at INDEX 0 → [30]','remove(Integer.valueOf(10)) يشيل القيمة 10 ← [20, 30]|remove(0) يشيل اللي في index 0 ← [30]'],
['o',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> a = new ArrayList<>();
        a.add("x");
        a.add(0, "y");
        a.add("z");
        a.set(1, "w");
        System.out.println(a + " " + a.indexOf("z") + " " + a.contains("x"));
    }
}`,'What is the output?',['[y, w, z] 2 false','[x, y, z] 2 true','[y, x, w] 1 true','[w, x, z] 2 true'],0,'add("x") → [x]|add(0, "y") inserts at the front → [y, x]|add("z") → [y, x, z]|set(1, "w") replaces x → [y, w, z]|indexOf("z") = 2 and "x" is gone → false','add("x") ← [x]|add(0, "y") ← [y, x]|add("z") ← [y, x, z]|set(1, "w") يبدّل x ← [y, w, z]|indexOf("z") = 2 و "x" راح ← false'],
['e',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Ali");
        System.out.println(names.get(1));
    }
}`,'What happens?',['It prints Ali','It prints null','Runtime error: IndexOutOfBoundsException (index 1, size 1)','Compilation error'],2,'The list has one element at index 0|get(1) is out of range → IndexOutOfBoundsException','القائمة فيها عنصر واحد في index 0|get(1) برّا المدى ← IndexOutOfBoundsException'],
['o',J`
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> stock = new HashMap<>();
        stock.put("pen", 5);
        stock.put("book", 2);
        stock.put("pen", stock.get("pen") + 3);
        System.out.println(stock.get("pen") + " " + stock.size() + " " + stock.get("bag"));
    }
}`,'What is the output?',['8 2 null','5 3 null','8 3 0','8 2 0'],0,'stock.get("pen") + 3 = 8 replaces the old value|keys are unique → size 2|a missing key gives null','5 + 3 = 8 يبدّل القيمة القديمة|المفاتيح ما تتكرّر ← الحجم 2|مفتاح مو موجود ← null'],
['o',J`
public class Main {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 1000, d = 1000;
        System.out.println(a.equals(b) + " " + c.equals(d) + " " + (c.intValue() == d.intValue()));
    }
}`,'What is the output?',['true true true','true false true','false false true','true true false'],0,'equals on wrappers compares the values → true, true|intValue() gives plain ints, and == on ints compares values → true','equals في الـ wrappers يقارن القيم ← true و true|intValue() يعطي int عادي و == يقارن القيم ← true'],
['o',J`
public class Main {
    public static void main(String[] args) {
        String n = "42";
        int a = Integer.parseInt(n);
        double d = Double.parseDouble("2.5");
        System.out.println(a * d + " " + Integer.toString(a) + 1);
    }
}`,'What is the output?',['105.0 421','105.0 43','105 421','84.0 421'],0,'42 × 2.5 = 105.0 (double)|Integer.toString(42) = "42" (text)|"…" + "42" + 1 → "421"','42 × 2.5 = 105.0|Integer.toString(42) = "42" نص|فيصير "421"'],
['c','','Converting an int to an Integer automatically is called:',['Unboxing','Autoboxing','Casting','Parsing'],1,'primitive → wrapper = autoboxing|wrapper → primitive = unboxing','primitive ← wrapper = autoboxing|والعكس unboxing'],
['e',J`
public class Main {
    public static void main(String[] args) {
        Integer x = null;
        int y = x;
        System.out.println(y);
    }
}`,'What happens?',['It prints 0','It prints null','Runtime error: NullPointerException when unboxing null','Compilation error'],2,'int y = x unboxes x (x.intValue())|x is null → NullPointerException','int y = x يسوي unboxing|و x = null ← NullPointerException'],
['o',J`
import java.math.BigInteger;
public class Main {
    public static void main(String[] args) {
        BigInteger a = new BigInteger("1000000000000");
        BigInteger b = a.multiply(BigInteger.valueOf(3)).subtract(BigInteger.ONE);
        System.out.println(b);
    }
}`,'What is the output?',['2999999999999','3000000000000','3000000000001','Compilation error'],0,'a × 3 = 3000000000000|minus 1 → 2999999999999','a × 3 = 3000000000000|ناقص 1 ← 2999999999999'],
['o',J`
import java.math.BigDecimal;
public class Main {
    public static void main(String[] args) {
        BigDecimal price = new BigDecimal("19.99");
        BigDecimal tax = price.multiply(new BigDecimal("0.05"));
        System.out.println(price.add(tax));
    }
}`,'What is the output?',['20.99','20.9895','20.989','21.5892'],1,'19.99 × 0.05 = 0.9995|19.99 + 0.9995 = 20.9895 (BigDecimal keeps every digit)','19.99 × 0.05 = 0.9995|19.99 + 0.9995 = 20.9895'],
['c','','Why is BigDecimal preferred over double for money?',['It is faster','It gives exact decimal results without rounding errors','It uses less memory','It can store only integers'],1,'double stores binary approximations (0.1 + 0.2 ≠ 0.3 exactly)|BigDecimal is exact','الـ double يخزّن قيم تقريبية|BigDecimal دقيق'],
['o',J`
import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        Set<String> set = new HashSet<>();
        String[] words = {"a", "b", "a", "c", "b"};
        for (String w : words) { list.add(w); set.add(w); }
        System.out.println(list.size() + " " + set.size());
    }
}`,'What is the output?',['5 5','5 3','3 3','3 5'],1,'A List keeps duplicates → 5|A Set removes duplicates → {a, b, c} = 3','الـ List يخلّي المكرّر ← 5|الـ Set يشيل المكرّر ← 3'],
['c','','Which collection stores key → value pairs?',['ArrayList','HashSet','HashMap','LinkedList'],2,'Map (HashMap) = pairs of unique keys and values','الـ Map = أزواج مفتاح وقيمة'],
['c','','Which is TRUE about arrays and ArrayList?',['Both can store primitives directly','An array has a fixed size; an ArrayList resizes automatically','ArrayList is faster in every case','Arrays have an add() method'],1,'array: fixed size, can hold primitives|ArrayList: dynamic size, objects only, has methods','المصفوفة ثابتة الحجم|الـ ArrayList يتغيّر حجمه وفيه methods']
]},
{id:'b5',t:'Inheritance, super, Overriding and final',ar:'الوراثة و super والـ Overriding والـ final',ch:'inh',q:[
['o',J`
class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { super(); System.out.print("C"); } }
public class Main {
    public static void main(String[] args) {
        new C();
        System.out.print("-");
        new B();
    }
}`,'What is the output?',['ABC-AB','C-B','CBA-BA','ABC-B'],0,'A constructor always calls its parent constructor first|new C() → A, B, C|new B() → A, B','الـ constructor يستدعي constructor الأب أول دايمًا|new C() ← A ثم B ثم C|new B() ← A ثم B'],
['o',J`
class Parent {
    Parent() { System.out.print("P0 "); }
    Parent(int x) { System.out.print("P" + x + " "); }
}
class Child extends Parent {
    Child() { super(7); System.out.print("C0 "); }
    Child(int x) { System.out.print("C" + x + " "); }
}
public class Main {
    public static void main(String[] args) {
        new Child();
        new Child(3);
    }
}`,'What is the output?',['P7 C0 P0 C3','P0 C0 P0 C3','P7 C0 P3 C3','C0 C3'],0,'Child() calls super(7) → P7, then C0|Child(3) has no super(…) → Java adds super() → P0, then C3','Child() يستدعي super(7) ← P7 ثم C0|Child(3) ما فيه super ← الـ Java يضيف super() ← P0 ثم C3'],
['c','','Which of these is NOT inherited by a subclass?',['public methods','protected fields','constructors','public fields'],2,'Constructors are never inherited; the child calls them with super(…)','الـ constructors ما تنورث، الابن يستدعيها بـ super(…)'],
['o',J`
class Vehicle {
    int wheels = 4;
    String info() { return "Vehicle with " + wheels; }
}
class Bike extends Vehicle {
    Bike() { wheels = 2; }
    String info() { return "Bike: " + super.info(); }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Bike().info());
    }
}`,'What is the output?',['Vehicle with 4','Bike: Vehicle with 2','Bike: Vehicle with 4','Vehicle with 2'],1,'There is only one wheels field; Bike() sets it to 2|info() is overridden; it calls super.info() which reads wheels = 2','فيه field واحد wheels و Bike() يخلّيه 2|info() معدّلة وتستدعي super.info() اللي تقرأ 2'],
['o',J`
class Shape {
    String name() { return "Shape"; }
    void print() { System.out.println("I am a " + name()); }
}
class Circle extends Shape {
    String name() { return "Circle"; }
}
public class Main {
    public static void main(String[] args) {
        new Circle().print();
        new Shape().print();
    }
}`,'What is the output?',['I am a Shape then I am a Shape','I am a Circle then I am a Shape','I am a Circle then I am a Circle','Compilation error'],1,'print() is inherited, but the name() inside it is dynamically bound|for a Circle object → Circle’s name()|for a Shape object → Shape’s name()','print() موروثة بس name() اللي داخلها تتحدّد وقت التشغيل|للـ Circle ← Circle|للـ Shape ← Shape'],
['o',J`
class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}
public class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(5, 10) + " " + c.add(5, 10.5) + " " + c.add(2.5, 2.5));
    }
}`,'What is the output?',['15 15.5 5.0','15 15 5','15.0 15.5 5.0','Compilation error: add(5, 10.5) is ambiguous'],0,'add(5, 10) → both int → int version → 15|add(5, 10.5) → 5 is widened to 5.0 → double version → 15.5|add(2.5, 2.5) → 5.0','add(5, 10) ← نسخة int ← 15|add(5, 10.5) ← الـ 5 تتوسّع لـ 5.0 ← نسخة double ← 15.5|add(2.5, 2.5) ← 5.0'],
['c','','Which is a rule of method overriding?',['The overriding method may have different parameters','The overriding method cannot reduce the access level (public cannot become private)','A static method can be overridden','A final method can be overridden'],1,'Same name + same parameters|same or covariant return type|same or wider access|static, final and private cannot be overridden','نفس الاسم والـ parameters|نفس الإرجاع أو نوع ابن له|نفس الصلاحية أو أوسع|الـ static والـ final والـ private ما تنعدّل'],
['e',J`
class Animal {
    public void eat() { System.out.println("eating"); }
}
class Cat extends Animal {
    private void eat() { System.out.println("cat eating"); }
}
public class Main {
    public static void main(String[] args) { new Cat(); }
}`,'Find the error.',['Line 2: eat() must be static','Line 5: eat() in Cat cannot override eat() in Animal; attempting to assign weaker access privileges','Line 4: Cat must be abstract','No error'],1,'public → private reduces visibility → not allowed','من public إلى private تقليل صلاحية ← ممنوع'],
['c','','What does the @Override annotation do?',['Makes the method run faster','Tells the compiler to check that the method really overrides a superclass method','Makes the method final','It is required in every subclass method'],1,'It is optional, but the compiler reports an error if nothing is overridden (for example a typo)','مو إجباري، بس الـ compiler يطلع خطأ لو ما فيه override فعلًا (مثل غلطة إملائية)'],
['o',J`
class Base {
    Object get() { return "base"; }
}
class Derived extends Base {
    @Override
    String get() { return "derived"; }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Derived();
        System.out.println(b.get());
    }
}`,'What is the output?',['base','derived','Compilation error: the return type differs','null'],1,'String is a subclass of Object, so this is a valid covariant return type|the object is Derived → "derived"','String ابن لـ Object فهذا covariant return type مسموح|الأوبجكت Derived ← "derived"'],
['e',J`
class Shape {
    private String color = "red";
}
class Square extends Shape {
    void show() { System.out.println(color); }
}
public class Main {
    public static void main(String[] args) { new Square().show(); }
}`,'Find the error.',['Line 2: a String field cannot have a value','Line 5: color has private access in Shape','Line 4: Square cannot extend Shape','No error; it prints red'],1,'private members are not accessible in the subclass|use protected or a getter','الـ private ما يبان في الابن|نستخدم protected أو getter'],
['o',J`
class Employee {
    double salary() { return 3000; }
}
class Manager extends Employee {
    double salary() { return super.salary() * 2 + 500; }
}
class Director extends Manager {
    double salary() { return super.salary() + 1000; }
}
public class Main {
    public static void main(String[] args) {
        Employee e = new Director();
        System.out.println(e.salary());
    }
}`,'What is the output?',['3000.0','6500.0','7500.0','4000.0'],2,'The object is a Director → Director.salary()|super.salary() = Manager: 3000 × 2 + 500 = 6500|6500 + 1000 = 7500.0','الأوبجكت Director ← Director.salary()|super.salary() = Manager: 3000 × 2 + 500 = 6500|6500 + 1000 = 7500.0'],
['e',J`
public final class Animal { }
class Dog extends Animal { }`,'Find the error (file Animal.java).',['Line 1: a public class cannot be final','Line 2: cannot inherit from final Animal','Line 2: Dog needs a constructor','No error'],1,'A final class cannot have subclasses','الكلاس final ما يكون له أبناء'],
['c','','Which class CANNOT be extended?',['Object','Number','String','Calendar'],2,'String is declared final','String نوعه final'],
['o',J`
class Fruit {
    String name;
    Fruit(String n) { name = n; }
    public String toString() { return "Fruit(" + name + ")"; }
}
class Apple extends Fruit {
    Apple() { super("apple"); }
    public String toString() { return "Apple/" + super.toString(); }
}
public class Main {
    public static void main(String[] args) {
        Fruit f = new Apple();
        System.out.println(f);
    }
}`,'What is the output?',['Fruit(apple)','Apple/Fruit(apple)','Apple/Fruit(null)','Apple@hashcode'],1,'println calls toString() of the real object (Apple)|it adds super.toString() = "Fruit(apple)"','println يستدعي toString() حقت الأوبجكت الحقيقي (Apple)|ويضيف super.toString() = "Fruit(apple)"'],
['o',J`
class Vehicle {
    void run() { System.out.print("Vehicle can run "); }
}
class Car extends Vehicle {
    void run(int speed) { System.out.print("Car runs at " + speed + " "); }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.run();
        c.run(80);
    }
}`,'What is the output?',['Vehicle can run Car runs at 80','Car runs at 0 Car runs at 80','Vehicle can run Vehicle can run','Compilation error'],0,'run(int) does NOT override run(); it overloads it|Car has both: run() from Vehicle and its own run(int)','run(int) ما تعدّل run() بل overload|فـ Car عنده الاثنين'],
['e',J`
class Person {
    String name;
    Person(String name) { this.name = name; }
}
class Student extends Person {
    int id;
    Student(int id) { this.id = id; }
}
public class Main {
    public static void main(String[] args) { new Student(5); }
}`,'Find the error.',['Line 3: this.name is not allowed in a constructor','Line 7: constructor Person() is not found; Student must call super(name) because Person has no no-argument constructor','Line 6: id must be private','No error'],1,'Student(int) has no super(…) → Java inserts super()|Person() does not exist → compile error|fix: Student(String n, int id) { super(n); this.id = id; }','ما فيه super ← الـ Java يضيف super()|و Person() مو موجودة ← compile error|الحل: super(n) في أول سطر'],
['o',J`
class A {
    int x = 1;
    A() { x = x + 10; }
}
class B extends A {
    B() { x = x * 2; }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new B().x);
    }
}`,'What is the output?',['2','12','22','11'],2,'The field starts at 1|A() runs first: 1 + 10 = 11|then B(): 11 × 2 = 22','الـ field يبدأ 1|A() يشتغل أول: 1 + 10 = 11|بعدين B(): 11 × 2 = 22'],
['c','','Which of the following correctly describes super.display()?',['It calls display() of the current class','It calls the superclass version of display()','It calls the superclass constructor','It creates a parent object'],1,'super.method() reaches the parent’s version, usually from inside an overriding method','super.method() يوصل لنسخة الأب'],
['c','','Which Object method is automatically called when you print an object?',['equals()','hashCode()','toString()','getClass()'],2,'println(obj) calls obj.toString()','println(obj) يستدعي obj.toString()']
]},
{id:'b6',t:'Polymorphism, Binding, Casting and instanceof',ar:'الـ Polymorphism والـ Binding والـ Casting و instanceof',ch:'poly',q:[
['o',J`
class A {
    void show() { System.out.print("A"); }
}
class B extends A {
    void show() { System.out.print("B"); }
}
public class Main {
    public static void main(String[] args) {
        A x = new B();
        B y = new B();
        A z = new A();
        x.show(); y.show(); z.show();
    }
}`,'What is the output?',['ABA','BBA','BBB','AAA'],1,'The OBJECT decides the overridden method|x → B object → B|y → B|z → A object → A','الأوبجكت هو اللي يحدّد|x أوبجكت B ← B|y ← B|z أوبجكت A ← A'],
['o',J`
class A {
    static void who() { System.out.print("A "); }
    void me() { System.out.print("a "); }
}
class B extends A {
    static void who() { System.out.print("B "); }
    void me() { System.out.print("b "); }
}
public class Main {
    public static void main(String[] args) {
        A obj = new B();
        obj.who();
        obj.me();
    }
}`,'What is the output?',['B b','A b','A a','B a'],1,'static methods are hidden, not overridden → chosen by the REFERENCE type A → "A"|me() is an instance method → chosen by the OBJECT B → "b"','الـ static تعتمد على نوع المتغيّر A ← "A"|me() تعتمد على الأوبجكت B ← "b"'],
['o',J`
class P { String tag = "P"; String getTag() { return tag; } }
class Q extends P { String tag = "Q"; String getTag() { return tag; } }
public class Main {
    public static void main(String[] args) {
        P p = new Q();
        System.out.println(p.tag + p.getTag() + ((Q) p).tag);
    }
}`,'What is the output?',['PPQ','PQQ','QQQ','PQP'],1,'Fields use the reference type → p.tag = "P"|getTag() is overridden → Q’s version → "Q"|((Q) p).tag uses type Q → "Q"','الـ fields حسب نوع المتغيّر ← "P"|getTag() معدّلة ← "Q"|((Q) p).tag نوعه Q ← "Q"'],
['e',J`
class Animal { }
class Dog extends Animal { void bark() { System.out.println("Woof"); } }
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal();
        Dog d = (Dog) a;
        d.bark();
    }
}`,'What happens?',['It prints Woof','Compilation error in line 6','Runtime error: ClassCastException in line 6, because an Animal object is not a Dog','Runtime error: NullPointerException'],2,'The cast compiles because Dog extends Animal|at runtime the object is a plain Animal → ClassCastException','الـ cast يمر لأن Dog ابن Animal|وقت التشغيل الأوبجكت Animal عادي ← ClassCastException'],
['e',J`
class Cat { }
class Car { }
public class Main {
    public static void main(String[] args) {
        Cat c = new Cat();
        Car x = (Car) c;
    }
}`,'Find the error.',['Line 5: new Cat() is invalid','Line 6: incompatible types; Cat cannot be converted to Car (they are not related)','Runtime error: ClassCastException','No error'],1,'Casting between unrelated classes is caught by the COMPILER|ClassCastException happens only between related types','الـ cast بين كلاسات ما بينها علاقة يطلع compile error|الـ ClassCastException بس بين أنواع مترابطة'],
['o',J`
class Animal { }
class Dog extends Animal { }
class Puppy extends Dog { }
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println((a instanceof Animal) + " " + (a instanceof Dog) + " " + (a instanceof Puppy));
    }
}`,'What is the output?',['true true true','true true false','true false false','false true false'],1,'The object is a Dog|a Dog is an Animal → true|a Dog is a Dog → true|a Dog is not a Puppy → false','الأوبجكت Dog|Dog هو Animal ← true|Dog هو Dog ← true|Dog مو Puppy ← false'],
['o',J`
abstract class Shape {
    abstract double area();
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
class Sq extends Rect {
    Sq(double s) { super(s, s); }
}
public class Main {
    public static void main(String[] args) {
        Shape[] s = { new Rect(2, 3), new Sq(4) };
        double sum = 0;
        for (Shape x : s) sum += x.area();
        System.out.println(sum);
    }
}`,'What is the output?',['22.0','10.0','6.0','Compilation error: Sq does not implement area()'],0,'Rect(2, 3) → 6|Sq(4) → Rect(4, 4) → inherits area() → 16|6 + 16 = 22.0','Rect(2, 3) ← 6|Sq(4) ← Rect(4, 4) ويورث area() ← 16|6 + 16 = 22.0'],
['e',J`
class Shape { }
class Circle extends Shape { double r = 1; }
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();
        System.out.println(s.r);
    }
}`,'Find the error.',['Line 5: a Circle cannot be stored in a Shape','Line 6: cannot find symbol r; the reference type Shape has no field r','Line 2: r must be private','No error; it prints 1.0'],1,'The compiler checks members using the REFERENCE type (Shape)|fix: ((Circle) s).r','الـ compiler يشيك حسب نوع المتغيّر (Shape)|الحل ((Circle) s).r'],
['o',J`
class Student {
    String name; int id;
    Student(String n, int i) { name = n; id = i; }
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Student)) return false;
        Student s = (Student) o;
        return id == s.id;
    }
}
public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ali", 101);
        Student b = new Student("Ahmed", 101);
        System.out.println((a == b) + " " + a.equals(b) + " " + a.equals("Ali"));
    }
}`,'What is the output?',['false true false','true true false','false false false','false true true'],0,'a == b: two objects → false|equals compares only id: 101 = 101 → true|"Ali" is not a Student → false','a == b: أوبجكتين ← false|equals يقارن id بس ← true|"Ali" مو Student ← false'],
['o',J`
class Pen {
    String color;
    Pen(String c) { color = c; }
    public boolean equals(Pen p) { return color.equals(p.color); }
}
public class Main {
    public static void main(String[] args) {
        Object a = new Pen("blue");
        Object b = new Pen("blue");
        System.out.println(a.equals(b));
    }
}`,'What is the output?',['true','false','Compilation error','Runtime error'],1,'equals(Pen p) does NOT override equals(Object); it is an overload|a is declared Object, so a.equals(b) calls Object.equals(Object) → compares references → false','equals(Pen p) مو override لـ equals(Object) بل overload|a نوعه Object فيستدعي Object.equals ← يقارن العناوين ← false'],
['c','','Which methods are bound statically (at compile time)?',['Overridden public methods','static, private and final methods','All interface methods','Methods of abstract classes'],1,'They cannot be overridden, so the compiler already knows which one to call','ما تنعدّل، فالـ compiler يعرف أي وحدة تشتغل'],
['c','','Upcasting means:',['Casting a parent reference to a child type','Treating a child object as its parent type (automatic)','Converting int to double','Casting between unrelated classes'],1,'Dog → Animal happens automatically and is always safe','Dog ← Animal تلقائي ودايمًا آمن'],
['o',J`
class Animal { String sound() { return "..."; } }
class Dog extends Animal { String sound() { return "Woof"; } }
class Cat extends Animal { String sound() { return "Meow"; } }
public class Main {
    static void speak(Animal a) {
        if (a instanceof Dog) System.out.print("[dog] ");
        System.out.print(a.sound() + " ");
    }
    public static void main(String[] args) {
        speak(new Cat());
        speak(new Dog());
        speak(new Animal());
    }
}`,'What is the output?',['Meow [dog] Woof ...','[dog] Meow [dog] Woof ...','Meow Woof ...','... ... ...'],0,'Cat: not a Dog → just "Meow"|Dog: prints "[dog] " then "Woof"|Animal: "..."','Cat ← "Meow"|Dog ← "[dog] " ثم "Woof"|Animal ← "..."'],
['c','','Dynamic binding decides which method to run based on:',['The declared type of the variable','The actual type of the object at runtime','The name of the file','The order of the methods in the class'],1,'For overridden methods, the JVM looks at the real object','في الـ overriding الـ JVM يشوف الأوبجكت الحقيقي'],
['o',J`
class Base {
    void greet() { System.out.print("Hi from Base "); }
    void call() { greet(); }
}
class Sub extends Base {
    void greet() { System.out.print("Hi from Sub "); }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Sub();
        b.call();
    }
}`,'What is the output?',['Hi from Base','Hi from Sub','Hi from Base Hi from Sub','Compilation error'],1,'call() is inherited from Base|inside it greet() means this.greet() → this is a Sub → Sub’s greet()','call() موروثة|داخلها greet() يعني this.greet() ← الأوبجكت Sub ← نسخة Sub'],
['o',J`
class A {
    private void secret() { System.out.print("A-secret "); }
    void test() { secret(); }
}
class B extends A {
    void secret() { System.out.print("B-secret "); }
}
public class Main {
    public static void main(String[] args) {
        new B().test();
    }
}`,'What is the output?',['B-secret','A-secret','A-secret B-secret','Compilation error'],1,'A private method is not inherited and cannot be overridden|B.secret() is a new, unrelated method|test() inside A calls A’s private secret() (static binding)','الـ private ما تنورث وما تنعدّل|B.secret() method جديدة|test() داخل A تستدعي secret() حقت A'],
['c','','Which of these is a benefit of polymorphism?',['One piece of code can work with objects of many subclasses','It makes every method static','It removes the need for inheritance','It reduces the number of classes to one'],0,'e.g. a loop over Shape[] calls the right draw() for each object','مثل loop على Shape[] يشغّل draw() المناسبة لكل واحد']
]},
{id:'b7',t:'Abstract Classes, Interfaces, Number and Calendar',ar:'الـ Abstract والـ Interface و Number و Calendar',ch:'abs',q:[
['c','','Which statement about abstract classes is TRUE?',['They cannot have constructors','They cannot have concrete (normal) methods','They cannot be instantiated with new','They must have at least one abstract method'],2,'An abstract class can have constructors, fields and concrete methods, and may have zero abstract methods|what it can NEVER do is be instantiated','الـ abstract class فيه constructors و fields و methods عادية وممكن بدون abstract methods|بس ما نقدر نسوي منه new'],
['c','','A class contains one abstract method. What must be true?',['The method must be static','The class must be declared abstract','The class must be final','The class must be an interface'],1,'Any class with an abstract method must be abstract itself','أي كلاس فيه abstract method لازم يكون abstract'],
['e',J`
abstract class Shape {
    abstract double area() { return 0; }
}
public class Main {
    public static void main(String[] args) { System.out.println("x"); }
}`,'Find the error.',['Line 1: abstract classes cannot have methods','Line 2: abstract methods cannot have a body','Line 5: main must be abstract','No error'],1,'An abstract method ends with ; and has no { } body','الـ abstract method تنتهي بـ ; وما لها { }'],
['e',J`
abstract class Machine {
    abstract void start();
    abstract void stop();
}
class Fan extends Machine {
    void start() { System.out.println("spin"); }
}
public class Main {
    public static void main(String[] args) { new Fan().start(); }
}`,'Find the error.',['Line 2: abstract methods must return a value','Line 5: Fan is not abstract and does not override abstract method stop() in Machine','Line 9: new Fan() is not allowed','No error; it prints spin'],1,'A concrete subclass must implement ALL abstract methods|fix: add void stop() { … } or declare Fan abstract','الابن العادي لازم ينفّذ كل الـ abstract methods|الحل نضيف stop() أو نخلّي Fan abstract'],
['o',J`
abstract class Account {
    protected double balance;
    Account(double b) { balance = b; }
    abstract double fee();
    double net() { return balance - fee(); }
}
class Savings extends Account {
    Savings(double b) { super(b); }
    double fee() { return balance * 0.01; }
}
public class Main {
    public static void main(String[] args) {
        Account a = new Savings(2000);
        System.out.println(a.net());
    }
}`,'What is the output?',['2000.0','1980.0','20.0','Compilation error: Account cannot have a constructor'],1,'fee() = 2000 × 0.01 = 20.0|net() = 2000 − 20 = 1980.0','fee() = 2000 × 0.01 = 20.0|net() = 2000 − 20 = 1980.0'],
['c','','Which is NOT allowed in an abstract class?',['A constructor','A static method','A private abstract method','A final concrete method'],2,'An abstract method must be overridden, so it cannot be private (or final or static)','الـ abstract method لازم تنعدّل فما تكون private (ولا final ولا static)'],
['e',J`
abstract final class Tool {
    abstract void use();
}
public class Main {
    public static void main(String[] args) { System.out.println("x"); }
}`,'Find the error.',['Line 1: illegal combination of modifiers: abstract and final','Line 2: use() needs a body','Line 5: main is missing static','No error'],0,'abstract needs subclasses; final forbids subclasses → contradiction','abstract يحتاج أبناء و final يمنعهم ← تعارض'],
['c','','All methods declared in an interface (without a body) are implicitly:',['private static','public abstract','protected final','default'],1,'Interface methods without a body are public abstract','methods الـ interface بدون جسم تكون public abstract'],
['c','','Variables declared in an interface are implicitly:',['private','public static final','protected','instance variables'],1,'They are constants: public static final, and must be initialised','ثوابت public static final ولازم تنعطى قيمة'],
['e',J`
interface Shape {
    double area();
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
        System.out.println(s.area());
    }
}`,'Find the error.',['Line 2: interface methods need a body','Line 6: Shape is abstract; cannot be instantiated','Line 7: area() is private','No error'],1,'An interface cannot be instantiated; only a class that implements it','ما نقدر نسوي new لـ interface، بس للكلاس اللي يطبّقه'],
['o',J`
interface Payable { double pay(); }
class Worker implements Payable {
    int hours;
    Worker(int h) { hours = h; }
    public double pay() { return hours * 50; }
}
class Freelancer implements Payable {
    public double pay() { return 1200; }
}
public class Main {
    public static void main(String[] args) {
        Payable[] list = { new Worker(10), new Freelancer(), new Worker(4) };
        double total = 0;
        for (Payable p : list) total += p.pay();
        System.out.println(total);
    }
}`,'What is the output?',['1900.0','1700.0','2400.0','Compilation error: an interface cannot be an array type'],0,'An interface type can be used as a variable and array type|10 × 50 = 500, then 1200, then 4 × 50 = 200|500 + 1200 + 200 = 1900.0','نقدر نستخدم الـ interface كنوع متغيّر ومصفوفة|10 × 50 = 500 و 1200 و 4 × 50 = 200|المجموع 1900.0'],
['o',J`
interface I1 { default void display() { System.out.print("I1 "); } }
interface I2 { default void display() { System.out.print("I2 "); } }
class C implements I1, I2 {
    public void display() {
        I2.super.display();
        System.out.print("C");
    }
}
public class Main {
    public static void main(String[] args) { new C().display(); }
}`,'What is the output?',['I1 C','I2 C','I1 I2 C','Compilation error'],1,'Two default methods with the same signature force C to override display()|I2.super.display() calls I2’s version → "I2 " then "C"','وجود default methods بنفس الاسم يجبر C يعدّل display()|I2.super.display() ← "I2 " ثم "C"'],
['e',J`
interface A { default void hi() { System.out.println("A"); } }
interface B { default void hi() { System.out.println("B"); } }
class C implements A, B { }
public class Main {
    public static void main(String[] args) { new C().hi(); }
}`,'Find the error.',['Line 1: interfaces cannot have default methods','Line 3: class C inherits unrelated defaults for hi() from A and B; it must override hi()','Line 5: hi() is private','No error; it prints A'],1,'Java cannot choose between two defaults|C must override hi() (and may call A.super.hi())','الـ Java ما تقدر تختار بين الاثنين|لازم C يعدّل hi()'],
['o',J`
interface A { void a(); }
interface B extends A { void b(); }
class Impl implements B {
    public void a() { System.out.print("A"); }
    public void b() { System.out.print("B"); }
}
public class Main {
    public static void main(String[] args) {
        A x = new Impl();
        x.a();
        ((B) x).b();
    }
}`,'What is the output?',['AB','A','BA','Compilation error: an interface cannot extend an interface'],0,'An interface can extend another interface|Impl must implement both a() and b()|x.a() → A, then the cast to B → b() → B','الـ interface يقدر يسوي extends لـ interface|Impl لازم ينفّذ a() و b()|← A ثم B'],
['e',J`
interface Drawable { void draw(); }
class Pic implements Drawable {
    void draw() { System.out.println("pic"); }
}
public class Main {
    public static void main(String[] args) { new Pic().draw(); }
}`,'Find the error.',['Line 1: draw() needs public','Line 3: draw() in Pic must be public; attempting to assign weaker access privileges','Line 2: implements must be extends','No error; it prints pic'],1,'The interface method is public; the implementation cannot have weaker (default) access','الـ method في الـ interface نوعها public، فما ينفع التنفيذ يكون default'],
['c','','How many classes can a Java class extend, and how many interfaces can it implement?',['One class, one interface','Many classes, one interface','One class, many interfaces','Many classes, many interfaces'],2,'Single inheritance for classes, multiple for interfaces','كلاس واحد، وأكثر من interface'],
['c','','Which is the correct declaration?',['class A implements I extends B','class A extends B implements I, J','class A extends B, C','class A implements B extends I'],1,'extends comes first (one class), then implements (any number of interfaces)','extends أول (كلاس واحد) ثم implements (أي عدد)'],
['c','','Choose the best description: an abstract class models ___, an interface models ___.',['“can-do”, “is-a”','“is-a”, “can-do”','“has-a”, “is-a”','“uses-a”, “has-a”'],1,'Dog is-a Animal (abstract class)|Bird can-do Flyable (interface)','Dog is-a Animal|Bird can-do Flyable'],
['c','','Which statement about interfaces is FALSE?',['An interface can contain constants','An interface can have default methods','An interface can have a constructor','A class can implement several interfaces'],2,'Interfaces have no constructors (they are never instantiated)','الـ interface ما فيه constructor'],
['o',J`
import java.util.*;
public class Main {
    public static void main(String[] args) {
        Calendar c = new GregorianCalendar();
        c.set(2025, Calendar.DECEMBER, 25);
        System.out.println(c.get(Calendar.YEAR) + " " + c.get(Calendar.MONTH) + " " + c.get(Calendar.DAY_OF_MONTH));
    }
}`,'What is the output?',['2025 12 25','2025 11 25','2025 DECEMBER 25','Compilation error: Calendar is abstract'],1,'A Calendar variable holds a GregorianCalendar object (upcasting) → fine|months are 0-based: DECEMBER = 11','متغيّر Calendar يمسك GregorianCalendar ← عادي|الأشهر تبدأ من 0: ديسمبر = 11'],
['c','','Which of these is a subclass of the abstract class Number?',['String','Character','BigDecimal','Boolean'],2,'Integer, Double, Long, BigInteger, BigDecimal … extend Number|Character and Boolean do not','Integer و Double و BigDecimal … أبناء Number|و Character و Boolean لا'],
['o',J`
public class Main {
    public static void main(String[] args) {
        Number[] nums = { 7, 2.5, 10L };
        double sum = 0;
        for (Number n : nums) sum += n.doubleValue();
        System.out.println(sum + " " + nums[1].intValue());
    }
}`,'What is the output?',['19.5 2','19.5 3','19 2','Compilation error'],0,'7 → Integer, 2.5 → Double, 10L → Long (autoboxing, all are Numbers)|7 + 2.5 + 10 = 19.5|2.5.intValue() cuts the fraction → 2','كلها تتحوّل لـ Number|7 + 2.5 + 10 = 19.5|intValue() لـ 2.5 يقص الكسر ← 2'],
['o',J`
abstract class Vehicle {
    protected int speed;
    abstract void accelerate();
    void show() { System.out.print(getClass().getSimpleName() + ":" + speed + " "); }
}
interface Smart { void autoPark(); }
class SmartCar extends Vehicle implements Smart {
    void accelerate() { speed += 30; }
    public void autoPark() { speed = 0; }
}
public class Main {
    public static void main(String[] args) {
        SmartCar s = new SmartCar();
        s.accelerate(); s.accelerate(); s.show();
        Smart m = s;
        m.autoPark(); s.show();
    }
}`,'What is the output?',['SmartCar:60 SmartCar:0','Vehicle:60 Vehicle:0','SmartCar:30 SmartCar:0','Compilation error'],0,'Two accelerations → 60|m refers to the SAME object; autoPark() sets speed = 0|getClass() gives the real class name SmartCar','مرتين ← 60|m نفس الأوبجكت و autoPark() يخلّي السرعة 0|getClass() يعطي اسم الكلاس الحقيقي SmartCar']
]},
{id:'b8',t:'UML Diagrams',ar:'رسومات الـ UML',ch:'uml',q:[
['c','','What does UML stand for?',['Unified Modeling Language','Universal Markup Language','Unique Method Logic','User Modeling Layer'],0,'Unified (standard) + Modeling (high-level description) + Language','Unified + Modeling + Language'],
['c','','Which organisation manages the UML standard?',['IEEE','OMG (Object Management Group)','ISO Java Group','Oracle'],1,'UML is standardised by the Object Management Group','الـ OMG'],
['c','','UML is best described as:',['A programming language','A software development methodology','A graphical language for specifying, visualizing, constructing and documenting software','A database system'],2,'UML is a language to express ideas, not a methodology','لغة نعبّر فيها مو منهجية'],
['c','','Which diagram is used to capture user requirements?',['Class diagram','Use case diagram','State diagram','Sequence diagram'],1,'Use cases model the interaction between actors and the system','الـ use case يوضّح تفاعل الـ actors مع النظام'],
['c','','In a use case diagram, the relationship drawn as a dashed arrow labelled «include» means:',['Optional behaviour','A chunk of behaviour shared by several use cases and always performed','Inheritance between actors','A class association'],1,'«include» = common sub-task reused instead of copied','«include» = جزء مشترك نعيد استخدامه'],
['c','','Pay Bill is a parent use case and Bill Insurance is a special version of it. This relationship is:',['«include»','«extend»','Generalization','Aggregation'],2,'A special use case of a general one → generalization (hollow triangle towards the parent)','نسخة خاصة من عام ← generalization'],
['c','','Which symbol denotes private visibility in a UML class diagram?',['+','#','−','~'],2,'+ public, # protected, − private','+ public و # protected و − private'],
['c','','A UML class box has three compartments. From top to bottom they are:',['Attributes, Name, Operations','Name, Attributes, Operations','Name, Operations, Attributes','Operations, Attributes, Name'],1,'Name → Attributes → Operations','الاسم ← الـ attributes ← الـ operations'],
['c','','An association end is marked 0..1. This means:',['Exactly one','Zero or one','One or more','Zero or more'],1,'0..1 = optional, at most one','0..1 = اختياري وبحد أقصى واحد'],
['c','','“Every part belongs to only one whole, and if the whole is deleted the parts are deleted too.” This is:',['Aggregation','Composition','Association','Generalization'],1,'Strong ownership and shared lifetime → composition (filled diamond)','ملكية قوية ← composition'],
['c','','A hollow diamond on the Bag end of a Bag — Apples line means:',['Composition','Aggregation','Inheritance','Dependency'],1,'Hollow diamond = aggregation (apples exist without the bag)','المعيّن الفاضي = aggregation'],
['c','','In a class diagram: Student 1..* —— enrolls —— 4 Course. How is it best implemented?',['class Student { Course[] enrolls = new Course[4]; }','class Student extends Course { }','class Course { int Student; }','interface Student implements Course'],0,'The Student end holds a reference array sized by the multiplicity 4','الـ Student يمسك مصفوفة 4 كورسات'],
['c','','Which diagram focuses on the time order of messages between objects?',['Collaboration diagram','Sequence diagram','Class diagram','State diagram'],1,'Sequence: vertical order = time order','الـ sequence: الترتيب العمودي = الوقت'],
['c','','In a sequence diagram, *[for each] remove() represents:',['A condition','An iteration','A deletion','A self-call'],1,'* = iteration; [condition] alone = condition','* = تكرار'],
['c','','Which diagram shows the states of one object and the events that move it between them?',['State diagram','Sequence diagram','Use case diagram','Class diagram'],0,'e.g. Invoice: Unpaid → (paying) → Paid','مثل الفاتورة: Unpaid ← Paid'],
['c','','A collaboration diagram is equivalent to which diagram?',['Class diagram','State diagram','Sequence diagram','Use case diagram'],2,'Same messages; focus on objects and links instead of time','نفس الرسائل بس التركيز على الأوبجكتات'],
['c','','In a CRC card, “R” stands for:',['Relationship','Responsibility','Return','Reference'],1,'Class – Responsibility – Collaborator','Class – Responsibility – Collaborator'],
['f',J`
// UML:
//   Shape (abstract)
//   # color : String
//   + area() : double   {abstract}
____ class Shape {
    ____ String color;
    public abstract double area();
}`,'Fill the two blanks to match the UML.',['public / private','abstract / protected','final / public','static / protected'],1,'{abstract} → abstract class|# → protected','{abstract} ← abstract|# ← protected']
]},
{id:'b9',t:'Doctor-Style Mixed Questions (Exam Simulation)',ar:'أسئلة منوّعة بأسلوب الدكتور (محاكاة الاختبار)',ch:'',q:[
['o',J`
class A {
    int x = 10;
    void display() { System.out.print("A" + x + " "); }
}
class B extends A {
    int x = 20;
    void display() { System.out.print("B" + x + " "); }
}
public class Main {
    public static void main(String[] args) {
        A a = new B();
        a.display();
        System.out.print(a.x);
    }
}`,'What is the output?',['A10 10','B20 20','B20 10','A10 20'],2,'display() is overridden → the object B runs it → uses B’s x = 20 → "B20"|a.x is a field → reference type A → 10','display() معدّلة ← تشتغل نسخة B بـ x = 20|a.x field ← حسب نوع المتغيّر A ← 10'],
['o',J`
class Parent {
    Parent() { System.out.print("P "); print(); }
    void print() { System.out.print("parent "); }
}
class Child extends Parent {
    int v = 5;
    Child() { System.out.print("C "); }
    void print() { System.out.print("child" + v + " "); }
}
public class Main {
    public static void main(String[] args) { new Child(); }
}`,'What is the output?',['P parent C','P child5 C','P child0 C','C P child5'],2,'Parent() runs first and calls print() → dynamic binding → Child’s print()|Child’s field v is not initialised yet (parent constructor runs before the child’s field initialisers) → v = 0|then "C "','Parent() يشتغل أول ويستدعي print() ← نسخة Child|الـ field v لسه ما انعطى قيمته (constructor الأب قبل fields الابن) ← 0|ثم "C "'],
['o',J`
public class Main {
    static int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }
    public static void main(String[] args) {
        System.out.println(f(5) + " " + f(0));
    }
}`,'What is the output?',['120 1','120 0','24 1','Stack overflow'],0,'f(5) = 5 × 4 × 3 × 2 × 1 = 120|f(0): 0 <= 1 → 1','f(5) = 120|f(0) ← 1'],
['e',J`
class Shape {
    abstract void draw();
}
class Circle extends Shape {
    void draw() { System.out.println("circle"); }
}
public class Main {
    public static void main(String[] args) { new Circle().draw(); }
}`,'Find the error.',['Line 1: Shape must be declared abstract because it contains an abstract method','Line 4: Circle must be abstract','Line 5: draw() must be static','No error; it prints circle'],0,'An abstract method is only allowed inside an abstract class (or interface)','الـ abstract method بس داخل abstract class أو interface'],
['o',J`
class Counter {
    private static int total = 0;
    private int mine = 0;
    Counter() { total += 2; mine += 1; }
    static int getTotal() { return total; }
    int getMine() { return mine; }
}
public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        Counter c = new Counter();
        System.out.println(Counter.getTotal() + " " + c.getMine());
    }
}`,'What is the output?',['6 1','6 3','2 1','6 6'],0,'total is static: +2 three times → 6|mine belongs to each object → c.mine = 1','total static: +2 ثلاث مرات ← 6|mine لكل أوبجكت ← 1'],
['e',J`
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        int n = s.length;
        System.out.println(n);
    }
}`,'Find the error.',['Line 3: strings need new','Line 4: length() is a method for String; write s.length()','Line 5: n is not initialised','No error; it prints 5'],1,'Arrays use .length (a field); Strings use .length() (a method)','المصفوفة .length بدون أقواس، والـ String .length() بأقواس'],
['e',J`
public class Main {
    public static void main(String[] args) {
        int[] a = new int[3];
        System.out.println(a.length());
    }
}`,'Find the error.',['Line 3: size cannot be 3','Line 4: length is a field for arrays; write a.length','Line 4: println cannot print int','No error; it prints 3'],1,'For arrays, length has no parentheses','في المصفوفات length بدون أقواس'],
['o',J`
import java.util.ArrayList;
class Student {
    String name; double gpa;
    Student(String n, double g) { name = n; gpa = g; }
}
public class Main {
    public static void main(String[] args) {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Ali", 3.2));
        list.add(new Student("Sara", 3.9));
        list.add(new Student("Omar", 3.5));
        Student best = list.get(0);
        for (Student s : list) if (s.gpa > best.gpa) best = s;
        System.out.println(best.name + " " + list.size());
    }
}`,'What is the output?',['Ali 3','Sara 3','Omar 3','Sara 2'],1,'Start with Ali (3.2)|Sara 3.9 > 3.2 → best = Sara|Omar 3.5 > 3.9? no|3 students in the list','نبدأ بـ Ali|Sara 3.9 أكبر ← best = Sara|Omar 3.5 مو أكبر من 3.9|عددهم 3'],
['e',J`
class Animal {
    void sound() { System.out.println("..."); }
}
class Dog extends Animal {
    @Override
    void sound(String s) { System.out.println(s); }
}
public class Main {
    public static void main(String[] args) { new Dog().sound(); }
}`,'Find the error.',['Line 2: sound() must be abstract','Line 5–6: method does not override or implement a method from a supertype; sound(String) has different parameters','Line 9: sound() does not exist','No error; it prints ...'],1,'Different parameters = overloading, not overriding|@Override then causes a compile error','parameters مختلفة = overloading مو overriding|فالـ @Override يطلع خطأ'],
['o',J`
public class Main {
    public static void main(String[] args) {
        int x = 0;
        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) continue;
            if (i == 8) break;
            x += i;
        }
        System.out.println(x);
    }
}`,'What is the output?',['19','28','22','16'],0,'Skip 3 and 6 (continue), stop at 8 (break)|added: 1 + 2 + 4 + 5 + 7 = 19','نتخطّى 3 و 6 ونوقف عند 8|1 + 2 + 4 + 5 + 7 = 19'],
['o',J`
class Outer {
    int val = 1;
    Outer change() { val *= 3; return this; }
}
public class Main {
    public static void main(String[] args) {
        Outer o = new Outer();
        o.change().change().change();
        System.out.println(o.val);
    }
}`,'What is the output?',['3','9','27','1'],2,'change() returns this (the same object), so the calls chain|1 × 3 × 3 × 3 = 27','change() ترجّع this فنقدر نسلسل|1 × 3 × 3 × 3 = 27'],
['e',J`
class Fuel {
    private int level;
    public void setLevel(int level) {
        if (level >= 0 || level <= 100) this.level = level;
    }
    public int getLevel() { return level; }
}
public class Main {
    public static void main(String[] args) {
        Fuel f = new Fuel();
        f.setLevel(250);
        System.out.println(f.getLevel());
    }
}`,'It compiles, but prints 250 instead of rejecting it. What is the logical error?',['Line 2: level should be public','Line 4: || must be && so that the value is between 0 and 100','Line 11: setLevel cannot take 250','Line 6: getLevel must be static'],1,'With ||, any number is ≥ 0 OR ≤ 100 → always true|with && both must be true → 250 is rejected','مع || أي رقم يكون ≥ 0 أو ≤ 100 ← دايمًا صح|مع && لازم الاثنين ← 250 ينرفض'],
['o',J`
interface Greet { String hi(); }
class En implements Greet { public String hi() { return "Hello"; } }
class Ar implements Greet { public String hi() { return "Marhaba"; } }
public class Main {
    static Greet make(boolean arabic) { return arabic ? new Ar() : new En(); }
    public static void main(String[] args) {
        System.out.println(make(true).hi() + " " + make(false).hi());
    }
}`,'What is the output?',['Hello Marhaba','Marhaba Hello','Marhaba Marhaba','Compilation error'],1,'make(true) returns an Ar object → "Marhaba"|make(false) returns an En object → "Hello"','make(true) ← Ar ← "Marhaba"|make(false) ← En ← "Hello"'],
['c','','Which keyword prevents a method from being overridden?',['static','final','abstract','private static final only'],1,'final method = cannot be overridden','الـ final method ما تنعدّل'],
['e',J`
import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("a");
        list.add(5);
        System.out.println(list);
    }
}`,'Find the error.',['Line 1: wrong package','Line 6: incompatible types: int cannot be converted to String','Line 7: cannot print a list','No error; it prints [a, 5]'],1,'ArrayList<String> accepts only Strings (generics are checked at compile time)','ArrayList<String> ياخذ نصوص بس'],
['o',J`
class Base {
    static String type() { return "Base"; }
    String name() { return "base"; }
}
class Der extends Base {
    static String type() { return "Der"; }
    String name() { return "der"; }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Der();
        Der d = new Der();
        System.out.println(b.type() + d.type() + b.name() + d.name());
    }
}`,'What is the output?',['DerDerderder','BaseDerderder','BaseDerbaseder','BaseBasederder'],1,'static → reference type: b is Base → "Base", d is Der → "Der"|instance → object type: both are Der objects → "der", "der"','الـ static حسب نوع المتغيّر: "Base" و "Der"|العادية حسب الأوبجكت: "der" و "der"'],
['c','','Which statement about a subclass and a private method of its superclass is TRUE?',['The subclass can override it','The subclass can call it with super','The subclass cannot see it; a method with the same name in the subclass is a new method','It becomes protected automatically'],2,'private is not inherited, so there is nothing to override','الـ private ما ينورث فما فيه شي ينعدّل'],
['o',J`
public class Main {
    public static void main(String[] args) {
        char c = 'A';
        c += 2;
        int n = c + 1;
        System.out.println(c + " " + n);
    }
}`,'What is the output?',['C 68','67 68','C D','A 66'],0,'\'A\' = 65; c += 2 → 67 = \'C\' (c stays a char)|n = 67 + 1 = 68 (int)','A = 65 و c += 2 ← 67 = C|n = 68'],
['e',J`
abstract class Base {
    abstract void run();
}
class Impl extends Base {
    void run() { System.out.println("run"); }
}
public class Main {
    public static void main(String[] args) {
        Base[] arr = new Base[2];
        arr[0] = new Impl();
        arr[1].run();
    }
}`,'What happens?',['Compilation error: cannot create an array of an abstract type','It prints run twice','Runtime error: NullPointerException, because arr[1] is null','It prints run'],2,'An array of an abstract type is allowed (it holds references)|arr[1] was never assigned → null → NullPointerException','مصفوفة من نوع abstract مسموحة|arr[1] ما انعطى أوبجكت ← null ← NullPointerException'],
['o',J`
class Item {
    private final String name;
    Item(String name) { this.name = name; }
    Item rename(String n) { return new Item(n); }
    String getName() { return name; }
}
public class Main {
    public static void main(String[] args) {
        Item a = new Item("pen");
        Item b = a.rename("cup");
        System.out.println(a.getName() + " " + b.getName() + " " + (a == b));
    }
}`,'What is the output?',['cup cup true','pen cup false','pen pen false','Compilation error'],1,'An immutable class returns a NEW object instead of changing itself|a stays "pen", b is "cup", different objects','الكلاس الـ immutable يرجّع أوبجكت جديد|a يبقى pen و b صار cup وهم مختلفين'],
['c','','Which statement is TRUE about method overloading?',['The methods must be in different classes','The methods have the same name and different parameter lists','The return type must differ','It is resolved at runtime'],1,'Same name, different parameters (number, type or order), resolved at compile time','نفس الاسم و parameters مختلفة، ويتحدّد وقت الـ compile'],
['o',J`
class Vehicle {
    private int fuel;
    public void setFuel(int f) { if (f >= 0 && f <= 100) fuel = f; }
    public int getFuel() { return fuel; }
}
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Vehicle();
        v.setFuel(80);
        v.setFuel(v.getFuel() + 30);
        v.setFuel(v.getFuel() - 30);
        System.out.println(v.getFuel());
    }
}`,'What is the output?',['80','110','50','0'],2,'setFuel(80) → 80|80 + 30 = 110 is rejected → stays 80|80 − 30 = 50 is accepted → 50','80 ← صحيح|110 ينرفض ← يبقى 80|50 ينقبل ← 50'],
['e',J`
class Teacher {
    private String name;
    public void setName(String name) { this.name = name; }
}
public class Main {
    public static void main(String[] args) {
        Teacher t = new Teacher();
        t.setName("Dr. Saad");
        System.out.println(t.name);
    }
}`,'Find the error.',['Line 3: setName must return String','Line 9: name has private access in Teacher; add a getter getName()','Line 7: Teacher needs a constructor','No error; it prints Dr. Saad'],1,'private fields can be read only inside Teacher|add public String getName() { return name; }','الـ private ينقرأ داخل Teacher بس|نضيف getName()']
]}
];

window.C6L=CH;window.C6QB=QB;
const ROOT=document.getElementById('A-c6'),P='#cs2106',PP=P+'-',QBH='#cs2106qb',act=()=>location.hash===P||location.hash.startsWith(PP)||location.hash===QBH,Save=mkSave();
const R6='#A-c6';
const CSS=`${R6} .le{direction:ltr;text-align:left;unicode-bidi:isolate}${R6} span.le,${R6} span.la{unicode-bidi:isolate}${R6}.lang-ar .le{display:none}${R6}.lang-en .la{display:none}${R6} .tx{display:block}${R6} .tx>div{line-height:1.75}${R6} .def p{margin:4px 0}${R6} .def .en{direction:ltr;text-align:left}${R6}.lang-en .def .la{display:none}
${R6} .code{background:#1e1e2e;border-radius:14px;overflow:hidden;direction:ltr;text-align:left;box-shadow:0 2px 0 #0002}${R6} .chd{display:flex;gap:6px;align-items:center;background:#2a2a3c;color:#cdd6f4;padding:6px 12px;font:700 12px ui-monospace,Menlo,Consolas,monospace}${R6} .chd span{flex:1}${R6} .chd i{width:10px;height:10px;border-radius:50%;background:#f38ba8}${R6} .chd i+i{background:#f9e2af}${R6} .chd i+i+i{background:#a6e3a1}
${R6} .code ol{margin:0;padding:10px 12px 10px 0;list-style:none;counter-reset:ln;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;color:#cdd6f4}${R6} .code li{counter-increment:ln;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;padding-left:calc(48px + var(--i,0)*1ch);text-indent:calc(var(--i,0)*-1ch);position:relative;box-sizing:border-box;padding-bottom:1px}${R6} .code li+li{border-top:1px solid #ffffff08}${R6} .code li::before{text-indent:0}@media(max-width:600px){${R6} .code ol{font-size:12.5px;line-height:1.55}${R6} .code li{padding-left:calc(36px + var(--i,0)*1ch)}${R6} .code li::before{width:22px}}${R6} .code li::before{content:counter(ln);position:absolute;left:0;width:32px;text-align:right;color:#6c7086}
${R6} .ck{color:#cba6f7;font-weight:700}${R6} .cs{color:#a6e3a1}${R6} .cc{color:#7f849c;font-style:italic}${R6} .cn{color:#fab387}${R6} .ct{color:#89dceb}${R6} .ca{color:#f9e2af}
${R6} .out{background:#11111b;color:#a6e3a1;border-radius:12px;padding:8px 12px;direction:ltr;text-align:left}${R6} .out b{color:#fff;font-size:12px;letter-spacing:.5px}${R6} .out pre{margin:4px 0 0;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
${R6} code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.92em;background:#0000000d;border-radius:6px;padding:1px 5px;direction:ltr;unicode-bidi:isolate}
${R6} .sl ul{margin:0;padding-inline-start:22px;display:grid;gap:4px}${R6} .sl p{margin:0}${R6} td,${R6} th{text-align:start;vertical-align:top}${R6}.lang-ar td,${R6}.lang-ar th{unicode-bidi:plaintext}
${R6} .one{background:#fffc;border-radius:16px;padding:10px 14px;margin:0}${R6} .ar{margin:0;font-weight:700;color:var(--fg)}
${R6} .fig{margin:0;background:#fff;border-radius:16px;padding:10px;border:2px solid var(--bg);overflow-x:auto}${R6} .fig svg{width:100%;height:auto;display:block;margin:0 auto;color:var(--fg);direction:ltr}${R6} .fig figcaption{font-size:14px;color:#444;margin-top:6px;text-align:center;direction:ltr}
${R6} svg text{font-size:13px;fill:#1d1d1f;dominant-baseline:central;text-anchor:middle;font-weight:700}${R6} svg text.s{font-size:11.5px;fill:#444;font-weight:600}${R6} svg text.k{font-size:14px;fill:var(--fg);font-weight:800}${R6} svg text.l{text-anchor:start;font:600 12.5px ui-monospace,Menlo,Consolas,monospace;fill:#1d1d1f}${R6} svg .r{fill:#fff;stroke:var(--bar);stroke-width:2}${R6} svg .r2{fill:var(--bg);stroke:var(--bar);stroke-width:2}${R6} svg .r3{fill:color-mix(in srgb,var(--bar) 25%,#fff);stroke:var(--fg);stroke-width:2}${R6} svg .ln{stroke:#555;stroke-width:2;fill:none}${R6} svg .ln.d{stroke-dasharray:6 4}
${R6} .ex{display:grid;gap:10px}${R6} .ex .sol{display:grid;gap:6px;padding:4px 2px}${R6} .fin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#e3f7ea;border:2.5px solid #2f9e5b;border-radius:14px;padding:10px 14px}${R6} .fin>b{background:#2f9e5b;color:#fff;border-radius:10px;padding:2px 10px;font-size:14px}${R6} .fin>span{font-weight:800;font-size:16.5px;direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Menlo,Consolas,monospace}${R6} .fixn{background:#fff1e6;border-color:#e8853a}
${R6} .deck{display:grid;gap:10px}${R6} .sl{display:none;gap:12px;grid-template-columns:minmax(0,1fr);align-items:stretch}${R6} .sl.on,${R6} .deck.all .sl{display:grid}${R6} .deck.all .sl{border-top:2px dashed var(--bg);padding-top:12px}${R6} .sl>h3{margin:0;color:var(--fg);font-size:19px;direction:ltr;text-align:left}
${R6} .sbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;background:var(--bg);border-radius:14px;padding:6px 8px}${R6} .dots{display:flex;gap:5px;flex-wrap:wrap}${R6} .dots button{width:12px;height:12px;border-radius:50%;border:2px solid var(--fg);background:#fff;padding:0;cursor:pointer}${R6} .dots button.on{background:var(--fg)}${R6} .sn{font-weight:800;color:var(--fg);font-size:14px}${R6} .lsn{background:var(--bg);color:var(--fg);justify-self:start;width:max-content}
${R6} .sec{display:grid;gap:12px}${R6} .sec>*,${R6} .deck>*,${R6} .sl>*,${R6} .ex>*,${R6} .sol>*,${R6} .q>*{min-width:0}${R6} .sec h2,${R6} .quiz h2,${R6} .quiz h3{direction:ltr;text-align:left;margin:0}
${R6} .q{display:grid;gap:10px}${R6} .qh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;direction:ltr}${R6} .kd{font-size:12px;font-weight:800;border-radius:999px;padding:2px 10px;background:var(--bg);color:var(--fg)}${R6} .kd.e{background:#fde2e2;color:#9b1c1c}${R6} .kd.o{background:#dff3ff;color:#0b5f8a}${R6} .qq{direction:ltr;text-align:left;font-weight:700;margin:0;font-size:16.5px}
${R6} .os{direction:ltr}${R6} .opt{text-align:left}${R6} .opt span{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14.5px;white-space:pre-wrap;overflow-wrap:anywhere}${R6} .why{display:grid;gap:8px}${R6} .why.how{background:#fff4d6}${R6} .why ol{margin:0;padding-inline-start:22px;display:grid;gap:3px}${R6}.lang-en .why ol{direction:ltr;text-align:left}
${R6} .lng{display:flex;gap:6px;align-items:center;justify-content:flex-end;flex-wrap:wrap}${R6} .lng button{border:2px solid #1f2937;background:#fff;border-radius:999px;padding:5px 14px;font-weight:800;cursor:pointer}${R6} .lng button[aria-pressed=true]{background:#1f2937;color:#fff}
${R6} .toc a{direction:ltr}${R6} .li strong{direction:ltr;unicode-bidi:isolate}`;
const ARB=/[\u0600-\u06FF]/,LAT=/[A-Za-z0-9]/;
function BD(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const t=n.nodeValue;if(!LAT.test(t)||!ARB.test(t))return 2;for(let p=n.parentElement;p&&p!==root;p=p.parentElement)if(/^(SVG|PRE|BDI|CODE|TEXT|SCRIPT|STYLE)$/i.test(p.tagName)||/\b(qq|le|code|os|out)\b/.test(p.className&&p.className.baseVal==null?p.className:''))return 2;return 1}}),ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const t=n.nodeValue,f=document.createDocumentFragment();let last=0;t.replace(/[^\u0600-\u06FF\u060C\u061B\u061F←]+/g,(m,i)=>{if(!LAT.test(m))return m;let a=0,b=m.length;while(a<b&&/[\s.,:;!؟]/.test(m[a]))a++;while(b>a&&/[\s.,:]/.test(m[b-1]))b--;while(a<b&&m[a]===')')a++;while(b>a&&/[\s(]/.test(m[b-1]))b--;let core=m.slice(a,b);const op=(core.match(/\(/g)||[]).length,cl=(core.match(/\)/g)||[]).length;if(cl>op&&core.endsWith(')')){core=core.slice(0,-1);b--}else if(op>cl&&core.startsWith('(')){core=core.slice(1);a++}if(!core||!LAT.test(core))return m;f.append(t.slice(last,i+a));const e=document.createElement('bdi');e.dir='ltr';e.textContent=core;f.append(e);last=i+b;return m});if(last){f.append(t.slice(last));n.replaceWith(f)}})}
const SHELL=`<style>${CSS}</style><nav class="tabs" id="nav" aria-label="CS2106 chapters"></nav><div class="lng" role="group" aria-label="لغة الشرح"><span class="sm">لغة الشرح / Explanation language:</span><button data-lang="ar">عربي</button><button data-lang="en">English</button></div><main id="v" style="display:grid;gap:18px"></main>`;
const COL={blue:['#dcecfb','#17508f','#3f8fd6'],purple:['#ebe3fb','#51319c','#8a63d8'],pink:['#fddfe9','#9c1c4c','#e0588a'],orange:['#fde5d0','#8f410a','#e8853a'],green:['#d9f1e3','#1b6243','#3fa877'],yellow:['#fdf0c4','#7a5300','#dba51c'],teal:['#d4f0ee','#0f5a5e','#35a3a3'],red:['#fde0dc','#9b2216','#e0604f'],indigo:['#e2e5fb','#2e3a8c','#6672d6'],gray:['#eceff3','#2b2f36','#6b7280']};
const cv=c=>{const[a,b,d]=COL[c]||COL.gray;return `--bg:${a};--fg:${b};--bar:${d}`},doc=id=>Save.d[id]||{},bar=p=>`<div class="meter" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="التقدم"><i style="width:${p}%"></i></div>`;
const LT='ABCD',KD={o:['o','What is the output?','وش الناتج؟'],e:['e','Find the error','وين الخطأ؟'],c:['c','Concept','مفهوم'],f:['c','Fill the blank','عبّ الفراغ']};
function perm(key,n){let h=2166136261;for(const ch of key){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}const p=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=Math.imul(h^(h>>>13),1103515245)+12345>>>0;const j=h%(i+1);[p[i],p[j]]=[p[j],p[i]]}return p}
const tid=c=>'cs2106:c'+c.id,nq=c=>c.L.reduce((a,l)=>a+l.q.length,0),SH={cls:'Ch 1: Classes',mem:'Ch 2: Memory & static',arr:'Ch 3: Arrays & this',oot:'Ch 4: OO Thinking',wb:'Ch 5: Wrappers & Big Numbers',inh:'Ch 6: Inheritance',poly:'Ch 7: Polymorphism',abs:'Ch 8: Abstract Classes',ifc:'Ch 9: Interfaces',uml:'Ch 10: UML'};
let SHOW=false,BSHOW=false,LANG='ar',ALL={};const SI={};try{SHOW=localStorage.getItem('fs:c6show')==='1';BSHOW=localStorage.getItem('fs:c6bshow')==='1';LANG=localStorage.getItem('fs:c6lang')==='en'?'en':'ar'}catch(e){}
const steps=(en,ar)=>{const o=s=>`<ol>${String(s).split('|').map(x=>`<li>${x}</li>`).join('')}</ol>`;return `<div class="le">${o(en)}</div><div class="la">${o(ar)}</div>`};
/* z: [kind, code, question, options, correct, expEN, expAR, fin?]  bank=1 → explanation is steps */
function qhtml(key,z,i,p,show,bank){const[k,code,qt,op,ok,en,ar,fin]=z,d=p!=null||show,Pm=perm(key+i,op.length),R=LT[Pm.indexOf(ok)],kd=KD[k]||KD.c;
 const res=p==null?'':p===ok?Xi('✓ Correct.','✓ جوابك صح.'):Xi(`✗ You chose ${LT[Pm.indexOf(p)]}; the answer is ${R}.`,`✗ اخترت ${LT[Pm.indexOf(p)]}، والصح ${R}.`);
 return `<div class="q" id="q-${key.replace('|','-')}-${i}"><div class="qh"><b>Q${i+1}</b><span class="kd ${kd[0]}">${kd[1]}</span></div>${code?CODE(code,k==='e'?'Main.java · find the error':'Main.java'):''}<p class="qq">${esc(qt)}</p><div class="os">${Pm.map((j,pos)=>`<button class="opt${d?(j===ok?' ok':j===p?' no':''):''}" ${p!=null?'disabled':''} data-k="${key}" data-q="${i}" data-o="${j}"><b>${LT[pos]}</b><span>${esc(op[j])}</span></button>`).join('')}</div>${d?`<div class="why ${bank?'how':p==null||p===ok?'good':'bad'}"><b>${Xi(bank?'How to solve:':'Why:',bank?'طريقة الحل:':'الشرح:')}</b>${bank?steps(en,ar):X(en,ar)}</div>${FIN(`${R}) ${esc(fin||op[ok])}`)}${res?`<p class="sm">${res}</p>`:''}`:''}</div>`}
function lq(c,l){const a=doc(c.id).ans||{},k=i=>l.id+':'+i,n=l.q.filter((z,i)=>a[k(i)]!=null).length,good=l.q.filter((z,i)=>a[k(i)]===z[4]).length,done=n===l.q.length;
 return `<div class="row sp"><h3>Quiz: ${l.t}</h3><span class="chip">${n?`${good} / ${l.q.length} ✓`:`${l.q.length} MCQ`}</span></div>`+l.q.map((z,i)=>qhtml(c.id+'|'+l.id,z,i,a[k(i)],SHOW)).join('')+(done?`<div class="end"><b>${Xi(`Score: ${good} / ${l.q.length}`,`نتيجتك ${good} من ${l.q.length}`)}</b> ${good===l.q.length?Xi('Excellent, you got the lesson.','ممتاز، فاهم الدرس.'):Xi('Read the explanation under the questions you missed.','راجع الشرح تحت الأسئلة اللي غلطت فيها.')}</div>`:'')+(n?`<div class="row"><button class="b" data-reset="${l.id}">${Xi('Reset quiz','أعد الكويز')}</button></div>`:'')}
function deck(l){const kk=cur+'/'+l.id,i=SI[kk]||0,n=l.sl.length;return `<div class="deck${ALL[kk]?' all':''}" id="d-${l.id}"><div class="sbar"><button class="b" data-sl="${l.id}" data-d="-1" ${i===0?'disabled':''} aria-label="Previous slide">${Xi('‹ Prev','→ السابق')}</button><span class="sn">Slide <b>${i+1}</b> / ${n}</span><div class="dots">${l.sl.map((_,j)=>`<button class="${j===i?'on':''}" data-sl="${l.id}" data-go="${j}" aria-label="Slide ${j+1}"></button>`).join('')}</div><button class="b" data-all="${l.id}">${ALL[kk]?Xi('One by one','سلايد سلايد'):Xi('Show all','اعرض الكل')}</button><button class="b p" data-sl="${l.id}" data-d="1" ${i===n-1?'disabled':''} aria-label="Next slide">${Xi('Next ›','التالي ←')}</button></div>${l.sl.map(([h,b],j)=>`<div class="sl${j===i?' on':''}"><h3>${j+1}. ${h}</h3>${b}</div>`).join('')}</div>`}
const showBtn=()=>SHOW?Xi('Hide quiz answers','خبّ إجابات الكويزات'):Xi('Show quiz answers','اعرض إجابات الكويزات'),bshowBtn=()=>BSHOW?Xi('Hide solutions','خبّ الحلول'):Xi('Show all solutions','اعرض كل الحلول');
function chapter(c){const i=CH.indexOf(c),p=CH[i-1],x=CH[i+1];return `<section class="hero one" style="${cv(c.c)}"><div class="card hue a"><div class="row"><span class="chip" style="background:#fffc">Chapter ${c.n} · ${c.w}</span><span class="chip" style="background:#fffc">${c.L.length} lessons · ${nq(c)} MCQ</span><span data-hmark="${tid(c)}"></span></div><h1 style="direction:ltr;text-align:left">${c.t}</h1><p class="ar">${c.ar}</p><p class="one">${X('<b>In short:</b> '+c.one[0],'<b>الفكرة باختصار:</b> '+c.one[1])}</p><nav class="toc" aria-label="Lessons">${c.L.map((l,k)=>`<a href="${PP}${c.id}" data-sec="${l.id}">${k+1}. ${l.t}</a>`).join('')}</nav><div class="row"><button class="b" data-show="1">${showBtn()}</button><a class="b" href="${QBH}">Question Bank</a></div></div></section>`+
 c.L.map((l,k)=>`<section class="card sec" id="s-${l.id}" style="${cv(c.c)}"><span class="chip lsn">Lesson ${k+1}</span><h2>${l.t}</h2>${deck(l)}</section><section class="card quiz" id="qz-${l.id}" style="${cv(c.c)}">${lq(c,l)}</section>`).join('')+
 `<div data-hprog="${tid(c)}"></div><div class="row sp">${p?`<a class="b" href="${PP}${p.id}">‹ ${p.t}</a>`:`<a class="b" href="${P}">CS2106</a>`}${x?`<a class="b p" href="${PP}${x.id}">${x.t} ›</a>`:`<a class="b p" href="${QBH}">Question Bank ›</a>`}</div>`}
function bsec(s){const a=doc('qb').ans||{},n=s.q.filter((z,i)=>a[s.id+':'+i]!=null).length,g=s.q.filter((z,i)=>a[s.id+':'+i]===z[4]).length;return `<div class="row sp"><h2>${s.t}</h2><span class="chip">${n?`${g} / ${s.q.length} ✓ · ${n} answered`:`${s.q.length} MCQ`}</span></div><p class="ar">${s.ar}</p>`+s.q.map((z,i)=>qhtml('qb|'+s.id,z,i,a[s.id+':'+i],BSHOW,1)).join('')+(n?`<div class="row"><button class="b" data-breset="${s.id}">${Xi('Reset section','أعد القسم')}</button></div>`:'')}
const CC=()=>CH.reduce((o,c)=>(o[c.id]=c.c,o),{}),nqb=()=>QB.reduce((a,s)=>a+s.q.length,0),cnt=k=>QB.reduce((a,s)=>a+s.q.filter(z=>z[0]===k).length,0)+CH.reduce((a,c)=>a+c.L.reduce((b,l)=>b+l.q.filter(z=>z[0]===k).length,0),0);
function bank(){return `<section class="card hue" style="--bg:#d4f0ee;--fg:#0f5a5e"><h1>CS2106 Question Bank</h1>${X(`<b>${nqb()}</b> exam-style MCQs in the doctor’s style: most questions are real code like in the exam (<b>What is the output?</b> and <b>Find the error</b>). Answer first; then the step-by-step method and the <b>final answer box</b> appear. Every output and error question was compiled and run in Java to make sure the answer is right.`,`<b>${nqb()}</b> سؤال اختيارات بأسلوب الدكتور: أغلبها كود حقيقي زي الاختبار (<b>وش الناتج؟</b> و <b>وين الخطأ؟</b>). جاوب أول، وبعدين تطلع طريقة الحل خطوة خطوة و<b>مربع الجواب النهائي</b>. وكل أسئلة الناتج والأخطاء شغّلتها في Java وتأكّدت من الجواب.`)}<nav class="toc">${QB.map(s=>`<a href="${QBH}" data-sec="b-${s.id}">${s.t} (${s.q.length})</a>`).join('')}</nav><div class="row"><button class="b" data-bshow="1">${bshowBtn()}</button><a class="b" href="${P}">Lessons</a></div></section>`+QB.map(s=>`<section class="card quiz" id="s-b-${s.id}" style="${cv(CC()[s.ch]||'teal')}">${bsec(s)}</section>`).join('')}
function scoreOf(c){const a=doc(c.id).ans||{},t=nq(c),n=c.L.reduce((s,l)=>s+l.q.filter((z,i)=>a[l.id+':'+i]!=null).length,0),g=c.L.reduce((s,l)=>s+l.q.filter((z,i)=>a[l.id+':'+i]===z[4]).length,0);return `<span class="sm">${n?`${n} / ${t} · ${g} ✓`:Xi('Not started','ما بدأت')}</span>${bar(Math.round(n/t*100))}`}
const list=()=>CH.map(c=>`<a class="li" href="${PP}${c.id}" style="${cv(c.c)}"><b>${c.n}</b><span><strong>${c.t}</strong><span class="sm">${c.w} · ${c.ar} · ${c.L.length} lessons · ${nq(c)} MCQ</span><span class="sm" style="direction:ltr">${c.L.map(l=>l.t).join(' · ')}</span><span class="lmk" data-hmark="${tid(c)}"></span></span><span class="sc">${scoreOf(c)}</span></a>`).join('')+`<a class="li" href="${QBH}" style="${cv('teal')}"><b>Q</b><span><strong>Question Bank</strong><span class="sm">${nqb()} MCQ · ${Xi('output, find the error, concepts, UML','ناتج الكود، وين الخطأ، مفاهيم، UML')}</span></span></a>`;
function home(){return `<section class="card hue" style="--bg:#d4f0ee;--fg:#0f5a5e"><h1>CS2106 · Object Oriented Programming II (Java)</h1>${X('Every chapter on its own, as <b>slides</b> (flip with the buttons or show all) with simple explanations, coloured code, diagrams and solved examples. After every lesson there is a code quiz like the exam. Use the buttons at the top to read the explanations in Arabic or English.','كل شابتر لحاله، وكل درس على شكل <b>سلايدات</b> (تقلّب بالأزرار أو تعرضها كلها) فيها شرح مبسّط وكود ملوّن ورسومات وأمثلة محلولة. وبعد كل درس كويز كود زي الاختبار. ومن الأزرار فوق تختار الشرح بالعربي أو بالإنجليزي.')}${X(`Final exam: <b>Sunday 3 January 2027, 12:00 – 2:00 PM</b> · ${nq2()} lesson-quiz MCQs + ${nqb()} bank MCQs (${cnt('o')} output · ${cnt('e')} find the error).`,`الاختبار النهائي: <b>الأحد 3 يناير 2027، 12:00 – 2:00 الظهر</b> · ${nq2()} سؤال في كويزات الدروس + ${nqb()} سؤال في البنك (${cnt('o')} ناتج كود · ${cnt('e')} وين الخطأ).`)}<p class="sm">${Xi('Orange “Slide correction” boxes fix mistakes found in the lecture files.','المربعات البرتقالية «تصحيح للسلايد» توضّح أخطاء لقيتها في ملفات المحاضرات.')}</p></section><section class="list" id="list">${list()}</section>`}
const nq2=()=>CH.reduce((a,c)=>a+nq(c),0);
let cur='';const view=()=>{if(location.hash===QBH)return 'qb';const h=location.hash===P?'':location.hash.slice(PP.length);return CH.some(c=>c.id===h)?h:'home'};
function nav(){$('#A-c6 #nav').innerHTML=HUB+[['home','CS2106','teal',P],...CH.map(c=>[c.id,`${SH[c.id]}<span data-hmark="${tid(c)}" data-short="1"></span>`,c.c,PP+c.id]),['qb','Question Bank','teal',QBH]].map(([h,t,c,u])=>`<a href="${u}" style="${cv(c)}" ${h===cur?'aria-current="page"':''}>${t}</a>`).join('');$('#A-c6 #nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}
function setLang(){ROOT.classList.toggle('lang-en',LANG==='en');ROOT.classList.toggle('lang-ar',LANG!=='en');ROOT.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===LANG))}
function show(){if(!act()){if(ROOT.firstChild){ROOT.innerHTML='';cur=''}return}if(!ROOT.firstChild){ROOT.innerHTML=SHELL;cur='';setLang()}const v=view();if(v!==cur){cur=v;const c=CH.find(x=>x.id===v);$('#A-c6 #v').innerHTML=(c?chapter(c):v==='qb'?bank():home())+`<p class="sm mut" id="c6v"></p>`;BD($('#A-c6 #v'));nav();scrollTo(0,0);document.title=(c?c.t+' · ':v==='qb'?'Question Bank · ':'')+'CS2106'}paint()}
function paint(){if(!act()||!ROOT.firstChild)return;const c=CH.find(x=>x.id===cur),s=$('#c6v');if(s)s.textContent=Save.text();const up=(e,h)=>{if(e&&e._h!==h){e._h=h;e.innerHTML=h;BD(e)}};
 if(c)c.L.forEach(l=>up($('#A-c6 #qz-'+l.id),lq(c,l)));else if(cur==='qb')QB.forEach(q=>up($('#A-c6 #s-b-'+q.id),bsec(q)));else if(cur==='home')up($('#A-c6 #list'),list())}
const redeck=id=>{const c=CH.find(x=>x.id===cur),l=c&&c.L.find(x=>x.id===id),e=$('#A-c6 #d-'+id);if(l&&e){e.outerHTML=deck(l);BD($('#A-c6 #d-'+id))}};
document.addEventListener('click',e=>{if(!act())return;const t=e.target;let b;
 if(b=t.closest('#A-c6 [data-lang]')){LANG=b.dataset.lang;try{localStorage.setItem('fs:c6lang',LANG)}catch(e){}setLang();return}
 if(b=t.closest('#A-c6 [data-sec]')){e.preventDefault();$('#A-c6 #s-'+b.dataset.sec)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
 if(b=t.closest('#A-c6 [data-sl]')){const id=b.dataset.sl,c=CH.find(x=>x.id===cur),l=c&&c.L.find(x=>x.id===id);if(!l)return;const n=l.sl.length,kk=cur+'/'+id;SI[kk]=Math.max(0,Math.min(n-1,b.dataset.go!=null?+b.dataset.go:(SI[kk]||0)+ +b.dataset.d));redeck(id);const d=$('#A-c6 #d-'+id);if(d&&d.getBoundingClientRect().top<0)d.scrollIntoView({block:'start'});return}
 if(b=t.closest('#A-c6 [data-all]')){const id=b.dataset.all;ALL[cur+'/'+id]=!ALL[cur+'/'+id];redeck(id);return}
 if(b=t.closest('#A-c6 [data-show]')){SHOW=!SHOW;try{localStorage.setItem('fs:c6show',SHOW?'1':'0')}catch(e){}b.innerHTML=showBtn();paint();return}
 if(b=t.closest('#A-c6 [data-bshow]')){BSHOW=!BSHOW;try{localStorage.setItem('fs:c6bshow',BSHOW?'1':'0')}catch(e){}b.innerHTML=bshowBtn();paint();return}
 if(b=t.closest('#A-c6 [data-o]')){if(!Save.ready)return;const[ch,sec]=b.dataset.k.split('|'),key=sec+':'+b.dataset.q;
  if(ch==='qb'){const d=doc('qb'),a={...d.ans,[key]:+b.dataset.o};Save.put('qb',{...d,ans:a,at:Date.now()});const s=QB.find(x=>x.id===sec);if(s&&s.q.every((z,i)=>a[sec+':'+i]!=null))window.HubTasks?.set('cs2106:qb'+sec+':q');return}
  const c=CH.find(x=>x.id===ch);if(!c)return;const d=doc(c.id),a={...d.ans,[key]:+b.dataset.o};Save.put(c.id,{...d,ans:a,at:Date.now()});if(Object.keys(a).length>=nq(c))window.HubTasks?.set(tid(c)+':q');return}
 if(b=t.closest('#A-c6 [data-reset]')){const c=CH.find(x=>x.id===cur);if(!c||!Save.ready)return;const d=doc(c.id),a={...d.ans},id=b.dataset.reset;Object.keys(a).forEach(k=>{if(k.startsWith(id+':'))delete a[k]});Save.put(c.id,{...d,ans:a});$('#A-c6 #qz-'+id)?.scrollIntoView();return}
 if(b=t.closest('#A-c6 [data-breset]')){if(!Save.ready)return;const d=doc('qb'),a={...d.ans},id=b.dataset.breset;Object.keys(a).forEach(k=>{if(k.startsWith(id+':'))delete a[k]});Save.put('qb',{...d,ans:a});$('#A-c6 #s-b-'+id)?.scrollIntoView();return}});
addEventListener('hashchange',show);
show();Save.start('cs2106',paint);
}
