document.addEventListener("DOMContentLoaded", function () {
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
        { src: "imagens/catalogo/Catalogo_page-1.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-2.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-3.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-4.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-5.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-6.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-7.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-8.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-9.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-10.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-11.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-12.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-13.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-14.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-15.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-16.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-17.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-18.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-19.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-20.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-21.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-22.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-23.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-24.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-25.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-26.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-27.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-28.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-29.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-30.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-31.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-32.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-33.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-34.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-35.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-36.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-37.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-38.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-39.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-40.jpg", cat: "catalogo", desc: "Catálogo" },
        { src: "imagens/catalogo/Catalogo_page-41.jpg", cat: "catalogo", desc: "Catálogo" },
       
    ];

    const grid = document.getElementById("grid-fotos");
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");
    let fotosFiltradas = [...baseDadosFotos];
    let indexAtual = 0;

    function gerarGrid(lista = baseDadosFotos) {
        grid.innerHTML = "";
        lista.forEach((foto, index) => {
            const img = document.createElement("img");
            img.src = foto.src;
            img.alt = foto.desc;
            img.className = `item ${foto.cat}`;
            img.onclick = () => abrirPopup(index, lista);
            grid.appendChild(img);
        });
    }

    function abrirPopup(index, lista) {
        fotosFiltradas = lista;
        indexAtual = index;
        popupImg.src = fotosFiltradas[indexAtual].src;
        popup.classList.add("show");
    }

    function mudarFoto(direcao) {
        indexAtual += direcao;
        if (indexAtual < 0) indexAtual = fotosFiltradas.length - 1;
        if (indexAtual >= fotosFiltradas.length) indexAtual = 0;
        popupImg.src = fotosFiltradas[indexAtual].src;
    }

    window.filtrar = function(categoria) {
        const filtradas = categoria === "todos" 
            ? baseDadosFotos 
            : baseDadosFotos.filter(f => f.cat === categoria);
        gerarGrid(filtradas);
    };

    document.getElementById("search").addEventListener("input", function() {
        const termo = this.value.toLowerCase();
        const filtradas = baseDadosFotos.filter(f => f.desc.toLowerCase().includes(termo));
        gerarGrid(filtradas);
    });

    // Eventos de Navegação
    document.getElementById("prevBtn").onclick = (e) => { e.stopPropagation(); mudarFoto(-1); };
    document.getElementById("nextBtn").onclick = (e) => { e.stopPropagation(); mudarFoto(1); };
    
    // Atalhos de Teclado
    document.addEventListener("keydown", (e) => {
        if (!popup.classList.contains("show")) return;
        if (e.key === "ArrowLeft") mudarFoto(-1);
        if (e.key === "ArrowRight") mudarFoto(1);
        if (e.key === "Escape") popup.classList.remove("show");
    });

    document.querySelector(".close").onclick = () => popup.classList.remove("show");
    popup.onclick = (e) => { if(e.target === popup) popup.classList.remove("show"); };

    gerarGrid();
});