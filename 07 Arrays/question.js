// Create an array with 3 fruits and print the second fruit.
let fruit = ['orange', 'mango', 'banana']
console.log(fruit[1])

//Add 'Mango' at the end and pineapple at the begining of this array:
// let fruits=['Apple','banana'];
// fruits[2]='pineapple'   // you can do it with that way
// console.log(fruits)
let fruits = ['Apple', 'banana'];
fruits.push('mango');
fruits.unshift('pineapple')
console.log(fruits)


//replace 'banana' with 'kiwi' in the array
// let fruiti=['Apple','banana'];
// fruiti[1] = 'kiwi';                 // also with that way
// console.log(fruiti)

let fruiti = ['Apple', 'banana'];
fruiti.pop();
fruiti.push('kiwi')

//What's the differnce between .push() and .unshift()?
// push add value to last.
// unshift add value to the start.

// Remove the last item from this array using a method:
let numi = [1, 2, 3, 4];
numi.pop();   // remove last

// Insert 'red and 'blue' at index 1 in this array:
let color = ['green', 'yellow'];
color.splice(1, 0, 'red', 'green')

//Extract only the middle 3 element from this array
let item = [1, 2, 3, 4, 5, 6];
item.splice(2, 3);
console.log(item);

//Sort this array alphabeticaly and the reverse it:
let name = ['Zara', 'lala', 'mom', 'dad'];
name.sort().reverse();

//use .map() to square each number:
let maps = [1, 2, 3, 4, 5];
let maparr = maps.map(function (val) {
    return val * val;
});
console.log(maparr)

//use .filter() to keep numbers greater than 10:
let arr3 = [5, 12, 8, 20, 3];
let filterarr = arr3.filter((val) => {
    return val > 10;
});
console.log(filterarr)

//use reduce() to find the sum of this array:
let arr = [10, 20, 30]
let reducearr = arr.reduce((val, acu) => {
    return val + acu;
})
console.log(reducearr)

//use find() to get the first number less than 10:

let arr5 = [12, 15, 3, 8, 20];
arr5.find(function (val) {
    val < 10;
})

// use .some() to check if any student has scored below 35:
let arr4 = [45, 60, 28, 90]
let somearr = arr.some(function (val) {
    return val < 35
})

//use every() to check if the all number are even
let arr6 = [2, 4, 6, 8, 10];
let everyarr = arr6.every(function (val) {
    // if(val%2 === 0){
    //     return 'even'
    // }
    // return 'odd'
    return val % 2 === 0;
})
console.log(everyarr)


//Merge two array using spread opreator
let a = [1, 2, 3]
let b = [3, 4]
let c = [...a,...b]
console.log(c)


// add paksitan to the start of this array using spread
let country= ['usa , uk'];
let countries= ['paki',...country];
console.log(countries)

//Clone this array properly (not by refrence);
let arr7=[1,2,3];
let arr8=[...arr7]
console.log(arr7)