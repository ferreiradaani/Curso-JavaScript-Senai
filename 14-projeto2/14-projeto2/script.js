// array dos produtos

const produtos = [
    {
        id: 1,
        nome: "Hamburguer",
        preco: 25.00,
        imagem: "🍔"
    },
    {
        id: 2,
        nome: "pizza",
        preco: 40.00,
        imagem: "🍕"
    },
    {
        id: 3,
        nome: "Batata Frita",
        preco: 12.00,
        imagem: "🍟"
    },
    {
        id: 4,
        nome: "Refrigerante",
        preco: 8.00,
        imagem: "🥤"
    }
]

// criando o array de carrinho
let carrinho = []

// criando função 

function mostrarProdutos() {
    // selecionando a lista do HTML 
    let lista = document.querySelector("#lista-produtos")

    // percorrer o array, vamos utilizar o for

    for(let i = 0; i < produtos.length; i++) {
        lista.innerHTML += `
            <div class='produto'>
                <div class="imagem">${produtos[i].imagem}</div>
                <h3>${produtos[i].nome}<//h3>
                <p>R$ ${produtos[i].preco.toFixed(2).replace('.',',')}</p> 
                <button id="${produtos[i].id}">
                    Adicionar ao carinho
                </button>
            </div>
        `
    }

    // adicionar evento de clique nos botões
    for(let i = 0; i < produtos.length; i++) {
        let botao = document.getElementById(produtos[i].id)
        botao.addEventListener('click', function(){
            // adicionando todo objeto (produto)
            adicionarCarrinho(produtos[i].id)
        })

    }

}

function adicionarCarrinho(id) {
    for(let i = 0; i < produtos.length; i++){
        // condição
        if(produtos[i].id === id) {
            carrinho.push(produtos[i])
        }
    }
    mostrarCarrinho()
}

// função para mostrar no carrinho
function mostrarCarrinho(id) {
    const lista = document.querySelector('#lista-carrinho')
    let somaTotalCarinho = 0

    lista.innerHTML = ''

    for(let i = 0; i < carrinho.length; i++){
        lista.innerHTML += `
            <div class='item-carrinho'>
                <p>${carrinho[i].imagem} ${carrinho[i].nome}</p>
                <strong>
                    R$ ${carrinho += carrinho[i].preco.toFixed(2).replace(".",",")}
            </div> 
        `
        somaTotalCarinho += carrinho[i].preco
    }

}

// chamar a função para mostrar os produtos
mostrarProdutos()
mostrarCarrinho()

