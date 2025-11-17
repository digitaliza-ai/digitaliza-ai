document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".tecnologias-track");

  // Otimização para melhor performance
  track.style.willChange = "transform";

  // Adicionar mais tecnologias para um efeito mais contínuo
  const originalItems = track.innerHTML;
  track.innerHTML += originalItems;
});
