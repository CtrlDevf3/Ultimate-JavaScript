// premitive data types in JavaScript
let a = 5;
let b = '5';
let c = Boolean;  // true and false  let bool = true; let bool2 = false;
let d = null;
let e = undefined;
let f = Symbol({ name: 'zeeshan' });
let g = BigInt(1234567890123456789012345678901234567890n);

console.log(typeof a); // number
console.log(typeof b); // string
console.log(typeof c); // function
console.log(typeof d); // object
console.log(typeof e); // undefined
console.log(typeof f); // symbol
console.log(typeof g); // bigint

// <--------------------------------------------------------------------------------------------------------------------------------------------------------->

// Reference data types in JavaScript
// Array , Object , Function , Date                                     
let arr = [1, 2, 3, 4, 5]; //reference data type
// when we assign arr to arr2 both will point to same memory location
let arr2 = arr;
console.log(arr, arr2) // both will print [1, 2, 3, 4, 5]
arr2.push(6, 7, 8);  // modifying arr2
console.log(arr, arr2) // both will print [1, 2, 3, 4, 5, 6, 7, 8] focus on it if we change arr2 arr will also change because both are pointing to same memory location

// <--------------------------------------------------------------------------------------------------------------------------------------------------------->

// Dynamic Typing in JavaScript
// In JavaScript, a variable can hold data of any type and can be changed at any time.
let variable = 10; // initially variable is number
console.log(typeof variable); // number
variable = 'hello'; // now variable is string
console.log(typeof variable); // string
variable = true ; // now variable is boolean
console.log(typeof variable); // boolean
variable = { name: 'john' }; // now variable is object

// <--------------------------------------------------------------------------------------------------------------------------------------------------------->
 
// Type Coercion in JavaScript
// Type coercion is the automatic or implicit conversion of values from one data type to another
let x = 5; // number
let y = '10'; // string

// JavaScript coerces the number 5 to a string and performs string concatenation
let result1 = x + y; 
console.log(result1); // "510" (string) beacuse the + operator with a string performs concatenation its perform addition and concatenation both
let result2 = x - y;
console.log(result2); // -5 (number) beacuse the - operator only performs subtraction so it converts string to number and then perform subtraction

// <----------------------------------------------------------------------------------------------------------------------------------------------------------->


// practice problems
// 1. What will be the output of the following code snippet?
let value = '5' + 4;
console.log(value); 
let value2 = '5' - 4;
console.log(value2);
let value3 = true;
let value4 = false;
console.log(value3 + value4);
let value5 = null; //null is assigned to a variable its value is null
console.log(value5);
let value6;   // when we donot assign any value to a variable its value is undefined
console.log(value6);

// 2. How can you check the data type of a variable in JavaScript?
let var1=42;
console.log(typeof var1);

// 3. Explain the difference between null and undefined in JavaScript.
// null is an assignment value that represents no value or no object. It is explicitly set by the programmer to indicate the absence of any object value.
// undefined means a variable has been declared but has not yet been assigned a value. It is the default value of uninitialized variables.3
