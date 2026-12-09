function initialPageLoad(){
    const content = document.querySelector("#content");
    content.replaceChildren();
    const heading= document.createElement("h1");
    heading.textContent= "Welcome to Our Restaurant";
    const paragraph= document.createElement("p1");
    paragraph.textContent="Enjoy Delicious meal";

    content.appendChild(heading);
    content.appendChild(paragraph);
}
export default initialPageLoad;