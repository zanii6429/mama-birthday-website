// Countdown (set your mama birthday date here)
let birthday = new Date("2026-06-01").getTime();

let x = setInterval(function() {

  let now = new Date().getTime();
  let distance = birthday - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));

  document.getElementById("countdown").innerHTML =
    "⏳ Birthday in " + days + " days";

}, 1000);

// Celebration function
function startCelebration() {
  alert("🎉 Happy Birthday Mama 💖🎂");

  document.getElementById("music").play();

  createBalloons();
}

// Balloons generator
function createBalloons() {
  for (let i = 0; i < 20; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.background = randomColor();
    document.body.appendChild(balloon);
  }
}

function randomColor() {
  let colors = ["red", "blue", "pink", "purple", "orange"];
  return colors[Math.floor(Math.random() * colors.length)];
}