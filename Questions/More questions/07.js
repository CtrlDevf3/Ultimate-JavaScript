// Print numbers from 1 to 50,
// Skip numbers divisible by 5 (continue)
// Stop the loop when number > 40 (break)
for (let i = 1; i <= 50; i++) {
  if(i%5===0){
    continue;
  }
  if(i>40){
    break;
  }
  console.log(i)
}