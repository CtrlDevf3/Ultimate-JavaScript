// print only 5 odd number
// then stop the loop

// use both if,continue,and a counter + break
// expected output 1,3,5,7,9
let count = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 1) {
        count++;
        console.log(i)
    }
    if (count === 5) {
        break;
    }
}