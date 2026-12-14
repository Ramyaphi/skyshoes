const player = document.getElementById("player");
const game = document.getElementById("game");
const starsArea = document.getElementById("stars");
const message = document.getElementById("message");

const scoreDisplay = document.getElementById("score");
const xpDisplay = document.getElementById("xp");

let x = 100;
let y = 190;
let score = 0;
let gameStarted = false;
let xpEarned = 0;

function updatePlayer() {
    player.style.left = x + "px";
    player.style.top = y + "px";
}

function createStar() {
    const star = document.createElement("div");

    star.className = "star";
    star.textContent = "⭐";

    star.style.left = Math.random() *
        (game.clientWidth - 50) + "px";

    star.style.top = Math.random() *
        (game.clientHeight - 60) + "px";

    starsArea.appendChild(star);
}

function createStars() {
    starsArea.innerHTML = "";

    for (let i = 0; i < 8; i++) {
        createStar();
    }
}

function move(direction) {
    if (!gameStarted) return;

    const maxX = game.clientWidth - player.offsetWidth;
    const maxY = game.clientHeight - player.offsetHeight;

    if (direction === "up") y -= 20;
    if (direction === "down") y += 20;
    if (direction === "left") x -= 20;
    if (direction === "right") x += 20;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    updatePlayer();
    collectStars();
}

function collectStars() {
    const playerRect = player.getBoundingClientRect();
    const stars = document.querySelectorAll(".star");

    stars.forEach(star => {
        const starRect = star.getBoundingClientRect();

        const touching =
            playerRect.left < starRect.right &&
            playerRect.right > starRect.left &&
            playerRect.top < starRect.bottom &&
            playerRect.bottom > starRect.top;

        if (touching) {
            star.remove();

            score++;
            xpEarned += 10;

            scoreDisplay.textContent = score;
            xpDisplay.textContent = xpEarned;

            let oldXP = Number(
                localStorage.getItem("skyshoesXP")
            ) || 0;

            localStorage.setItem(
                "skyshoesXP",
                oldXP + 10
            );

            createStar();
        }
    });
}

function startGame() {
    gameStarted = true;
    score = 0;
    xpEarned = 0;
    x = 100;
    y = 190;

    scoreDisplay.textContent = "0";
    xpDisplay.textContent = "0";

    updatePlayer();
    createStars();

    message.style.display = "none";
}

document.getElementById("startButton")
    .addEventListener("click", startGame);

document.addEventListener("keydown", function(event) {
    const keys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (keys.includes(event.key)) {
        event.preventDefault();
    }

    if (event.key === "ArrowUp") move("up");
    if (event.key === "ArrowDown") move("down");
    if (event.key === "ArrowLeft") move("left");
    if (event.key === "ArrowRight") move("right");
});

document.getElementById("up").onclick = () => move("up");
document.getElementById("down").onclick = () => move("down");
document.getElementById("left").onclick = () => move("left");
document.getElementById("right").onclick = () => move("right");

updatePlayer();
createStars();