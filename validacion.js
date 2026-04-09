"use strict";
// ─── PASO 2: Funciones de retroalimentación visual ──────────────────────────
 
function mostrarError(campoId, mensaje) {
  const campo = document.querySelector(`#${campoId}`);
  const span  = document.querySelector(`#error-${campoId}`);
 
  campo.classList.add("invalido");
  campo.classList.remove("valido");
  span.textContent = mensaje;
  span.classList.add("visible");
}
 
/**
 * Marca un campo como válido y oculta su mensaje de error.
 * @param {string} campoId - ID del input (sin #)
 */
function limpiarError(campoId) {
  const campo = document.querySelector(`#${campoId}`);
  const span  = document.querySelector(`#error-${campoId}`);
 
  campo.classList.remove("invalido");
  campo.classList.add("valido");
  span.textContent = "";
  span.classList.remove("visible");
}
 
/**
 * Limpia el estado visual de todos los campos del formulario.
 */
function limpiarTodo() {
  ["nombre", "email", "password", "confirmar", "telefono"]
    .forEach(id => limpiarError(id));
}
 
 
// ─── PASO 3: Validadores individuales por campo ─────────────────────────────
// Usan la Constraint Validation API (campo.validity.*) más lógica adicional.
// Cada función devuelve true si el campo es válido, false si no.
 
/** Valida el campo nombre: obligatorio, mínimo 3 caracteres. */
function validarNombre() {
  const campo = document.querySelector("#nombre");
 
  if(campo.validity.valueMissing) {
    mostrarError("nombre", "El nombre es obligatorio.");
    return false;
  }
  if(campo.validity.tooShort) {
    mostrarError("nombre", `El nombre debe tener al menos ${campo.minLength} caracteres.`);
    return false;
  }
 
  limpiarError("nombre");
  return true;
}
 
/** Valida el campo email: obligatorio y con formato correcto. */
function validarEmail() {
  const campo = document.querySelector("#email");
 
  if(campo.validity.valueMissing) {
    mostrarError("email", "El correo es obligatorio.");
    return false;
  }
  if(campo.validity.typeMismatch) {
    mostrarError("email", "El formato del correo no es válido.");
    return false;
  }
 
  limpiarError("email");
  return true;
}
 
/**
 * Valida el campo contraseña:
 * obligatorio, mínimo 8 caracteres, al menos 1 mayúscula y 1 número (regex).
 */
function validarPassword() {
  const campo = document.querySelector("#password");
 
  if(campo.validity.valueMissing) {
    mostrarError("password", "La contraseña es obligatoria.");
    return false;
  }
  if(campo.validity.tooShort) {
    mostrarError("password", "La contraseña debe tener al menos 8 caracteres.");
    return false;
  }
 
  // Validación manual con expresión regular: 1 mayúscula + 1 dígito
  const regex = /^(?=.*[A-Z])(?=.*\d).+$/;
  if(!regex.test(campo.value)) {
    mostrarError("password", "Debe incluir al menos una mayúscula y un número.");
    return false;
  }
 
  limpiarError("password");
  return true;
}
 
/** Valida que la confirmación de contraseña coincida con la contraseña. */
function validarConfirmar() {
  const password = document.querySelector("#password").value;
  const confirmar = document.querySelector("#confirmar").value;
 
  if(!confirmar) {
    mostrarError("confirmar", "La confirmación es obligatoria.");
    return false;
  }
  if(password !== confirmar) {
    mostrarError("confirmar", "Las contraseñas no coinciden.");
    return false;
  }
 
  limpiarError("confirmar");
  return true;
}
 
/**
 * Valida el campo teléfono (opcional):
 * si está vacío es válido; si tiene valor, debe cumplir el patrón [0-9]{7,15}.
 */
function validarTelefono() {
  const campo = document.querySelector("#telefono");
 
  // Campo opcional: vacío = válido
  if(!campo.value.trim()) {
    limpiarError("telefono");
    return true;
  }
  if(campo.validity.patternMismatch) {
    mostrarError("telefono", "Solo dígitos, entre 7 y 15 caracteres.");
    return false;
  }
 
  limpiarError("telefono");
  return true;
}

// ─── Validación en tiempo real (blur por campo) ─────────────────────────
document.querySelector("#nombre") .addEventListener("blur",
validarNombre);
document.querySelector("#email") .addEventListener("blur",
validarEmail);
document.querySelector("#password") .addEventListener("blur",
validarPassword);
document.querySelector("#confirmar").addEventListener("blur",
validarConfirmar);
document.querySelector("#telefono") .addEventListener("blur",
validarTelefono);
// Limpiar error al comenzar a escribir
document.querySelector("#confirmar").addEventListener("input", () => {
 if (document.querySelector("#confirmar").value)
limpiarError("confirmar");
});
