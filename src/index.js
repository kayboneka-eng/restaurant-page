import initialPageLoad from "./initialPageLoad.js";
import ourMenu from "./menu.js";
import ourContact from "./contact.js";
import "./style.css"
const homeButton= document.querySelector(".home")
const menuButton= document.querySelector(".menu")
const contactButton= document.querySelector(".contact")
homeButton.addEventListener("click",initialPageLoad)
menuButton.addEventListener("click",ourMenu)
contactButton.addEventListener("click",ourContact)
alert("Hellooo!!")