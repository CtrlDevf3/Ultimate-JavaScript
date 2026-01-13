let arr = [22, 33, 44, 55, 66];  // counting starts from index 0

// ----------------------------
// BASIC ARRAY OPERATIONS
// ----------------------------

// arr[2] = 32;           // modify value at index 2 → [22, 33, 32, 55, 66]

// arr.push(2000);        // add value at END
// arr.pop();             // remove value from END
// arr.shift();           // remove value from START
// arr.unshift(0);        // add value at START

// arr.splice(2, 1);      // remove 1 item at index 2 → removes 44
// arr.slice(0, 3);       // returns NEW array [22, 33, 44], original unchanged

// arr.reverse();         // reverse array → [66, 55, 44, 33, 22]

// Sorting
arr.sort(function (a, b) {
    //   return a - b;         // ascending
    return b - a;      // descending
});
console.log(arr)

// ----------------------------
// forEach → perform action for each element (NO new array)
// ----------------------------
arr.forEach(function (val) {
    console.log(val + 11);
});


// ----------------------------
// map → ALWAYS returns a NEW ARRAY based on old one
// ----------------------------
// let newArr = arr.map(function(val) {
//     return val * 2;
// });
// console.log(newArr);


// ----------------------------
// filter → returns NEW ARRAY containing only items that pass condition
// ----------------------------
// let filtered = arr.filter(function(val) {
//     return val > 40;
// });
// console.log(filtered);


// ----------------------------
// reduce → reduce array to a single value (sum, product, etc.)
// ----------------------------
let sum = arr.reduce(function (accumulator, val) {
    return accumulator + val;
}, 0);
console.log("Sum =", sum);


// ----------------------------
// find → return FIRST value that matches condition
// ----------------------------
let findValue = arr.find(function (val) {
    return val === 22;
});
console.log("Found =", findValue);


// ----------------------------
// every → checks if ALL elements satisfy condition
// returns true/false
// ----------------------------
let allAbove20 = arr.every(function (val) {
    return val > 20;
});
console.log("Are all values > 20 ?", allAbove20);


// ----------------------------
// sum → shortest modern way (ES6)
// ----------------------------
let total = arr.reduce((a, b) => a + b);
console.log("Total =", total);


// destructing 
let aar = [1, 2, 3, 4, 5];
let [a, b, , c] = arr;   // desturcting of array
console.log('dusturing' , aar)


// spread opreators
let spreadarr = [1, 2, 3, 4, 5,6,7];
let arr2= [...spreadarr]   // not change the main array
console.log('spread' , arr2)