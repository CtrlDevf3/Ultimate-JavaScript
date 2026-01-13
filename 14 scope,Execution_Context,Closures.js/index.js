//scope - hai ke aap apne creates variable and function kaha tak kar skte ho

// types -> function scope,globle scope, block scope
// function scope-> function ke andar hi use ho skti hai
// function abcd() {
//     let a = 12
// }
// console.log(a)  // not Allowed
// globle scope-> poore code mein kahi par bhi use ho skti hai aur jo code bhi braces aur function se bahar hai wo globle scope hai
// var  b=10

// block scope-> {} curly braces main hi use ho skti ha
// {}

// Execution Context:memory creation & execution phase
//  js jab bhi function dekta ha tu two phases create karta ha momery creation phase and execution phase.momery ma sare varible etc save hote and execution ma hamra code run hota hai.


// lexial scope vs Dynamic scope 
// js-lexail scoping-> ki aap kaha par physically avilable ho ye poori tarreka se depend karta hai ki app access kro paaoge
// function lexial() {
//     let ab = 3
//     function scope() {
//         console.log(ab)
//     }
// } 
// dynamic scoping-> we not this scoping in js
// let c=12
// function abcd(){
//     console.log(a)
// }
// function defg(){
//     let a=13
//     abcd()
// }
// defg()


// Closures def and how variavle are preserved
// CLosure->hota hao functions jo ki kisi parent fnc ke andar ho aur andar waala function return ho rahA HP,and returning fnc use kare,parent fnc ka koi variable.
// function Closures() {
//     let c = 12
//     return function (){
//         console.log(a)
//     }
// }
// Closures()


//private counter
function countForMe(){
    let c=0;
    return function(){
        c++;
        console.log(c)
    }
}
// countForMe()  first time ececution it give no result
let fnc=countForMe();  // alway save in another
fnc()
fnc()
fnc()
let fnc2=countForMe();
fnc2();


// Encapsulation->
function clicklimiter(){
    let click=0
    return function(){
       if(click < 5){
         click++;
         console.log(`clickes: ${click} times`)
       }else{
        console.log('limit exceded try some time later')
       }
    }
}
let func=clicklimiter()
 func()
 func()
 func()
 func()


