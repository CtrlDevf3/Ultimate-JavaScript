// Question 4 — do...while + early return

// Write a function that keeps asking for a number using do...while.
// If the user enters a negative number, return early and stop the loop with a message "Stopped because of negative number".

let a = 10;
let prom;
do {
prom= prompt('Enter Number');
let num =parseInt(prom,10);
if(num < 0) {
    break;
}
} while (num !==10);