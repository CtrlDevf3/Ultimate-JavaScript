// Make a variable marks = 82
// Use switch with true:
// ≥ 90 → "A"
// ≥ 75 → "B"
// ≥ 60 → "C"
// Else → "Fail"
let marks=82;
switch (true) {
    case marks > 90:
        console.log('A');
        break;
    case marks > 75:
        console.log('b');
        break;
    case marks > 65:
        console.log('c');
        break;
    default:
        break;
}