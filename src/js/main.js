import "swiper/css";
import "swiper/css/pagination";

import "../styles/main.scss";

import Swiper from "swiper";
import { A11y, Pagination } from "swiper/modules";

let activeModal = null;
let lastFocusedElement = null;

function setBodyScrollLock(isLocked) {
  document.body.style.overflow = isLocked ? "hidden" : "";
}

const mobileScreen = window.matchMedia("(width < 768px)");
const sliders = document.querySelectorAll(".brands__slider, .prices__table");

function updateSliders() {
  for (const slider of sliders) {
    if (mobileScreen.matches && !slider.swiper) {
      new Swiper(slider, {
        modules: [A11y, Pagination],
        slidesPerView: "auto",
        spaceBetween: 16,
        slidesOffsetAfter: 16,
        pagination: { el: slider.parentElement.querySelector(".swiper-pagination"), clickable: true },
      });
    } else if (!mobileScreen.matches && slider.swiper) {
      slider.swiper.destroy(true, true);
    }
  }
}

updateSliders();
mobileScreen.addEventListener("change", updateSliders);

document.querySelectorAll(".brands__toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.closest(".brands").classList.toggle("brands--expanded");
    button.textContent = expanded ? "Скрыть" : "Показать все";
    button.setAttribute("aria-expanded", expanded);
  });
});

/* Бургер-меню */
const menuBtn = document.querySelector(".header__menu");
const closeBtn = document.querySelector(".sidebar__close");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

const desktop = window.matchMedia("(min-width: 1440px)");

function openSidebar() {
  if (!sidebar || !menuBtn) return;

  sidebar.classList.add("sidebar--open");
  overlay?.classList.add("overlay--open");
  sidebar.setAttribute("aria-hidden", "false");
  sidebar.inert = false;
  menuBtn.setAttribute("aria-expanded", "true");
  menuBtn.setAttribute("aria-label", "Закрыть меню");
  setBodyScrollLock(true);
  closeBtn.focus();
}

function closeSidebar() {
  if (!sidebar) return;

  const wasOpen = sidebar.classList.contains("sidebar--open");

  sidebar.classList.remove("sidebar--open");
  overlay?.classList.remove("overlay--open");
  sidebar.setAttribute("aria-hidden", String(!desktop.matches));
  sidebar.inert = !desktop.matches;

  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Открыть меню");
  }

  if (wasOpen && !activeModal) {
    setBodyScrollLock(false);
    menuBtn.focus();
  }
}

closeSidebar();
desktop.addEventListener("change", closeSidebar);

menuBtn?.addEventListener("click", () => {
  if (sidebar?.classList.contains("sidebar--open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeBtn?.addEventListener("click", closeSidebar);
overlay?.addEventListener("click", closeSidebar);

sidebar?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  if (link.getAttribute("href") === "#") {
    event.preventDefault();
  }

  if (!link.hasAttribute("data-modal-open")) {
    closeSidebar();
  }
});

/* Модальные окна */
const modals = document.querySelectorAll("[data-modal]");

function closeModal() {
  if (!activeModal) return;

  const modalToClose = activeModal;
  activeModal = null;

  modalToClose.classList.remove("modal--open");
  modalToClose.setAttribute("aria-hidden", "true");

  if (sidebar?.classList.contains("sidebar--open")) {
    setBodyScrollLock(true);
  } else {
    setBodyScrollLock(false);
  }

  if (lastFocusedElement && document.contains(lastFocusedElement)) {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll("[data-modal-open]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const modalName = button.dataset.modalOpen;
    const modal = document.querySelector(`[data-modal="${modalName}"]`);

    if (!modal) return;

    event.preventDefault();
    closeSidebar();
    closeModal();

    lastFocusedElement = sidebar.contains(button) && sidebar.inert ? menuBtn : button;
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    setBodyScrollLock(true);
    activeModal = modal;

    const submit = modal.querySelector("button[type='submit']");
    if (submit?.dataset.defaultText) {
      submit.textContent = submit.dataset.defaultText;
    }

    const firstField =
      modal.querySelector("input, textarea, select") ||
      modal.querySelector("[data-modal-close]");
    firstField?.focus();
  });
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

modals.forEach((modal) => {
  const submit = modal.querySelector("button[type='submit']");
  if (submit) {
    submit.dataset.defaultText = submit.textContent;
  }

  modal.querySelector("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = event.currentTarget.querySelector("button[type='submit']");

    if (submitButton) {
      submitButton.textContent = "Готово";
    }

    event.currentTarget.reset();
  });
});

/* Вкладки в блоке «Услуги и сервисы» */
const tabButtons = document.querySelectorAll(".hero__tab--btn");
tabButtons.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (activeModal) {
    closeModal();
  } else if (sidebar?.classList.contains("sidebar--open")) {
    closeSidebar();
  }
});
const more = document.querySelector("#more");
more.addEventListener("click", () => {
  const expanded = document.querySelector("#about-extra").classList.toggle("is-expanded");
  more.setAttribute("aria-expanded", expanded);
  more.querySelector("b").textContent = expanded ? "Скрыть" : "Читать далее";
});
