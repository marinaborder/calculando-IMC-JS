function calcularimc(){

  //entrada de daddos
  const peso = document.getElementById("peso").value;
  const altura = document.getElementById("altura").value;

  //Processamento
  const resultado = peso / (altura * altura);
  const imc = resultado.toFixed(2); 

  //Saída
  document.getElementById("resultado").textContent = "O IMC é de " + imc;

  if (imc < 18.5){
    document.getElementById("parametro").style.color = "blue";
    document.getElementById("parametro").textContent = "Baixo Peso";
  }

  if (imc > 18.5 && imc < 24.9){
    document.getElementById("parametro").style.color = "green";
    document.getElementById("parametro").textContent = "Peso Normal";
  }

  if (imc > 25 && imc < 29.9){
    document.getElementById("parametro").style.color = "yellow";
    document.getElementById("parametro").textContent = "Excesso de Peso";
  }

  if (imc >= 30){
    document.getElementById("parametro").style.color = "orange";
    document.getElementById("parametro").textContent = "Obesidade";
  }

  if (imc > 35){
    document.getElementById("parametro").style.color = "red";
    document.getElementById("parametro").textContent = "Obesidade Extrema";
  }
}