/*************************************************
 EVENT & EVENT LISTENER (FULL PRACTICE FILE)
*************************************************/

/*
Event: jab koi action hota hai
Event Listener: us action ka response
*/

/*************************************************
 BASIC CLICK & DOUBLE CLICK
*************************************************/

let h1 = document.querySelector('h1');

h1.addEventListener('click', () => {
    h1.style.color = 'green';
});

h1.addEventListener('dblclick', () => {
    h1.style.color = 'yellow';
});

/*************************************************
 INPUT EVENT (LIVE TYPING)
*************************************************/

let inp = document.querySelector('#text');

inp.addEventListener('input', function (e) {
    if (e.data !== null) {
        console.log('Typed:', e.data);
    }
});

/*************************************************
 CHANGE EVENT (SELECT)
*************************************************/

let select = document.querySelector('select');
let h2 = document.querySelector('h2');

select.addEventListener('change', function (e) {
    h2.textContent = `Device Selected: ${e.target.value}`;
});

/*************************************************
 KEYBOARD EVENT (WINDOW)
*************************************************/

let h3 = document.querySelector('h3');

window.addEventListener('keydown', function (e) {
    h3.textContent = e.key === " " ? "Space" : e.key;
});

/*************************************************
 BUTTON → FILE INPUT
*************************************************/

let btn = document.querySelector('#btn');
let file = document.querySelector('#file');

btn.addEventListener('click', () => {
    file.click();
});

file.addEventListener('change', function (e) {
    if (e.target.files.length > 0) {
        btn.textContent = e.target.files[0].name;
    }
});

/*************************************************
 FORM SUBMIT + preventDefault
*************************************************/

let form = document.querySelector('form');
let main = document.querySelector('#main');
let inputs = document.querySelectorAll('input');

form.addEventListener('submit', function (e) {
    e.preventDefault(); // page reload stop

    let card = document.createElement('div');
    card.classList.add('card');

    let img = document.createElement('img');
    img.src = inputs[0].value;

    let name = document.createElement('h3');
    name.textContent = inputs[1].value;

    let title = document.createElement('h5');
    title.textContent = inputs[2].value;

    let bio = document.createElement('p');
    bio.textContent = inputs[3].value;

    card.append(img, name, title, bio);
    main.appendChild(card);

    inputs.forEach(inp => {
        if (inp.type !== 'submit') inp.value = '';
    });
});

/*************************************************
 MOUSE EVENTS
*************************************************/

let mouse = document.querySelector('#mouse');

mouse.addEventListener('mouseover', () => {
    mouse.style.backgroundColor = 'yellow';
});

mouse.addEventListener('mouseout', () => {
    mouse.style.backgroundColor = 'red';
});

window.addEventListener('mousemove', function (e) {
    mouse.style.left = e.clientX + 'px';
    mouse.style.top = e.clientY + 'px';
});

/*************************************************
 EVENT OBJECT
*************************************************/

let box = document.querySelector('#eventBox');

box.addEventListener('click', function (event) {
    console.log('Type:', event.type);
    console.log('Target:', event.target);
});

/*************************************************
 EVENT BUBBLING & CAPTURING
*************************************************/

/*
HTML Structure:
.a
 └── .b
      └── .c
           └── button
*/

let a = document.querySelector('.a');
let b = document.querySelector('.b');
let c = document.querySelector('.c');
let button = document.querySelector('button');

/*
BUBBLING (default: false)
Event bottom → top
*/

button.addEventListener('click', () => {
    console.log('Button Click');
});

c.addEventListener('click', () => {
    console.log('C Click');
});

b.addEventListener('click', () => {
    console.log('B Click');
});

a.addEventListener('click', () => {
    console.log('A Click');
});

/*
CAPTURING (true)
Event top → bottom
*/

a.addEventListener('click', () => {
    console.log('A Capturing');
}, true);

b.addEventListener('click', () => {
    console.log('B Capturing');
}, true);

c.addEventListener('click', () => {
    console.log('C Capturing');
}, true);
