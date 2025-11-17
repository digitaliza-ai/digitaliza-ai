// assets/js/faq.js

class FAQManager {
  constructor() {
    this.faqItems = document.querySelectorAll(".faq-item");
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupAccessibility();
  }

  setupEventListeners() {
    this.faqItems.forEach((item) => {
      const pergunta = item.querySelector(".faq-pergunta");

      pergunta.addEventListener("click", () => {
        this.toggleFAQ(item);
      });

      // Suporte a teclado
      pergunta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.toggleFAQ(item);
        }
      });
    });

    // Fechar FAQ ao clicar fora
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".faq-item")) {
        this.closeAllFAQs();
      }
    });
  }

  setupAccessibility() {
    this.faqItems.forEach((item) => {
      const pergunta = item.querySelector(".faq-pergunta");
      const resposta = item.querySelector(".faq-resposta");

      // Configurar atributos ARIA
      pergunta.setAttribute("role", "button");
      pergunta.setAttribute("aria-expanded", "false");
      pergunta.setAttribute(
        "aria-controls",
        `faq-resposta-${this.getFAQId(item)}`
      );

      resposta.setAttribute("id", `faq-resposta-${this.getFAQId(item)}`);
      resposta.setAttribute("aria-hidden", "true");
    });
  }

  getFAQId(item) {
    return Array.from(this.faqItems).indexOf(item);
  }

  toggleFAQ(item) {
    const isActive = item.classList.contains("active");

    if (isActive) {
      this.closeFAQ(item);
    } else {
      // Fecha outros FAQs abertos
      this.closeAllFAQs();
      this.openFAQ(item);
    }
  }

  openFAQ(item) {
    item.classList.add("active");

    const pergunta = item.querySelector(".faq-pergunta");
    const resposta = item.querySelector(".faq-resposta");

    // Atualizar ARIA
    pergunta.setAttribute("aria-expanded", "true");
    resposta.setAttribute("aria-hidden", "false");

    // Animar a abertura
    this.animateOpen(resposta);

    // Rolar suavemente para a pergunta aberta
    this.scrollToFAQ(item);
  }

  closeFAQ(item) {
    item.classList.remove("active");

    const pergunta = item.querySelector(".faq-pergunta");
    const resposta = item.querySelector(".faq-resposta");

    // Atualizar ARIA
    pergunta.setAttribute("aria-expanded", "false");
    resposta.setAttribute("aria-hidden", "true");

    // Animar o fechamento
    this.animateClose(resposta);
  }

  closeAllFAQs() {
    this.faqItems.forEach((item) => {
      this.closeFAQ(item);
    });
  }

  animateOpen(resposta) {
    // Forçar reflow para garantir a animação
    resposta.style.display = "block";
    void resposta.offsetHeight;

    resposta.style.transition = "max-height 0.3s ease, opacity 0.3s ease";
  }

  animateClose(resposta) {
    resposta.style.transition = "max-height 0.3s ease, opacity 0.3s ease";
  }

  scrollToFAQ(item) {
    const itemTop = item.getBoundingClientRect().top + window.pageYOffset;
    const offset = 100; // Offset para não colar no topo

    window.scrollTo({
      top: itemTop - offset,
      behavior: "smooth",
    });
  }

  // Método para abrir uma FAQ específica por índice (útil para links diretos)
  openFAQByIndex(index) {
    if (this.faqItems[index]) {
      this.closeAllFAQs();
      this.openFAQ(this.faqItems[index]);
    }
  }

  // Método para buscar e abrir FAQ por texto
  searchAndOpenFAQ(searchText) {
    const normalizedSearch = searchText.toLowerCase().trim();

    this.faqItems.forEach((item, index) => {
      const perguntaText = item
        .querySelector(".faq-pergunta")
        .textContent.toLowerCase();
      const respostaText = item
        .querySelector(".faq-resposta")
        .textContent.toLowerCase();

      if (
        perguntaText.includes(normalizedSearch) ||
        respostaText.includes(normalizedSearch)
      ) {
        this.openFAQByIndex(index);
        return;
      }
    });
  }
}

// Inicializar o FAQ quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  const faqManager = new FAQManager();

  // Expor globalmente para uso em outros scripts (opcional)
  window.faqManager = faqManager;

  // Adicionar funcionalidade de busca na URL (ex: ?faq=1)
  const urlParams = new URLSearchParams(window.location.search);
  const faqParam = urlParams.get("faq");

  if (faqParam) {
    // Tentar abrir por índice ou por texto
    const index = parseInt(faqParam);
    if (!isNaN(index)) {
      setTimeout(() => faqManager.openFAQByIndex(index - 1), 500);
    } else {
      setTimeout(() => faqManager.searchAndOpenFAQ(faqParam), 500);
    }
  }
});
