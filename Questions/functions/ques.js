// 1 -> Prints if number is even or odd using if-else.
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log('even')
    } else {
        console.log('odd')
    }
}
console.log(checkEvenOdd(4))

// 2-> Returns "Good Morning" or "Good Evening" based on time.
function getGreeting(name) {
    let hour = new Date().getHours();
    let greeting;
    if (hour < 12) {
        greeting = 'good morning'
    } else if (hour < 18) {
        greeting = 'good afternone'
    } else {
        greeting = 'good evening'
    }
    return `${greeting},${name}`
}
console.log(getGreeting('Zeeshan'));

//3 -> isAdult(age) → Returns true if age >= 18 else false.
function isAdult(age) {
    if (age >= 18) {
        return 'true'
    } else {
        return 'false'
    }
}
console.log(isAdult(34))

//4-> getGrade(score) → Returns "A", "B", "C" based on score.
function getGrade(score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    return 'c'
}
console.log(getGrade(70))

//5-> checkLogin(username, password) → Simple if-else validation.
function checkLogin(username, password) {
    if (!username && !password) {
        console.log('Enter pass and username')
    }
    else if (!username) {
        console.log('username')
    }
    else if (!password) {
        console.log('password')
    }
    else {
        console.log('let go to start new journey')
    }
}
console.log(checkLogin('zeeshan', 234234))

//6 -> formatName(first, last) → Returns "First Last" (Standard function)
function formatName(first, last) {
    return first + ' lala ' + last
};
console.log(formatName('zee', 'jab'))

//  7-> arrowAdd = (a,b)=>a+b → Simple arrow function for addition.
let arrowAdd = (a, b) => {
    return a + b;
}
console.log(arrowAdd(4, 5))

// 8 ->arrowCompare = (a,b)=> a>b ? a : b → Returns greater value.
let arrowCompare = (a, b) => a > b ? 'true' : 'False';
console.log(arrowCompare(5, 9))

//checkDiscount(price) → If price > 1000, apply 10% discount.
function checkDiscount(price) {
    let discount = 10;
    if (price > 1000) {
        return price - (discount * price / 100)
    } else {
        return 'No discount'
    }
}
console.log(checkDiscount(1100))

// 9 -> getLanguageMessage(lang) → Returns "Hello" in different languages.
function getLanguageMessage(lang) {
    if (lang == 'english') return 'Hello';
    if (lang == 'hanglish') return 'kaise ho';
    return '???'
}
console.log(getLanguageMessage('hanglish'));

// 10 - >  getDayMessage(day) → Returns weekday or weekend message.
function getDayMessage(day) {
    let workday = ['monday', 'tuesday', 'thursday', 'wensday', 'friday']
    if (workday.includes(day)) {
        console.log('work day')
    } else {
        return 'relax bro'
    }
}
console.log(getDayMessage('monday'))

//11 -> checkNumberSign(num) → "Positive", "Negative", "Zero"
function checkNumberSign(num) {
    if (num > 0) {
        console.log('positive');
    } else if (num === 0) {
        console.log('Zero')
    }
    else {
        console.log('negative')
    }
}
console.log(checkNumberSign(9))

// 12 -> printTable(num) → Prints multiplication table using loop
function printTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(i * num)
    }
}
console.log(printTable(5))
// console.log(printTable(8))
// console.log(printTable(11))
