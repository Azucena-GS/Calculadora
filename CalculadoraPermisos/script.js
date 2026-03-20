let input = document.getElementById("permisos");
let user = document.getElementById("user");
let group = document.getElementById("group");
let other = document.getElementById("other");
let resultadoTexto = document.getElementById("resultadoTexto");


// 🔒 BLOQUEAR TECLAS (solo 0-7 y máximo 3 dígitos)
input.addEventListener("keypress", function (e) {
    let char = String.fromCharCode(e.which);

    // Solo permitir números del 0 al 7
    if (!/[0-7]/.test(char)) {
        e.preventDefault();
    }

    // Máximo 3 caracteres
    if (input.value.length >= 3) {
        e.preventDefault();
    }
});


// 👉 INPUT → SELECTS
input.addEventListener("input", function () {
    let valor = input.value;

    // Si no tiene 3 dígitos aún, no hace nada
    if (valor.length !== 3) {
        resultadoTexto.textContent = "";
        return;
    }

    let userVal = valor[0];
    let groupVal = valor[1];
    let otherVal = valor[2];

    user.value = userVal;
    group.value = groupVal;
    other.value = otherVal;

    actualizarTexto();
});


// 👉 SELECTS → INPUT
user.addEventListener("change", actualizarDesdeSelects);
group.addEventListener("change", actualizarDesdeSelects);
other.addEventListener("change", actualizarDesdeSelects);


function actualizarDesdeSelects() {
    let numero = user.value + group.value + other.value;

    input.value = numero;

    actualizarTexto();
}


// 👉 TEXTO FINAL
function actualizarTexto() {
    let texto = convertirPermiso(user.value) + " " +
                convertirPermiso(group.value) + " " +
                convertirPermiso(other.value);

    resultadoTexto.textContent = "Permisos: (" + texto + ")";
    resultadoTexto.style.color = "green";
}


// 👉 CONVERSIÓN
function convertirPermiso(num) {
    switch (num) {
        case "0": return "---";
        case "1": return "--x";
        case "2": return "-w-";
        case "3": return "-wx";
        case "4": return "r--";
        case "5": return "r-x";
        case "6": return "rw-";
        case "7": return "rwx";
    }
}