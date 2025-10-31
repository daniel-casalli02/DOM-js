const botao = document.getElementById("botao");
const titulo = document.getElementById("titulo");
const body = document.body;

botao.addEventListener("click", () => {
  const modoEscuroAtivo = body.classList.toggle("escuro");

  if (modoEscuroAtivo) {
    body.classList.remove("claro");
    titulo.textContent = "Modo Escuro 🌑";
    botao.textContent = "Ativar modo claro ☀️";
  } else {
    body.classList.add("claro");
    titulo.textContent = "Modo Claro ☀️";
    botao.textContent = "Ativar modo escuro 🌑";
  }
});
