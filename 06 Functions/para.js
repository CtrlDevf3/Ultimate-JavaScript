// write a BMI Calculation function
function bmi(weight, height){
    return weight / (height * height);
}
console.log((bmi(65, 1.7).toFixed(2)));

function discountcal(discount){
    return function(price){
        return price - (price * discount / 100);
    }
}
let discount=discountcal(10);
console.log(discount(200));


//closure ->
// jab bhi inner function apne outer function ke variable ko access karta hai to use closure kehte hai
function counter(){
    let count=0;
    return function(){
        count++;
        return count;
    }
}
let cc=counter();
console.log(cc());
console.log(cc());
console.log(cc());

function double(val){
    return val*2;
}
console.log(double(5));
console.log(double(15));

(function(){
    const password="12345";
    console.log(password)
})();
// console.log(password) // error b/c password is not defined here cant access function variable here