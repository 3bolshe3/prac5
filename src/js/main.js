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

function updateBrandsSwiper() {
  if (mobileScreen.matches && !brandsSwiper) {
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

  if (!mobileScreen.matches && brandsSwiper) {
    brandsSwiper.destroy(true, true);
    brandsSwiper = undefined;
  }
}

updateBrandsSwiper();
mobileScreen.addEventListener("change", updateBrandsSwiper);

const menuBtn = document.querySelector(".header__menu");
const closeBtn = document.querySelector(".sidebar__close");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("sidebar--open");
  overlay.classList.add("overlay--open");
});

closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("sidebar--open");
  overlay.classList.remove("overlay--open");
});
