
document.documentElement.classList.add("js-ready");

if (window.lucide) {
    lucide.createIcons();
}

// Menu mobile

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
    nav?.classList.toggle("active");
});

// Animações ao rolar a página

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(elemento => {
    observer.observe(elemento);
});

// Efeito 3D da camisa principal

const hero = document.querySelector(".hero");
const shirt = document.getElementById("hero-shirt");

hero?.addEventListener("mousemove", evento => {

    if (!shirt) return;

    const rect = hero.getBoundingClientRect();

    const x = (evento.clientX - rect.left) / rect.width;
    const y = (evento.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 35;
    const rotateX = (0.5 - y) * 25;

    shirt.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
    `;

});

hero?.addEventListener("mouseleave", () => {

    if (shirt) {
        shirt.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";
    }

});

// Contador do carrinho

function obterCarrinho() {

    try {
        const dados = JSON.parse(
            localStorage.getItem("arquibancada-cart") || "[]"
        );

        return Array.isArray(dados) ? dados : [];

    } catch {
        return [];
    }

}

function atualizarContador() {

    const carrinho = obterCarrinho();

    const quantidade = carrinho.reduce(
        (total, item) => total + item.quantidade, 0
    );

    const contador = document.getElementById("cart-count");

    if (contador) {
        contador.textContent = quantidade;
    }

}

atualizarContador();

// Notificações

let toastTimer;

function mostrarToast(mensagem) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = mensagem;
    toast.classList.add("active");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("active");
    }, 3000);

}

// Newsletter demonstrativa

const newsletter = document.getElementById("newsletter-form");

newsletter?.addEventListener("submit", evento => {

    evento.preventDefault();

    mostrarToast(
        "Cadastro demonstrativo. Integração em breve!"
    );

    function atualizarBanner() {

    const nomes = [
        "Grêmio I 2026",
        "Internacional I 2026/27",
        "Real Madrid I 2026/27",
        "Barcelona I 2026/27"
    ];

    const lista = nomes
        .map(nome => data.find(produto => produto[0] === nome))
        .filter(Boolean);

    const ids = ["heroImg1", "heroImg2", "heroImg3", "heroImg4"];

    ids.forEach((id, index) => {
        const img = document.getElementById(id);
        const produto = lista[index];

        if (!img) return;

        if (produto && produto[5]) {
            img.src = produto[5];
            img.alt = produto[0];
            img.hidden = false;
        } else {
            img.src = "";
            img.alt = "Camisa";
            img.hidden = true;
        }
    });

    /* =========================================
   INTERAÇÃO 3D DA HERO
========================================= */

function ativarHero3D() {

    const area = document.getElementById("hero3dArea");
    const scene = document.getElementById("hero3dScene");

    if (!area || !scene) return;

    area.addEventListener("mousemove", (evento) => {

        const rect = area.getBoundingClientRect();

        const x = evento.clientX - rect.left;
        const y = evento.clientY - rect.top;

        const centroX = rect.width / 2;
        const centroY = rect.height / 2;

        const rotY = ((x - centroX) / centroX) * 10;
        const rotX = ((centroY - y) / centroY) * 8;

        scene.style.transform =
            `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    area.addEventListener("mouseleave", () => {
        scene.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
}

atualizarBanner();
ativarHero3D();
render();
save();

}

});
