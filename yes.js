function createBalloon() {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
  
    const colors = ["#ff4d6d", "#ffcc00", "#4da6ff", "#a64dff", "#00cc99"];
    balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
  
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration = (4 + Math.random() * 3) + "s";
  
    balloon.style.width = (40 + Math.random() * 30) + "px";
    balloon.style.height = (60 + Math.random() * 40) + "px";
  
    document.body.appendChild(balloon);
  
    setTimeout(() => {
      balloon.remove();
    }, 7000);
  }
  
  setInterval(createBalloon, 500);