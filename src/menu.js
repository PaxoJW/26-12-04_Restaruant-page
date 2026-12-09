import "./menu-style.css";

export function menuLoad(page) {
    const parag = document.createElement("p");
    parag.innerText = "This is the menu of our restaurant"; 

    page.appendChild(parag);
}