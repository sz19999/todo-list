export class DisplayController {
    #nav;
    #minNav;
    #body;

    constructor() {
        this.#nav = document.querySelector(".nav-bar");
        this.#minNav = document.querySelector(".minimized-nav");
        this.#body = document.querySelector("body");
    }

    toggleNav(isNavDisplayed) {
        if (isNavDisplayed) {
            this.#hideNav();
        }
        else {
            this.#showNav();
        }
    }

    #showNav() {
        this.#nav.classList.remove("hide");
        this.#minNav.classList.add("hide");
        this.#body.style.gridTemplate = "1fr / 250px 1fr";
    }

    #hideNav() {
        this.#nav.classList.add("hide");
        this.#minNav.classList.remove("hide");
        this.#body.style.gridTemplate = "1fr / 35px 1fr";
    }
}