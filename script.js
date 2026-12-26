// Интерактивность сайта «Северный квартал»
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Фильтрация пространств
  const filterButtons = document.querySelectorAll(".filter-button");
  const listingCards = document.querySelectorAll(".listing-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const selected = button.dataset.filter;
      listingCards.forEach(card => {
        const visible = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !visible);
      });
    });
  });

  // Добавление карточек в избранное
  document.querySelectorAll(".save-button").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      const saved = button.classList.toggle("saved");
      button.textContent = saved ? "♥" : "♡";
      button.setAttribute("aria-label", saved ? "Убрать из избранного" : "Добавить в избранное");
    });
  });

  // Модальное окно
  const modal = document.getElementById("contactModal");
  const openModal = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  };
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  document.querySelectorAll("[data-open-modal]").forEach(button => button.addEventListener("click", openModal));
  document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Демонстрационная отправка формы без передачи данных на сервер
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    if (!form.reportValidity()) return;
    message.textContent = "Спасибо! Форма работает в демонстрационном режиме. Для приёма заявок подключите сервер или сервис форм.";
    form.reset();
  });

  // Кнопка возврата наверх
  const toTop = document.querySelector(".to-top");
  const updateTopButton = () => toTop.classList.toggle("visible", window.scrollY > 600);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Плавное появление контента при прокрутке
  const revealTargets = document.querySelectorAll(".section-kicker, .intro-grid, .intro-stats, .place-card, .architecture-grid, .listing-card, .event-feature");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(item => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
});
