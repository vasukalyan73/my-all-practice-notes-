// let employee = {
//     name:"Bahubali",
//     designation:"King",
//     Salary:10000,
//     skills:["Archer","dancing","weight-lift"],
//     address:{
//         area:"koramangala",
//         city:"Banglore",
//         pincode:573201
//     }
// }

// console.log(employee.skills[0])
// console.log(employee.address.city);
// let input = prompt("enter any keys")
// let person = {
//     name:"Rocky",
//     designation:"CEO",
//     "emp-salary":1000000,
//     enemies:[{name:"garuda",id:123},
//              {name:"adheera", id:420, skills:["html","css","js"]},
//              {name:"khaleel", id:46}]
// }

// console.log(person.enemies[1].skills[0]);//html
// console.log(person["name"]);
// console.log(person[input]);

// let input1 = Number(prompt("enter first input"))
// let input2 = Number(prompt("enter second input"))

// function a(x,y){
//     console.log("Hello world");
//     console.log(x+y);
// }

// a(input1, input2)

// function add(){
//     console.log("Hello");
// }

// let a=add

// a()
// function a(){
//     console.log("hello world");
// }

// console.log(a);
// var a=10
// function a(){
//     console.log("Function a is called");
// }
// a()

// let b=()=>{
//     console.log("Function b is called");
// }

// setTimeout(b,10000)
// function c(){
//     console.log("Function c is called")
// }
// c()

// setInterval(()=>{document.write("hello");},2000)

// function mainFunc(a,b,task){
//      let c = task(a,b)
//      return c
// }

// let add=mainFunc(4,4,function(a,b){return a+b})
// let sub=mainFunc(4,4,function(a,b){return a-b})
// let multi=mainFunc(4,4,(a,b)=>a*b)

// setTimeout(()=>{console.log("Helo");},3000)

// console.log(add);
// console.log(sub);
// console.log(multi);


// -------------------------Normal Function--------------------
// function a(){
//      console.log("hello world");
// }
// a()

// ----------------------------Parameterized Function------------

// function add(a,b,c=0){
//      console.log(a+b+c);
// }

// add(4,4,4)

// -------------------------------Function with expression-----------

// let a = function(a,b){
//       console.log(a+b);
// }

// a(4,4)

// ---------------------------------return type function------------

// function greet(){
//      return "hello"
// }
// let a=greet()
// console.log(a);

// console.log("hello");
// let a = 30
// function x(){
//      let b=50
//      a=6
//      console.log(a);
//      console.log(b);
// }
// console.log(a);
// x()
// console.log(a);
// a()
// function a(){
//      console.log("hello");
// }

// let a = (k,l)=>k+l

// console.log(a(2,5))

// function fun1()
// {
//     console.log("fun 1 is executed")
// }
// fun1()
// setTimeout(function kalyan(){document.write("normal function")},3000)
// setInterval(()=>document.write("fun 3 was executed-----"),3000)

// let in1 = document.getElementById("in1")
// let in2 = document.getElementById("in2")
// document.write(in1,in2)
// let students = [{name :'rama',id : 1},{name: 'setha',id:2}]
// function addstudent(newstd,getstd){
//     setTimeout(()=>{
//     students.push(newstd)
//     getstd()
// },10000)
// }
// function disp(){
//     console.log(students)
// }
// addstudent({name:"in1",id:"in2"},disp)

// let data = { name:'kalyan',phno:123456,
// loc: function (){
//     console.log(this.name,this.phno)
// }
// }
// data.loc()

function Laptap(name,Rom,pros){
    this.name=name
    this.Rom=Rom
    this.pros=pros
}
let vpk = new Laptap("dell","8gb","i5")
let lap1 = new Laptap("hp","16gb","i3")
let a = Object.keys(Laptap)
console.log(a);
let b= Object.values(Laptap)
console.log(b);
let c = Object.values(Laptap)
console.log(c); 
// console.log(vpk,lap1);
// function Laptap1(){
//     this.name=print("enter the name ")
//     this.Ram=prompt("enter the Ram ")
//     this.pros = prompt("enter teh pros ")
    
// }
// let a = Object.keys(Laptap)
// console.log(a);
// let b= Object.values(Laptap)
// console.log(b);
// let c = Object.values(Laptap)
// console.log(c);



