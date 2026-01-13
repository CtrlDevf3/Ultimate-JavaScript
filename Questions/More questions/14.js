// Print numbers 1–20,
// If divisible by 3 → "Div3",
// If divisible by 5 → "Div5",
// If divisible by both → "Div3Div5"
for (let i = 1; i <= 20; i++) {
 if(i%3===0){
    console.log(i,'divided by 3')
 }
 if(i%5===0){
    console.log(i,'divided by 5')
 }
 if(i%3===0&&i%5===0){
    console.log(i,'divided by 3 and 5')
 }
}