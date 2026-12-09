import "./home-style.css";

export function homeLoad(page) {
    const parag = document.createElement("p");
    parag.innerText = "This is the home of our site"; 

    page.appendChild(parag);
}