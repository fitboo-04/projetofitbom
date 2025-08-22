document.addEventListener("DOMContentLoaded", () => {
  const botoesComprar = document.querySelectorAll(".produto button, .promocoes button");
  const modalCheckout = document.getElementById("checkout");
  const fecharCheckout = document.getElementById("fecharCheckout");

  // abre o modal quando clicar em comprar
  botoesComprar.forEach(botao => {
    botao.addEventListener("click", () => {
      modalCheckout.style.display = "block";
    });
  });

  // fecha o modal
  fecharCheckout.addEventListener("click", () => {
    modalCheckout.style.display = "none";
  });
});