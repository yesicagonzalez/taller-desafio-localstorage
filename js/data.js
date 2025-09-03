document.addEventListener("DOMContentLoaded", (e) => {
    const spanText = document.getElementById("data");
    
    const datoSaved = localStorage.getItem("dato");
    if(datoSaved){
        spanText.textContent = datoSaved;
    }
});
