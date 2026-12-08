import "swiper/css";
import "swiper/css/pagination";

import "../styles/main.scss";

import Swiper from "swiper";
import { A11y, Pagination } from "swiper/modules";

const brands = document.querySelector(".brands");
const brandsToggle = document.querySelector(".brands__toggle");
const mobileScreen = window.matchMedia("(max-width: 767px)");
let brandsSwiper;

brandsToggle.addEventListener("click", () => {
  const isExpanded = brands.classList.toggle("brands--expanded");

  brandsToggle.textContent = isExpanded ? "Скрыть" : "Показать все";
  brandsToggle.setAttribute("aria-expanded", isExpanded);
});

if (mobileScreen.matches) {
  brandsSwiper = new Swiper(".brands__slider", {
    modules: [A11y, Pagination],
    slidesPerView: "auto",
    spaceBetween: 16,
    slidesOffsetAfter: 16,
    pagination: {
      el: ".brands__pagination",
      clickable: true,
    },
  });
}

const menuBtn = document.querySelector(".header__menu");
const closeBtn = document.querySelector(".sidebar__close");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

function closeSidebar() {
  sidebar.classList.remove("sidebar--open");
  overlay.classList.remove("overlay--open");
}

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("sidebar--open");
  overlay.classList.add("overlay--open");
});

closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

const modals = document.querySelectorAll("[data-modal]");
let activeModal;

function closeModal() {
  if (!activeModal) return;

  activeModal.classList.remove("modal--open");
  activeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModal = undefined;
}

document.querySelectorAll("[data-modal-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const modalName = button.dataset.modalOpen;
    const modal = document.querySelector(`[data-modal="${modalName}"]`);

    if (!modal) return;

    closeSidebar();
    closeModal();
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    activeModal = modal;
    modal.querySelector("input")?.focus();
  });
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

modals.forEach((modal) => {
  modal.querySelector("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const submit = event.currentTarget.querySelector("button[type='submit']");
    submit.textContent = "Готово";
    event.currentTarget.reset();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
    closeModal();
  }
});
