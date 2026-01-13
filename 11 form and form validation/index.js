let nam = document.querySelector('#nam');
let form = document.querySelector('form');
// form.addEventListener('submit', function (dets) {
//     dets.preventDefault();
//     if (nam.value.length <= 2) {
//         document.querySelector('#hid').style.display = 'initial';
//     }
//     else {
//         document.querySelector('#hid').style.display = 'none';
//     }
// })
form.addEventListener('submit', function (dets) {
    dets.preventDefault();
    //  const emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;   // regex we can copy from internet or chatgpt
   const userregex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
    let ans =userregex.test('zeeshan')
    console.log(ans)
})