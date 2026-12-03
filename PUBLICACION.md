# Guía de Publicación — FichaAgil v3.0 (100% Gratuita)

Tu sitio web oficial, tutorial, repositorio de packs y política de privacidad ya están publicados gratis con HTTPS en **GitHub Pages**:
- **Sitio web:** `https://edgarnahuelpan-sys.github.io/fichaagil/`
- **Repositorio de Packs:** `https://edgarnahuelpan-sys.github.io/fichaagil/#repositorio`
- **Política de Privacidad:** `https://edgarnahuelpan-sys.github.io/fichaagil/privacidad.html`

---

## Paso 1: Publicar en Chrome Web Store (US\$5 pago único de cuenta)

1. Inicia sesión en `https://chrome.google.com/webstore/devconsole` (pago único de US\$5 de registro de desarrollador de Google).
2. Haz clic en **Nuevo elemento** y sube **`fichaagil-v3.0-store.zip`**.
3. Completa los campos clave para aprobación rápida:
   - **Categoría:** Productividad (`Productivity`).
   - **Idioma:** Español (Latinoamérica).
   - **URL del sitio web:** `https://edgarnahuelpan-sys.github.io/fichaagil/`
   - **URL de Política de Privacidad:** `https://edgarnahuelpan-sys.github.io/fichaagil/privacidad.html`
   - **Propósito único (Single Purpose):**
     > Agilizar el llenado manual de formularios clínicos repetitivos en Atención Primaria de Salud mediante plantillas propias multi-actividad y textos rápidos definidos por el usuario. Nunca guarda ni envía fichas automáticamente.
   - **Justificación del permiso `storage`:**
     > Almacena localmente en el navegador las plantillas creadas por el usuario, textos predeterminados, preferencias de interfaz, bloqueo opcional por PIN (hash SHA-256) y memoria local opcional de última atención. Si el usuario activa la sincronización del navegador, únicamente las plantillas y textos genéricos se sincronizan mediante `chrome.storage.sync`; nunca se sincronizan datos de pacientes ni el PIN.
   - **Uso de código remoto:** Seleccionar **No, no utilizo código alojado de forma remota**.
   - **Declaración de datos de usuario:** Marcar que la extensión **no recopila ni transmite datos de usuarios a servidores propios ni de terceros**.
4. Sube las imágenes listas desde `fichaagil-store-assets/`:
   - Ícono: `icon-128.png` (`128×128`)
   - Capturas de pantalla: `screenshot-1-ficha.png` y `screenshot-2-packs.png` (`1280×800`, 100% datos ficticios)
   - Mosaico promocional pequeño: `promo-tile-440x280.png` (`440×280`)
5. Envía a revisión (suele aprobarse en 1 a 3 días hábiles).

---

## Paso 2: Publicar en Microsoft Edge Add-ons (GRATIS — US\$0)

Muchos computadores de CESFAM usan **Microsoft Edge** por defecto, y la tienda de Edge es **100% gratuita**:

1. Regístrate gratis en `https://partner.microsoft.com/dashboard/microsoftedge`.
2. Sube el **mismo archivo `fichaagil-v3.0-store.zip`** (Manifest V3 es 100% compatible).
3. Copia los mismos textos, capturas (`1280×800`) y URL de privacidad (`https://edgarnahuelpan-sys.github.io/fichaagil/privacidad.html`).
4. Cuando ambas tiendas aprueben tu extensión, podrás actualizar el enlace del botón **"Instalar gratis"** en `index.html` con tu enlace oficial de la tienda.

---

## Cómo agregar nuevos Packs comunitarios al repositorio

1. Recibe el archivo `.json` exportado desde FichaAgil por un colega (garantizado sin datos de pacientes).
2. Súbelo a la carpeta `packs/` en tu repositorio `edgarnahuelpan-sys/fichaagil` (ej. `packs/nutricion-aps.json`).
3. Agrega su ficha en `packs/catalog.json` y GitHub Pages actualizará la página automáticamente en ~1 minuto.
