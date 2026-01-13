//localstorage->
// apke brower ke inder store karna ko ki browser band hone par bhi delete nahi hota 5mb tak data store karta ha
//Store kaise kare-setItem
//datanfetch kaise kare-getItem
//remove kaise kare-removeItem
//update kaise kare-setItem
// localStorage.setItem('name','zeeshan')

// let val=localStorage.getItem('name')
// console.log(val)

// localStorage.removeItem('name')

// localStorage.setItem('name', 'zeeshan') // update,replace set new item 
// localStorage only save String but using json.stringfy() we can do it nos we can save array obj

// localStorage.setItem('name', JSON.stringify(['lala','uff','khan']))
// now after JSON.parse(data) in use
// JSON.parse(localStorage.getItem('name'));


//sessionstorage->
//ye aapka data temporarily store karta hai matlab ki tab hua data gaya
//Store kaise kare-setItem
//datanfetch kaise kare-getItem
//remove kaise kare-removeItem
//update kaise kare-setItem

// sessionStorage.setItem('name','zee')
//all same as localstorage



//cookies->
// ye bhi data store karta hai and aapka data browser ke cookies name ki property mein save hota hai and cookies concept kam data ya light data 4kb tak ke liye hota ha















// let res = document.querySelector('.result')
// let time = 0;

// setInterval(() => {
//     res.textContent = time++;
//     res.style.color = rgb();
//     res.style.backgroundColor = rgb();
     
// }, 500);

// function rgb(){
//     const r=Math.round(Math.random()*256)
//     const g=Math.round(Math.random()*256)
//     const b=Math.round(Math.random()*256)
//     return  `rgb(${r}, ${g}, ${b})`
// }
