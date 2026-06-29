/* ====================================== */
/* VARIÁVEIS */
/* ====================================== */

let itens = 0;
let total = 0;
let carrinho = [];

/* ====================================== */
/* PRODUTOS DO NOVO PROJETO */
/* ====================================== */

const produtos = {
  "Bolo de Chocolate": 24.99,
  "Coca-Cola": 6.99,
  "Coxinha": 6.00,
  "Hambúrguer": 22.00,
  "Suco Natural": 6.00
};

/* ====================================== */
/* ABRIR E FECHAR CARRINHO */
/* ====================================== */

function toggleCarrinho() {
  document
    .getElementById("carrinho")
    .classList
    .toggle("ativo");
}

function fecharCarrinho() {
  document
    .getElementById("carrinho")
    .classList
    .remove("ativo");
}

/* ====================================== */
/* ADICIONAR PRODUTO AO CARRINHO */
/* ====================================== */

function adicionarCarrinho(produto) {

  let preco = produtos[produto];

  if (preco === undefined) {
    alert("Produto não encontrado");
    return;
  }

  let produtoNoCarrinho = carrinho.find(item => item.nome === produto);

  if (produtoNoCarrinho) {
    produtoNoCarrinho.quantidade++;
  } else {
    carrinho.push({
      nome: produto,
      preco: preco,
      quantidade: 1
    });
  }

  atualizarCarrinho();
}

/* ====================================== */
/* AUMENTAR QUANTIDADE */
/* ====================================== */

function aumentarQuantidade(produto) {

  let produtoNoCarrinho = carrinho.find(item => item.nome === produto);

  if (produtoNoCarrinho) {
    produtoNoCarrinho.quantidade++;
  }

  atualizarCarrinho();
}

/* ====================================== */
/* DIMINUIR QUANTIDADE */
/* ====================================== */

function diminuirQuantidade(produto) {

  let produtoNoCarrinho = carrinho.find(item => item.nome === produto);

  if (!produtoNoCarrinho) {
    return;
  }

  if (produtoNoCarrinho.quantidade > 1) {
    produtoNoCarrinho.quantidade--;
  } else {
    carrinho = carrinho.filter(item => item.nome !== produto);
  }

  atualizarCarrinho();
}

/* ====================================== */
/* ATUALIZAR CARRINHO */
/* ====================================== */

function atualizarCarrinho() {

  let lista = document.getElementById("lista-carrinho");
  let contador = document.getElementById("contador");
  let totalTela = document.getElementById("total");

  lista.innerHTML = "";

  itens = 0;
  total = 0;

  carrinho.forEach(item => {

    itens += item.quantidade;
    total += item.preco * item.quantidade;

    let produtoHTML = document.createElement("div");

    produtoHTML.classList.add("item-carrinho");

    produtoHTML.innerHTML = `
      <div class="info-produto">
        <h4>${item.nome}</h4>
        <p>R$ ${item.preco.toFixed(2)}</p>
      </div>

      <div class="controle">
        <button onclick="diminuirQuantidade('${item.nome}')">
          -
        </button>

        <span class="quantidade">
          ${item.quantidade}
        </span>

        <button onclick="aumentarQuantidade('${item.nome}')">
          +
        </button>
      </div>
    `;

    lista.appendChild(produtoHTML);
  });

  contador.innerText = itens;
  totalTela.innerText = total.toFixed(2);
}

/* ====================================== */
/* FINALIZAR PEDIDO */
/* ====================================== */

async function finalizarPedido() {

  if (carrinho.length === 0) {
    alert("Carrinho vazio");
    return;
  }

  try {

    const pagamento = await fetch("api/pagamento.php");
    const retornoPagamento = await pagamento.json();

    if (retornoPagamento.status !== "APROVADO") {
      alert("Pagamento recusado");
      return;
    }

    const resposta = await fetch("api/pedidos.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        carrinho: carrinho,
        canalPedido: "SITE"
      })
    });

    const dados = await resposta.json();

    alert("Pagamento aprovado!\n\n" + dados.mensagem);

    if (dados.sucesso) {
      carrinho = [];
      atualizarCarrinho();
      fecharCarrinho();
    }

  } catch (erro) {
    console.log(erro);
    alert("Erro ao finalizar pedido");
  }
}

/* ====================================== */
/* CARREGAR PRODUTOS DO BANCO */
/* ====================================== */

async function carregarProdutos() {
  try {
    const resposta = await fetch("api/produtos.php");
    const produtosBanco = await resposta.json();

    console.log(produtosBanco);

  } catch (erro) {
    console.log("Erro ao carregar produtos", erro);
  }
}

carregarProdutos();