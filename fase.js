// 1. Funcionalidad para filtrar artículos por categoría
const botonesFiltro = document.querySelectorAll('.filtro-btn');
const articulos = document.querySelectorAll('.post');

botonesFiltro.forEach(boton => {
    boton.addEventListener('click', () => {
        const categoriaSeleccionada = boton.getAttribute('data-categoria');

        articulos.forEach(articulo => {
            const categoriaArticulo = articulo.getAttribute('data-categoria');

            if (categoriaSeleccionada === 'todas' || categoriaSeleccionada === categoriaArticulo) {
                articulo.style.display = 'block'; // Muestra el artículo
            } else {
                articulo.style.display = 'none';  // Oculta el artículo
            }
        });
    });
});

// 2. Funcionalidad para el botón "Me gusta"
const botonesLike = document.querySelectorAll('.btn-like');

botonesLike.forEach(boton => {
    boton.addEventListener('click', () => {
        const contadorSpan = boton.querySelector('span');
        let likesActuales = parseInt(contadorSpan.textContent);
        contadorSpan.textContent = likesActuales + 1;
    });
});
