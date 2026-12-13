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

            if (modal.classList.contains("active")) {
                fecharModal();
            } else {
                window.location.href = "../index.html";
            }

        }

        if (modal.classList.contains("active")) {

            if (event.key === "ArrowRight") {
                atualizarImagem(imagemAtual + 1);
            }

            if (event.key === "ArrowLeft") {
                atualizarImagem(imagemAtual - 1);
            }

        }

    });

});