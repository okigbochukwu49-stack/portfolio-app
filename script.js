// Footer year - only if it exists
let yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Hello button - only if it exists
let helloBtn = document.getElementById("helloBtn");
if (helloBtn) {
  helloBtn.addEventListener("click", function() {
    document.getElementById("helloMsg").textContent = "Hello! Thanks for visiting my portfolio. Let's build something great together! 🚀";
  });
}

// Mobile menu - only if it exists
let menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
  menuBtn.addEventListener("click", function() {
    document.querySelector(".nav-links").classList.toggle("show");
  });
}

// Dark Mode Toggle - THIS IS YOUR BUTTON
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