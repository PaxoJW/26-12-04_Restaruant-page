import {homeLoad} from "./home-page.js";
import {menuLoad} from "./menu.js";
import {aboutLoad} from "./about.js";

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");

const pageContent = document.querySelector("div#content");

function renderPage(pageName, loadFn) {
    pageContent.classList.remove("home-page", "menu-page", "about-page");
    pageContent.classList.add(`${pageName}-page`);
    pageContent.innerHTML = '';
    loadFn(pageContent)
}



//Here goes the logic to wipe the page clean
// and load the correct page instead
homeBtn.addEventListener("click", () => {
    renderPage("home", homeLoad)
})

menuBtn.addEventListener("click", () => {
    renderPage("menu", menuLoad);
})

aboutBtn.addEventListener("click", () => {
    renderPage("about", aboutLoad);
})