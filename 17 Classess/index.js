class CreatePencils {
    constructor(name, company, price, color) {
        this.name = name;
        this.company = company;
        this.price = price;
        this.color = color;
    }
    erase() {
        document.body.querySelectorAll('h1').forEach((ele) => {
            if (ele.style.color === this.color) {
                ele.remove();
            }
        })
    }
    write(text) {
        let h1 = document.createElement('h1');
        h1.textContent = text;
        h1.style.color = this.color;
        document.body.append(h1)

    }
}
let p1 = new CreatePencils('Ztech', 'Zee', 10, 'gold');
let p2 = new CreatePencils('ZNtech', 'khan', 10, 'red');

// extends ,super 
class User {
    constructor(name, address, username, email, role) {
        this.name = name;
        this.address = address;
        this.username = username;
        this.email = email;
        this.role = role;
    }
    write(text) {
        let h2 = document.createElement('h2')
        h2.textContent = `${this.name}:text`;
        document.body.appendChild(h2)
    }
}
let user1 = new User('Zee', 'kohat', 'Zeeshan Ahmad', 'zee@gmail.com', 'developer')
