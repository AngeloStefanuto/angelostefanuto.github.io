// Atualiza ano do rodapé
const anoSpan = document.getElementById("anoAtual");
if (anoSpan) {
  anoSpan.textContent = new Date().getFullYear();
}

// Botão de alternância de tema (claro/escuro)
const btnTema = document.getElementById("btnTema");
if (btnTema) {
  btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
  });
}

// Exemplo simples de manipulação do DOM:
// adiciona tecnologias dinamicamente em uma lista
const btnAddTech = document.getElementById("btnAddTech");
const listaTech = document.getElementById("listaTech");

if (btnAddTech && listaTech) {
  const tecnologiasExtras = [
    "Bootstrap",
    "Git/GitHub",
    "Banco de Dados",
    "Lógica de Programação",
    "Engenharia de Software"
  ];
  let indice = 0;

  btnAddTech.addEventListener("click", () => {
    if (indice < tecnologiasExtras.length) {
      const li = document.createElement("li");
      li.textContent = tecnologiasExtras[indice];
      listaTech.appendChild(li);
      indice++;
    } else {
      btnAddTech.disabled = true;
      btnAddTech.textContent = "Todas adicionadas";
    }
  });
}
