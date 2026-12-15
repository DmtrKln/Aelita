const header = document.querySelector(".header");
const burger = document.querySelector(".header__burger");
const mobileMenu = document.querySelector(".header__mobile");
const menuLinks = document.querySelectorAll(".header__mobile a");
const headerWrapp = document.querySelector(".header__wrapp");
const headerMobileServices = document.querySelector(".header__mobile-services");
const menuHiddenMobile = document.querySelector(".header__menuHiddenMobile");
const headerOurWorks = document.querySelector(".header__our-works ");

if (headerMobileServices) {
  headerMobileServices.addEventListener("click", () => {
    headerMobileServices.classList.toggle("active");
    menuHiddenMobile.classList.toggle("active");
  });
}

if (headerOurWorks) {
  headerOurWorks.addEventListener("mouseenter", () => {
    headerOurWorks.classList.add("active");
  });
  headerOurWorks.addEventListener("mouseleave", () => {
    headerOurWorks.classList.remove("active");
  });
}

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY >= 10);
  });
}
const menu = document.querySelector(".header__menuHidden");

document.querySelectorAll(".header__itemHidden").forEach((item) => {
  const menu = item.querySelector(".header__menuHidden");

  item.addEventListener("mouseenter", () => menu.classList.add("active"));
  item.addEventListener("mouseleave", () => menu.classList.remove("active"));
});

const closeMenu = () => {
  burger?.classList.remove("active");
  mobileMenu?.classList.remove("active");
  document.body.classList.remove("overflow");

  headerWrapp.classList.remove("active");
};

burger?.addEventListener("click", (e) => {
  e.stopPropagation();
  burger.classList.toggle("active");
  mobileMenu?.classList.toggle("active");
  document.body.classList.toggle("overflow");

  headerWrapp.classList.toggle("active");
});

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.matchMedia("(max-width: 1024px)").addEventListener("change", (event) => {
  if (!event.matches && mobileMenu?.classList.contains("active")) closeMenu();
});

const modals = document.querySelectorAll(".header__modal");
const formModal = document.querySelector('.header__modal[data-modal="form"]');
const successModal = document.querySelector(
  '.header__modal[data-modal="success"]',
);
const modalForm = document.querySelector("[data-modal-form]");
const connectBtn = document.querySelector(".header__connect");
const mobileContactBtn = document.querySelector(".header__btnMobile");
const mobileConnect = document.querySelector(".header__mobileConnect");
const modal = document.querySelectorAll(".modal");

const contactUs = document.querySelector(".contactUs");
const contactUsOverlay = document.querySelector(".contactUs__overlay");
const cross = document.querySelector(".contactUs__cross");

function updateScrollLock() {
  const anyOpen =
    mobileMenu?.classList.contains("active") ||
    contactUs?.classList.contains("active");
  document.body.classList.toggle("overflow", anyOpen);
}

// --- модалка ---
function openModal() {
  contactUs?.classList.add("active");
  contactUsOverlay?.classList.add("active");
  updateScrollLock();
}
function closeModal() {
  contactUs?.classList.remove("active");
  contactUsOverlay?.classList.remove("active");
  updateScrollLock();
}
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    contactUs?.classList.remove("active");
    contactUsOverlay?.classList.remove("active");
  }
});

modal.forEach((btn) => {
  btn?.addEventListener("click", openModal);
});

cross?.addEventListener("click", closeModal);
contactUsOverlay?.addEventListener("click", (e) => {
  if (e.target === contactUsOverlay) closeModal();
});

//кукичи

const cookieBanner = document.getElementById("cookie");

const acceptButton = document.getElementById("acceptCookies");

if (cookieBanner && localStorage.getItem("cookiesAccepted")) {
  cookieBanner.style.display = "none";
}

if (acceptButton && cookieBanner) {
  acceptButton.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true");

    cookieBanner.style.display = "none";
  });
}
