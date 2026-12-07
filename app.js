function validarFormulario(datos, camposObligatorios, campoCorreo) {
  const errores = [];

  for (const campo of camposObligatorios) {
    const valor = String(datos[campo] ?? "").trim();

    if (valor === "") {
      errores.push({ campo, mensaje: "Este campo es obligatorio." });
    }
  }

  const correo = String(datos[campoCorreo] ?? "").trim();
  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (correo !== "" && !formatoCorreo.test(correo)) {
    errores.push({
      campo: campoCorreo,
      mensaje: "Ingresa un correo electrónico válido."
    });
  }

  return errores;
}

// FUNCIÓN 3: FILTRO DE BÚSQUEDA DEL CATÁLOGO
function filtrarCatalogo(termino, selectorProductos) {
    const productos = document.querySelectorAll(selectorProductos);

    const busqueda = String(termino ?? "").trim().toLowerCase();

    productos.forEach(producto => {
        const nombre = producto.textContent.toLowerCase();

        if (nombre.includes(busqueda)) {
            producto.style.display = "";
        } else {
            producto.style.display = "none";
        }
    });
}
