//------------------------------------------
// BASIC OBJECT
//------------------------------------------
let obj = {
    name: "zee",    // key: value
    age: 17
};

console.log(obj.name);      // Access using dot notation → "zee"

let aa = 'name';
console.log(obj[aa]);       // Access using bracket notation → "zee"
// (Useful when key is stored in a variable)


//------------------------------------------
// NESTED OBJECT (Deep Access)
//------------------------------------------
const user = {
    name: 'Zeeshan',
    address: {
        city: 'Hangu',
        pin: '505050',
        location: {
            lat: 23.2,
            lng: 77.4
        }
    }
};

console.log(user.address.location.lng); // Deep access → 77.4


//------------------------------------------
// OBJECT DESTRUCTURING
//------------------------------------------
let { lat, lng } = user.address.location;
console.log(lat, lng); // 23.2 77.4


//------------------------------------------
// LOOPING THROUGH OBJECTS
//------------------------------------------
let obb = {
    name: 'zuuu',
    age: 23,
    email: "232@Gamepad.com"
};

// 1. for-in loop → gives KEYS
for (let key in obb) {
    console.log(obb[key]);  // print values
}

// 2. Object.keys() → returns array of KEYS
console.log(Object.keys(obb));  
// ["name", "age", "email"]

// 3. Object.entries() → returns array of [key, value]
console.log(Object.entries(obb));
// [["name", "zuuu"], ["age", 23], ["email", "232@Gamepad.com"]]


//------------------------------------------
// SPREAD OPERATOR (Shallow Copy)
//------------------------------------------
let obj2 = { ...obb };
// But nested objects still share reference


//------------------------------------------
// DEEP CLONING
//------------------------------------------
const objj = {
    name: 'Zeeshan',
    address: {
        city: 'Hangu',
        pin: '505050',
        location: {
            lat: 23.2,
            lng: 77.4
        }
    }
};

//❌ SHALLOW COPY (bad for nested)
let copy1 = { ...objj };
// copy1.address.city = "Kohat";  // changes original too ❗

//✔️ DEEP COPY (recommended)
let objj2 = JSON.parse(JSON.stringify(objj));
// Now changing objj2 does NOT affect objj


//------------------------------------------
// OPTIONAL CHAINING
//------------------------------------------
// user?.address?.city     → Safe access (no error even if property missing)


//------------------------------------------
// COMPUTED PROPERTIES
//------------------------------------------
let role = "admin";

let obb2 = {
    name: 'zuuu',
    age: 23,
    email: "232@Gamepad.com",
    [role]: "coder"    // key becomes value of variable "role"
};

console.log(obb2);
// Output:
// {
//   name: "zuuu",
//   age: 23,
//   email: "232@Gamepad.com",
//   admin: "coder"
// }


