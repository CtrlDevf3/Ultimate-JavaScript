// Keep asking user for number until he enters 0.
// If he enters negative number → print "Stopped due to negative" and stop
let prom;
do {
prom=prompt('Enter a number');
let num=parseInt(prom);

if(num == 0){
    break;
}
} while (num < 0);