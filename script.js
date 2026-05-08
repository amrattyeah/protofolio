const hiddenElements = document.querySelectorAll(
  ".section, .hero-card, .hero-text"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }

  });
});

hiddenElements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

/* Navbar Shadow on Scroll */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    navbar.style.boxShadow =
      "0 10px 30px rgba(0,0,0,0.3)";
  } else {
    navbar.style.boxShadow = "none";
  }

});