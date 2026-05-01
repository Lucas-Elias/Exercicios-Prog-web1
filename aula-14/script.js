const produtos = [
    { nome: "Smartphone", preco: 1500, categoria: "eletrônicos" },
    { nome: "Notebook", preco: 3500, categoria: "eletrônicos" },
    { nome: "Cadeira", preco: 500, categoria: "móveis" },
    { nome: "Mesa", preco: 800, categoria: "móveis" },
    { nome: "Fone de Ouvido", preco: 200, categoria: "eletrônicos" }
];

const container = document.getElementById("container");
const btnFiltro = document.getElementById("btn-filtro");
const btnLimpar = document.getElementById("btn-limpar");

produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("card");
    if (produto.categoria !== "eletrônicos") {
        card.classList.add("nao-eletronico");
    }

    card.innerHTML = `
        <h3>${produto.nome}</h3>
        <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
        <p>Categoria: ${produto.categoria}</p>
    `;

    container.appendChild(card);
});

btnFiltro.addEventListener("click", () => {
    const naoEletronicos = document.querySelectorAll(".nao-eletronico");
    naoEletronicos.forEach(card => {
        card.classList.toggle("hidden");
    });
});

btnLimpar.addEventListener("click", () => {
    container.innerHTML = "";
});
