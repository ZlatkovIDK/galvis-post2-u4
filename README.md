# galvis-post2-u4
Laboratorio: Formulario de registro de usuario con validación del cliente
#  Registro de Usuario — Unidad 4: JavaScript Básico

**Programación Web · Ingeniería de Sistemas · 2026**  
Universidad Francisco de Paula Santander

---

##  Descripción del Proyecto

Formulario de registro de usuario con **validación completa del lado del cliente**, implementado en JavaScript puro (ES6). Combina la **Constraint Validation API** nativa del navegador con validaciones manuales mediante expresiones regulares, proporcionando retroalimentación visual inmediata por campo.

---

##  Conceptos Aplicados

- **Constraint Validation API**: `campo.validity.valueMissing`, `typeMismatch`, `tooShort`, `patternMismatch`
- **Expresiones regulares**: validación de formato de contraseña con `/^(?=.*[A-Z])(?=.*\d).+$/`
- **Modelo de eventos**: `submit` con `e.preventDefault()`, `blur` para validación en tiempo real, `input` para retroalimentación continua
- **Manipulación del DOM**: `classList`, `textContent`, `createElement`, `insertAdjacentElement`
- **ES6**: arrow functions, template literals, desestructuración, `const`/`let`, `Array.every()`

---

##  Instrucciones de Ejecución

### Requisitos previos
- Visual Studio Code con extensión **Live Server** instalada
- Google Chrome versión 90 o superior

### Pasos
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/apellido-post2-u4.git
   ```
2. Abrir la carpeta en Visual Studio Code.
3. Clic derecho en `index.html` → **"Open with Live Server"**.
4. La aplicación abre en `http://127.0.0.1:5500`.

> No requiere instalación de dependencias ni servidor backend.

---

##  Estructura del Proyecto

```
apellido-post2-u4/
├── index.html       → Estructura del formulario con atributos de validación nativa
├── styles.css       → Estilos visuales, estados válido/inválido, indicadores
├── validacion.js    → Lógica completa de validación en JavaScript
└── README.md        → Este archivo
```

---

##  Funcionalidades

| Funcionalidad | Descripción |
|---|---|
|  Errores por campo | Cada campo muestra su mensaje específico con borde rojo |
|  Campo válido | Borde verde al pasar la validación correctamente |
|  Validación en tiempo real | El error aparece al salir del campo (evento `blur`) |
|  Validación de contraseña | Mínimo 8 caracteres, 1 mayúscula y 1 número (regex) |
|  Confirmación de contraseña | Verifica que ambas contraseñas coincidan |
|  Teléfono opcional | Solo valida si el campo tiene algún valor |
|  Indicador de fortaleza | Muestra Débil / Regular / Buena / Fuerte en tiempo real |
|  Mensaje de éxito | Aparece al envío correcto y resetea el formulario a los 2s |

---

##  Tecnologías Utilizadas

- **HTML5** — atributos de validación nativa: `required`, `minlength`, `maxlength`, `pattern`, `type="email"`, `novalidate`
- **CSS3** — estados visuales por clase (`.valido`, `.invalido`), animaciones, diseño responsive
- **JavaScript ES6** — Constraint Validation API, regex, eventos `blur`/`input`/`submit`, arrow functions, desestructuración

---


## Historial de Commits

```
feat: estructura HTML del formulario y funciones de retroalimentación visual (Pasos 1-2)
feat: validadores individuales por campo con Constraint Validation API (Paso 3)
feat: validación en tiempo real con evento blur por campo (Paso 4)
feat: control del evento submit y mensaje de éxito con reset (Paso 5)
feat: indicador de fortaleza de contraseña en tiempo real (Paso 6)
```

---
