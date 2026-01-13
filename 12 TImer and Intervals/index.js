// //setTimeout
// setTimeout(function(){
//     console.log('hello jani')
// },5000)  //structure

// //cleartimout
// let tm=setTimeout(() => {
//     console.log(hey)
// }, 1000);
// clearTimeout(tm);

// let interval=setInterval(() => {
//     console.log('lla')
// }, 3000);
// clearInterval(interval);

let count=10;
setInterval(() => {
    if(count >= 0){
        console.log(count)
        count--;
    }else{
        clearInterval()
    }
}, 1000);
