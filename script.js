// ==========================================================================
// 1. GESTÃO DE DADOS (ARRAY DE OBJETOS)
// ==========================================================================
const dadosCortes = [
    { id: 1, nome: "Picanha", categoria: "bovina", descricao: "O corte mais amado dos brasileiros, com sua icônica camada de gordura que garante maciez.", destaque: true },
    { id: 2, nome: "Tomahawk", categoria: "bovina", descricao: "Um corte imponente que une o contrafilé ao osso da costela, proporcionando sabor extremo.", destaque: true },
    { id: 3, nome: "Prime Rib", categoria: "bovina", descricao: "A parte mais nobre da costela premium, extra suculenta e marmorizada.", destaque: true },
    { id: 4, nome: "Carré de Cordeiro", categoria: "ovina", descricao: "Corte sofisticado e macio, perfeito para grelhados de alta gastronomia.", destaque: false },
    { id: 5, nome: "Ojo de Bife", categoria: "bovina", descricao: "O miolo do bife de tira, famoso pelo alto grau de marmoreio e maciez absurda.", destaque: false }
];

// ==========================================================================
// 2. RENDERIZAÇÃO DINÂMICA DO CONTEÚDO
// ==========================================================================
function renderizarConteudo() {
    const containerCarousel = document.getElementById('carousel-cards');
    const containerGrid = document.getElementById('grid-cortes-container');

    containerCarousel.innerHTML = '';
    containerGrid.innerHTML = '';

    dadosCortes.forEach(corte => {
        // Renderiza favoritos no Carrossel
        if (corte.destaque) {
            const cardItem = document.createElement('div');
            cardItem.className = 'carousel-item';
            cardItem.innerHTML = `
                <article class="card-nobre">
                    <h3>${corte.nome} (Destaque)</h3>
                    <p>${corte.descricao}</p>
                </article>
            `;
            containerCarousel.appendChild(cardItem);
        }

        // Renderiza tudo no Grid de cortes
        const gridItem = document.createElement('article');
        gridItem.className = 'card-nobre';
        gridItem.dataset.categoria = corte.categoria;
        gridItem.innerHTML = `
            <h3>${corte.nome}</h3>
            <p><strong>Categoria:</strong> ${corte.categoria.toUpperCase()}</p>
            <p>${corte.descricao}</p>
        `;
        containerGrid.appendChild(gridItem);
    });
}

// ==========================================================================
// 3. CAMADA DE ACESSIBILIDADE (FONTE E CONTRASTE)
// ==========================================================================
let fontSizeAtual = 100; // Porcentagem

document.getElementById('btn-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
});

document.getElementById('btn-font-increase').addEventListener('click', () => {
    fontSizeAtual += 10;
    document.documentElement.style.fontSize = `${fontSizeAtual}%`;
});

document.getElementById('btn-font-decrease').addEventListener('click', () => {
    if(fontSizeAtual > 80) {
        fontSizeAtual -= 10;
        document.documentElement.style.fontSize = `${fontSizeAtual}%`;
    }
});

// ==========================================================================
// 4. COMPONENTE: CARROSSEL FUNCIONAL
// ==========================================================================
let currentSlide = 0;

function gerenciarCarrossel() {
    const carousel = document.getElementById('carousel-cards');
    const slides = document.querySelectorAll('.carousel-item');
    
    document.getElementById('carousel-next').addEventListener('click', () => {
        if (currentSlide < slides.length - 1) currentSlide++;
        else currentSlide = 0;
        atualizarCarrossel();
    });

    document.getElementById('carousel-prev').addEventListener('click', () => {
        if (currentSlide > 0) currentSlide--;
        else currentSlide = slides.length - 1;
        atualizarCarrossel();
    });

    function atualizarCarrossel() {
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
}

// ==========================================================================
// 5. COMPONENTE: SISTEMA DE ABAS (FILTRO)
// ==========================================================================
function gerenciarAbas() {
    const tabs = document.querySelectorAll('[role="tab"]');
    const itensGrid = document.querySelectorAll('.grid-cortes .card-nobre');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove seleção anterior
            tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
            e.target.setAttribute('aria-selected', 'true');

            const categoriaAlvo = e.target.id.replace('tab-', '');

            // Filtra os cards visualmente
            itensGrid.forEach(item => {
                if (categoriaAlvo === 'todos' || item.dataset.categoria === categoriaAlvo) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================================================
// 6. COMPONENTE: ACORDEÃO (EXPANDABLES)
// ==========================================================================
function gerenciarAcordeao() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            const contentId = header.getAttribute('aria-controls');
            const content = document.getElementById(contentId);
            const icon = header.querySelector('.icon');

            header.setAttribute('aria-expanded', !isExpanded);
            content.hidden = isExpanded;
            icon.textContent = isExpanded ? '+' : '-';
        });
    });
}

// ==========================================================================
// 7. ANIMAÇÕES (SCROLL REVEAL)
// ==========================================================================
function scrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// Inicialização Geral ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    renderizarConteudo();
    gerenciarCarrossel();
    gerenciarAbas();
    gerenciarAcordeao();
    window.addEventListener('scroll', scrollReveal);
    scrollReveal(); // Dispara uma vez no início
});