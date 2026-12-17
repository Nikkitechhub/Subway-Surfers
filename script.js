
const player = document.getElementById("player");
const game = document.getElementById("game");
const objects = document.getElementById("objects");

const scoreText = document.getElementById("score");
const finalScore = document.getElementById("finalScore");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");

const lanes = [26.5, 50, 73.5];

let lane = 1;
let score = 0;
let speed = 5;
let running = false;
let jumping = false;
let sliding = false;

let gameLoop;
let spawnLoop;

function updatePlayer() {
    player.style.left = lanes[lane] + "%";
}

function moveLeft() {
    if (lane > 0) {
        lane--;
        updatePlayer();
    }
}

function moveRight() {
    if (lane < 2) {
        lane++;
        updatePlayer();
    }
}

function jump() {
    if (!running || jumping) return;

    jumping = true;
    player.style.bottom = "145px";

    setTimeout(() => {
        player.style.bottom = "55px";
        jumping = false;
    }, 650);
}

function slide() {
    if (!running || sliding) return;

    sliding = true;
    player.style.fontSize = "30px";

    setTimeout(() => {
        player.style.fontSize = "48px";
        sliding = false;
    }, 600);
}

document.addEventListener("keydown", (e) => {
    if (!running) return;

    if (e.key === "ArrowLeft" || e.key === "a") moveLeft();
    if (e.key === "ArrowRight" || e.key === "d") moveRight();
    if (e.key === "ArrowUp" || e.key === "w") jump();
    if (e.key === "ArrowDown" || e.key === "s") slide();
});

function createObject() {
    if (!running) return;

    const obj = document.createElement("div");
    const isCoin = Math.random() > 0.65;

    obj.className = isCoin ? "coin" : "obstacle";
    obj.innerHTML = isCoin ? "🪙" : "🚧";

    const objectLane = Math.floor(Math.random() * 3);

    obj.style.left = lanes[objectLane] + "%";
    obj.style.top = "-50px";

    objects.appendChild(obj);
}

function updateGame() {
    if (!running) return;

    const playerRect = player.getBoundingClientRect();

    document.querySelectorAll(".obstacle, .coin").forEach(obj => {
        let y = parseFloat(obj.style.top);

        y += speed;
        obj.style.top = y + "px";

        const rect = obj.getBoundingClientRect();

        const hit =
            playerRect.left < rect.right - 8 &&
            playerRect.right > rect.left + 8 &&
            playerRect.top < rect.bottom - 8 &&
            playerRect.bottom > rect.top + 8;

        if (hit) {
            if (obj.classList.contains("coin")) {
                score += 10;
                scoreText.textContent = score;
                obj.remove();
            } else if (
                !jumping &&
                !sliding
            ) {
                endGame();
            }
        }

        if (y > 620) {
            obj.remove();
        }
    });

    score += 0.03;
    scoreText.textContent = Math.floor(score);

    speed += 0.0005;

    gameLoop = requestAnimationFrame(updateGame);
}

function startGame() {
    score = 0;
    speed = 5;
    lane = 1;
    jumping = false;
    sliding = false;
    running = true;

    objects.innerHTML = "";
    scoreText.textContent = "0";

    updatePlayer();

    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");

    cancelAnimationFrame(gameLoop);

    clearInterval(spawnLoop);

    gameLoop = requestAnimationFrame(updateGame);

    spawnLoop = setInterval(createObject, 1100);
}

function endGame() {
    running = false;

    cancelAnimationFrame(gameLoop);
    clearInterval(spawnLoop);

    finalScore.textContent = Math.floor(score);
    gameOverScreen.classList.remove("hidden");
}

document.getElementById("startBtn").addEventListener("click", startGame);

document.getElementById("restartBtn").addEventListener("click", startGame);

updatePlayer();
