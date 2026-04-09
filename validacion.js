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

// ─── PASO 5: Control del evento submit ──────────────────────────────────────
 
const form = document.querySelector("#form-registro");
 
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Siempre prevenir el envío nativo del formulario
 
  // Ejecutar todas las validaciones y recoger resultados en un array
  const resultados = [
    validarNombre(),
    validarEmail(),
    validarPassword(),
    validarConfirmar(),
    validarTelefono(),
  ];
 
  // every() devuelve true solo si TODOS los valores son true
  const todoValido = resultados.every(r => r === true);
 
  if(todoValido) {
    // Mostrar mensaje de éxito
    const mensajeExito = document.querySelector("#mensaje-exito");
    mensajeExito.classList.remove("oculto");
    mensajeExito.classList.add("visible");
 
    // Resetear el formulario después de 2 segundos
    setTimeout(() => {
      form.reset();
      limpiarTodo();
      mensajeExito.classList.remove("visible");
      mensajeExito.classList.add("oculto");
 
      // Quitar indicador de fortaleza
      const indicador = document.querySelector("#fortaleza");
      if(indicador) indicador.textContent = "";
    }, 2000);
 
  } else {
    // Mover el foco al primer campo con error para accesibilidad
    const primerInvalido = form.querySelector(".invalido");
    if(primerInvalido) primerInvalido.focus();
  }
});

// ─── PASO 6: Indicador de fortaleza de contraseña ───────────────────────────
 
/**
 * Evalúa la fortaleza de una contraseña según 4 criterios:
 * longitud ≥8, mayúscula, dígito, carácter especial.
 * @param {string} valor - Valor actual del input contraseña
 * @returns {{ nivel: string, color: string, puntos: number }}
 */
function evaluarFortaleza(valor) {
  let puntos = 0;
  if(valor.length >= 8)              puntos++; // longitud mínima
  if(/[A-Z]/.test(valor))            puntos++; // al menos una mayúscula
  if(/[0-9]/.test(valor))            puntos++; // al menos un número
  if(/[^A-Za-z0-9]/.test(valor))     puntos++; // carácter especial
 
  const niveles = ["", "Débil", "Regular", "Buena", "Fuerte"];
  const colores = ["", "#c62828", "#f57f17", "#1565c0", "#2e7d32"];
 
  return { nivel: niveles[puntos], color: colores[puntos], puntos };
}
 
const campoPassword = document.querySelector("#password");
 
campoPassword.addEventListener("input", () => {
  const { nivel, color, puntos } = evaluarFortaleza(campoPassword.value);
 
  // Crear el indicador si aún no existe en el DOM
  let indicador = document.querySelector("#fortaleza");
  if(!indicador) {
    indicador = document.createElement("span");
    indicador.id = "fortaleza";
    // Insertar justo después del input (antes del span de error)
    campoPassword.insertAdjacentElement("afterend", indicador);
  }
 
  indicador.textContent  = puntos > 0 ? `Contraseña: ${nivel}` : "";
  indicador.style.color  = color;
});
 
