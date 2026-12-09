    import meatImage from "./images/meat.jpg";
    import steackImage from "./images/steack.jpg";
    import pizzaImage from "./images/pizza.jpg";
    import hamburgerImage from "./images/hamburger.jpg";
function ourMenu(){
        const content= document.querySelector("#content")
        content.replaceChildren();
        const menuContainer = document.createElement("div");
        menuContainer.classList.add("menu-container");
        const image1= document.createElement("img")
        const image2= document.createElement("img")
        const image3= document.createElement("img")
        const image4= document.createElement("img")
        const div1= document.createElement("div")
        const div2= document.createElement("div")
        const div3= document.createElement("div")
        const div4= document.createElement("div")
        image1.src= meatImage
        image2.src= steackImage
        image3.src= pizzaImage
        image4.src= hamburgerImage
        div1.appendChild(image1)
        div2.appendChild(image2)
        div3.appendChild(image3)
        div4.appendChild(image4)
        content.appendChild(div1)
        content.appendChild(div2)
        content.appendChild(div3)
        content.appendChild(div4)

}
export default ourMenu;