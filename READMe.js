const games = [
"PUBG Mobile",
"PUBG PC",
"Call of Duty Mobile",
"Dota 2",
"CS2",
"Mobile Legends",
"Rainbow Six Siege",
"Rainbow Six Mobile",
"Roblox",
"Point Blank",
"Valorant",
"GTA V",
"eFootball"
];

let selectedGame = "";

const gameList = document.getElementById("gameList");

// tampilkan game
games.forEach(game => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerText = game;

    div.onclick = () => {
        document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
        div.classList.add("active");
        selectedGame = game;
    };

    gameList.appendChild(div);
});

// tombol beli
function order() {
    let id = document.getElementById("playerID").value;
    let nominal = document.getElementById("nominal").value;
    let payment = document.getElementById("payment").value;

    if (!selectedGame || !id || !nominal || !payment) {
        alert("Lengkapi semua data!");
        return;
    }

    document.getElementById("detail").innerHTML =
        "Game: " + selectedGame + "<br>" +
        "ID: " + id + "<br>" +
        "Nominal: " + nominal + "<br>" +
        "Pembayaran: " + payment;

    document.getElementById("popup").classList.add("active");
}

// tutup popup
function closePopup() {
    document.getElementById("popup").classList.remove("active");
}