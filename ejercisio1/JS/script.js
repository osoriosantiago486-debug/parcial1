document.getElementById("btnConvertir").addEventListener("click", function () {
    const temp = document.getElementById("temp").value;
    const tipo = document.getElementById("tipo").value;
    const resultado = document.getElementById("resultado1");
    const error = document.getElementById("error1");

    resultado.textContent = "";
    error.textContent = "";

    if (temp === "") {
        error.textContent = "Por favor ingrese una temperatura.";
        return;
    }

    let tempNum = parseFloat(temp);
    let convertido;

    if (tipo === "c") {
        convertido = (tempNum - 32) * (5 / 9);
        resultado.textContent = `${tempNum}°F = ${convertido.toFixed(2)}°C`;
    } else {
        convertido = (tempNum * 9 / 5) + 32;
        resultado.textContent = `${tempNum}°C = ${convertido.toFixed(2)}°F`;
    }
});
