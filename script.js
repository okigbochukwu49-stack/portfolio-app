// Footer year - updates automatically every year
document.getElementById("year").textContent = new Date().getFullYear();

// Hello button in Contact section
document.getElementById("helloBtn").addEventListener("click", function() {
  document.getElementById("helloMsg").textContent = "Hello! Thanks for visiting my portfolio. Let's build something great together! 🚀";
});

// Mobile menu - shows/hides links on phone
document.getElementById("menuBtn").addEventListener("click", function() {
  document.querySelector(".nav-links").classList.toggle("show");
});

let isDark = false;

function changeColor() {
  if (isDark == false) {
    document.body.style.background = "#111";
    document.body.style.color = "white";
    isDark = true;
  } else {
    document.body.style.background = "white";
    document.body.style.color = "black";
    isDark = false;
  }
}
