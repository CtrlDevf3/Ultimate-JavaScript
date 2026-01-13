// 01 -> what is the differnce between function decleration and expression in term of hoisting?
abc(); // it will work because of hoisting
function abc(){
    console.log('function declaration hoisting')
}
// def(); // it will give error because no hoisting in function expression
let def = function(){  // it will not work because no hoisting in function 
    console.log('function expression hoisting')
}
// --------------------------------------------------------------------------//
// 02 ->  what is the log?
greet();  // output = 'hello'
function greet(){
    console.log('hello');
}
// --------------------------------------------------------------------------//
// 03 -> convert it in to arrow function?
// function multiply(a, b){
//     return a * b;
// }
let multiply =(a,b)=>{
    return a*b;
}
// --------------------------------------------------------------------------//
// 04 -> identify parameters and arguments in this function?
function welcome(name){
    console.log(name);
}
welcome('Zeeshan');  // parameter = name, argument = 'Zeeshan'
// --------------------------------------------------------------------------//
// 05 -> how many parameters it have and how many arguments are passed?
function demo(a, b, c){}
demo(1,2);  // parameters = 3, arguments = 2
// --------------------------------------------------------------------------//
// 06 -> predict the output?
function sayhi(name='Guest'){
console.log('hi', name);
}
sayhi();  // output = 'hi Guest'
// --------------------------------------------------------------------------//
// 07 -> what does the ... opreator mean in parameters?
function  aabb(...arg){
    console.log(arg);
}
aabb(1,2,3,4,5);  // ... is rest operator which will take all arguments as array
// --------------------------------------------------------------------------//
// 08 -> Use rest parameter to accept anu number of scores and retun the total?
function totalScores(...scores){
    let total = 0;
    scores.forEach((scores)=>{
        total= total += scores;
    })
    return total;


}
console.log(totalScores(10,20,30,70)) // output = 60
// --------------------------------------------------------------------------//
// 09 -> Fix the function with early retun?
// function checkAge(age){
//     if(age < 18){
//         console.log('Too young');
// } else {
//     console.log('Allowed');
// }  
// };
function checkAge(age){
    if(age < 18) return 'Too young';
    return 'Allowed';
}
console.log(checkAge(20));  // output = 'Allowed'
// --------------------------------------------------------------------------//
// 10 -> what will function retun?
function f(){
    return;
}
console.log(f()) // undefined
//--------------------------------------------------------------------------//
// 11 -> what does it mean when a function is called a first-class citizen?
// functions are treated as first-class citizens in JavaScript, meaning they can be assigned to variables, passed as arguments to other functions, and returned from other functions.
//--------------------------------------------------------------------------//
// 12 -> can you assign a function to a variable and then call it?
// let va= function(){
//     console.log('Hello from lal');  
// }
// console.log(va()); 
// --------------------------------------------------------------------------//
// 13 -> Pass a function in to another function and  excute it inside?
function outer(val){
  val();
}
outer(function(){
    console.log('Hello from inner function');
})
// --------------------------------------------------------------------------//
// 14 -> What is a higher-order function?
// A higher-order function is a function that either takes one or more functions as arguments or accept function in parameter returns a function as its result.
// --------------------------------------------------------------------------//
// 15-> identify the higher-order function in the below code?
// [1,2,3].map(function(x){
//     return x * 2;
// });
// map is higher-order function because it takes function as argument
// --------------------------------------------------------------------------//
// 16 -> pure and impure function?
// let total = 0; // outer variable
// function addToTotal(amount){
//     total += amount;
// }  // impure function because it modifies outer variable

// function pureAdd(a, b){
//     return a + b;
// } // pure function because it always returns same output for same input without modifying outer state
// --------------------------------------------------------------------------//
// 17 -> Convert the above function into pure function?
// let total = 0; // outer variable
// function addToTotal(amount){
//     total += amount;
// }
// let totals = 0; 
// function addToTotal(amount){
//     let newtotal = totals;
//     newtotal += amount;
// }

//--------------------------------------------------------------------------//
// 18 -> what is closure in JavaScript?
// Closure is a feature in JavaScript where an inner function has access to the outer (enclosing) function's variables and parameters, even after the outer function has returned.
function aaac(){
    let val=0;
    return function(){
        val++;
        console.log(val);
    }
}               
let counter=aaac();
counter();
counter();
console.log(counter()); 
//--------------------------------------------------------------------------//
// 19 -> covert to IIFE?
(function init(){
   return  console.log('Initialized');
})();
//--------------------------------------------------------------------------//
// 20 -> what is the output here and why?
greetss();
var greetss=function(){
    console.log('Hello World 323');
};   // give error because function expression no hoisting

greets();  // output: hi!
function greets(){
    console.log("hi!")
}
//--------------------------------------------------------------------------//