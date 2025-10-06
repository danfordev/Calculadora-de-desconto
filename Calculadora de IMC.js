function calcularimc(){

//Entrada de dados
let pesoAtual = document.getElementById("quilogramas").value;
let centimetros = document.getElementById("centimetros").value;
//Processamento
let imc = pesoAtual  / (centimetros * centimetros);

//Saída
document.getElementById("resultado").textContent = "IMC: " + imc;
}