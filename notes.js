;                                JAVASCRIPT

*What is javascript?why js?
*What is Dynamic page?

Note:
-JS is H.L.L (one can easily read)
-Browser:it is an application which provides environment to run JS instructions from HLL to MLL.
-JS code can run both inside and outside the browser. Inside browser - JS engine. Outside browser - Node
-JS engine:
-Node:it is the combination of c++ and V8(Chrome JS engine) with bundle of methods and rules.
 Node provides environment to run JS outside the browser.This invention helps the JS to gain its popularity in usage as a backend language.
-We can run JS both inside and outside the browser.

CHARACTERISTICS OF JAVASCRIPT:
1.Purely object oriented.
2.Interpreted language
3.Synchronous(coz,it follows SINGLE threaded architecture which has only one stack)

Single and multi-threaded architectute:
ex:refer notes

Note:
-OBJECT: it is block of memory which has states(variables) and behaviours(functions).
-console.log(arguments); here,console is a object, dot is a period or access operator and log is a function and member of console that accepts arguments as data to print in console.

To execute JS on browser:

1.we can execute js instructions directly in the console provided by the browser.
2.we can execute js instructions by embading it in html page. types: a.internal, b.external
  a.internal:
    with the help of script tag, we can embed js instructions. 
  syntax:
     html code ...
     <script>
         
          js code...

     </script>
    html code ...
  
   ex:file:///D://jsclass/day1/index.html

  b.external:
     1.we can create a separate file for js with a extension .js 
     2.link the js file with html page using src attribute of script tag. 
   syntax:
      html code ...
     <script src="path/filename.js"> (if js file and html file in the same folder path is not required)
         
          js code...

     </script>
    html code ...

TOKEN: smallest unit of any programming language. And consists of 
1.keywords:a pre defined reserved word which understandable by the js engine is known as keyword.
Note:every keyword must be in the lower case and is not used as identifiers.Ex:if,for,let,const,while,do-while,null,switch

2.Identifiers:name given by the programmers to the components of js like variables,functions,class etc are known as identifiers.
Rules for identifiers:
-an identifier cann't start with number.
-except $ and _ no other special characters are allowed.
-we can not use keywords as idetifiers.

3.Literals/values:data which is used in the js program is called as literals/values.
types of values in js:
1.Number
2.string
3.Boolean
4.Null
5.undefined
6.object(non-premitive)
7.Bigint
8.symbol

note:
-numbers between the range -(2^53 - 1) to (2^53 - 1) are treated as number type.
-we can use bigint type to store numbers beyond the given range by suffixing the number with 'n'. 
Ex:1 --- number type
   1n --- Bigint type

tasks:
1.list the keywords of js
2.

typeof operator:
1.it is a keyword used as an unary(checks only one data/value) operator to identify the type of data.
2.syntax: typeof value

ex: 
console.log(typeof 1);//number
console.log(typeof 1n);//bigint
console.log(typeof '1');//string
console.log(typeof "1");//string
console.log(typeof `1`);//string
console.log(typeof true);//boolean
console.log(typeof false);//boolean
console.log(typeof False);//error.('f' should be in lower case)
console.log(typeof undefined);//undefined
console.log(typeof null);//object

Note:
typeof null is never null,it is considered as object


VARIABLES:
a named block of memory which is used to store a value is known as variables(container to store data).
Note:
-in js variables are not strictly typed,it is dynamically typed. Therefore it is not necessary to specify type of data during variable declarations.
-in a variable we can store any type of value.
-it is mandatory to declare a variable before using. 
-syntax: var/let/const identifier; 
ex:
var a ;//declaration
a = 10;//initialization or assignment
console.log(a);//10


let b ;
b = 10;
console.log(b);//10


const c = 30 ;
console.log(c);//30

Note:
when a variable is declared in js,js engine implicitly assigns undefined value to it.
ex:
var a;
console.log(a);//undefined

UNDERSTANDING EXECUTION IN JS:
1.everytime when js engine runs a js code,it will 1st create a 'global execution context'.
2.The Global Execution context has 2 parts:
a.variable area
b.functional/executional area
3.JS engine generally uses 2 phases to execute a JS code
phase 1:all the memory is allocated for the declarations in top to bottom order and assigned with the default value 'undefined' in variable area of global execution context.
phase 2:all the instructions get executed in the top to bottom order in execution area of global execution context.

EX: trace the following code
clg(a);
clg(b);
var a;
a=10;
clg(a);
var b = 20;
clg(b);

TRACING OF ABOVE CODE:(for diagram refer notes).
1.creation of global execution context.
2.In the variable area, only variable declarations are stored.
3.for clg(a);//undefined. coz,by default for var a, it is "undefined". Similarly for clg(b).
4.for clg(a);//10,coz,the default value "undefined" is replaced by 10.Similarly for clg(b).It happens in the execution/functional area.
5.So, the JS interpreter scans the js code 2 times. Once for variable area and another one for execution area.


HOISTING: JS allows a programmer to use a member (variable) before the declaration statement.This characteristic is known as Hoisting.
*******************************************************************************************
STRINGS:
in js strings can be represented using single quote,double quotes or backticks.
Note:
-The start and end of a string must be done with the help of same quote.
-If a text contains single quote then it can be represented using double quotes.
Ex:
text: I'm a doctor
in js: "I'm a doctor"

Backtick:
A backtick can be multiline string. 
Ex:
var hobbies = `My hobbies are:
1.Cricket
2.Movies
3.stock`;
console.log(hobbies);
Note:
-the strings represneted using backticks is also known as template string. The advantage of it is we can substitute and express it using ${}.

Q:What ara the advantages of using backticks to represent a string over single and double quote?

Plus(+) operator:
+ operator behaves like a concat operator,if the operands are string.
+ operator behaves like a addition operator,if the operands are number.

NOTE:
-In js, strings is an object(it is an immuatable object),therefore string object will have state(variable) and behaviours(functions).
-We can use the state and functions of the string object with the help of dot operator.
ex: to find the length of a string:
we have length variable which provides the length of the string.
var str = "hello";
var n = str.length
console.log(`the hello has ${n} characters`)

Task:
1.list the five functions(methods) of string

Immutable object:
The object whose state once created can not be modified is knowns as "Immutable object".
Note:
-The variables in JS other than const is mutable is nature(can be modified).
ex:
var str = "hello";  //
clg(str);//hello
str = "bye"; 
clg(str);//bye (here, object is not over written,instead new object is created,this we call it as OBJECT DE-REFERENCE. for diagram refer notes)//

Q:Read a text from the browser using prompt and display number of characters present in the text.
Q:read a text from the browser using prompt and print text back in uppercase in console.
Q:Read first n last name from the browser using promt and display full name on the console by concatinating it.
******************************************************************************************************************************************************************
23-12-2021

NOTE:
-in JS all non zero numbers are considered as TRUE. 
-number 0,null,NaN," "(empty string)  all these values are considered as FALSE when they are converted to boolean.
-a non empty string is considered as TRUE.


TYPE COERCION:
the process of converting one type of data into another type of data by JS engine implicitly(implicit typecasting),when a wrong type of data is used in the expression is known as type coercion(or implicit type casting).

EX:
console.log(10+'20');//1020,number is coverted to string
console.log(10-'2');//8,string is coverted to number
console.log(5-'a');//NaN, the string does not a have valid numeric value, hence it is converted to a special number 'NaN'.

What is Nan?
NaN(Not a Number) is number!!!

Any arithmetic operation with NaN, result is NaN.

NOTE:
clg(NaN === NaN);//false

LOGICAL OPERATOR:
1.LOGICAL OR:
It behaves differently if the LHS value or RHS value is non boolean.
step 1. It converts the LHS value to boolean.
step 2. If the converted value is true,then it returns the original value present in the LHS.
Ex:
console.log(10||20);//10
step 3. If the converted value is false,then it returns the original value presene in the RHS.
Ex:
console.log(0||20);//20

EXPLICIT TYPECASTING:
The process of converting one type of value to another type of value is known as explicit typecasting.

Conversion of any number to number:

1.String to number:
if a string is valid number,we get the real number.
if the string consist any other character,then we get NaN as output.
EX:
console.log(typeof 'a');
console.log(Number('a'))//NaN
console.log('123'+10);//12310
console.log(Number('123')+10);//133,string '123' is converted to number explicitly(by programmer)
console.log(Number('123a'+10));//NaN.

2.Boolean to number:
if the boolean value is false,is converted to 0.
if the boolean value is false,is converted to 1.
EX:
console.log(Number(false));//0
console.log(Number(true));//1

NOTE:
whatever data we get from prompt is always 'string'

Task:
1.Write a JS code to log sum of 2 numbers on the console by reading the numbers from the browsers prompt.
2.Write a pgm to read source location,destination location,distance between source and destination from the browser's prompt,assuming cost per km is 8.5 ,display the approximate cost the user has to pay to reach destination from source on the console.
3.Read age of a user from the prompt and display a msg on the console,whether the user is eligible to access adult content or not.
4.WAP to accept total number of products bought and the total cost and the display cost of one product on the console.
5.Read the name of person using prompt and display whether the person's name is of even length or odd length on the console.
6.Difference between slice and substr in string methods.
7.Read a name of city from user using prompt
8.Read a single digit lucky number from a user,display the character present in that position on the console


Decision statements:
Decision statements helps to skip a block of instructions,when we dont have a favouring situation.
Ex:The instructions of loading home page should be skipped if entered password is incorrect.
Note:
-Decision statements of JS:
1.If :
syntax:
if(condition)----any expression whose result is boolean
{
	statements
}

2.if-else
syntax:
if(condition)
{
	statements
}
else
{
	statements
}
 
task:
1.read 2 numbers from the prompt and display the largest number in the console

else-if ladder:
syntax:

if(condition 1)
{
	statements
}
else if(condition 2)
{
	statements
}
else if(condition 3)
{
	statements
}
else if(condition 4)
{
	statements
}
.
.
.
else
{
	statements---------------------not a mandatory block.
}

task:
1.read 4 numbers using prompt and log minimum number on the console.(smallest of 4 numbers);

SWITCH statement:
syntax:
switch(value)
{
	case (value) : {console.log(statement)};
}
EX:
switch(2)
{
   case 1 : 


note:
-a case block gets executed if the value passed to switch matches with values present in case
-when a case is favourable,the case block gets executed as well as all the blocks present below in the switch gets executed.
-we can have only one default inside switch
-default keyword can be written anywhere in the switch.
Ex:
switch(1)
{
    case 1 : {console.log('case 1')};
    case 2 : {console.log('case 2')};
    case 3 : {console.log('case 3')};
    default: {console.log('default')};
}

break:
-It is a control transfer statement. 
-It can be used inside either switch block or loop block.
-When a break statement is encountered the control is transferred the outside current switch or loop block.

task:
1.design a js code such that when a user enters any number between 1 and 7,the name of the week/day must be displayed.sunday starts from 1...if the user enters any other number,any invalid msg to be displayed.

************************************************************************************************************
24-12-2021

tasks:
1. Declare a variable firstname and initialize it with the value 'Lata'.
2. Declare a variable flower and assign it the value 'rose'. Declare a second variable tree and assign it the value 'maple'.
3.Write a program toCase that takes a string and returns that string in lowercase and uppercase with - as delimiter.
4. Write a program for length that takes a string and returns the number of characters of the string.
5.Write a code shortcut that takes two strings and prints the initial letters of theses strings.
6.Write a code , which prints the first character that is not a space when a string is passed.
Example: firstChar(' Rosa Parks ') should prints 'R'.
7. Write a code by taking two strings and determining the first occurrence of the second string in the first string. The function should be case insensitive.
8.Write a program by, taking two strings and determining the second occurrence of the second string in the first string. If the search string does not occur twice, -1 should be returned.
9.Write a code by, taking a string and returning the first word in that string. The first word are all characters up to the first space.
10.Write a program, that replaces '-' with '/' in a date string.
Example: normalize('20-05-2017') should return '20/05/2017'.
11.Which value does x have after execution of the following code?
var x = 3;
x++;
x = x * 2;
x--;
12. Write a program that takes two Boolean values. If both values are true, the result should be false. In the other cases the return should be true.

13.Write a code that checks two values for strict equality.
Example: equals(1, 1) should return true and equals(1, 2) should return false.

14.Write a program that checks 3 values for strict inequality. The function should return true if all three parameters are strict unequal. Otherwise false.

Example: unequal(1, 2, 3) should return true and unequal(1, 1, 2) should return false.

15.Write a program that checks two values for strict equality. If the two values are equal, the string 'EQUAL' should be returned. If they are unequal, you should get 'UNEQUAL'.

16.Write a program that adds two amounts with surcharge. For each amount less than or equal to 10, the surcharge is 1. For each amount greater than 10, the surcharge is 2.

Example: addWithSurcharge(5, 15) should return 23.

17. Write a program that adds two amounts with surcharge. For each amount less than or equal to 10, the surcharge is 1. For each amount greater than 10 and less than or equal to 20, the surcharge is 2. For each amount greater than 20, the surcharge is 3.
Example: addWithSurcharge(10, 30) should return 44.

18. Write a program having that contains one value and prints 'Hello <parameter>!'. If hello is called without an data, 'Hello world!' should be returned.

19. Write a program that takes a string and returns the first integer present in the string. If the string does not contain an integer, you should get NaN.

20.Write a program that takes a string with a summation task and prints its result as a number. A finite number of natural numbers should be added. The summation task is a string of the form '1+19+...+281'.

Example: add('7+12+100') should return 119.

loop statements:(iterations):
The process of executing statement or block of statement repeatadly multiple times is known as loop.
Note:
When we design a loop it is the responsibility of programmer to break the loop after achieving the desired task.If not ,the program gets into infinite loop state.

Loop statements:while,do-while,for,for-in etc

while loop:
syntax:
while(condition)
{
     statements to be repeated ;
	
}

ex:WAP to print odd numbers between m & n ,read the values of m&n from the browsers prompt.
var m = Number(prompt('m'));
var n = Number(prompt('n'));

while(m<=n)
{
    if(m%2===1)
    {
        console.log(m);
    }
    m++;
}

ex:WAP to read name of a city from the prompt and print all the characters line by line present in even position.
var city = (prompt('Enter city name'));
var count = 0;
while(count<city.length){
if(count%2===0)
{
    console.log(city.charAt(count));
}
count++;
}
Ex2.:Read a name from the prompt generate a string which contains reverse of the name and display on its console.
var ename = (prompt('Enter your name'));
var rev_name = ename.split("").reverse().join(" ");
console.log(rev_name);

Ex:Read a string whether it is palindrome or not?
var ename = (prompt('Enter your name'));
var rev_name = ename.split("").reverse().join(" ");
console.log(rev_name);

for loop:
syntax:
for(intialization;condition;update)
{
    statements;
}

Ex:WAP to print even numbers between m&n .Read m&n in prompt.
var m = Number(prompt("Enter m");
var n = Number(prompt("Enter n");	

for(  ;m<=n;m++)
{
   if(m%2===0)
   {
      console.log(m);
	}
}

Ex 2:WAP to find sum of numbers from 1 to n.
var n = Number(prompt("enter number"))
sum = 1;
for(count=2;count<=n;count++)
{
    sum = sum + count;
}
console.log(sum);

Ex 3.:WAP to find factorial of n.
var n = Number(prompt("enter number"))
fact = 1;
for(count=2;count<=n;count++)
{
    fact = fact * count;
}
console.log(fact);
*******************************************************************************************
27-12-2021;
understanding scope of variable:
scope:The visibility of a member to access it is known is scope.
global scope:It has the highest visibility can be accessed anywhere.
Block scope:The visibility of a member is only within the block where it is declared is known as block scope,a memberwith block scope can be used only inside the block where it is declared, it can not be used outside.

Note:
-the variables declared with let and const have block scope.Therefore 
Ex1:
{
    let a = 13;
	console.log(a);//can be used.
}
console.log(a);//can not be used.

Ex2:
{
    const a = 10;
	console.log(a);can be used.
}
console.log(a);can not be used.

Ex3:
{
   var a = 10:
   console.log(a);can be used
}
console.log(a);can be used
  

DIFFRENCES BETWEEN var let & const:

var:
1.var is global scoped   
2.we can declare multiple variables with the same name(most recently created variable is used).
3.The value of variable can be modified.
4.Variables declared using var is hoisted,does not belong to temporal dead zone.Can be used before initialization.Ex:console.log(a);//undefined
                  var(a); 
Ex:
var a = 10;
a =20;
console.log(a);//20                         
 
let:
1.let is block scoped
2.we can not declare two variables with the name within a block.
3.The value of variable can be modified.
4.Variables declared using let is hoisted,and it does  belong to temporal dead zone.Can not be used before initialization.Ex:console.log(a);//reference error(because of TEMPORAL DEAD ZONE)---refer notes for diagram
                  var(a); 
ex:
let a = 10;
a =20;
console.log(a);//20

const:
1.it is block scoped 
2.we can not declare two variables with the name within a block.
3.The value of variable can not be modified.  
4.Variables declared using let is hoisted,and it does  belong to temporal dead zone.Can not be used before initialization.Ex:console.log(a);//reference error(because of TEMPORAL DEAD ZONE)---refer notes for diagram
                  var(a); 
ex:
const a = 10;
a =20;//typeError
console.log(a);//error,assign the value only once.

Note:
var a; //global scope
let b; //script scope 
const c;//error(syntax error),const without initialization is not possible.//block/script scope

NOTE:
WINDOW:It is a global object,created and added by js engine which has pre defined variables and functions.
-Any variables and functions created by programmer will be added inside the global window object by JS engine. And those are accessed by dot notation.
var a = 10;
console.log(a);//10
console.log(window.a);//10

-The variables declared using var belongs to global object (window).We can access them using window object.
-The variables declared using let&const does not belong to global object(window). We can not use them with the help of window.
Ex:

var x = 10;
let y = 20;
const z = 30;
console.log(window.x);//10
console.log(window.y);//undefined
console.log(window.z);//undefined

Task:difference between type error and syntax error.

TEMPORAL DEAD ZONE:
The time between the variables which are created and its intialization is known as TDZ.
-in TDZ period we can not use variables.
-let and const belong to TDZ
Ex:
let a;
clg(a);//undefined
a=10;

-the problem occurs only if the variables used before declaration.
clg(a);//reference error (TDZ)
let a;
a=10;

Note:
-let & const are used in ES-6.
-JS engine creates window object.

WINDOW OBJECT:
-when a JS file is given to JS engine in browser by default a global window object is created and the reference is stored in the window variable.
-the global object consist of pre defined members (function and variable) which belong to the browser window.
-Any members (variable or function)created in the global scope will be added into the window object implicitly by JS engine.
EX:
var a = 10;//'a' is added into the window object,hence we can also 'a' as console.log(window.a)
console.log(a);//10
-----------------------------------------------------------------------
FUNCTION:
-named block of instructions which is used to perform a specific task.
-Funtion gets executed only when it is called.
-the main advantage of function is ,we can achieve code reuseabilty.
-MAIN PURPOSE : code reuseabilty,which means-code once declared can be anywhere.
Note:
-In JS function are beautifull, every function is nothing but an object.

Syntax to create a function:
Generally we can create a function in 2 ways:
1.using function declaration statement(function statement)
2.function expression.

1.function declaration statement:
function identifier(pameter1,parameter2,...)
{
       statements
}
Note:
-function is an object
-name of a function is a variable which holds the reference of function object.
-creating a function using function statement supports function hoisting. 
therefore we can also a function before function declaration.
ex:
console.log('start');
console.log(test);
function test()
{
    console.log("hello")

}
console.log("end");

-When we try to log the function name the entire function definition is printed.

To call a function:
function_name('arguments list'); -----function calling statement;

PARAMETERS:
The variables declared in the function definition/declaration is known as parameter.
The parameters have local scope.Those can be used inside the function body
PARAMETERS are used to hold the values passed by a calling a function.
EX:
function sum(a,b)
{
   console.log(a+b);
}

here a&b are variables local to the function sum.

ARGUMENTS:
-The values passed in the method call statement is known as arguments.
-An argument can be a literal,variable or an expression which results a value
Ex:
sum(10,20)----- 10,20 are literals used as arguments
-ex2:
sum(-10+3,-20);//-27
-ex3:
let a=20,b=30
sum(a,b);a&b are variables used as arguments

tasks:
1.Design a function which can accept radious of the circle and prints diameter;
2.WAF which can accept centimeters and print data in meters
3.dESIGN A function which can accept length and breadth as parameters  and return the area of rectangle
4.Design a function which can accept a number and return its square.
5.Design a function which can accept m&n and return power of m&n; 
6.Design a function which can accept a string of any length as a first argument,and string of length 1 as second argument.The function must check whether the second string is present in the first string,if yes,return its index position.If second string is more than length 1,directly return -1.If the second is not present in first string return -2.NOTE:without using built in string function

RETURN:
-It is a keyword used as control transfer statement in a function.
-Return will stop the execution of the function and transfers the control along with data to the caller.
Ex:
function toMeterss(centimeter)
{
    return (centimeter/100);
}
var cms = 2
console.log(toMeterss(cms));//0.02
var m = toMeterss(cms);
console.log(m);//0.02

2.FUNCTION EXPRESSION:
SYNTAX:
var/let/const identifier = function(){}

in this syntax the function is used as value.
disadvantage:
the function is not hoisted, we can not use the function before declaration.
Reason:function is not hoisted,instead variable is hoisted and assigned with default value undefined.Therefore typeof a is not a function,it is undefined. Refer below ex,
a();//error; 'a' is not a function
var a = function()
        {
		clg("hi");
		}
clg(a)://function state or body is printed
a();//hi,function calling
a = 10;
a();//error, 'a' is not a function, coz, a is changed to number type from function. This we call it as Dynamic type. I can change variable during run time.

task:
1.what is the difference between function statement and function expression.Explain with an example.
2.Design a function which accepts a password and checks whether the password is valid or not?A password is set to be valid if the follwing conditions are satisfied.
  1.the min length must be 8.
  2.The password must have atleast 1 special character
**********************************************************************************************************
28-12-2021(day 6)

Note:
Scope w.r.to function:
1.Any member declared inside a function will have local scope

Local scope:
The scope within the function block is known as local scope.
Any member with local scope can not be used outside the function block.
Ex:
1.A parameter of a function will have local scope
ex:function test(a){} -----------> here 'a' is variable whose scope is local to test and it can be used only inside test function block.

ex2:function test(){
      var a; ----->it is local to test function,it can not be used outside.
	  	  }
ex3. function test(){
        function insideTest()  
		{
		}
	}
	Note:insideTest is function,local to test function and can not be called from outside test()
	
NOTE:
-Inside a function we can always use the members of global scope
Ex:
var city = 'Banglore';
function display(name){
    console.log(`${name} belongs to ${city}`;
	
	}
display('Sheela');

in the above ex variable name has local scope and var city has global scope. It is observed inside function body we can use both the variables name & city.

this:
-It is a keyword used as variable.
-It holds the address of global window object.
-Therefore with the help of this variable,we can use members of global window object.
Ex:

var b = 20
function test(){
    var b = 30;
    console.log('from test '+b)//30
    console.log(this.b);//20
}
test();

-In JS 'this' is a property of every function(every function will have 'this' keyword);
-Generally 'this' contains the address of current execution context to which the function belongs to.
*****************************************************************************************************
CALL STACK:

STACK:
-Stack is an organized block of memory where multiple objects can be stored.
-Stack follows a specific order for entry and exit of objects.
-LIFO or FILO

Call stack:
-call stack is used for execution of instructions in JAVASCRIPT.

FUNCTIONAL PROGRAMMING:
Passing a function as an argument to another function is known as functional programming.
Advantage of functional programming:
-Instead of creating a function with a specific task, functional programming helps programmer to generate function which can perform a generic task by accepting a function as a parameter.

ex:
function operation(a,b,task){
    let res = task(a,b);
    return res;
}

let res1 = operation(10,20,function(a,b){
    return a+b;
});

let res2 = operation(30,20,function(a,b){
    return a-b;
});

let res3 = operation(10,5,function(a,b){
    return a/b;
});
console.log(res1);
console.log(res2);
console.log(res3);

-In the above example the function operation which can accept a function(task) as a parameter is known as higher order function(operation()).
-The function operation which is passed as an argument to another function is known as callback function.

Hihger order function:A function which accepts function as a parameter is called as HO function.
callback function:

task:
1.create an higher order function whic can accepts function and 3 numbers.It should perform the given task on the three numbers and return the result.
********************************************************************************************
NOTE:
-A function can return a function
Ex:
console.log('start');
function xyz(){
    function lmn(){
         console.log('hi');
    }
    return lmn;
}
xyz()()
console.log('stop');

NESTED FUNCTION:
-In JAVASCRIPT we can define a function inside another function.
-function outer(){
       function inner(){
	   }
}

-The outer () is known as parent,and the inner() is known as child

Note:
-The inner() is local to outer function,it can not be accessed from the outside.
-To use inner function outside,the outer() must return the reference of inner().
Ex:
function outer(){
       function inner(){
	   
	   }
	   return inner ;
}
-We can now call inner() from outside as follows:
type 1. 
let fun = outer();
fun();
type 2. 
outer ()();

SCOPE CHAIN(LEXICAL SCOPE):
-The ability of the javascript engine to search for a variable in the outer scope when it is not available in local scope is known as Scope chain.
-The scope chain is generally established between,
1.function & global object,
2.child function & parent function with the help of closure.
1.function & global object:
ex:
let a=10;
function test(){
    a++;
    console.log(a);
}
test()

//when test function is executed javascript engine looks for a in the local scope,since it is not available,it will look for a in the outer scope.i,e global window object.With the help of 'this' keyword.

2.child function & parent:(nested function)
ex:
let a =10;
function x(){
    let b=20;
    function y(){
        console.log(b);
        console.log(a);
    }
    return y;
}
x()()

NOTE:
when the function y() is executed console.log(b) encountered,js engine looks for b in the local scope of function y(),since b is not present the y() is child of x() js engine will search for b in the parent function x() scope with the help of CLOSURE.
-We can achive scope chaining with the help of closure.
-Scope chaim and lexical scope are same but closure is different.

CLOSURE:
-The closure is a binding of parent function variables with the child function.This enables a JS programmer to use parent functions member inside child function.
Ex:
function person(){
    let age=21;
    function addAge(){
        return age
    }
    return addAge;
}

let add = person();
console.log(add());

the above ex addAge is nested to function to person() the function addAge () does not declare any local variable,but still we are able to use age variable which belongs to person this is achived with thehelp of closure.

Note:
The binding of child/inner/nested function with its lexical environment(parent function state) is known as closure.

points to remember on closure:
-closure helps to achive scope chain(lexical environment) from child function to parent function.
-closure preserves the state of parent function even after the execution of the parent function is completed.
-A child function will have reference to the closure.
-For Every a parent function is called a new closure is created.

Disadvantage of closure:High memory consumption

EX:
function counter(){
    let count=0;
    return function(){return count++};
}
let count1 = counter();
console.log(count1());
console.log(count1());
console.log(count1());
console.log(count1());

let count2 = counter();
console.log(count2());
console.log(count2());
console.log(count2());
console.log(count2());

*******************************************************************************************************
31-12-2021

ARROW FUNCTIONS:
-Arrow function was introduced from ES-6 version of javascript.
-Syntax:
(parameter list,...) => {}

-Arrow functions can have 2 types of return:
a)implicit return:using 'return' keyword is not required.
syntax:

(parameters_list....)=>expressions

EX:

b)explicit return:using 'return' keyword is mandatory with curly brackets{},if 'return' keyword is not used 'undefined' is given back.
-If a block is created an arrow function behaves like explicit return
syntax:
(parameters_list....)=>{return expressions}

EX: let a = (k,l)=>{ return k+l }

Note:
-Parameters are optional
-If the function has only statement,then block is optional.
-It is mandatory to create a if 'return' keyword is used.
Ex:
(a,b) => return a+b -----> syntax error,unexpected token 'return'
(a,b) => {return a+b} --->solution 1 OR
(a,b) => a+b ; ---> solution 2

Tasks:
1.Create a function to perform sum of 2 numbers
2.---do--- to return product of 2 numbers
3.---do--- to return diffrence of 2 numbers
4.---do--- to return quatioant of 2 numbers
5.---do--- to return  x power n
6.Design a higher order function which can accept a callback function and 3 numbers,the higher order function should return the computed result generated by calling callback function.
7.call the higher order function to perform the following task:
a.sum of 10,20&30
b.product of 2,3&4
c.sum of first 2 numbers devided by 3rd number
d.largest of -10,20&-30

IMMIDIATE INVOKE FUNCTION EXPRESSION:
-When a function is called immediatly as soon as the function object is created it is known as Immidiate invokation
-Steps to achive IIFE:
a.Treat a function like a expression by declaring inside a pair of brackets.
b.Add another pair of brackets next to it which behaves like a function call statement.

EX:





*****************************************************************************************
01-01-2022

ARRAYS:
-Array is a huge block of memory which is used to store multiple values of  different type.
-In javascript,internally array is map, stored as object with key&value pair
-To create an array :
a.(in javascript array is an object)
b.We can create array object in 3 different ways :
i)using array literal []
ii)by creating an instance of array,using new operator.
iii)by creating an instance of array & initializing the elements using array constructor.

i)using array literal []:
Syntax:
let arr = [value1,value2,value3,.....] --->here 'arr' is the variable which stores the address of array object
EX:
let arr = [10,20,30];
console.log(arr);

ii)by creating an instance of array,using new operator.
Syntax:
let arr2 = new Array(); ---here '()' is function call     
                                'Array()' array function constructor
								'new' is keyword,which creates new object.
	
EX:
let arr2 = new Array(10,20,30);

To access the array elements :
-we can access array elements with the help of array object reference,array operator & index
syntax:
array_obj_ref[index]

Index: it is a number starts with zero and ends with the (length of array object - 1)
Ex:
let hobbies = ['reading','writing','playing cricket']
console.log(hobbies[1]);//writing


1.create an array with following elements: 10,30,40 & displpay the elements in the reverse order
2.Write an array to store names of atleast 3 cities,display all the cities whose length is even
3.create an array of fruits , display the names of fruits which is starting with vowel
4.create an array of dish names of length 4, read a dish from the user using a prompt,check whether the dish read from the user is available in the array or not?& print suitable msg

ADDING ELEMENTS INTO THE ARRAY OBJECT:
1.To add the element at the tail(last)
syntax:
array_ref[array_ref.length]=element;
ex:
let a = [10,20,30];
a[a.length]=40;//40 is added in the last
console.log(a);//[10,20,30,40]

Array.push method:
-it is a built in function of array object
-push function/method adds given arguments into the array object.
EX:

Note:
-we can add an element into an array using index as follows
syntax:
array_ref = element;
-if an element already exists in the given index then old element will be replaced with new element
EX:
let a1 = [10,20,30];
a1[1]=50;
console.log(a1);//[10,50,30]
-if the index = length of array object,the element is added to the index position
-if the index is any positive number greater than length of the array object ,then the element is added in the given index and undefined values are added between.
Ex:
let a = [10,20,30]
a[5]=40;
console.log(a);//[10, 20, 30, empty × 2, 40]

To remove an element from an array:
Array.pop():
-pop() method removes an element from the tale of the array object.
-the return type of pop() is modified array.
-Pop() gives you removed element

//design a function which can accept an array object and returns a new array consisting square of all the elements
//DAF which can accept an array and returns cube of its elements
//DAF which can accept an array of strings,the function must return a new array which consist the length of every string.

*****************************************************************************************************
03-01-2022

ARRAY METHODS

************************************************************************************************************************************************************
04-01-2022

NOTE:
-Function belongs to a specific object is called - METHOD
-Function and object both are almost same.

                                                                OBJECT ORIENTED PROGRAMMING:

OBJECT:
-Any substance which has its existance ini the real world is known as OBJECT.
-Every object will have properties(attributes of feeds which describe them).
-Every object will have actions(behaviours)
EX:
1.car:
properties of car: model,color,price
actions of car:accelarate,brake,start,stop

2.webpage:
properties of webpage:url,data/content on webpage.
actions of webpage:scroll,hover,click

Note:
-In programming an object is a block of memory which represents a real world.
-The properties of real world object are represented using variables
-The actions of real world object are represented using METHODS(FUNCTIONS).
-In javascript object is a collection of attributes and actions in the form of key&value pairs enclosed within curly braces{}
-Key represents properties/attributes of an object
-Value represents state of an object.
-In javascript,we can create js object in 3 different ways:
1.Object literal{}
2.Using a function
3.Using a class

1.Object literal:
syntax:
let variable = { key1:value1l, key2:value2,..... }
-We can access the values of the object with the help of dot operator(period).
EX:
let eDetails={                           ------->'eDetails' stores the address of an object
    empId : 1480,
    empName : 'Shiva',
    empSal : '2000'

}
console.log(eDetails);
console.log(typeof eDetails);//object
console.log(eDetails.empName);//Shiva

Note:
-If the key is not present in the object then we get 'undefined' as the value.
EX:
let eDetails={
    empId : 1480,
    empName : 'Shiva',
    empSal : '2000'

}
console.log(eDetails.job);//undefined

Note:
-The objects in javascript are mutable(state of the object can be modified) in nature.
EX:
const eDetails={                           ------->'eDetails' stores the address of an object
    empId : 1480,
    empName : 'Shiva',
    empSal : '2000'

}

eDetails.empSal='20,000rs'
console.log(eDetails);//

-To add a key&value pair into an object:
syntax:
object_reference.key = value

Note: 
-If the exists the object,old value is replaced with new value,if the does not exist in object then new pair of key&value is added into the object.
EX:
const eDetails={
    empId : 1480,
    empName : 'Shiva',
    empSal : '2000'

}
emp.Designation = 'Software engineer';
console.log(eDetails);//extra key&value is added to the object

TO DELETE A KEY FROM AN OBJECT:
-We can remove a key from an object with the help of delete operator.
Syntax:
delete object_reference.key;

EX:
const eDetails={
    empId : 1480,
    empName : 'Shiva',
    empSal : '2000'

}
delete eDetails.empSal;
console.log(eDetails);//empSal is removed

Task:
1.Let us consider a real world object marker with the following attributes color,brand,price their states of black,camlin,25. 
a) create javascript object to store.
b)Display the entire object.
c)log price 
d)change black to blue and log it 
e)add extra attribute shape into the marker object with value as cylinder 
f)remove the attribute brand g)display the final object

2.creat an object('cart') with following details:
let cart = {
                pname:[];
				price:[];
			}
a)add atlest 4 products
b)find the total cost of products
c)what will be the price of the products if there is an inflation(increse) of 5%
d)display names of the products whose length is even

OBJECT DESTRUCTURING:
-The process of extracting the values from the object into the variables,is known as destructering of object.
syntax:

let/var/const {key_name1,key_name2,...} = object.reference

-All  the key names provided on the LHS are considered as variables
-JS engine will search for the key inside the object,if the key is present,the value is extracted and copied into the variable.
If the key is absent,'undefined' is stored in the variable.
EX:
let {a,sal}=emp;
console.log(a);//undefined
console.log(sal);

*************************************************************************************************************************
06-01-2022

                                                Rest parameter & Spread operator
function test1(...b){
    console.log(b);//[]
}
test1();
												
Rest parameter:
-rest parameter is used to accept multiple values as an array of elements .
-generally it converts multiple value into an array 
syntax:
...identifier
uses of rest parameter:
1.rest paramneter can be used in function defination parameter list to accept multiple values 
2.it can also be used in array an object destructuring.

using rest parameter in a function:
1.the function can recieve multiple arguments passedd by the caller and store them in an array.

case 1. rest parameters should be at last
function test1(...a,b){
    console.log(a);
    console.log(b);//ref error:Rest parameter must be last formal parameter
}
test1(10,20,20);


function test1(a,...b){
    console.log(a);//10
    console.log(b);//[20,30]
}
test1(10,20,30);



Note:
rest parameter should be always defined at the last
EX:
function test1(...a,b){
    console.log(a);
    console.log(b);//syntax error:Rest parameter must be last formal parameter
}
test1(10,20,30);

Task:
1.Design a function which can accept multiple argument list them on the console
2.DAF which can accept any number of arguments and returns the summation all the arguments												
3.DAF which can accept any number of argument and returns the maximum element
4.DAF which can aceept multiple arguments and return an array of cube of all the arguments.

Note:
Rest parameter can be used to destructure a javascript object 
syntax:
{variable1,variable2,...rest parameter} = object_reference;

-When rest parameter is used for destructering of object, all the key&value pairs which is not yet extracted will be destrctured as an object.
EX:
const emp={
    eid : 1,
    name : 'shiva',
    sal : 2000,
    cno : 101
}
let {eid,...remaining}=emp;
console.log(eid);
console.log(remaining);

Note:
let {eid,...remaining}
the key eid is present in the object hencen value of eid is unpacked or extracted into the variable eid. The keys name,sal,cno is not destructured! Therefore all these remaining key&value pair will be extracted as an object and stored inside the variable remaining.

Using rest parameter in array destructering:
-If rest parameter is used in array destructering then all the elements which is not destrctured will be copied into s new array object and that array object will be returned 

using rest parameter to clone array or object:

To clone an array:
syntax:
let[...identifier] = object_reference;

To clone an object:
syntax:
let{...identifier} = object_reference;

EX:
let arr = [10,20,30,40]
let c = arr; //reference copy
let[...d] = arr; //array clone(ref notes for diagram)
arr[arr.length]=70
console.log(arr);[10,20,30,40,70]
console.log(c);[10,20,30,40,70]
console.log(d);[10,20,30,40]
console.log(arr === c);//true
console.log(arr === d);//false

Spread operator:
-It is used to perform unpacking ,it uses an iterator to access each n every element or a property present in the array or object.

Ex:
let a = [10,20,30];
console.log(Math.max(...a));//30,using spread operator
console.log(Math.max(a[0],a[1],a[2]));
console.log(Math.max(a));//NaN
console.log(a);

using spread operator in object:
let empDetails={
    id:222,
    sal:299999
}
console.log(empDetails);
console.log(...empDetails);

using spread operator in string:
Note:
spread operator unpacks the given iterable object and sends the unpacked data to a destination
-the unpacked data can be sent to a function as an arguments by using spread operator in the function call statement
EX:
console.log(...name);

-we can ask the spread operator to store the unpacked elements in attay object by using spread operator inside rectangle brackets
EX:
let name = "sheela";
let arr = [...name];
console.log(arr);

-we can spread operator to unpacked data into js object by using spread operator inside {...spread}
Ex:



******************************************************************************************************************************
07-01-2022 no class

************************************************

08-01-2022
OBJECT METHOD:
-A function which is member of an object is known as object method.
-A function defined inside an object is known as object method
-syntax:

{
    key/identifier/functionName : function() {}
}

EX:
let ex = {
    test : function(){
	console.log('Hello fronm test()');
	|}
}
//test is a member of object referred by ex
//to call function, test()
test();//error

syntax:
object_reference.method call

ex.test()

NOTE:
this:
-is keyword & variable
-in GEC it holds the address of window object
-it is a local variable of every function in js, & holds the address of window object
-when the object method is created using 'arrow function' then 'this' holds the reference of global window object  and not the current object


To access members of the object inside the objects method:(ref vs studio)

                               CONSTRUCTOR FUNCTION:
-A function which is used to create an is known as constructor function
Syntax:
function identifier(parameter,....){

}

Note:
-If the function is designed to use as a constructor then the name of the function should always be UpperCamelCase.
-List of parameter provided to the function wil be treated as the keys(properties) of the object
-The arguments passed when the function is called will be the values.
-we can copy the the values into the keys of object from parameters using 'this' keyword.
-We can create an object using constructor function with the help of 'new' keyword
-syntax:
new function();



Note: 'new' creates the object and returns its reference.

Ex:
//function construction

function Student(sid,sname){
    this.sid=sid;
    this.sname=sname;
}
let s1 = new Student(1,'A');
let s2 = new Student(2,'B');
let s3 = new Student(3,'C');

console.log(s1.sid);
console.log(s1.sname);
console.log(s2.sid);
console.log(s2.sname);
console.log(s3.sid);
console.log(s3.sname);

Task:
1.Create a constructor function for book object, create atleast 3 book object

******************************************************************************************************************************
10-02-2022

                                                      PROTOTYPE
												
-Every function in javascript will be associated with an object called as prototype
-A function object has a attribute called prototype whuch holds the reference of the prototype object.
EX:
function Emp(eId,eName){
    this.eId=eId;
    this.eName=eName
}
console.log(Emp.prototype.constructor);

-When an object is created, a prototype object is not created, instead the object 
will have the reference of prototype object referred using '__proto__'
-When instance of Emp is created(i.e, object is created using 'new' keyword)
EX:1
//PROTOTYPE
function Emp(eId,eName){
    this.eId=eId;
    this.eName=eName
}
// console.log(Emp.prototype.constructor);
let e1 = new Emp(1,'A');
let e2 = new Emp(1,'B');
let e3 = new Emp(1,'C');
console.log(e1.__proto__);
console.log(Emp.prototype);
console.log(Emp.prototype===e1.__proto__);
//to add a member into 'Emp prototype object'
Emp.prototype.cname = 'tyss';
console.log(e1.cname);
console.log(Emp.prototype.cname);
e1.cname='google' --->prototype chaining is got broken with prototype object of Emp function
console.log(e1.cname);//google,only employee 1 cname is changed, not a prototype object of function Emp
console.log(e2.cname);//tyss   --->prototype chaining 
console.log(e3.cname);//tyss   --->prototype chaining
console.log(Emp.prototype.cname);//tyss
Emp.prototype.cname='IBM'
console.log(e1.cname);//google 
console.log(e2.cname);//IBM   
console.log(e3.cname);//IBM

//Note
The advantage of adding variable or member into prototype object is we can access that member using reference of any object which belongs to that prototype

Ex:2
console.log(Array.prototype);
let a = [10,20]
console.log(a.__proto__);
console.log(Array.prototype===a.__proto__);

Array.prototype.myfunc=()=>{console.log('hello');}
a.myfunc();
let b = ['a','b']
console.log(b.__proto__);
b.myfunc()
console.log(a.__proto__);

Task:
1.DAF which can accept an array and logs the elements in reverse order ,the function should be added as a member of array. so that we can call the function using array object reference.

******************************************************************************************************************************
11-01-2022

PROTOTYPAL INHERITANCE:
-In javascript , inheritence is achieved using prototype.Hence it is known as PROTOTYPAL INHERITANCE.
EX:
function Person(pid,pname){
    this.pid=pid;
    this.pname=pname;
}

function Student(sid){
    this.sid=sid;
}
let p1 = new Person(1,'Allen');
let s1 = new Student(2);

s1.__proto=p1;
console.log(s1.pid);
console.log(s1.pname);


-Prototype P1 refers to Person refers to Object. P1-->Person-->OBJECT
-Prototype S1 refers to Person refers to Object.S1-->P1-->Person-->OBJECT
-When an object is created using literal then that object '__proto__' refers to prototype of Object.

                                           DOCUMENT OBJECT MODEL(DOM)
										
DOCUMENT:
-Document is an object created by browser
-The document object is the root node of DOM tree.

DOM:
-The every html element is considered as a node(js object) in DOM.
-DOM allows to modify the document content rendred by the browser without reloading the page.
Therefore DOM helps to make a web page dynamic.

NOTE:
-Any modification done using DOM is not updated to the original page.Therefore ,
 once we reload a page all the modification done using DOM will be lost.
EX:
Refer notes for diagram.

-We can write the content on the browsers dynamically with the help of write and writeln
 method of document object.
EX:
To display a message on the browser page from javascript code:
document.write("hi")

-DOM is an API provided by the browser
-DOM is not javascript,it is built using javascript
-DOM is a object oriented represetation of html file.
-Every time an html document is given to the browser ,it automatically generated it
 can be accessed and modified using the root node document in javascript

**************************************************************************************************************************
12-01-2022

TO OBTAIN THE ELEMENTS FROM DOM:(ref notes for diagram)

METHODS of DOM object:
1.getElementById():
-for this method we need to pass the ID of an element as a string ,it returns the 
first element specified ID.
Syntax:
document.getElementById("ID");

2.To fetch an element using 'name' attribute:
getElementsByName():
-we need to pass the name of an element as a string.
-It returns a nodelist,which is similar to array but not an array
-If there is no an element with the given name,then it returns empty nodelist
EX:(refer below ex in VS code)
let e1 = document.getElementsByName("heading")
console.log(e1[0]);
console.log(e1[0].textContent);
e1[0].textContent='welcome';
console.log(e1[0].textContent);

3.To fetch an element from DOM using the class name:
getElementsByClassName():
-Pass the class name as a string 
-It returns a nodelist,containig all the elements matching the given html collection,
 which is similar to array but not an array
EX:(refer below ex in VS code)
let e3 = document.getElementsByClassName("divstyle1")
console.log(e3[0].textContent);

4.To fetch the elements from the DOM using tag name
getElementsByTagName():
-We need to pass tag name as a string
-It returns an html collection containing all the elements matching the given tag name.

*******************************************************************************************************************************
13-01-2022

To fetch the elements from the DOM using CSS selectors:
-We can select an element from DOM using css selectors with the help of 

1.querySelectorAll 
2.querySelector

Note:
-We need to pass a css selectors as a string 
-Query selector returns the reference of first element found.
-QuerySelectorAll returns a nodelist of all the elements found in the original order.

PROPORTIES OF DOM OBJECT WHICH RETURNS DOM OBJECT REFERENCE:
1.firstChild
-It is a property,which holds the reference of first child node of the target node.
-syntax:
target_node.firstChild
-firstChild can be anything either a text or a comment or an element

2.firstElementChild
-It is a property ,it gives the reference of the element which is the firstchild of the target node.
-syntax:
target_node.firstElementChild

3.lastChild
-It is a property,it gives the reference of last child object of the target node.
-syntax:
target_node.lastChild
-It can either return text,comment or element object.

4.lastElementChild
-It is a property, it returns the reference of an element which is a last element of the target node.

5.children
-It is a property,it contains list of all the elements which are children of target_node

6.childNodes
-It will give all the child nodes including text and comments

7.nextSibling
-It gives the reference of node which is immediate right sibling of DOM

8.nextElementSibling
-It gives the reference of the node which is next to target_node to its right.

9.parentElement
-It will just give the parent element of the current target_node

***************************************************************************************************************************
14-01-2022



******************************************************************************************************************************
15-01-2022

Event&Event listeners:

EVENT:
-Event is an action performed by a end user on a web page.
-A end user can perform different events such as - 1. Mouse events
						                           2. Keyboard events etc
Assignment:List all the events

EVENT LISTENER:
-Event listener/handler is a function which executes task when an event is occured on the most specific element.

Event flows:
-Event bubbling
-Event capturing

Event bubbling:
-In event bubbling, the event starts at the target element(most specific element) and then flows in the upward direction of the dom tree.
EX: (ref diagram for DOM tree for the below code)


<head>
</head>
<body>
    
    <div>
        <input type="button" value="">
    </div>
    
</body>
</html>

Event capturing:
-In event capturing,an event starts from the top of the DOM tree(least specific element)& flows downwards upto the target element(most specific element).
EX:(ref diagram for DOM tree for the below code)
<head>
</head>
<body>
    
    <div>
        <input type="button" value="">
    </div>
    
</body>
</html>

EVENT PROPAGATION:
-Event propagation has 3 phases: 
1.Phase I:Event capturing occurs,it provides the oppurtunity to intercept the elements
2.Phase II:Actual target element recieves the event
3.Phase III:Event bubbling occurs,it provides an oppurtunity to have a final response to the event
EX:(ref diagram for DOM tree for the below code)
<head>
</head>
<body>
    
    <div>
        <input type="button" value="">
    </div>
    
</body>
</html>

Event object:
-Every event is an object,which is created for an event when an event occurs is known as event object.
-Web browser creates the event object when event occurs.
-The web browser passes the event object to the event handler

Some of the properties or methods of event object:
1.type: It holds the type of event that is fired!
2.target: It holds the reference of target element of the event.
3.eventPhase : It holds the number which represents the event phase
                                a.capturing phase
								b.target
								c.bubbling
4.currentTarget : holds the reference of current element on which the event is firing
5.stopPropagation() : It is function,which cancels any further event capturing or bubbling.
Note:
-Event object can be used only inside the eventHandler

TO ADD AN EVENT HANDLER TO AN ELEMENT:
-We can add an event handler to an element with the help of addEventListener() method of DOM object.
Syntax:
target_element.addEventListener(a1,a2,a3);
        a1 ---> event as a string
		a2 ---> event handler
		a3 ---> boolean value
		
NESTED EVENT:
-If there is as an event designed with the same event inside the nested elements then it is known as nested events.
EX:
Let us consider nested div tags where each div tag is having an event handler "click"
(ref diagram)
case 1:
If event "click" occurs on the grandParent then the event handler of grandParent is executed.
case 2:
when event occurs on the parent,
-the target is parent
-all event handlers of both parent and grandParent gets executed
-If we use event capturing flow,then event handlers from the top to target gets executed,therefore the output will be "grandParent clicked" and "parent clicked"
-If event bubbling flow is used,then the execution of event handler from target (bottom) to top.Therefore the output will be ,"parent clicked" then "grandParent clicked" (D:\javascript\day20\js\js2.js)		
-By default it follows the bubbling flow

***************************************************************************************************************************
17-01-2022

                                                    ASYNCHRONOUS
											
-The behaviour of making way for others is known as Asynchronous.
Explanation:
-Let us consider 2 functionalities f1&f2 purely independent from each other. Let us assume f1 takes 10 minutes to complete the execution,f2 takes just a minute to complete the execution.Therefore,if f1() is called first and then f2().
-f2() should wait for 10 minutes to get execution started. This behavious is synchronous.
-To overcome this we can design our application in such a way that f1() gives way for f2() to complete its execution & then f1() can complete its execution.Such a design is known as Asynchronous

Note:
All event listener/handlers are Asynchronous is nature.

-We can Asynchronous behaviour with the help of setTimeOut() method.

setTimeOut():
-It is a method of window object
-It accepts 2 arguments, argument 1 --> A callback function
                         argument 2 --> delay time in miliseconds
-It will register the given callback function and starts the browser timer for the given miliseconds when it is called.
-Once the set time is completed a callback function is moved to callback que.
-The 'event loop' loads the callback function from the callback que into the stack when the stack/callStack/mainStack is 'idol'
-Event loop waits untill callStack/mainStack become idol.
-Callstack becomes idol only after all the instructions of Global Execution Context is completed.

*******************************************************************************************************************************
18-01-2022

Problems with Asynchronous behaviour:
-If a feature is asynchronous we can not predict when the task is completed.
-Since the completion of asynchronous feature is not predictable, if there is any dependent feature/task which has to be executed only after the completion of the asynchronous behaviour,it becomes difficult t design.
-To achive the above said scenario we can the use the following design technique :
1.with the help of callbacks 
2.Using promises introduced in ES-6
EX:
function print(m,n){
    //async
   setTimeout(()=>
   {
    for(let i=m;i<=n;i++){
        console.log(i);
    }
   },5000)
}
function successMsg(){
    console.log("Numbers printed successfully...!");
}
-print(m,n) is an asynchronous function, therefore we can not predict when the function will complete its task.
case 1:
console.log("JS starts");
print(10,15);
successMsg();
console.log("JS ends");
Expectations:
-we expect successMsg() is printed after the completion of print(10,15) method call.
Reality:
-Since print(10,15) is asynchronous it give away the callstack and can not predict when the numbers are printed. But the success msg is printed before the numbers are printed.
Note:
From the above ex we understood successMsg() is dependent on async print() method. Therefore the above design does not promise us successMsg() to be executed afer print().

We can solve these problem using callback:
-The print() must accept dependent function,
-The print() method should take the responsibility of calling the callback function.

Redesigning print() using callback:
Note:
-we can call asynchronous print() method by passing the dependent function as a callback function.
EX:
console.log("JS starts");
print(10,15,successMsg);
console.log("JS ends");

PROMISE:
-Promise is an object 
-Promise object keeps an eye on the asynchronous task given .
-If the asynchronous task not yet completed,the promise is considered as 'pending'.
-If the asynchronous task is successfully completed,then the promise is considered as 'resolved'.
-If the asynchronous task is completed but not successfull,then it is considered as 'reject'
-In promise object we have 2 important methods :
1.then():
-It can accept a callback function
-The callback function passed to the then() methods gets executed only when the promise returns 'resolved'.

2.catch():
-It can accept a callback function 
-The callback function given to catch() gets executed only when the promise retuns 'reject'

SYNTAX TO CREATE A PROMISE OBJECT:
new Promise( callback_function)
//or
new Promise((resolve,reject)=>{
   
   asynchronous_task

} )

Note:
therefore, we pass the asynchronous task as callback function to the promise object.

STEPS TO DESIGN A ASYNCHRONOUS FUNCTION:
refer VS application

USE OF KEYWORDS 'async' & 'await':
-'await' was introduced in ES-8 
-'await' is just a syntax sugar for using then()method of promise.
-syntax:
await aynchronous_function_call();
let variable = await aynchronous_function_call();
let variable = await methodCall();

-'await' can be used only if the function returns promise.
-'await' keyword can be only inside a function block which is prefixed with async modifier.
EX:
let us consider an asynchronous function printEven()
    function printEven(m,n){
    //async task
    return new Promise((resolve,reject)=>{
        
        setTimeout(()=>
        {
            for(i=m; i<=n; i++){
            
                if(i % 2 == 0){
                console. log(i);
                }
                

    }
    //on success
    return resolve();    
    
        },1000)        
    });    
}
function successMsg(){
    console.log("Numbers printed successfully...!");
}
//printEven(10,20).then(successMsg)
printEven(10,20)
.then(successMsg)
.then()
.catch(()=>{console.log("something got wrong");})

-assume we have to call printEven() method and execute some dependent task,this is done using then() method of promise.
function start(){
   clg("start");
   printEven(10,"20a")
      .then(()=>{clg("end"};
	  .then(()=>{clg("end"};
	  .catch(()=>{clg("something wrong"};

}

-The function start() re-design using 'async' & 'await':
async function start(){
    console.log("start");
    await print(10,20);
    //await print(10,"20a");//error, 'await' is used only for 'resolved' state i.e, for .then() method. So to get the 'reject' state, we can use try-catch method
    
    console.log("end");
}
start()

//or
-The function start() re-design using 'async' & 'await':using try-catch:
async function start(){
    console.log("start");
    try {
        await print(10,"20a");
        console.log("end");
    } catch (error) {
        console.log("something went wrong");
    }
}
start();


	                                                  FETCH
													  
https://api.giphy.com/v1/gifs/search?api_key=eD94bNM2f3N4DIrDBmb36w2RBTHXs3cK&q=&limit=25&offset=0&rating=g&lang=en











































