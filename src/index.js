import "./styles.css";
import { DisplayController } from "./displayController.js";
import { NavBar } from "./navbar.js";

const displayController = new DisplayController();
const nav = new NavBar();

const navBtnShrink = document.querySelector(".nav-bar .nav-btn");
const navBtnExpand = document.querySelector(".minimized-nav .nav-btn");

navBtnShrink.addEventListener("click", () => {
    displayController.toggleNav(nav.isDisplayed());
    nav.toggleNavState();
});

navBtnExpand.addEventListener("click", () => {
    displayController.toggleNav(nav.isDisplayed());
    nav.toggleNavState();
});