// 1. Función con parámetros para validar campos obligatorios y formato de correo
function validarCampo(valor, esCorreo = false) {
    const textoLimpio = valor.trim();

    if (textoLimpio === "") {
        return { valido: false, mensaje: "Este campo es obligatorio." };
    }

    if (esCorreo) {
        const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(textoLimpio);
        if (!formatoValido) {
            return { valido: false, mensaje: "Ingresa un correo electrónico válido." };
        }
    }

    return { valido: true, mensaje: "" };
}

// 2. Función con parámetros para renderizar mensajes de error o éxito en el DOM
function mostrarMensajes(contenedor, errores, exitoTexto = "") {
    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (errores.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "lista-errores";

        errores.forEach((msg) => {
            const li = document.createElement("li");
            li.textContent = msg;
            ul.appendChild(li);
        });

        contenedor.appendChild(ul);
        return;
    }

    if (exitoTexto) {
        const p = document.createElement("p");
        p.className = "mensaje-exito";
        p.textContent = exitoTexto;
        contenedor.appendChild(p);
    }
}

// 3. Función con parámetros para filtrar productos por texto y categoría en el DOM
function filtrarProductos(productos, textoBusqueda, categoriaSeleccionada, contenedorResultados, elError, elExito) {
    if (!contenedorResultados) return;

    const termino = textoBusqueda.trim().toLowerCase();
    const categoria = categoriaSeleccionada.trim().toLowerCase();

    const filtrados = productos.filter((prod) => {
        const coincideTexto = prod.nombre.toLowerCase().includes(termino);
        const coincideCategoria = categoria === "" || prod.categoria.toLowerCase() === categoria;
        return coincideTexto && coincideCategoria;
    });

    contenedorResultados.innerHTML = "<h3>Resultados del catálogo</h3>";

    if (filtrados.length === 0) {
        if (elError) elError.hidden = false;
        if (elExito) elExito.hidden = true;

        const pVacio = document.createElement("p");
        pVacio.textContent = "No hay productos que coincidan con la búsqueda actual.";
        contenedorResultados.appendChild(pVacio);
        return;
    }

    if (elError) elError.hidden = true;
    if (elExito) elExito.hidden = false;

    const ul = document.createElement("ul");
    filtrados.forEach((prod) => {
        const li = document.createElement("li");
        li.textContent = `${prod.nombre} (${prod.categoria}) - ${prod.precio}`;
        ul.appendChild(li);
    });

    contenedorResultados.appendChild(ul);
}

// Inicialización segura según los elementos presentes en cada página
document.addEventListener("DOMContentLoaded", () => {
    // --- VALIDACIÓN DE FORMULARIO EN FORMULARIO.HTML ---
    const form = document.getElementById("form-contacto");
    const contenedorMensajes = document.getElementById("mensajes-formulario");

    if (form) {
        form.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const nombre = document.getElementById("nombre").value;
            const correo = document.getElementById("correo").value;
            const mensaje = document.getElementById("mensaje").value;

            const errores = [];

            const resNombre = validarCampo(nombre, false);
            if (!resNombre.valido) errores.push(`Nombre: ${resNombre.mensaje}`);

            const resCorreo = validarCampo(correo, true);
            if (!resCorreo.valido) errores.push(`Correo: ${resCorreo.mensaje}`);

            const resMensaje = validarCampo(mensaje, false);
            if (!resMensaje.valido) errores.push(`Mensaje: ${resMensaje.mensaje}`);

            if (errores.length > 0) {
                mostrarMensajes(contenedorMensajes, errores);
            } else {
                mostrarMensajes(
                    contenedorMensajes,
                    [],
                    "Formulario validado correctamente. ¡Listo para enviar!"
                );
                form.reset();
            }
        });
    }

    // --- COMPONENTE DINÁMICO DE CATÁLOGO EN INDEX.HTML ---
    const inputBusqueda = document.getElementById("busquedaCatalogo");
    const selectCategoria = document.getElementById("categoriaCatalogo");
    const btnLimpiar = document.getElementById("limpiarCatalogo");
    const contenedorResultados = document.getElementById("resultadosCatalogo");
    const elError = document.getElementById("mensajeError");
    const elExito = document.getElementById("mensajeExito");

    if (inputBusqueda && selectCategoria && contenedorResultados) {
        const productosCatalogo = [
            { nombre: "Mango Banilejo", categoria: "frutas", precio: "RD$ 25 c/u" },
            { nombre: "Guineo Maduro", categoria: "frutas", precio: "RD$ 10 c/u" },
            { nombre: "Tomate Barceló", categoria: "verduras", precio: "RD$ 60 / lb" },
            { nombre: "Ají Morrón", categoria: "verduras", precio: "RD$ 45 c/u" },
            { nombre: "Aceite Vegetal", categoria: "otros", precio: "RD$ 180" },
            { nombre: "Combo Familiar de Temporada", categoria: "otros", precio: "RD$ 850" }
        ];

        const actualizarCatalogo = () => {
            filtrarProductos(
                productosCatalogo,
                inputBusqueda.value,
                selectCategoria.value,
                contenedorResultados,
                elError,
                elExito
            );
        };

        inputBusqueda.addEventListener("input", actualizarCatalogo);
        selectCategoria.addEventListener("change", actualizarCatalogo);

        if (btnLimpiar) {
            btnLimpiar.addEventListener("click", () => {
                inputBusqueda.value = "";
                selectCategoria.value = "";
                actualizarCatalogo();
            });
        }

        // Renderizado inicial al cargar la página
        actualizarCatalogo();
    }
});
