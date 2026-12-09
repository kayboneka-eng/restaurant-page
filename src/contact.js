function ourContact(){
    const content= document.querySelector("#content")
    content.replaceChildren()
    const phoneNum= document.createElement("p")
    const addressNum= document.createElement("p")
    phoneNum.textContent= "+250 765849033/ +257 74955733"
    addressNum.textContent= "Kigali , kicukiro , 2345"
    content.appendChild(phoneNum)
    content.appendChild(addressNum)
}
export default ourContact;