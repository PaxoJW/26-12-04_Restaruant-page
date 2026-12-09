import "./about-style.css";

export function aboutLoad(page) {
    const parag = document.createElement("p");
    parag.innerText = "This is the abbout page of our site"; 

    page.appendChild(parag);
}