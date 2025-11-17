// Menu toggle para mobile
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");
  const navLinks = document.querySelectorAll("nav a");
  const menuIcon = menuToggle.querySelector("i");

  // Toggle do menu
  menuToggle.addEventListener("click", function () {
    nav.classList.toggle("active");

    // Alternar entre ícone de hambúrguer e X
    if (nav.classList.contains("active")) {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-times");
      document.body.style.overflow = "hidden";
    } else {
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
      document.body.style.overflow = "";
    }
  });

  // Header scroll effect
  window.addEventListener("scroll", function () {
    const header = document.getElementById("mainHeader");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Fechar menu ao clicar em um link (mobile)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
      document.body.style.overflow = "";
    });
  });

  // Fechar menu ao clicar fora
  document.addEventListener("click", function (event) {
    const isClickInsideNav = nav.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);

    if (
      !isClickInsideNav &&
      !isClickOnToggle &&
      nav.classList.contains("active")
    ) {
      nav.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
      document.body.style.overflow = "";
    }
  });

  // Fechar menu ao redimensionar a tela para desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && nav.classList.contains("active")) {
      nav.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
      document.body.style.overflow = "";
    }
  });

  // Animação de entrada dos elementos
  const fadeElements = document.querySelectorAll(".fade-in");

  const fadeInOnScroll = function () {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
      }
    });
  };

  // Inicialmente esconder elementos com fade-in
  fadeElements.forEach((element) => {
    element.style.opacity = 0;
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  });

  // Verificar elementos visíveis ao carregar e ao scroll
  fadeInOnScroll();
  window.addEventListener("scroll", fadeInOnScroll);
});
