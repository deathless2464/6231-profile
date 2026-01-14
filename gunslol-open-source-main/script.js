/* =========================
   ELEMENTS
========================= */
const body = document.body;

const startScreen = document.getElementById("start-screen");
const startText = document.getElementById("start-text");

const backgroundVideo = document.getElementById("background");
const profileBlock = document.getElementById("profile-block");
const visitorCountEl = document.getElementById("visitor-count");
const profileName = document.getElementById("profile-name");
const profileBio = document.getElementById("profile-bio");

const volumeSlider = document.getElementById("volume-slider");

profileName.textContent = "6231";

const bioText = "Opsec demon • Security  ";
let bioIndex = 0;

function typeBio() {
    if (bioIndex < bioText.length) {
        profileBio.textContent += bioText.charAt(bioIndex);
        bioIndex++;
        setTimeout(typeBio, 40);
    }
}

/* =========================
   VISITOR COUNTER
========================= */
(async function () {
    if (!visitorCountEl) return;

    const STORAGE_KEY = "unique_ip_views";
    const COUNT_KEY = "profile_views_secure";

    let storedIPs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    let views = parseInt(localStorage.getItem(COUNT_KEY) || "0");

    try {
        const res = await fetch("https://api.ipify.org?format=json");
        const data = await res.json();
        const ip = data.ip;

        if (!storedIPs.includes(ip)) {
            storedIPs.push(ip);
            views++;

            localStorage.setItem(STORAGE_KEY, JSON.stringify(storedIPs));
            localStorage.setItem(COUNT_KEY, views);
        }
    } catch (e) {
        views++;
        localStorage.setItem(COUNT_KEY, views);
    }

    let current = 0;
    const target = views;
    const start = performance.now();
    const duration = 900;

    function animate(time) {
        const progress = Math.min((time - start) / duration, 1);
        current = Math.floor(progress * target);
        visitorCountEl.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
})();

/* =========================
   AUDIO & VIDEO
========================= */
const backgroundMusic = new Audio("music.mov");
backgroundMusic.loop = true;

function playBackgroundMusic() {
    backgroundMusic.volume = volumeSlider.value;
    backgroundMusic.play().catch(() => {});
}

/* =========================
   START CLICK HANDLER
========================= */
startText.textContent = "Come in and click";

startScreen.onclick = () => {
    startScreen.style.display = "none";

    profileBlock.style.opacity = "1";

    // Play video, but mute it to avoid double audio
    backgroundVideo.muted = true;
    backgroundVideo.src = "background-music.mp4";
    backgroundVideo.play().catch(() => {});

    // Play separate music
    playBackgroundMusic();

    typeBio();
};

/* =========================
   VOLUME CONTROL
========================= */
volumeSlider.addEventListener("input", () => {
    backgroundMusic.volume = volumeSlider.value;
});
