export class NavBar {
    #isDisplayed;

    constructor() {
        this.#isDisplayed = true;
    }

    toggleNavState() {
        this.#isDisplayed = !this.#isDisplayed;
    }

    isDisplayed() {
        return this.#isDisplayed;
    }
}