let listaEstudiantes = [
    {nombre: "Ana Torres", edad: 14, curso: "9A"},
    {nombre: "Mateo Ruiz", edad: 15, curso: "10B"},
    {nombre: "Lucía Gómez", edad: 13, curso: "8A"},
    {nombre: "Samuel Díaz", edad: 16, curso: "11A"},
    {nombre: "Valentina Cruz", edad: 14, curso: "9B"}
];

let nombre = document.getElementById("nombre");
let resultado = document.getElementById("resultado");

function buscarEstudiante() {

    let nombreBuscar = nombre.value.trim().toLowerCase();

    if (nombreBuscar === "") {
        resultado.textContent = "Por favor ingrese un nombre";
        resultado.style.color = "red";
        return;
    }

    let encontrado = false;

    for (let i = 0; i < listaEstudiantes.length; i++) {

        let estudianteActual = listaEstudiantes[i];

        if (estudianteActual.nombre.toLowerCase() === nombreBuscar) {

            resultado.innerHTML =
                "Nombre: " + estudianteActual.nombre + "<br>" +
                "Edad: " + estudianteActual.edad + " años<br>" +
                "Curso: " + estudianteActual.curso;

            resultado.style.color = "#3F48F4";
            encontrado = true;
            break;
        }
    }

    if (encontrado === false) {
        resultado.textContent = "Estudiante no encontrado";
        resultado.style.color = "red";
    }
}