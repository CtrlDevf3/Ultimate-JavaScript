// factories banana, matlab ki aap ek baar blueprint bana do ki har object kaise dikheg ia object ko different neye neye values bana paayege

function Pencil(name, price, color, company) {
    this.name = name;
    this.price = price;
    this.color = color;
    this.company = company
}
Pencil.prototype.write = function (text) {
    let h1 = document.createElement('h1');
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.append(h1)
}
let pencil1 = new Pencil('Ztech', 20, 'blue', 'Ztech');
let pencil2 = new Pencil('Ztech', 20, 'red', 'Ztech');
