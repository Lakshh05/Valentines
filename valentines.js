const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const container = document.getElementById("container");

// Yes button opens next page
yesBtn.addEventListener("click", function () {
  window.location.href = "yes.html";
});

function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
  
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
  
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
  }
  

// Detect cursor near NO button (before it touches)
document.addEventListener("mousemove", function (e) {
  const noRect = noBtn.getBoundingClientRect();

  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const noCenterX = noRect.left + noRect.width / 2;
  const noCenterY = noRect.top + noRect.height / 2;

  const distance = Math.sqrt(
    Math.pow(mouseX - noCenterX, 2) + Math.pow(mouseY - noCenterY, 2)
  );

  // If cursor is near (within 100px), move button instantly
  if (distance < 120) {
    moveNoButton();
  }
});

// Mobile support (runs away instantly)
noBtn.addEventListener("touchstart", function (e) {
  e.preventDefault();
  moveNoButton();
});