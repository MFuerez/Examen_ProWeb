document.addEventListener("DOMContentLoaded", () => {
    console.log("JS cargado correctamente");

    // Ejemplo: mostrar alerta al enviar formulario
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", (e) => {
            const confirmar = confirm("¿Deseas enviar el formulario?");
            if (!confirmar) {
                e.preventDefault();
            }
        });
    }
});