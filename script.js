const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 300;

document.body.innerHTML = `
    <h1>☁️ Cloud Jump</h1>
    <p id="score">Puntos: 0 | Velocidad: 5</p>
`;

document.body.appendChild(canvas);

const player = {
    x: 80,
    y: 210,
    width: 55,
    height: 40,
    velocity: 0,
    jumping: false
};

let obstacles = [];
let score = 0;
let speed = 5;
let gameOver = false;
let frame = 0;

function jump() {
    if (gameOver) {
        restart();
        return;
    }

    if (!player.jumping) {
        player.velocity = -13;
        player.jumping = true;
    }
}

canvas.addEventListener("pointerdown", jump);
document.addEventListener("keydown", e => {
    if (e.code === "Space" || e.code === "ArrowUp") {
        jump();
    }
});

function restart() {
    score = 0;
    speed = 5;
    obstacles = [];
    frame = 0;
    gameOver = false;

    player.y = 210;
    player.velocity = 0;
    player.jumping = false;

    loop();
}

function loop() {
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Suelo
    ctx.fillStyle = "#8acb80";
    ctx.fillRect(0, 255, 800, 4);

    // Gravedad
    player.velocity += 0.65;
    player.y += player.velocity;

    if (player.y >= 210) {
        player.y = 210;
        player.velocity = 0;
        player.jumping = false;
    }

    // Nube
    ctx.font = "42px Arial";
    ctx.fillText("☁️", player.x, player.y + 35);

    // Obstáculos
    frame++;

    if (frame % 95 === 0) {
        obstacles.push({
            x: 800,
            y: 220,
            width: 25,
            height: 35
        });
    }

    obstacles.forEach(ob => {
        ob.x -= speed;

        ctx.fillStyle = "#32934a";
        ctx.fillRect(ob.x, ob.y, ob.width, ob.height);

        if (
            player.x + 45 > ob.x &&
            player.x + 10 < ob.x + ob.width &&
            player.y + 30 > ob.y
        ) {
            gameOver = true;
        }
    });

    obstacles = obstacles.filter(ob => ob.x > -40);

    // Puntuación
    score++;

    speed = 5 + Math.floor(score / 100);

    document.getElementById("score").textContent =
        "Puntos: " + Math.floor(score / 5) +
        " | Velocidad: " + speed;

    if (gameOver) {
        ctx.fillStyle = "#e74c3c";
        ctx.font = "bold 42px Arial";
        ctx.fillText("GAME OVER", 275, 130);

        ctx.font = "22px Arial";
        ctx.fillStyle = "#333";
        ctx.fillText("Toca la pantalla para volver a jugar", 200, 175);
        return;
    }

    requestAnimationFrame(loop);
}

loop();
      
