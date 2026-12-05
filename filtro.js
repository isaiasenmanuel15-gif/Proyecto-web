
// Función para filtrar las frutas según el texto escrito
function filtrarFrutas() {
    const busqueda = document.getElementById("busquedaFrutas").value.toLowerCase();
    const productos = document.querySelectorAll(".producto");
    const mensaje = document.getElementById("sinResultados");

    let encontrados = 0;

    productos.forEach(function(producto) {
        const nombre = producto.textContent.toLowerCase();

        if (nombre.includes(busqueda)) {
            producto.style.display = "";
            encontrados++;
        } else {
            producto.style.display = "none";
        }
    });

    mensaje.hidden = encontrados > 0;
}

// Detectar cuando el usuario escribe en el buscador
document.getElementById("busquedaFrutas").addEventListener("input", filtrarFrutas);
