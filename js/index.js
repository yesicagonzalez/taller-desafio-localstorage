const btnText = document.getElementById("buttonText");
const inputText = document.getElementById("inputText");

btnText.addEventListener("click", (e) => {
    const textValue = inputText.value;
    if (textValue) {
        localStorage.setItem("dato", textValue);
        alert('¡Dato almacenado!');
    } else {
        alert('¡No has agregado ningún dato aún!');
    }
});