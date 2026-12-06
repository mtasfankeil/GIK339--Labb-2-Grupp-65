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


// Uppgift 6 - Eventlyssnare
checkbox.addEventListener("change", function () {
  const colorInput = document.getElementById("color");
  box.style.backgroundColor = colorInput.value;
});

for (let i = 0; i < textfields.length; i++) {
  textfields[i].addEventListener("input", handleInput);
}

button.addEventListener("click", function () {
  box.remove();
});