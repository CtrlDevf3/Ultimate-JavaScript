//this keyword special keyword hai ,kyuki jaise ki baaki saare keyword ki value ya unka nature sae rehta hai this ki value ya nature badal jaata hai is baat se ki usey kaha use kar rah ha

// globle-scope
console.log(this)   //value is window

//function
function abcd() {
    console.log(this)   // value window hoti hai
}
abcd();

//method ->  Aik aisa function jo object ke andar ho ause method kete hai
// let obj = {
//     name: "harsh",
//     age: '24',
//     sayname: function () {   // if we arrow function then this value will be again window but this time we not using arrow function so it will be object
//         //     function defg(){
//         //         console.log(this.age)   // this case value will be window
//         //     }
//         //     defg();
//         let defg = () => {
//             console.log(this)   //value will object
//         }
//         console.log(defg)
//     }
// };
// obj.sayname();    // value will be object 



// event handler
document.querySelector('h1').addEventListener('click', function () {
    console.log(this);   // in event this will be on which you add event
    console.log((this.style.color = 'red'))
})

// class  
// class Abc {
//     age = 12
//     constructor() {
//         console.log('heyeye');
//         console.log(this.age)  //in this case this will create blank array and then add value to it what you save
//     }
// }
// let val = new Abc();
// console.log(val)

//call,apply ,bind
//function ko call karte waqt aap ket kar skte ho ki uski value kya hogi
let obj2={
    name:'zeeshan',
    age:12
}
function func(a,b,c){
    console.log(this.name)
}
func.call(obj2,1,2,3);  // always function will call
func.call(obj2,[1,2,3]); 
func.bind(obj2,1,2,3);  // bind not run and it create a copy and this it is not run
let fn=func.bind(obj2,1,2,3);  
console.log(fn);
