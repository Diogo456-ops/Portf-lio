// ===== LOADER =====
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const nameEl = document.getElementById("typing-name");

  setTimeout(() => {
    preloader.style.display = "none";
    header.classList.add("show");
    startTyping(nameEl, "Diogo Figueiredo Santarelli Dutra");
  }, 800); // espera o loader sumir
});

// ===== TYPING NAME =====
function startTyping(element, text) {
  let i = 0;
  const speed = 90;
  element.classList.add("show");

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      showLinks();
    }
  }
  type();
}

// ===== LINKS FADE-IN =====
function showLinks() {
  const links = document.querySelectorAll(".nav-links a");
  links.forEach((link, idx) => {
    setTimeout(() => link.classList.add("show"), idx * 200);
  });
}

// ===== MENU MOBILE =====
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navbar.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navbar.classList.remove("active");
  });
});

