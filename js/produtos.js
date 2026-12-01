
const produtos = [
    {
        id: 1,
        nome: "Grêmio Home",
        categoria: "brasil",
        preco: 189.90,
        imagem: "img/camisas/gremio.png",
        destaque: true
    },
    {
        id: 2,
        nome: "Internacional Home",
        categoria: "brasil",
        preco: 189.90,
        imagem: "img/camisas/inter.png",
        destaque: true
    },
    {
        id: 3,
        nome: "Real Madrid Home",
        categoria: "europa",
        preco: 229.90,
        imagem: "img/camisas/real-madrid.png",
        destaque: true
    },
    {
        id: 4,
        nome: "Barcelona Home",
        categoria: "europa",
        preco: 229.90,
        imagem: "img/camisas/barcelona.png",
        destaque: true
    },
    {
        id: 5,
        nome: "Flamengo Home",
        categoria: "brasil",
        preco: 189.90,
        imagem: "img/camisas/flamengo.png"
    },
    {
        id: 6,
        nome: "Corinthians Home",
        categoria: "brasil",
        preco: 199.90,
        imagem: "img/camisas/corinthians.png"
    },
    {
        id: 7,
        nome: "Manchester City",
        categoria: "europa",
        preco: 219.90,
        imagem: "img/camisas/city.png"
    },
    {
        id: 8,
        nome: "Paris Saint-Germain",
        categoria: "europa",
        preco: 229.90,
        imagem: "img/camisas/psg.png"
    },
    {
        id: 9,
        nome: "Brasil Home",
        categoria: "selecoes",
        preco: 199.90,
        imagem: "img/camisas/brasil.png"
    },
    {
        id: 10,
        nome: "Argentina Home",
        categoria: "selecoes",
        preco: 199.90,
        imagem: "img/camisas/argentina.png"
    },
    {
        id: 11,
        nome: "Portugal Home",
        categoria: "selecoes",
        preco: 199.90,
        imagem: "img/camisas/portugal.png"
    },
    {
        id: 12,
        nome: "França Home",
        categoria: "selecoes",
        preco: 199.90,
        imagem: "img/camisas/franca.png"
    }
];

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function criarCard(produto) {
    return `
        <article class="product-card">

            <div class="product-image">

                ${produto.destaque
                    ? '<span class="product-badge">DESTAQUE</span>'
                    : ''}

                <img src="${produto.imagem}"
                     alt="${produto.nome}"
                     loading="lazy">

            </div>

            <div class="product-info">

                <small>${produto.categoria}</small>

                <h3>${produto.nome}</h3>

                <div class="price">
                    ${moeda(produto.preco)}
                </div>

                <p class="installment">
                    3x de ${moeda(produto.preco / 3)}
                </p>

                <a href="produto.html?id=${produto.id}"
                   class="product-button">
                    VER PRODUTO
                </a>

            </div>

        </article>
    `;
}

const featured = document.getElementById("featured-products");

if (featured) {
    featured.innerHTML = produtos
        .filter(produto => produto.destaque)
        .map(criarCard)
        .join("");
}
