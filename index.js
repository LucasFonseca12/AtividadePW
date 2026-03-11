let produtos = [];
const nomeEl = document.getElementById("nome");
const valorEl = document.getElementById("valor");
const qtdEl = document.getElementById("qtd");
const indRem = document.getElementById("ind");
const saida = document.getElementById("saida");


function limparInputs() {
  nomeEl.value = "";
  valorEl.value = "";
  qtdEl.value = "";
  indRem.value = "";
  nomeEl.focus();
}

function verificarInputs(nome, valor, qtd) {
  if (nome.trim() === "") return "Atribua um nome ao produto.";
  if (!Number.isFinite(valor) || valor <= 0) return "Atribua um preço válido.";
  if (!Number.isInteger(qtd) || qtd <= 0) return "Atribua uma quantidade válida.";
  return null;
}

document.getElementById("adicionar").addEventListener("click", () => {
  const nome = nomeEl.value;
  const valor = Number(valorEl.value);
  const qtd = Number(qtdEl.value);


  const erroInputs = verificarInputs(nome, valor, qtd);
  if (erroInputs) return alert(erroInputs);

  const existente = produtos.find(p => p.nome.toLowerCase() === nome.trim().toLowerCase());
  if (existente) {
    existente.qtd += qtd;
    existente.valor = valor;
    saida.innerHTML = `<p>Produto atualizado: <strong>${existente.nome}</strong> (qtd agora: ${existente.qtd}).</p>`;
  } else {
    produtos.push({ nome: nome.trim(), valor, qtd });
    saida.innerHTML = `<p>Produto adicionado. Total cadastrados: <strong>${produtos.length}</strong></p>`;
  }

  limparInputs();
});

document.getElementById("listar").addEventListener("click", () => {
  if (produtos.length === 0) {
    saida.innerHTML = "<p>Nenhum produto cadastrado.</p>";
    return;
  }

  let html = "<h3>Produtos cadastrados</h3>";
  html += "<table>";
  html += "<tr><th>Índice</th><th>Produto</th><th>Preço (R$)</th><th>Qtd</th><th>Subtotal (R$)</th></tr>";

  for (let i = 0; i < produtos.length; i++) {
    const subtotal = produtos[i].valor * produtos[i].qtd;
    html += `<tr>
          <td>${i}</td>
          <td>${produtos[i].nome}</td>
          <td>${produtos[i].valor.toFixed(2)}</td>
          <td>${produtos[i].qtd}</td>
          <td>${subtotal.toFixed(2)}</td>
        </tr>`;
  }

  html += "</table>";
  saida.innerHTML = html;
});

document.getElementById("resumir").addEventListener("click", () => {
  if (produtos.length === 0) {
    saida.innerHTML = "<p>Nenhum produto cadastrado.</p>";
    return;
  }

  const somaQtd = produtos.reduce((acumulador, atual) => acumulador + atual.qtd, 0);
  const somaValor = produtos.reduce((acumulador, atual) => {
    return acumulador + (atual.valor * atual.qtd);
  }, 0);

  saida.innerHTML = `
        <h3>Resumo</h3>
        <p>Total de produtos (linhas): <strong>${produtos.length}</strong></p>
        <p>Total de itens (somando quantidades): <strong>${somaQtd}</strong></p>
        <p>Valor total do estoque: <strong>R$ ${somaValor.toFixed(2)}</strong></p>
      `;
});

document.getElementById("limpar").addEventListener("click", () => {
  produtos.length = 0;
  saida.innerHTML = "<p>Todos os produtos foram removidos.</p>";
  limparInputs();
  indRem.value = "";
});

document.getElementById("remover").addEventListener("click", () => {
  const idX = Number(indRem.value);

  if (!Number.isInteger(idX) || idX < 0 || idX >= produtos.length) {
    alert("Índice inválido para remoção.");
    return;
  }

  const removido = produtos.splice(idX, 1)[0];
  saida.innerHTML = `<p>Removido: <strong>${removido.nome}</strong>. Restantes: ${produtos.length}</p>`;
  indRem.value = "";
});
