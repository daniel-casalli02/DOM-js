const botao = document.getElementById("botao-tema");
const body = document.body;

botao.addEventListener("click", function() {
  if (body.classList.contains("claro")) {
    body.classList.replace("claro", "escuro");
    botao.textContent = "☀️ Modo Claro";
  } else {
    body.classList.replace("escuro", "claro");
    botao.textContent = "🌙 Modo Escuro";
  }
});
