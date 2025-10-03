document.getElementById("btnCalcular").addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const peso = document.getElementById("peso").value;
    const altura = document.getElementById("altura").value;
    const sexo = document.getElementById("sexo").value;

    const resultado = document.getElementById("resultado2");
    const error = document.getElementById("error2");

    resultado.textContent = "";
    error.textContent = "";

    if (!nombre || !edad || !peso || !altura) {
        error.textContent = "Todos los campos son obligatorios.";
        return;
    }

    let tmb;
    if (sexo === "hombre") {
        tmb = 10 * peso + 6.25 * altura - 5 * edad + 5;
    } else {
        tmb = 10 * peso + 6.25 * altura - 5 * edad - 161;
    }

    resultado.textContent = `${nombre}, tu tasa metabólica basal es: ${tmb.toFixed(2)} calorías/día.`;
});
