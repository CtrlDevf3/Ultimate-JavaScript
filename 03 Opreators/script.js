// 🧠 JavaScript Operators

// Types: Arithmetic, Comparison, Assignment, Logical, Unary, Ternary


// ------------------------------------------------------------
// ⚙️ Operators
// +, -, *, /, %, **
// =, ==, ===
// <, >, <=, >=, !, !=, !!, &&, ||, ?:
// ------------------------------------------------------------



// 🔹 Arithmetic Operators
// +, -, *, /, %, **
// ------------------------------------------------------------
let a = 12;
let b = 6;

console.log(`add : ${a + b} , subtract : ${a - b} , multiply : ${a * b} , divide : ${a / b} , modulus : ${a % b} , exponentiation : ${a ** b}`);



// 🔹 Comparison Operators
// ==   → not strict comparison (type conversion allowed)
// ===  → strict comparison (checks value + type both)
// !=   → not strict inequality
// !==  → strict inequality
// <=   → less than or equal to
// >=   → greater than or equal to
// <    → less than
// >    → greater than
// ------------------------------------------------------------
// Examples:
// 12 == 12;       // true
// 12 == '12';     // true
// 12 === '12';    // false
// 12 != 13;       // true
// 12 != '12';     // false
// 12 !== '12';    // true
// 12 < 13;        // true
// 12 > 13;        // false
// 12 <= 12;       // true
// 12 >= 13;       // false

console.log(`12 == '12' : ${12 == '12'} , 12 === '12' : ${12 === '12'} , 12 != 13 : ${12 != 13} , 12 !== '12' : ${12 !== '12'}`);
console.log(`12 < 13 : ${12 < 13} , 12 > 13 : ${12 > 13} , 12 <= 12 : ${12 <= 12} , 12 >= 13 : ${12 >= 13}`);



// 🔹 Assignment Operators
// = , += , -= , *= , /= , %= , **=
// ------------------------------------------------------------
// Example:
// let c = 12;
// c += 2;  // 14
// c -= 2;  // 12
// c *= 2;  // 24
// c /= 2;  // 12
// c %= 2;  // 0
// c **= 2; // 0
// Note: These are short forms of c = c + 2, c = c - 2, etc.



// 🔹 Logical Operators
// && , || , ! , !!
// ------------------------------------------------------------
// && → If both sides of the statement are true, then it will be true.
//      If one is true and the other is false, then it will be false.
// Examples:
// true && true;   // true
// true && false;  // false
// false && false; // false
//
// || → If one of the sides is true, the output will be true.
// Example:
// false || true;  // true
//
// !  → Inverts the value.
//      If it is truthy, it becomes falsy, and vice versa.
// Example:
// !12;  // false  
//
// !! → Checks the truthy or falsy nature.
// Example:
// !!12; // true



// 🔹 Unary Operators
// ------------------------------------------------------------
// Those operators which work only on a single operand/value.
// + , - , ! , typeof , ++ , --
//
// Examples:
// +'10'  // converts '10' to number  → 10
// +'zee' // NaN (Not a Number)
// -      // same conversion behavior, makes it negative
// !12    // false  (inverts truthy value)
// typeof 12 // "number"
//
// ++ , -- : Increment and Decrement Operators
// z++ → post increment (use current value, then increase it)
// ++z → pre increment (increase first, then use value)

let z = 2;
console.log(`z++ : ${z++} , ++z : ${++z} , z-- : ${z--} , --z : ${--z}`);



// 🔹 Ternary Operator
// ?:
// ------------------------------------------------------------
// Syntax: condition ? code_if_true : code_if_false
// Example:
let t = 3;
let t1 = 6;
console.log(`${t > t1 ? 'zee is true' : 'zee is false'}`);


// practics
let x = 10;
let y = 20;
if(x > 5 && y < 25){
    console.log("A")
} else{
    console.log('B')
}

let isAdmin = true;
let isLoggedIn= false;
if (isAdmin || isLoggedIn) {
    console.log('Acess Granted')
} else {
    console.log('Access Denied')
}

let temp = 35;
if (!(temp < 30)) {  // inverted the value
    console.log("Hot")
} else {
    console.log("pleasant")
}


let n= 0;
if(n){
    console.log("truthy")
} else{
    console.log("Falsy")
}

let score=78
let grade= score >= 90 ? "A" : score >=75 ? "B": score >=60 ? "C" : 'fail';
console.log('grade is' , grade)

let points=20;
let status= points > 100 ? "GOld" : points > 50 ? "silver" : 'Bronze';
console.log('status is' , status)

let loggedIn = true;
let hasToken = false;
let Access = loggedIn && hasToken ? "Allow" : "Not Allowed"
console.log('access is' , Access)

let a1 = 5;
a1++;   // this point it will 5
console.log(a1); // but here it will be 6

let b1 = 7;
++b1; // this point it will 6
console.log(b); // also here 6

let x1 =3;
let y1 = x1++;
console.log(x1 , y1)   // 4 3


let p = 4;
let q = ++p;
console.log(p , q) // 5 5

let m = 10;
console.log(m--);  // 10
console.log(m) // 9

let n3 = 5;
let res = n3++ + ++n3;
console.log(res)  // 12


let likes = 100
function likePost(){
    return ++likes
}
console.log(likePost()) //101
console.log(likes) //101

let count= 5
if(count-- === 5){
    console.log("matched") // this part
}
else{
    console.log('not matched')
}

