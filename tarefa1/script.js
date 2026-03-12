const botao = document.getElementById("btn");

botao.addEventListener("click", function () {

const nome = document.getElementById("nome").value;

document.getElementById("mensagem").textContent =
"Ola " +  nome + ", seja bem-vindo!";

});