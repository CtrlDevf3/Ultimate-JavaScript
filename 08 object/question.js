//create an object for a student with name ,age and isEnrolled.
let std = {
    name: "lala",
    age: 12,
    isEnrolled: true
}

// Can an object key be number or Boolean?try this
let obj = {
    true: "yes",
    42: 'answer'
};
console.log(obj[42])

//Access the value of 'first-name' from thos object:
// let user={
//     'first-name':'harsh',
// }
// user["first-name"]


//Give a dynamic key let key = 'age',how will you access user[key]?
let key = 'age';
let us = {
    [key]: 23
}

//from the object below,print the latitude:
const locations = {
    city: 'bhopal',
    corrandiates: {
        lat: 23.2,
        lng: 77.4
    }
}
// locations.corrandiates.lat
// locations?.corrandiates?.lat


//destructure the city and lat from the location obg above
let { city } = locations;
let { lat } = locations.corrandiates;

//destructure the key 'first-name' as a variable calles firstName
let user = {
    'first-name': 'harsh',
}
let { 'first-name': firstName } = user;

//use for-in loop to log all keys in this object
const course ={
    tittle :"javascript",
    duration:'4 weeks',
};
for (const key in course) {
   console.log(key)
    
}

//Use Object.entries() to print all key-value pairs as:
console.log(Object.entries(course))

//copy with spread opreator
const original = {a:1,b:2};
const copy = {...original}

//what is problem with this
// const obj1={info:{score:80}};
// const clone={...obj1};
// clone.info.score =100;
// console.log(obj1.info.score); // ?               // output: 100


//deep clone the obj1 safely
const obj1={info:{score:80}};
let deep=JSON.parse(JSON.stringify(obj1))
deep.info.score=100
console.log('original:', obj1)
console.log('Copy:', deep)


// rewrite this sefely with optional chaning
const person ={};
console.log(person.profile.name); //🤬
console.log(person?.profile?.name); 

// use a variable to dyanamically assign a property
const ky = 'role'
let oob={
    name:"xee",
    [ky]:"coder"
}