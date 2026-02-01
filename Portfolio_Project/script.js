// ----------------------------
// CUSTOM CURSOR
// ----------------------------
const cursor = document.querySelector(".cursor");
const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  cursor2.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

const links = document.querySelectorAll("a, button, .btn");
links.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    cursor.style.transform += " scale(1.6)";
    cursor2.style.transform += " scale(1.2)";
  });
  link.addEventListener("mouseleave", () => {
    cursor.style.transform = cursor.style.transform.replace(" scale(1.6)", "");
    cursor2.style.transform = cursor2.style.transform.replace(" scale(1.2)", "");
  });
});

// ----------------------------
// ACTIVE NAV LINK ON SCROLL
// ----------------------------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ----------------------------
// MOBILE MENU TOGGLE
// ----------------------------
const toggleBtn = document.getElementById("toggleBtn");
const mobileMenu = document.getElementById("mobileMenu");

toggleBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// ----------------------------
// SCROLL REVEAL EFFECT
// ----------------------------
const revealElements = document.querySelectorAll(".section, .project-card, .skill-card, .about-card, .timeline-item, .contact-card");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 120) {
      el.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
