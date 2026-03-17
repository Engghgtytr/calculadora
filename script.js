function calcular() {
  let potencia = document.getElementById("potencia").value;
  let tempo = document.getElementById("tempo").value;
  let preco = document.getElementById("preco").value;

  potencia = parseFloat(potencia);
  tempo = parseFloat(tempo);
  preco = parseFloat(preco);

  let energia = (potencia * tempo) / 1000;
  let custo = energia * preco;

  document.getElementById("resultado").innerHTML =
    "Consumo: " + energia.toFixed(2) + " kWh <br>" +
    "Custo: R$ " + custo.toFixed(2);
}