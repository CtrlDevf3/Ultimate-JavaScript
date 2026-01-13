// Print all numbers from 1–15,
// and at the end print how many even and how many odd numbers.
let even=0;
let odd=0
for(let i = 1;i <= 15; i++){
    if(i%2===0){
        even++;
    }
    if(i%2===1){
        odd++;
    }
}
console.log(even)
console.log(odd)