const produtos = [
    {
        nome:"Coxinha",
        preco:5
    },
    {
        nome:"Kibe",
        preco:6
    },
    {
        nome:"Empada",
        preco:7
    }
];

let carrinho = [];

const container =
document.getElementById("produtos");

produtos.forEach(produto=>{

    container.innerHTML += `
        <div class="card">
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2)}</p>

            <button
            onclick="adicionar('${produto.nome}',${produto.preco})">
                Comprar
            </button>
        </div>
    `;
});

function adicionar(nome,preco){

    carrinho.push({
        nome,
        preco
    });

    atualizar();
}

function atualizar(){

    const lista =
    document.getElementById("listaCarrinho");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(item=>{

        total += item.preco;

        lista.innerHTML += `
            <p>
                ${item.nome}
                - R$ ${item.preco.toFixed(2)}
            </p>
        `;
    });

    document.getElementById("total")
    .innerText = total.toFixed(2);
}

function enviarPedido(){

    let mensagem =
    "Olá, gostaria de pedir:%0A";

    carrinho.forEach(item=>{
        mensagem +=
        `• ${item.nome}%0A`;
    });

    window.open(
    `https://wa.me/5583999999999?text=${mensagem}`
    );
}