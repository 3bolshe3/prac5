import "../styles/main.scss";

import "swiper/css";
import "swiper/css/navigation";

import Swiper from "swiper";
import { Navigation } from "swiper/modules";

new Swiper(".swiper", {
  modules: [Navigation],
  loop: true,
  slidesPerView: 1,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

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
