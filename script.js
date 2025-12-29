const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const overlay = document.getElementById("nav-overlay");

// Toggle menu
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("open");
  if (isOpen) {
    navLinks.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("no-scroll");
  } else {
    navLinks.classList.add("open");
    overlay.classList.add("show");
    document.body.classList.add("no-scroll");
  }
});

// Close menu on overlay click
overlay.addEventListener("click", () => {
  navLinks.classList.remove("open");
  overlay.classList.remove("show");
  document.body.classList.remove("no-scroll");
});

// Smooth scroll & close menu
document.querySelectorAll(".nav-links a, .logo").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior:"smooth", block:"start" });

    navLinks.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("no-scroll");
  });
});

// Sticky navbar & active link
const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section");
const navLinkEls = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  // Sticky
  if(window.scrollY>50) navbar.classList.add("sticky");
  else navbar.classList.remove("sticky");

  // Active link
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    if(window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight){
      current = section.getAttribute("id");
    }
  });
  navLinkEls.forEach(link => {
    link.classList.remove("active");
    if(current && link.getAttribute("href").includes(current)) link.classList.add("active");
  });
});

// Close menu on resize to desktop
window.addEventListener("resize", () => {
  if(window.innerWidth > 768){
    navLinks.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }
});
