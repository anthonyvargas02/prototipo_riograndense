document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const categoriaId = params.get("categoria");

    const categoria = produtos[categoriaId];

    const catalogTitle = document.getElementById("catalog-title");
    const catalogDescription = document.getElementById("catalog-description");
    const catalogCount = document.getElementById("catalog-count");
    const catalogModels = document.getElementById("catalog-models");
    const catalogEmpty = document.getElementById("catalog-empty");

    const modal = document.getElementById("model-modal");

    if (!categoria) {

        catalogTitle.textContent = "Categoria não encontrada";
        catalogDescription.textContent = "Não foi possível encontrar essa categoria.";
        catalogModels.innerHTML = "";
        catalogEmpty.hidden = false;

        return;
    }

    catalogTitle.textContent = categoria.titulo;
    catalogDescription.textContent = categoria.descricao;

    document.title = `${categoria.titulo} | Riograndense Implementos`;

    catalogCount.textContent = `${categoria.modelos.length} modelo(s)`;

    if (!categoria.modelos.length) {

        catalogModels.innerHTML = "";
        catalogEmpty.hidden = false;

        return;
    }

    catalogEmpty.hidden = true;

    /* =========================
       RENDERIZAÇÃO DOS MODELOS
    ========================= */

    categoria.modelos.forEach(modelo => {

        const card = document.createElement("article");

        card.className = "catalog-card";

        const imagem = modelo.imagens?.[0] || "";

        card.innerHTML = `
            <div class="catalog-card-image">
                ${
                    imagem
                    ? `<img src="${imagem}" alt="${modelo.nome}" loading="lazy">`
                    : `<span>Imagem em atualização</span>`
                }
            </div>

            <div class="catalog-card-content">

                <h3>${modelo.nome}</h3>

                <p>${modelo.descricao}</p>

                <button
                    class="catalog-card-button"
                    data-model="${modelo.id}"
                >
                    Ver detalhes
                </button>

            </div>
        `;

        catalogModels.appendChild(card);

    });

    /* =========================
       GALERIA E IMAGENS
    ========================= */

    let imagemAtual = 0;
    let imagensModelo = [];

    const mainImage = document.getElementById("model-main-image");
    const thumbnails = document.getElementById("model-thumbnails");

    const imageContainer = document.querySelector(".model-image-container");

    /* =========================
   VISUALIZAÇÃO EM TELA CHEIA
========================= */

const lightbox = document.createElement("div");

lightbox.className = "image-lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Fechar">&times;</button>

    <button class="lightbox-prev" aria-label="Imagem anterior">‹</button>

    <img class="lightbox-image" src="" alt="">

    <button class="lightbox-next" aria-label="Próxima imagem">›</button>

    <div class="lightbox-counter"></div>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCounter = lightbox.querySelector(".lightbox-counter");

let lightboxAberto = false;

let escalaImagem = 1;
let posicaoX = 0;
let posicaoY = 0;

let pontosToque = new Map();
let distanciaInicial = 0;
let escalaInicial = 1;

let toqueInicialX = 0;
let toqueInicialY = 0;

function atualizarTransformacao() {

    lightboxImage.style.transform =
        `translate(${posicaoX}px, ${posicaoY}px) scale(${escalaImagem})`;

}

function resetarZoom() {

    escalaImagem = 1;
    posicaoX = 0;
    posicaoY = 0;

    atualizarTransformacao();

}

function abrirLightbox() {

    if (!imagensModelo.length) return;

    if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) {
        return;
    }

    lightboxAberto = true;

    resetarZoom();

    atualizarLightbox();

    lightbox.classList.add("active");

}

function fecharLightbox() {

    lightbox.classList.remove("active");

    lightboxAberto = false;

    pontosToque.clear();

    resetarZoom();

}

function atualizarLightbox() {

    lightboxImage.src = imagensModelo[imagemAtual];

    lightboxImage.alt = mainImage.alt;

    lightboxCounter.textContent =
        `${imagemAtual + 1} / ${imagensModelo.length}`;

}

function navegarLightbox(direcao) {

    atualizarImagem(imagemAtual + direcao);

    resetarZoom();

}

/* =========================
   EVENTOS DO LIGHTBOX
========================= */

// Abrir ao tocar na imagem principal
mainImage.addEventListener("click", abrirLightbox);

// Fechar
lightbox.querySelector(".lightbox-close")
    .addEventListener("click", fecharLightbox);

// Navegação pelas setas
lightbox.querySelector(".lightbox-prev")
    .addEventListener("click", () => navegarLightbox(-1));

lightbox.querySelector(".lightbox-next")
    .addEventListener("click", () => navegarLightbox(1));

// Fechar ao tocar no fundo
lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        fecharLightbox();
    }

});

// Controle de zoom e movimentação
lightboxImage.addEventListener("pointerdown", event => {

    event.preventDefault();

    lightboxImage.setPointerCapture(event.pointerId);

    pontosToque.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY
    });

    if (pontosToque.size === 1) {

        toqueInicialX = event.clientX;
        toqueInicialY = event.clientY;

    }

    if (pontosToque.size === 2) {

        const pontos = [...pontosToque.values()];

        distanciaInicial = Math.hypot(
            pontos[0].x - pontos[1].x,
            pontos[0].y - pontos[1].y
        );

        escalaInicial = escalaImagem;

    }

});

lightboxImage.addEventListener("pointermove", event => {

    if (!pontosToque.has(event.pointerId)) return;

    const pontoAnterior = pontosToque.get(event.pointerId);

    const deslocamentoX = event.clientX - pontoAnterior.x;
    const deslocamentoY = event.clientY - pontoAnterior.y;

    pontosToque.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY
    });

    // Zoom com dois dedos
    if (pontosToque.size === 2) {

        const pontos = [...pontosToque.values()];

        const distanciaAtual = Math.hypot(
            pontos[0].x - pontos[1].x,
            pontos[0].y - pontos[1].y
        );

        if (distanciaInicial > 0) {

            escalaImagem = Math.min(
                4,
                Math.max(
                    1,
                    escalaInicial * distanciaAtual / distanciaInicial
                )
            );

        }

    }

    // Movimentar imagem ampliada
    else if (pontosToque.size === 1 && escalaImagem > 1) {

        posicaoX += deslocamentoX;
        posicaoY += deslocamentoY;

    }

    atualizarTransformacao();

});

function finalizarToque(event) {

    if (!pontosToque.has(event.pointerId)) return;

    pontosToque.delete(event.pointerId);

    // Deslizar para trocar de imagem
    if (pontosToque.size === 0 && escalaImagem === 1) {

        const diferencaX = event.clientX - toqueInicialX;
        const diferencaY = event.clientY - toqueInicialY;

        if (
            Math.abs(diferencaX) > 60 &&
            Math.abs(diferencaX) > Math.abs(diferencaY)
        ) {

            navegarLightbox(diferencaX < 0 ? 1 : -1);

        }

    }

    if (pontosToque.size === 1) {

        const ponto = [...pontosToque.values()][0];

        toqueInicialX = ponto.x;
        toqueInicialY = ponto.y;

    }

}

lightboxImage.addEventListener("pointerup", finalizarToque);
lightboxImage.addEventListener("pointercancel", finalizarToque);

// Duplo toque para ampliar ou retornar
lightboxImage.addEventListener("dblclick", () => {

    if (escalaImagem > 1) {

        resetarZoom();

    } else {

        escalaImagem = 2;

        atualizarTransformacao();

    }

});

    /* =========================
       ZOOM COM LUPA
    ========================= */

    const zoomLens = document.createElement("div");

    zoomLens.classList.add("image-zoom-lens");

    imageContainer.appendChild(zoomLens);

    const zoomLevel = 2.5;

    function configurarZoom() {

        if (!mainImage.src || !mainImage.naturalWidth) {
            zoomLens.style.display = "none";
            return;
        }

        zoomLens.style.backgroundImage = `url("${mainImage.src}")`;

        const larguraImagem = mainImage.clientWidth;
        const alturaImagem = mainImage.clientHeight;

        zoomLens.style.backgroundSize = `
            ${larguraImagem * zoomLevel}px
            ${alturaImagem * zoomLevel}px
        `;
    }

    function fecharZoom() {
        zoomLens.style.display = "none";
    }

    imageContainer.addEventListener("mousemove", event => {

        if (
            window.matchMedia("(hover: none), (pointer: coarse)").matches ||
            !mainImage.src
        ) {
            return;
        }

        const rect = imageContainer.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const larguraLupa = zoomLens.offsetWidth;
        const alturaLupa = zoomLens.offsetHeight;

        const posX = Math.max(
            0,
            Math.min(x - larguraLupa / 2, rect.width - larguraLupa)
        );

        const posY = Math.max(
            0,
            Math.min(y - alturaLupa / 2, rect.height - alturaLupa)
        );

        zoomLens.style.left = `${posX}px`;
        zoomLens.style.top = `${posY}px`;

        const porcentagemX = x / rect.width;
        const porcentagemY = y / rect.height;

        const larguraFundo = mainImage.clientWidth * zoomLevel;
        const alturaFundo = mainImage.clientHeight * zoomLevel;

        zoomLens.style.backgroundPosition = `
            ${-(porcentagemX * larguraFundo - larguraLupa / 2)}px
            ${-(porcentagemY * alturaFundo - alturaLupa / 2)}px
        `;

        zoomLens.style.display = "block";

    });

    imageContainer.addEventListener("mouseleave", fecharZoom);

    mainImage.addEventListener("load", configurarZoom);

    /* =========================
       ATUALIZAR IMAGEM
    ========================= */

    function atualizarImagem(index) {

        if (!imagensModelo.length) return;

        imagemAtual =
            (index + imagensModelo.length) % imagensModelo.length;

            if (lightboxAberto) {
    atualizarLightbox();
    resetarZoom();
}

        fecharZoom();

        mainImage.src = imagensModelo[imagemAtual];

        mainImage.alt =
            `${document.getElementById("model-title").textContent} - imagem ${imagemAtual + 1}`;

        configurarZoom();

        thumbnails.innerHTML = "";

        imagensModelo.forEach((imagem, i) => {

            const thumb = document.createElement("img");

            thumb.src = imagem;
            thumb.className = "model-thumbnail";
            thumb.alt = `Imagem ${i + 1}`;

            if (i === imagemAtual) {
                thumb.classList.add("active");
            }

            thumb.addEventListener("click", () => {
                atualizarImagem(i);
            });

            thumbnails.appendChild(thumb);

        });

    }

    /* =========================
       SETAS DA GALERIA
    ========================= */

    document.querySelector(".model-image-prev")
        .addEventListener("click", () => {
            atualizarImagem(imagemAtual - 1);
        });

    document.querySelector(".model-image-next")
        .addEventListener("click", () => {
            atualizarImagem(imagemAtual + 1);
        });

    /* =========================
       ESPECIFICAÇÕES
    ========================= */

    function renderizarEspecificacoes(especificacoes) {

        const container =
            document.getElementById("model-specifications-list");

        container.innerHTML = "";

        if (!especificacoes || !especificacoes.length) {

            container.innerHTML = `
                <p>
                    Consulte nossa equipe para obter
                    as especificações técnicas deste modelo.
                </p>
            `;

            return;
        }

        especificacoes.forEach(item => {

            const linha = document.createElement("div");

            linha.className = "model-specification";

            linha.innerHTML = `
                <strong>${item.nome}</strong>
                <span>${item.valor}</span>
            `;

            container.appendChild(linha);

        });

    }

    /* =========================
       ABRIR MODELO
    ========================= */

    function abrirModelo(modelo) {

        document.getElementById("model-category").textContent =
            categoria.titulo;

        document.getElementById("model-title").textContent =
            modelo.nome;

        document.getElementById("model-description").textContent =
            modelo.descricao;

        imagensModelo = modelo.imagens || [];

        imagemAtual = 0;

        fecharZoom();

        if (imagensModelo.length) {

            atualizarImagem(0);

        } else {

            mainImage.removeAttribute("src");

            mainImage.alt = "Imagem indisponível";

            thumbnails.innerHTML = "";

        }

        renderizarEspecificacoes(modelo.especificacoes);

        const manualContainer =
            document.getElementById("model-manual-container");

        const manualLink =
            document.getElementById("model-manual-link");

        if (modelo.manual) {

            manualContainer.hidden = false;
            manualLink.href = modelo.manual;

        } else {

            manualContainer.hidden = true;
            manualLink.removeAttribute("href");

        }

        const budgetButton =
            document.getElementById("model-budget-button");

        const mensagem =
            `Olá! Gostaria de solicitar um orçamento para o ${modelo.nome} - ${modelo.descricao}.`;

        budgetButton.href =
            `https://wa.me/5551998803852?text=${encodeURIComponent(mensagem)}`;

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    /* =========================
       FECHAR MODAL
    ========================= */

    function fecharModal() {

        modal.classList.remove("active");

        fecharZoom();

        document.body.style.overflow = "";

    }

    document.querySelector(".model-modal-close")
        .addEventListener("click", fecharModal);

    document.querySelector(".model-modal-backdrop")
        .addEventListener("click", fecharModal);

   /* =========================
   ABRIR DETALHES
========================= */

catalogModels.addEventListener("click", event => {

    const card = event.target.closest(".catalog-card");

    if (!card) return;

    const button = card.querySelector("[data-model]");

    if (!button) return;

    const modelo = categoria.modelos.find(
        item => item.id === button.dataset.model
    );

    if (!modelo) return;

    abrirModelo(modelo);

});

    /* =========================
       ATALHOS DO TECLADO
    ========================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (lightboxAberto) {

            fecharLightbox();

        } else if (modal.classList.contains("active")) {

            fecharModal();

        } else {

            window.location.href = "../index.html";

        }

    }

    if (modal.classList.contains("active") && !lightboxAberto) {

        if (event.key === "ArrowRight") {
            atualizarImagem(imagemAtual + 1);
        }

        if (event.key === "ArrowLeft") {
            atualizarImagem(imagemAtual - 1);
        }

    }

});
});