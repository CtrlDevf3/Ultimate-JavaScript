const user = [
    {
        name: "Inception",
        pic: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
        bio: "A skilled thief enters dreams to steal secrets and plant ideas deep within the subconscious."
    },
    {
        name: "The Dark Knight",
        pic: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        bio: "Batman faces the Joker, a criminal mastermind spreading chaos in Gotham."
    },
    {
        name: "Joker",
        pic: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        bio: "A failed comedian descends into madness and becomes Gotham’s most feared villain."
    },
    {
        name: "Fight Club",
        pic: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
        bio: "An insomniac office worker forms an underground fight club that spirals out of control."
    },
    {
        name: "The Matrix",
        pic: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        bio: "A hacker discovers the truth about reality and his role in the war against machines."
    },
    {
        name: "Gladiator",
        pic: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        bio: "A betrayed Roman general seeks revenge against the corrupt emperor."
    },
    {
        name: "Titanic",
        pic: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        bio: "A timeless love story unfolds aboard the ill-fated RMS Titanic."
    }
];

//saree user show karna
//filter karna har bar input karne par
//show karna filtered users


const cont=document.querySelector('.container')
function showUser(arr) {
   cont.innerHTML='';
    arr.forEach(user => {
        // Create card
        const card = document.createElement("div");
        card.className = "card";

        // Create image
        const img = document.createElement("img");
        img.src = user.pic;

        // Create blurred layer
        const blurredLayer = document.createElement("div");
        blurredLayer.className = "blurred-layer";

        // Create content container
        const content = document.createElement("div");
        content.className = "content";

        // Create title
        const title = document.createElement("h1");
        title.textContent = user.name;

        // Create description
        const desc = document.createElement("p");
        desc.textContent = user.bio;

        // Append content elements
        content.appendChild(title);
        content.appendChild(desc);

        // Append all to card
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        // Append card any container
       cont.appendChild(card)


    });
}
showUser(user)
let inp = document.querySelector('input');
inp.addEventListener('input', () => {

    let newUser = user.filter((user) => {
        return user.name.includes(inp.value)
    })
    showUser(newUser)
})