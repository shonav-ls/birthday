// === 🛠️ CONFIG SECTION (Unga Details-ah Inga Mattum Maathunga) ===
const CONFIG = {
    loverName: "Loheth",           // Unga Lover Name
    yourName: "Shona",         // Unga Name
    birthdayDate: "2026-09-04"  // Birthday Date Format (YYYY-MM-DD)
};

// Application Global Variables
let currentSlide = 1;
const totalSlides = 5;

// DOM Elements Loaded Event
document.addEventListener("DOMContentLoaded", () => {
    // Dynamic Names Setup
    document.querySelectorAll('.lover-name-place').forEach(el => el.innerText = CONFIG.loverName);
    document.querySelectorAll('.your-name-place').forEach(el => el.innerText = CONFIG.yourName);
    
    initNavigation();
    initCountdown();
    generateFloatingHearts();
    initCakeBlow();
    initAudioController();
});

// 1. Slide Navigation Control
function initNavigation() {
    const nextButtons = document.querySelectorAll(".btn-next");
    const prevButtons = document.querySelectorAll(".btn-prev");

    nextButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // User interacts -> Auto trigger background audio if paused
            tryAutoPlayAudio();
            if (currentSlide < totalSlides) {
                document.getElementById(`slide-${currentSlide}`).classList.remove("active");
                currentSlide++;
                document.getElementById(`slide-${currentSlide}`).classList.add("active");
            }
        });
    });

    prevButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            if (currentSlide > 1) {
                document.getElementById(`slide-${currentSlide}`).classList.remove("active");
                currentSlide--;
                document.getElementById(`slide-${currentSlide}`).classList.add("active");
            }
        });
    });
}

// 2. Real-Time Countdown Timer Tracker
function initCountdown() {
    const targetTime = new Date(`${CONFIG.birthdayDate}T00:00:00`).getTime();

    function updateTimer() {
        const now = new Date().getTime();
        const difference = targetTime - now;

        if (difference < 0) {
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            return;
        }

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = d < 10 ? "0" + d : d;
        document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
        document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
        document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// 3. Ambient Floating Hearts Vector Engine
function generateFloatingHearts() {
    const bg = document.getElementById("hearts-bg");
    const icons = ["❤️", "💖", "💝", "💕"];
    
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart-particle");
        heart.innerText = icons[Math.floor(Math.random() * icons.length)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
        heart.style.fontSize = (Math.random() * 1 + 1) + "rem";
        
        bg.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 400);
}

// 4. Interactive Candle Extinguish & Wish Reveal
function initCakeBlow() {
    const cake = document.getElementById("cake");
    const candle = document.getElementById("candle");
    const wishes = document.getElementById("cake-wishes");

    cake.addEventListener("click", () => {
        candle.style.opacity = "0";
        setTimeout(() => {
            candle.innerText = "💨";
            candle.style.opacity = "1";
            wishes.classList.add("show");
        }, 300);
    });
}

// 5. Audio Media System Controls
const audio = document.getElementById("bg-music");
const audioBtn = document.getElementById("play-music-btn");

function initAudioController() {
    audioBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            audioBtn.innerText = "⏸️ Music: ON";
        } else {
            audio.pause();
            audioBtn.innerText = "🎵 Music: OFF";
        }
    });
}

function tryAutoPlayAudio() {
    if (audio.paused) {
        audio.play().then(() => {
            audioBtn.innerText = "⏸️ Music: ON";
        }).catch(() => {
            // Auto-play blocked by sandbox restrictions initially, fine to silent catch.
        });
    }
}