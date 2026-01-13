//----------------------------------------
// DOM TREE STRUCTURE
//----------------------------------------

// Nodes in the DOM tree:
// - Element: <div>, <p>, <a>, etc.
// - Text: text inside elements
// - Comment: <!-- comment -->

let root = document.documentElement; // <html> root node
console.log(root.childNodes);        // all child nodes (text, comments, elements)
console.log(root.children);          // only child elements


//----------------------------------------
// SELECTING ELEMENTS
//----------------------------------------

// By ID (returns single element)
let id = document.getElementById('abc');

// By class (returns HTMLCollection — live)
let clas = document.getElementsByClassName('abc');

// By CSS selector (first match)
let qs = document.querySelector('.abc');

// By CSS selector (all matches - NodeList)
let qsa = document.querySelectorAll('.abc');


//----------------------------------------
// TEXT / CONTENT ACCESS
//----------------------------------------

let h1 = document.querySelector('h1');

// Only text (ignores hidden elements)
h1.innerText = 'Hello World';

// Only text (ignores CSS, faster)
h1.textContent = 'Hello Everyone';

// Can include HTML tags
h1.innerHTML = '<span style="color:blue">Hello HTML</span>';


//----------------------------------------
// ATTRIBUTE MANIPULATION
//----------------------------------------

let a = document.querySelector('a');

// Get attribute
let href = a.getAttribute('href');

// Set attribute
a.setAttribute('href', 'https://youtube.com');

// Remove attribute
a.removeAttribute('href');


//----------------------------------------
// DYNAMIC DOM MANIPULATION
//----------------------------------------

// Create element
let h2 = document.createElement('h2');
h2.textContent = 'I am a new heading';

// Insert elements
document.body.appendChild(h2);     // Add at the end
document.body.prepend(h2);          // Add at the start

// Remove element
let parentDiv = document.querySelector('div');
let child = parentDiv.querySelector('p');
if(child) parentDiv.removeChild(child);  // remove specific child


//----------------------------------------
// STYLE UPDATE
//----------------------------------------

h2.style.color = 'red';          // direct style
h2.style.fontSize = '24px';

// Class operations
h2.classList.add('myClass');     // add class
h2.classList.remove('myClass');  // remove class
h2.classList.toggle('myClass');  // toggle class


//----------------------------------------
// EXTRAS / COMMON USES
//----------------------------------------

// Loop over NodeList
qsa.forEach(el => {
    el.style.backgroundColor = 'yellow';
});

// Loop over HTMLCollection (convert to array first)
Array.from(clas).forEach(el => el.style.border = '1px solid red');
