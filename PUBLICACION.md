# Guía de Publicación — FichaAgil v3.3 (100% Gratuita · Cero Datos de Pacientes)

Tu sitio web oficial, tutorial, repositorio de packs y política de privacidad están publicados con HTTPS en **Cloudflare Pages**:
- **Sitio web:** `https://fichaagil.pages.dev/`
- **Repositorio de Packs:** `https://fichaagil.pages.dev/#repositorio`
- **Política de Privacidad:** `https://fichaagil.pages.dev/privacidad.html`

---

## Paso 1: Publicar en Chrome Web Store (US\$5 pago único de cuenta)

1. Inicia sesión en `https://chrome.google.com/webstore/devconsole` (pago único de US\$5 de registro de desarrollador de Google).
2. Haz clic en **Nuevo elemento** y sube **`fichaagil-v3.3.0-public-store.zip`**.
3. Completa los campos clave para aprobación rápida:
   - **Categoría:** Productividad (`Productivity` / `Workflow & Planning`).
   - **Idioma:** Español (Latinoamérica).
   - **URL del sitio web:** `https://fichaagil.pages.dev/`
   - **URL de Política de Privacidad:** `https://fichaagil.pages.dev/privacidad.html`
   - **Propósito único (Single Purpose):**
     > Agilizar el llenado manual de formularios repetitivos en Atención Primaria de Salud mediante plantillas genéricas multi-actividad y textos rápidos definidos por el usuario. No lee ni almacena datos de pacientes y nunca guarda ni envía fichas automáticamente.
   - **Justificación del permiso `storage`:**
     > Almacena localmente en el navegador únicamente perfiles de trabajo, plantillas genéricas de texto y códigos de catálogo, textos rápidos, preferencias de interfaz y un PIN local opcional (guardado solo como hash SHA-256 en el dispositivo, nunca transmitido) para evitar ediciones accidentales. Si el usuario activa la sincronización opcional, solo las plantillas y textos genéricos se sincronizan mediante `chrome.storage.sync`. Nunca almacena ni sincroniza datos personales ni de pacientes.
   - **Justificación de Permiso de host (`content_scripts` en `rasvaldivia.cl`):**
     > Se ejecuta estrictamente en la pantalla de atención clínica de `rasvaldivia.cl` (`Rcec_detalle_atencion*`) para rellenar los campos del formulario cuando el profesional hace clic manualmente en una plantilla o texto rápido, sin leer datos identificatorios de pacientes ni transmitir información fuera del navegador.
   - **Uso de código remoto:** Seleccionar **No, no utilizo código alojado de forma remota**.
   - **Uso de datos:** Dejar las 9 casillas de recolección desmarcadas y marcar las 3 certificaciones obligatorias.
4. Sube las imágenes listas desde `fichaagil-store-assets/`:
   - Ícono: `icon-128.png` (`128×128`)
   - Capturas de pantalla: `screenshot-1-ficha-completa.png`, `screenshot-2-perfiles-y-textos.png` y `screenshot-3-repositorio-packs.png` (`1280×800`, PNG 24-bit sin alfa)
   - Mosaico promocional pequeño: `promo-tile-440x280.png` (`440×280`)
5. Envía a revisión (suele aprobarse en 2 a 5 días hábiles).

---

## Paso 2: Publicar en Microsoft Edge Add-ons (GRATIS — US\$0)

Muchos computadores de CESFAM usan **Microsoft Edge** por defecto, y la tienda de Edge es **100% gratuita**:

1. Regístrate gratis en `https://partner.microsoft.com/dashboard/microsoftedge`.
2. Sube el **mismo archivo `fichaagil-v3.3.0-public-store.zip`** (Manifest V3 es 100% compatible).
3. Copia los mismos textos, capturas (`1280×800`) y URL de privacidad (`https://fichaagil.pages.dev/privacidad.html`).
4. Cuando ambas tiendas aprueben tu extensión, actualiza el enlace del botón **"Instalar gratis"** en `index.html` con tu enlace oficial de la tienda.

---

## Cómo agregar nuevos Packs comunitarios al repositorio

1. Recibe el archivo `.json` exportado desde FichaAgil por un colega (100% plantillas genéricas, sin datos de pacientes).
2. Súbelo a la carpeta `packs/` en tu repositorio `edgarnahuelpan-sys/fichaagil` (ej. `packs/nutricion-aps.json`).
3. Agrega su ficha en `packs/catalog.json` y Cloudflare Pages actualizará el sitio automáticamente.
