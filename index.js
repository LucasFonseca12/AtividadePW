let novoConteudo = '';

let tabela;

let dadosAdd = [];

let dadosValor = [];

let dadosQtd = [];


function montarTabela() {
  tabela = `
  <table>
    <tr>
      <th>Índice</th>
      <th>Produto</th>
      <th>Preço(R$)</th>
      <th>Qtd</th>
      <th>Subtotal(R$)</th>
    </tr>
  `;

  for (let i = 0; i < dadosAdd.length; i++) {
    const subtotal = dadosValor[i] * dadosQtd[i];

    tabela += `
      <tr>
        <td>${i}</td>
        <td>${dadosAdd[i]}</td>
        <td>${dadosValor[i]}</td>
        <td>${dadosQtd[i]}</td>
        <td>${subtotal}</td>
      </tr>
    `;
    tabela += `</table>`;
  }
};



function adicionar() {
  const inputA = document.getElementById("entrada").value;
  dadosAdd.push(inputA);

  const inputV = Number(document.getElementById("valor").value);
  dadosValor.push(inputV);

  const inputQ = Number(document.getElementById("qtd").value);
  dadosQtd.push(inputQ);

  novoConteudo = `<p>Produto adicionado. Total cadastrados: ${dadosAdd.length}</p>`;
  document.getElementById("add").innerHTML = novoConteudo;

  montarTabela();

  document.getElementById("titResumo").textContent = '';

  document.getElementById("tab").textContent = '';

  limparInputs();

};



function listar() {
  montarTabela();
  document.getElementById("tab").innerHTML = tabela;
  document.getElementById("add").innerHTML = '';
  document.getElementById("titResumo").innerHTML = '';

  novoTitulo = `<p>Produtos cadastrados</p>`;
  document.getElementById("titResumo").innerHTML = novoTitulo;

  limparInputs();
};


function resumir() {
  const somaQtd = dadosQtd.reduce((acumulador, atual) => acumulador + Number(atual), 0);
  const somaValor = dadosValor.reduce((acumulador, atual, i) => {
    return acumulador + Number(atual) * Number(dadosQtd[i]);
  }, 0);

  novoTitulo2 = `<p>Resumo</p>`;
  novoConteudo = `<p>Total de produtos (linhas): ${dadosAdd.length}<br><br>Total de itens (somando quantidades): ${somaQtd}<br><br>Valor total do estoque: R$ ${somaValor.toFixed(2)}</p>`;

  document.getElementById("add").innerHTML = novoConteudo;
  document.getElementById("titResumo").innerHTML = novoTitulo2;
  document.getElementById("tab").textContent = '';


  limparInputs();
};


function limpar() {
  dadosAdd = [];
  dadosQtd = [];
  dadosValor = [];
  novoConteudo = '';
  tabela = '';
  document.getElementById("titResumo").textContent = '';
  document.getElementById("tab").textContent = '';
  montarTabela();
  document.getElementById('add').innerHTML = 'Todos os produtos foram removidos.';

  limparInputs();
};

function remover() {
  const indice = Number(document.getElementById("remover").value);

  dadosAdd.splice(indice, 1);
  dadosValor.splice(indice, 1);
  dadosQtd.splice(indice, 1);

  indiceTitulo = `<p>Produto removido. Total cadastrados: ${dadosAdd.length}</p>`;
  document.getElementById("add").innerHTML = indiceTitulo;
  document.getElementById("tab").textContent = '';

  montarTabela();



  limparInputs();
}

function limparInputs() {
  document.getElementById("entrada").value = '';
  document.getElementById("valor").value = '';
  document.getElementById("qtd").value = '';
  document.getElementById("remover").value = '';
}