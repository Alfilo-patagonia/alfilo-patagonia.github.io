# Al Filo Cueros · sitio web

Sitio de **Al Filo Cueros** (página principal + una página por modelo con su galería), la línea de prendas de cuero de Al Filo Patagonia: piezas hechas a mano en un taller de Villa La Angostura, Neuquén.

- **Stack:** [Astro 5](https://astro.build) (sitio 100 % estático) + CSS propio con design tokens. Sin frameworks de JS ni Tailwind.
- **Imágenes:** Astro las optimiza solo al compilar (AVIF + WebP + JPG de respaldo, con `srcset` y `loading="lazy"`, salvo la foto principal).
- **JS:** solo un script chico para el menú mobile y para que el header pase a crema con el logo negro al dejar la foto del inicio.
- **Lighthouse (mobile, local):** Rendimiento 100 · Accesibilidad 100 · Buenas prácticas 100 · SEO 100.

---

## Pendientes

No quedan marcadores `[ ]`: el número de WhatsApp (+54 9 2944 64-2443) ya está cargado en `src/data/sitio.ts`.

No se inventaron precios, talles, medidas ni testimonios: el sitio no muestra ninguno.

### Textos que agregué (no estaban en el brief)

Son mínimos. Revisalos y cambialos en el archivo indicado si querés:

- Título de la colección: «La *colección*» → `Coleccion.astro`
- Página de cinturones: título «Cinturón *de cuero*», línea «Cinturón de cuero con hebilla ovalada de metal.», botón «Ver cinturones» y «Mirá también la *colección*» → `CINTURON` en `src/data/sitio.ts` y `src/pages/cinturones.astro`
- Bloque «A TU MEDIDA» debajo de la colección (reescrito a partir del texto que nos pasaron: piezas regulables y a medida) → `Coleccion.astro`
- Título de la sección de detalles: subtítulo «DETALLES» y título «Hecho *a mano*» → `HechoAMano.astro`
- En el taller: la nota a mano «herramientas» (sale de la historia del manual) → `Taller.astro`
- Mensaje precargado del botón general de WhatsApp: «Hola! Quiero hacer un pedido» → `ComoPedir.astro`. Título de esa sección: «Para hacer un pedido», con la bajada «Escribinos por WhatsApp. Hacemos envíos a todo el país.»
- Página 404: «Esta página *no existe*» → `src/pages/404.astro`
- Título y descripción para buscadores → `SEO` en `src/data/sitio.ts`

---

## Cómo correrlo

Hace falta [Node.js](https://nodejs.org) 18.20 o superior (recomendado 22).

```bash
npm install
```

```bash
npm run dev
```

Abrí http://localhost:4321. Los cambios se ven al guardar.

Para compilar la versión final (queda en `dist/`) y probarla:

```bash
npm run build
```

```bash
npm run preview
```

## Cómo cambiar cosas

### Número de WhatsApp, Instagram y textos

Casi todo lo editable está en **`src/data/sitio.ts`**:

- `WHATSAPP`: número en formato internacional, **solo dígitos**, sin `+` ni espacios. Hoy: `'5492944642443'` (54 país · 9 celular · 2944 área · número). `WHATSAPP_VISIBLE` es cómo se muestra en la página.
- `INSTAGRAM_CUEROS` / `INSTAGRAM_CUCHILLOS`: usuario y link.
- `MODELOS`: los 4 modelos (slug, tipo, nombre, línea y `fotos`). La **primera foto** de cada modelo es la portada en la página principal; al hacer clic se abre la página del modelo (`/modelos/{slug}/`) con todas sus fotos. Para agregar un modelo, copiá un bloque y cambiá los datos: su página se crea sola. El mensaje de WhatsApp se arma solo: «Hola! Quiero consultar por el {tipo} {nombre}».
- `CINTURON`: los datos y fotos de la página de cinturones (`/cinturones/`). No aparece en la página principal: se llega desde «Cinturones» en el menú y desde el botón «Ver cinturones» de la colección. El mensaje de WhatsApp es «Hola! Quiero consultar por los cinturones» (en `src/pages/cinturones.astro`).
- `CUIDADOS` y `PEDIDOS`: los pasos de cuidado y la lista de cómo pedir.
- `SEO`: título y descripción para Google y para cuando se comparte el link.

Los títulos de cada sección están en su componente, en `src/components/` (un archivo por sección: `Hero`, `Coleccion`, `HechoAMano`, `Taller`, `Cuidados`, `Cuchillos`, `ComoPedir`, `Footer`).

- **Portada:** el texto bajo «Piezas únicas» es «Hecho a mano en el taller.» (en `Hero.astro`).
- **Cómo pedir:** «Comunicate por WhatsApp o por Instagram» (en `PEDIDOS`, `src/data/sitio.ts`).
- **Cuchillos:** sección de la línea de cuchillos de Al Filo, en la página principal entre Cuidados y Cómo pedir, con su ítem «Cuchillos» en el menú. Los textos están adaptados del manual de marca de Al Filo (sin nombres propios y sin usar el logo de ese manual). El botón de Instagram va a `INSTAGRAM_CUCHILLOS` (@alfilo.patagonia) y el de WhatsApp va al número de cuchillos (2944 623829) con «Hola! Quiero consultar por los cuchillos de Al Filo». Fotos: `src/assets/fotos/cuchillos_asta.jpg` y `cuchillos_mesa.jpg`.
- **Catálogo de cuchillos** (`src/components/CatalogoCuchillos.astro`, abajo de la sección Cuchillos): los 10 modelos, la caja de madera opcional, un bloque «¿Tenés otro modelo en mente?» para personalizados, envíos, pagos y el botón «Descargar catálogo (PDF)».
  - **Todo sale de `src/data/cuchillos.json`** (el `modelos.json` del paquete de la campaña): precios, descripciones, opciones, frase de campaña, mes de los precios, WhatsApp y textos de envíos y pagos. Para cambiar un precio o una descripción, editá solo ese archivo.
  - **WhatsApp de cuchillos:** sale de `marca.whatsapp_link` del JSON (hoy https://wa.me/5492944623829). Cada modelo manda «Hola! Me interesa el Modelo 03» (con su número); la caja y los personalizados tienen su propio mensaje. El resto del sitio (y el botón flotante) sigue usando el WhatsApp de cueros.
  - **Fotos:** `src/assets/cuchillos/modelos/modelo-XX/sobre-tela.jpg` y `src/assets/cuchillos/caja/sobre-tela.jpg`, en las mismas rutas que indica el JSON. Para sumar un modelo: agregalo al JSON y poné su foto en la carpeta con ese nombre.
  - **Catálogo PDF:** `public/catalogo-cuchillos-al-filo.pdf`. Para actualizarlo, reemplazá el archivo con el mismo nombre.

### Fotos

- **Portada:** es una sola foto a pantalla completa (`src/assets/fotos/portada_caballo.jpg`). Para cambiarla, reemplazá ese archivo con el mismo nombre; el recorte se ajusta con `object-position` en `src/components/Hero.astro`.
- **Dibujos a mano:** `src/components/Dibujo.astro` tiene los SVG (`<Dibujo nombre="…" />`, toman el color del texto). La lavanda está dibujada en código; aguja, alfileres, rollo, hoja, hojas, lavanda-doble y lavanda-ramo salen de las láminas hechas en Canva, vectorizadas. En uso: aguja + alfileres (Taller), lavanda-doble (Cuidados), hojas (Cuchillos) y lavanda-ramo (Cómo pedir). Lavanda, rollo y hoja quedan guardados sin usar. Para agrupar varios, envolvelos en `<div class="dibujos" aria-hidden="true">`.
- **Botón flotante de WhatsApp:** abajo a la derecha en todas las páginas (`src/components/BotonWhatsApp.astro`), con el mensaje «Hola! Quiero hacer una consulta».
- **Taller:** fondo crema. Arriba, el título con la cursiva «se corta, se cose y se termina a mano» al lado de la foto grande; abajo, una grilla escalonada de cinco fotos (`GALERIA` en `src/components/Taller.astro`).
- **Perchero:** las fotos que cuelgan y las del giro están en `PERCHERO` (`src/data/sitio.ts`).

1. Poné la foto nueva en `src/assets/fotos/` (JPG grande, idealmente 1200 px de ancho o más, vertical 2:3).
2. Para un modelo, importala arriba de `src/data/sitio.ts` y sumala a su lista `fotos` como `{ src: nombre, alt: 'descripción' }`. El orden de la lista es el orden de la galería; la primera es la portada. Para otra sección, cambiá el `import` en su componente.
3. Escribí un `alt` que describa la foto en español (lo leen los lectores de pantalla y Google).

No hace falta convertir nada a WebP ni AVIF: Astro lo hace solo al compilar.

La imagen para compartir en redes (`public/og-portada.jpg`, 1200 × 630, el caballo de la portada con el logo blanco; si la cambiás, usá un nombre de archivo nuevo para que WhatsApp no muestre la vieja guardada) y los favicons (`public/favicon*`, `apple-touch-icon.png`, hechos con la montaña del logo) son archivos fijos: reemplazalos con el mismo nombre si cambian.

### Dominio

En `astro.config.mjs`, cambiá `site` por el dominio final (se usa en la URL canónica y en Open Graph). Hoy dice `https://alfilocueros.com.ar` como ejemplo.

## Manual de marca en el código

- **Colores, tipografías y espacios:** `src/styles/tokens.css`. Se definen una sola vez: `--crema`, `--carbon`, `--caramelo`, `--suela`, `--musgo`, `--arena`, `--rojo-lacre`.
- **Logo:** siempre como imagen (`src/assets/logo/`). Blanco sobre la foto del inicio y en el footer; negro sobre crema en el header al hacer scroll. Ancho mínimo de 120 px.
- **Tipografías (Google Fonts):** Playfair Display para títulos y nombres de producto (la palabra destacada en *itálica*). Poppins para subtítulos (Medium, MAYÚSCULAS, `letter-spacing: 0.28em`) y texto (Light). Nothing You Could Do solo para notas a mano y nombres de modelo. Namaskar no se usa.
- **Componentes de marca** (`src/components/`):
  - `NotaMano.astro`: nota a mano con flecha curva SVG (trazo de 3 px, mismo color, girada).
  - `Polaroid.astro`: foto girada con sombra suave y cinta arena semitransparente, sin borde blanco.
  - `Sello.astro`: sello circular «HECHO A MANO» en rojo lacre.
- **Contraste:** el caramelo no se usa para texto chico sobre crema (da 3.9:1). Los textos secundarios van en suela y las notas a mano sobre fondos claros en suela o rojo lacre.

## Publicarlo

El sitio compila a archivos estáticos en `dist/`. Cualquiera de estas opciones es gratis para un sitio así:

### Netlify
1. Subí el proyecto a un repositorio de GitHub.
2. En Netlify: *Add new site → Import an existing project* y elegí el repositorio.
3. Build command `npm run build` · Publish directory `dist`. Listo: cada cambio que subas se publica solo.

(También podés arrastrar la carpeta `dist/` a https://app.netlify.com/drop sin usar GitHub.)

### Vercel
1. Subí el proyecto a GitHub.
2. En Vercel: *Add New → Project*, importá el repositorio. Detecta Astro solo (build `npm run build`, salida `dist`).

### GitHub Pages
1. En el repositorio: *Settings → Pages → Source: GitHub Actions*.
2. Creá `.github/workflows/deploy.yml` con la acción oficial de Astro (`withastro/action`), siguiendo https://docs.astro.build/es/guides/deploy/github/.
3. Si el sitio queda en `usuario.github.io/repositorio` (sin dominio propio), agregá `base: '/repositorio'` en `astro.config.mjs`.

Para usar un dominio propio, configurarlo en el panel de la plataforma elegida y actualizar `site` en `astro.config.mjs`.

## Estructura

```
src/
  data/sitio.ts          textos, modelos, WhatsApp, Instagram
  styles/tokens.css      design tokens (paleta, tipografías, espacios)
  styles/global.css      estilos base, botones, subtítulos
  assets/fotos|logo|texturas
  components/            Base, Header, Hero, Coleccion, HechoAMano, Taller,
                         Cuidados, Cuchillos, ComoPedir, Footer, NotaMano, Polaroid, Sello
  pages/index.astro      la página principal
  pages/modelos/[slug].astro  la página de cada modelo (galería + consulta)
  pages/cinturones.astro      la página de cinturones
  components/PaginaProducto.astro  el diseño compartido de esas páginas
  pages/404.astro
public/                  favicons, og-portada.jpg
```

## Estilo minimalista

- Fondos claros: secciones alternadas en crema (`--crema`) y blanco (`--blanco`). Solo el pie queda oscuro.
- Fotos limpias, sin cinta, sin giro y sin sombra (`src/components/Polaroid.astro`).
- Cursiva grande superpuesta a las fotos con la clase `.cursiva` (en `src/styles/global.css`, tamaño `--t-cursiva`): en Taller («se corta, se cose y se termina a mano») y en Cuchillos («Cada cabo se corta, se talla y se pule a mano.»).
- Cuidados con números grandes 01 · 02 · 03 y una línea caramelo.

## Publicar en GitHub Pages

1. Creá un repositorio en GitHub y subí esta carpeta (sin `node_modules`, `dist` ni los `.zip`; el `.gitignore` ya los deja afuera).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada vez que subas un cambio a `main`, el workflow `.github/workflows/deploy.yml` arma la web y la publica.
4. **Dominio propio (recomendado):** en Settings → Pages → Custom domain poné `alfilocueros.com.ar` (o el que tengan) y configurá el DNS como indica GitHub. Dejá ese mismo dominio en `site` de `astro.config.mjs`.
5. **Sin dominio propio:** la web queda en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`. En ese caso hay que agregar `base: '/NOMBRE-DEL-REPO'` en `astro.config.mjs` y cambiar `site` a `https://USUARIO.github.io`, porque los links internos empiezan con `/`. Si el repositorio se llama `USUARIO.github.io`, no hace falta `base`.
