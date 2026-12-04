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
