const video = document.getElementById("introVideo");
const intro = document.getElementById("intro");
const site = document.getElementById("site");
const skipBtn = document.getElementById("skipIntro");

function openSite() {
    intro.style.display = "none";
    site.classList.remove("hidden");
}

// Video bitince
if (video) {
    video.onended = openSite;
}

// Atla butonu
if (skipBtn) {
    skipBtn.onclick = openSite;
}

// 🔥 GÜVENLİK: 5 saniye sonra otomatik geç
setTimeout(openSite, 5000);