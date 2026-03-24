const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainBox = document.getElementById("mainBox");

let yesScale = 1;

// Move NO button randomly
function moveNoButton() {
  const container = document.querySelector(".buttons");

  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";

  // Grow YES button
  yesScale += 0.2;
  yesBtn.style.transform = `scale(${yesScale})`;
}

// Trigger when mouse gets close
noBtn.addEventListener("mouseover", moveNoButton);

// ✅ YES button clicked → show your local GIF
yesBtn.addEventListener("click", () => {
  mainBox.innerHTML = `
    <div class="card">
      <h2>YAYYY ❤️</h2>
      <img src="gif/aussie.gif" style="width: 250px; border-radius: 15px;">
    </div>
  `;
});