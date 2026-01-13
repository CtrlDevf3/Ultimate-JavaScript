// Function
// 1->decleration,2->expression,and 3->arrow Functions
// 1->
// function abcd() {
//     //code
// }
//    2->
// let fnc = function () {

// }
//    3->
// let abcd = () => {

// }

// parameters vs arguments ->
function print(v1) {
    console.log(`${v1} is dancing`)
}
print('horse');
print('donkey');

function add(v1, v2) {  //parameter v1,v2
    console.log(v1 + v2)

}
add(1, 2) // 1,2 are arguments same for below
add(11, 11);
add(11, 14);


// Default ,rest ->
// function add(v1,v2){  //parameter v1,v2
//     console.log(v1+v2)

// }
// add() // not give any argument output:undifined undifined it will assign deffault value to it b/c parameter is variable 


// function add(v1=0,v2=0){  //parameter v1,v2 daffult value assign to it
//     console.log(v1+v2)

// }
// add() // 0


//return ->
// matlab jaha se aaye ho wahi daal denge
function lal() {
    return 12;   //  return will be in function
}






//in future 
//code of your

console.log(lal()); // out code is on line 49 and we call it here


//fist class function ->
// function ko values ki tarah treat kar sekte ha
// let abcd=function(){  // where you write value you also use function
// }
function num(num1) {
    num1();
}
num(function () {
    console.log('hahahah')
})

//higer order func ->
function wow() {
    return function () {
        console.log('Heheheheheh')
    }
}
console.log(wow()());


//pure vs impure func ->
// donot change any outer value same input same output pure func
//Change the outer values or variables
function aaa() {   // pur func
    console.log('ooo0')
}
let aa = 0
function acb() { // impure func
    return aa++;
}

// Closures ->
// function which have another function in it and in another function use any value of parent function
function aabb() {
    let a = 9;
    return function () {
        console.log(a);
    }
};

//lexical scoping
function bbcc() {
    let a = 12; // we can use it in all function
    function ccdd() {
        let b = 14 // we can use it only in  ccdd func
        function ddee() {
            let c = 5; // same for that
        }
    }
}


// IIFE (Immediately Invocked function expression) ->
(
    function () {  // donot give name to function 
        console.log('yee')
    }
)();

// Hoisting difference Between decleration and expression

aab() //call it early from from function and it will be work 


function aab(){   // that is function statment
    console.log('lalala')
}

// abb();    // can't call it befor like func statment and give error no hoisting in that case
// let bb=function abb(){   // that is function expression
//     console.log('lalala')
// }