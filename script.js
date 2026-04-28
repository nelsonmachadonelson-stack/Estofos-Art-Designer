document.addEventListener("DOMContentLoaded", function () {

    // ==========================================================
    // ADICIONA AS TUAS FOTOS AQUI
    // ==========================================================
    const baseDadosFotos = [
         { src: "imagens/cama5.jpg", cat: "cama", desc: "Cama de casal estofada3" },
         { src: "imagens/cama4.jpg", cat: "cama", desc: "Cama de casal estofada2" },
         { src: "imagens/cama3.jpg", cat: "cama", desc: "Cama de casal estofada1" },
         { src: "imagens/cama2.jpg", cat: "cama", desc: "Cama de casal estofada" },
        { src: "imagens/sofa6.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofa5.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofa4.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofa3.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofa1.jpg", cat: "sofa", desc: "Sofá moderno cinza" },
        { src: "imagens/sofa2.jpg", cat: "sofa", desc: "Sofá de pele castanho" },
        { src: "imagens/cama1.jpg", cat: "cama", desc: "Cama de casal estofada5" },
        { src: "imagens/mesa1.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/cadeira1.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        // Para adicionar mais, basta copiar a linha acima e mudar os dados
    ];

    const grid = document.getElementById("grid-fotos");
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");

    // 1. GERAR A GRID AUTOMATICAMENTE
    function gerarGrid() {
        grid.innerHTML = "";
        baseDadosFotos.forEach(foto => {
            const img = document.createElement("img");
            img.src = foto.src;
            img.alt = foto.desc;
            img.className = `item ${foto.cat}`;
            
            // Evento de Zoom
            img.onclick = () => {
                popupImg.src = img.src;
                popup.classList.add("show");
            };
            
            grid.appendChild(img);
        });
    }

    gerarGrid();

    // 2. FILTROS
    window.filtrar = function(categoria) {
        const itens = document.querySelectorAll(".item");
        itens.forEach(item => {
            if (categoria === "todos" || item.classList.contains(categoria)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    };

    // 3. PESQUISA
    document.getElementById("search").addEventListener("input", function() {
        const termo = this.value.toLowerCase();
        const itens = document.querySelectorAll(".item");
        
        itens.forEach(item => {
            const descricao = item.alt.toLowerCase();
            item.style.display = descricao.includes(termo) ? "block" : "none";
        });
    });

    // 4. FECHAR POPUP
    document.querySelector(".close").onclick = () => popup.classList.remove("show");
    popup.onclick = (e) => { if(e.target === popup) popup.classList.remove("show"); };
});