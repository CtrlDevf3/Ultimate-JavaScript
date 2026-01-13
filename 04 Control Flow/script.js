// if else else if
// switch case
// early return pattern

// if(loggedIn && admin){

// }
// else if(loggedIn){

// }
// else{

// }

let number = 1;  // value we want to check

switch (number) {
    case 1:
        console.log("Case 1: number is 1");
        break;

    case 2:
        console.log("Case 2: number is 2");
        break;

    case 3:
        console.log("Case 3: number is 3");
        break;

    default:
        console.log("Default: number is not 1, 2, or 3");
}

function getval(val) {
    if (val > 90) return "A";
    else if (val > 80) return "B";  //Note: its on you if you use else if || only if like that if(val >80) return "B" it you choice bro
    else if (val > 70) return "C"
    else return "D"     // Note: Also if want to use else or only return  like return "D"
}
console.log("Value is", getval(75))

// Practics
function getgrade(score) {
    if (score >= 90 && score >= 100) {
        return "A+"
    }
    else if (score >= 80 && score >= 89) {
        return 'A'
    }
    else if (score >= 70 && score >= 79) {
        return "b"
    }
    else if (score >= 60 && score >= 69) {
        return 'c'
    }
    else {
        return "Fail"
    }
}
console.log("Grade is", getgrade(70))

//early return another method
function getgrade(score) {
    if (score >= 90 && score >= 100) return "A+";
    if (score >= 80 && score >= 89) return 'A';
    if (score >= 70 && score >= 79) return "b"
    if (score >= 60 && score >= 69) return 'c'
    return "Fail"
}
console.log("With this also same Grade is", getgrade(70))


// ROCK PAPPER SCISSOR GAME
// function rps(user,computer){
//  if(user==='rock' && computer ==='scissor') return 'User Win';
//  if(user==='rock' && computer ==='Papper') return 'Computer Win';
//  if(user==='Scissor' && computer ==='Paper') return 'user Win';
// //  return 'Play game';
// }
// console.log(rps('rock','scissor'))
// console.log(rps('rock','Papper'))
// console.log(rps('Scissor','Papper'))
// ROCK PAPPER SCISSOR GAME
function rps(user, computer) {
    if (user === computer) return "Draw"
    if (user === 'rock' && computer === 'scissor') return 'User Win';
    if (user === 'Scissor' && computer === 'Papper') return 'User Win';
    if (user === 'Papper' && computer === 'rock') return 'User Win';
    return 'Computer Win';
}
console.log(rps('rock', 'rock'))
console.log(rps('rock', 'Papper'))
console.log(rps('Scissor', 'Papper'))
console.log(rps('Scissor', 'rock'))