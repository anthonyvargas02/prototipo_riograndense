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

        catalogDescription.textContent =
            "Não foi possível encontrar essa categoria.";

        catalogModels.innerHTML = "";

        catalogEmpty.hidden = false;

        return;
    }

    catalogTitle.textContent = categoria.titulo;
    catalogDescription.textContent = categoria.descricao;

    document.title = `${categoria.titulo} | Riograndense Implementos`;

    catalogCount.textContent =
        `${categoria.modelos.length} modelo(s)`;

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
       ABRIR DETALHES
    ========================= */

    catalogModels.addEventListener("click", event => {

        const button = event.target.closest("[data-model]");

        if (!button) return;

        const modelo = categoria.modelos.find(
            item => item.id === button.dataset.model
        );

        if (!modelo) return;

        abrirModelo(modelo);

    });

    /* =========================
       GALERIA
    ========================= */

    let imagemAtual = 0;
    let imagensModelo = [];

    const mainImage = document.getElementById("model-main-image");
    const thumbnails = document.getElementById("model-thumbnails");

    function atualizarImagem(index) {

        if (!imagensModelo.length) return;

        imagemAtual =
            (index + imagensModelo.length) % imagensModelo.length;

        mainImage.src = imagensModelo[imagemAtual];

        mainImage.alt =
            `${document.getElementById("model-title").textContent} - imagem ${imagemAtual + 1}`;

        thumbnails.innerHTML = "";

        imagensModelo.forEach((imagem, i) => {

            const thumb = document.createElement("img");

            thumb.src = imagem;
            thumb.className = "model-thumbnail";

            if (i === imagemAtual) {
                thumb.classList.add("active");
            }

            thumb.addEventListener("click", () => {
                atualizarImagem(i);
            });

            thumbnails.appendChild(thumb);

        });

    }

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

        document.body.style.overflow = "";

    }

    document.querySelector(".model-modal-close")
        .addEventListener("click", fecharModal);

    document.querySelector(".model-modal-backdrop")
        .addEventListener("click", fecharModal);


    /* =========================
       ATALHOS DO TECLADO
    ========================= */

   document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        // Se os detalhes estiverem abertos, fecha apenas o modal.
        if (modal.classList.contains("active")) {
            fecharModal();
        } 
        
        // Se estiver na lista de modelos, volta para a página inicial.
        else {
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
 