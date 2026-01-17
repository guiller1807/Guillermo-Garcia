function convertir() {
  const valor = parseFloat(document.getElementById("valor").value);
  const origen = document.getElementById("unidadOrigen").value;
  const destino = document.getElementById("unidadDestino").value;

  if (isNaN(valor)) {
    document.getElementById("resultado").innerText = "⚠️ Por favor ingresa un número válido";
    return;
  }

  const factores = {
    km: 1000,
    m: 1,
    cm: 0.01
  };

  const resultado = valor * factores[origen] / factores[destino];

  document.getElementById("resultado").innerText =
    `Resultado: ${resultado} ${destino}`;
}
