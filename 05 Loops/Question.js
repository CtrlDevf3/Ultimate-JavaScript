// question:
// Q1. Print numbers from 1 to 10 using a for loop.
// for(let i = 1; i < 11;i++){
//  console.log(i)
// }

// Q2. Print numbers from 10 to 1 using a while loop.
// for(let i =10; i >0;i--){
//     console.log(i)
// }
// let i=10
// while(i>0){
//     console.log(i)
//     i--
// }

// Q3. Print even numbers from 1 to 20 using a for loop.
// for(let i=1; i<21; i++){
//     if(i%2 === 0){
//         console.log(i)
//     }
// }

// Q4. Print odd numbers from 1 to 15 using a while loop.
// let  i=1
// while(i<21){
//     if(i%2===1){
//         console.log(i)
//     }
//     i++;
// }

// Q5. Print the multiplication table of 5 (i.e., 5 × 1 = 5 … 5 × 10 = 50).
// for(let i=1; i<=10;i++){
//    console.log(i*5)
// }
// Q6. Find the sum of numbers from 1 to 100 using a loop.
// let sum=0
// for(let i= 1;i<=100;i++){
//   sum=sum+i
// }
// console.log(sum)

// Q7. Print all numbers between 1 to 50 that are divisible by 3.
// for(let i=1;i<=50;i++){
//    if(i%3===0){
//     console.log(i)
//    }

// }

// Q8. Ask the user for a number and print whether each number from 1 to that number is odd or even (e.g., “1 is odd”, “2 is even”, …).
// let val = prompt("Give a Number");
// if (val % 2 === 0) {
//     alert('Even')
// } else {
//     alert('Odd')  noot loop but for practice
// }
// let val = prompt("Give a Number");
// for(let i=1 ;i<=val;i++){
//     if(i%2===0){
//         console.log(`${i} is Even`)
//     }
//     else{
//         console.log(`${i} is Odd`)
//     }
// }

// Q9. Count how many numbers between 1 to 100 are divisibe by both 3 and 5.
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i)
//     }
// }

// Q10. Stop At First Multiple of 7 print values 1 to 100 with loop
// for (let i = 1; i <= 100; i++) {
//     console.log(i)
//     if (i % 7 === 0) {
//         break;
//     }
// }

// Q11.  Skip Multiples of 3 print value 1 to 20 print all other value skips number divisible by 3
// for (let i = 1; i <= 20; i++) {
//     if (i % 3 === 0) continue;
//     console.log(i)
// }


// Write a program that checks a number.
// If it’s positive, print "Positive"
// If it’s negative, print "Negative"
// Otherwise, print "Zero"
// let number = prompt("Enter Number")
// if (number > 0) {
//     console.log('Postive')
// } else if (number === 0) {
//     console.log("positive");
// } else {
//     console.log("negative")
// }


// Write a program that takes a person’s age as input.
// If the age is less than 13, print "Child".
// If the age is between 13 and 19, print "Teenager".
// If the age is 20 or above, print "Adult".
// 👉 Use if–else if–else.
// let age=50
// if(age < 10){
//     console.log('you are kid');
// }
// else if(age < 18){
//     console.log('you are teenager')
// }
// else if(age < 30){
//     console.log('you are Young')
// }
// else if(age < 40){
//     console.log('you are Young Man')
// }
// else if(age < 50){
//     console.log('you are old')
// }
// else{
//     console.log("Your Age is like my grand papa")
// }


// Write a program that checks a number.
// If it’s divisible by both 3 and 5, print "FizzBuzz"
// If only divisible by 3, print "Fizz"
// If only divisible by 5, print "Buzz"
// Otherwise, print the number itself.
let num=15;
if(num%3===0 && num%5===0){
    console.log('number is divisibe on both 3 and 5');
} else if(num%3===0){
    console.log('Fizz');
}else if(num%5===0){
    console.log('Buzz');

}else{
    console.log(num)
}