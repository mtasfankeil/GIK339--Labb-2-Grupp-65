// Uppgift 4 - Variabler för DOM-element
const checkbox = document.querySelector("#divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.getElementsByTagName("button")[0];
const box = document.getElementById("emptyDiv");

// Uppgift 5 - Fördefinierad funktion
function handleInput(e) {
  console.log(e.target);

  if (e.target.id === "content") {
    box.innerHTML = e.target.value;
  }
}