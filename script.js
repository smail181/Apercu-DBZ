const canvas = document.getElementById("scratch");
const ctx = canvas.getContext("2d");

// Récupère la vidéo
const video = document.getElementById("video");

// REND LA VIDÉO 4 FOIS PLUS LENTE
video.playbackRate = 0.25; // 0.25 = quatre fois plus lent

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
resize();
window.addEventListener("resize", resize);

let drawing = false;

function getPos(e) {
    if (e.touches && e.touches[0]) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
}

function start(e) {
    drawing = true;
    draw(e);
}

function stop() {
    drawing = false;
}

function draw(e) {
    if (!drawing) return;

    const pos = getPos(e);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 80, 0, Math.PI * 2);
    ctx.fill();
}

// Souris
canvas.addEventListener("mousedown", start);
canvas.addEventListener("mouseup", stop);
canvas.addEventListener("mouseleave", stop);
canvas.addEventListener("mousemove", draw);

// Tactile
canvas.addEventListener("touchstart", start);
canvas.addEventListener("touchend", stop);
canvas.addEventListener("touchcancel", stop);
canvas.addEventListener("touchmove", draw);

// RESET AUTOMATIQUE TOUTES LES 5 MINUTES
setInterval(() => {
    // Remet le fond noir
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Remet la vidéo au début
    video.currentTime = 0;
}, 5 * 60 * 1000);

// RESET MANUEL AVEC LA TOUCHE "R"
document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "r") {
        // Remet le fond noir
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Remet la vidéo au début
        video.currentTime = 0;
    }
});
