
// var let const  
// declaration  and initialization

var a;  // declaration
var a = 10;    // declaration and initialize

// window mein add karta hai
// function scopped jota hai
// re-declaration allowed hai
a = 20;  // re-initialize

let b = 30;  // declaration and initialize
// block scopped jota hai
// window mein add nahi karta hai
// re-declaration not allowed hai
// let b=40;  // re-declaration not allowed  ERROR

const discount = 20; // declaration and initialize
// Never change in All your Code
// block scopped jota hai
// window mein add nahi karta hai
// re-declaration not allowed hai
// const discount=30; // re-declaration not allowed  ERROR


//Scope(global, function, block)
var a = 12
// global scope used anywhere in your code
function test() {
    var a = 20; // function scope use only in function anywhere 
    console.log(a);
}
test();

{
    var a = 25;  //  it is also in that case global scope used anywhere in your code beacaue it functional scope not block scope so it no t respect block
    console.log(a);
    let b = 30; // block scope use only in block
    console.log(b);
}



// Reassignment ,Re-declaration
var x = 10; // declaration and initialize
x = 20; // re-declaration
var x = 30; // re-declaration

let y = 40; // declaration and initialize
y = 50; // re-assignment
// let y=60; // re-declaration not allowed ERROR



// Temporal Dead Zone (TDZ)
console.log(c); // TDZ starts here ERROR 'tdz-utna area jitne mein pata hai ki viariable hai but uska value nahi de sakta' 
let c = 12; // declaration


//Hoisting impact per time
// hoisting ->  when create variable in js and he split in two parts his declare part goes to upper and his initialization part stay down
console.log(d); // undefined because of hoisting

var d = 12;


                                // Example
var l = 2; //globle
{
    var l = 5; //globle
}
console.log(l); //5

let n = 3; //globle //block scope
{
    let n = 7;
    console.log("Inside:", n); //7
}
console.log("Outside:", n); //3