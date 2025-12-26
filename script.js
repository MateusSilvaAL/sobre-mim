const botao = document.getElementById("btnToggle");
const info = document.getElementById("extraInfo");

botao.addEventListener("click", () => {
    if (info.style.display === "none" || info.style.display === "") {
        info.style.display = "block";
        botao.textContent = "Esconder informações";
    } else {
        info.style.display = "none";
        botao.textContent = "Mostrar mais";
    }
});
