function validar() {
    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let edad = document.getElementById("edad").value.trim();
    let lenguaje = document.getElementById("lenguaje").value;

    let valido = true;

    document.getElementById("errNombre").textContent = "";
    document.getElementById("errCorreo").textContent = "";
    document.getElementById("errEdad").textContent = "";
    document.getElementById("errLenguaje").textContent = "";

    if (nombre.length < 3) {
        document.getElementById("errNombre").textContent = "El nombre debe tener al menos 3 caracteres.";
        valido = false;
    }

    let expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!expresionCorreo.test(correo)) {
        document.getElementById("errCorreo").textContent = "El correo debe tener un formato válido.";
        valido = false;
    }

    if (edad === "" || edad < 18 || edad > 99) {
        document.getElementById("errEdad").textContent = "La edad debe estar entre 18 y 99.";
        valido = false;
    }

    if (lenguaje === "") {
        document.getElementById("errLenguaje").textContent = "Debe seleccionar un lenguaje.";
        valido = false;
    }

    if (valido) {
        alert("Registro exitoso");
    }
}
