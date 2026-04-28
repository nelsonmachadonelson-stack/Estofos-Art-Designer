document.addEventListener("DOMContentLoaded", function () {

    // ==========================================================
    // ADICIONA AS TUAS FOTOS AQUI
    // ==========================================================
    const baseDadosFotos = [
         { src: "imagens/camas/cama5.jpg", cat: "cama", desc: "Cama de casal estofada3" },
         { src: "imagens/camas/cama4.jpg", cat: "cama", desc: "Cama de casal estofada2" },
         { src: "imagens/camas/cama3.jpg", cat: "cama", desc: "Cama de casal estofada1" },
         { src: "imagens/camas/cama2.jpg", cat: "cama", desc: "Cama de casal estofada" },
         { src: "imagens/camas/cama1.jpg", cat: "cama", desc: "Cama de casal estofada5" },
         { src: "imagens/camas/cama6.jpg", cat: "cama", desc: "Cama de casal estofada5" },
         { src: "imagens/camas/cama7.jpg", cat: "cama", desc: "Cama de casal estofada5" },
         { src: "imagens/camas/cama8.jpg", cat: "cama", desc: "Cama de casal estofada5" },
         { src: "imagens/camas/cama9.jpg", cat: "cama", desc: "Cama de casal estofada5" },
         { src: "imagens/camas/cama10.jpg", cat: "cama", desc: "Cama de casal estofada5" },
        { src: "imagens/sofas/sofa6.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa5.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa4.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa3.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa1.jpg", cat: "sofa", desc: "Sofá moderno cinza" },
        { src: "imagens/sofas/sofa2.jpg", cat: "sofa", desc: "Sofá de pele castanho" },
        { src: "imagens/sofas/sofa7.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa8.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa9.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa10.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa11.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa12.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa13.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa14.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/sofas/sofa15.jpg", cat: "sofa", desc: "Sofá Novo" },
        { src: "imagens/mesas/mesa1.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa2.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa3.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa4.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa5.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa6.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa7.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa8.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa9.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/mesas/mesa10.jpg", cat: "mesa", desc: "Mesa de centro madeira" },
        { src: "imagens/cadeiras/cadeira1.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira2.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira3.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira4.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira5.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira6.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cadeiras/cadeira7.jpg", cat: "cadeira", desc: "Cadeira veludo azul" },
        { src: "imagens/cozinhas/cozinha1.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha2.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha3.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha4.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha5.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha6.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha7.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha8.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha9.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/cozinhas/cozinha10.jpg", cat: "cozinhas", desc: "Cozinhas" },
        { src: "imagens/aparadores/aparador1.jpg", cat: "aparadores", desc: "Apadores" },
        { src: "imagens/aparadores/aparador2.jpg", cat: "aparadores", desc: "Apadores" },
        { src: "imagens/aparadores/aparador3.jpg", cat: "aparadores", desc: "Apadores" },
        { src: "imagens/aparadores/aparador4.jpg", cat: "aparadores", desc: "Apadores" },
        { src: "imagens/camiseiros/camiseiro1.jpg", cat: "camiseiros", desc: "Camiseiros" },
        { src: "imagens/camiseiros/camiseiro2.jpg", cat: "camiseiros", desc: "Camiseiros" },
        { src: "imagens/camiseiros/camiseiro3.jpg", cat: "camiseiros", desc: "Camiseiros" },
        { src: "imagens/camiseiros/camiseiro4.jpg", cat: "camiseiros", desc: "Camiseiros" },
        { src: "imagens/camiseiros/camiseiro5.jpg", cat: "camiseiros", desc: "Camiseiros" },
        { src: "imagens/roupeiros/roupeiro1.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro2.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro3.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro5.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro6.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro7.jpg", cat: "roupeiros", desc: "Roupeiros" },
        { src: "imagens/roupeiros/roupeiro8.jpg", cat: "roupeiros", desc: "Roupeiros" },
        

       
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