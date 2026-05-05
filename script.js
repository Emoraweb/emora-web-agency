// MENU
function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}

// COOKIE
function acceptCookies() {
  document.getElementById("cookie").style.display = "none";
  localStorage.setItem("cookiesAccepted", true);
}

window.onload = () => {
  if (localStorage.getItem("cookiesAccepted")) {
    document.getElementById("cookie").style.display = "none";
  }
};

// CLOSE MENU
document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("active");
  });
});

// SCROLL ANIMATION
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});