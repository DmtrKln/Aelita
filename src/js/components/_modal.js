// Модалка «Оставить заявку» + попап success
const modalTriggers = document.querySelectorAll(".modal");
const contactOverlay = document.querySelector(".contactUs__overlay");
const contactForm = document.querySelector(".contactUs__form");
const successOverlay = document.querySelector(".success__overlay");

const anyOpen = () =>
  document.querySelector(".contactUs__overlay.active, .success__overlay.active");

const lock = () => document.body.classList.add("modal-open");
const unlock = () => {
  if (!anyOpen()) document.body.classList.remove("modal-open");
};

const openModal = (overlay) => {
  if (!overlay) return;
  overlay.classList.add("active");
  lock();
};
const closeModal = (overlay) => {
  if (!overlay) return;
  overlay.classList.remove("active");
  unlock();
};

modalTriggers.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(contactOverlay);
  })
);

// закрытие модалки: крестик или клик по подложке
contactOverlay?.addEventListener("click", (e) => {
  if (e.target === contactOverlay || e.target.closest(".contactUs__cross")) {
    closeModal(contactOverlay);
  }
});

// отправка формы -> success
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  closeModal(contactOverlay);
  openModal(successOverlay);
  contactForm.reset();
});

// закрытие success: кнопка или подложка
successOverlay?.addEventListener("click", (e) => {
  if (e.target === successOverlay || e.target.closest(".js-success-close")) {
    closeModal(successOverlay);
  }
});

// Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(contactOverlay);
    closeModal(successOverlay);
  }
});
