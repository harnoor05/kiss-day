document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const kissBtn = document.getElementById("kissBtn");
  const welcome = document.getElementById("welcome");
  const kissCard = document.getElementById("kissCard");
  const videoCard = document.getElementById("videoCard");
  const video = document.getElementById("loveVideo");
  const floatContainer = document.querySelector(".float-container");

  let floatInterval;

  startBtn.onclick = () => {
    welcome.style.display = "none";
    kissCard.classList.remove("hidden");
    floatInterval = setInterval(createFloat, 600);
  };

  kissBtn.onclick = () => {
    kissCard.classList.add("hidden");
    videoCard.classList.remove("hidden");
    video.muted = false;
    video.play();
  };

  function createFloat() {
    const el = document.createElement("span");
    el.className = "float";
    el.innerText = Math.random() > 0.5 ? "💋" : "❤️";
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = 4 + Math.random() * 3 + "s";
    floatContainer.appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }
});
