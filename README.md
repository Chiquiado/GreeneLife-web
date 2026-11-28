# GreatLife — sitio web

Sitio web de **GreatLife**, empresa con sede en Aguascalientes que instala paneles solares y equipos de energía para hogares y empresas en todo México.

- Dominio: **greenlife.mx**
- Tecnología: HTML, CSS y JavaScript puros. No hay frameworks ni paso de compilación: los archivos se publican tal cual.

> **Nombre de marca:** en todo lo visible se usa **"GreatLife"** (con t), por razones legales.
> Las únicas excepciones son técnicas: el dominio `greenlife.mx` (URLs, sitemap, canonical) y el nombre del repositorio `GreeneLife-web`.

---

## 1. Estructura de archivos

```
index.html              Página principal (todas las secciones)
aviso-privacidad.html   Página del aviso de privacidad (PENDIENTE)
creditos-imagenes.html  Autores y licencias de las fotos libres (enlazada en el pie)
404.html                Página "No encontramos esta página" (Netlify y Cloudflare la usan solos)
_headers                Cabeceras de seguridad y caché para Netlify y Cloudflare Pages
css/styles.css          Estilos: colores, tipografía y diseño de cada sección
js/main.js              Comportamiento: menú, calculadora, carrusel, formulario
site.webmanifest        Íconos grandes para Android
assets/
  logo-barra.png        Logo de la barra superior (192 px, fondo transparente, ~24 KB)
  logo-pie.png          Logo con fondo blanco del pie de página (220 px, ~27 KB)
  logo-claro-portada.png Logo para fondo oscuro de la portada de insumos médicos (220 px, ~29 KB)
  logo-tarjeta.png      Logo de la tarjeta de GreatLife en el carrusel del inicio (428 px, ~102 KB)
  logo.png              Logo original en alta resolución: SOLO lo usan los datos para Google (JSON-LD)
  originales/           Originales en alta resolución de los tres logos (no se usan en las páginas)
  empresas/*-claro.png  Logos de cada división para fondo oscuro (solo en su portada)
  favicon.ico           Ícono de la pestaña (16, 32 y 48 px)
  favicon-32.png        Ícono de la pestaña en PNG
  favicon-192.png       Ícono para Android
  favicon-512.png       Ícono grande para Android
  apple-touch-icon.png  Ícono para iPhone (180 px)
  og-image.jpg          Imagen que aparece al compartir el enlace
  fotos/                Fotos del sitio
  fotos/CREDITOS.md     Origen y licencia de cada foto libre
sitemap.xml             Lista de páginas para Google
robots.txt              Instrucciones para buscadores
```

Los tres archivos principales están comentados en español. Si quieres entender algo, abre el archivo y lee los comentarios:
`<!-- así en HTML -->`, `/* así en CSS */` y `// así en JavaScript`.

---

## 2. Ver la página en tu computadora

**Opción fácil:** haz doble clic en `index.html` y se abrirá en tu navegador.

**Opción recomendada (se recarga sola al guardar):**
1. Instala [Visual Studio Code](https://code.visualstudio.com/).
2. En VS Code, ve a Extensiones y busca **Live Server**.
3. Abre la carpeta del proyecto, haz clic derecho en `index.html` y elige **Open with Live Server**.

Para ver cómo se ve en celular: en Chrome presiona `F12` y luego `Ctrl + Shift + M`.

---

## 3. Cómo editar

### Textos
Todos los textos están en `index.html`. Cada sección empieza con un comentario grande, por ejemplo `4. SERVICIOS`. Busca el texto con `Ctrl + F`, cámbialo y guarda.

Busca también estas palabras para encontrar lo que falta:
- `REEMPLAZAR`: datos o fotos provisionales.
- `PENDIENTE`: contenido que todavía no existe.
- `CONFIRMAR CON EL DUEÑO`: datos de referencia que hay que verificar.

### Rediseño "Almanac" (noviembre 2026) y cómo volver al diseño anterior
El aspecto actual del sitio viene de **`css/rediseno.css`** (más `css/tokens.css`, que guarda los colores, letras y espacios del tema). Esa hoja se carga **después** de `css/styles.css` y le pone encima el diseño nuevo:
- Papel gris pizarra, tinta azul casi negra y un solo color de acento: el verde de GreatLife (`#2f7a55`).
- Títulos en **Hanken Grotesk**, textos en **Newsreader** y cifras en **IBM Plex Mono**.
- Sin sombras ni esquinas redondas: las secciones se separan con líneas.
- Todas las empresas usan el mismo sistema de color (antes cada una tenía su paleta).
- Los textos de "Cómo funciona" y "Por qué SolarStrom" se ven siempre (ya no esperan al mouse).
- Se quitó la banda "Cierre" de las páginas de empresa; su mensaje de WhatsApp pasó al botón de contacto final.
- **Se conservaron sin cambios:** el carrusel de empresas y la animación de la portada al hacer scroll.

Para **volver al diseño anterior** hay dos caminos:
1. Rápido: en cada página borra la línea `<link rel="stylesheet" href="css/rediseno.css">` (y si quieres, regresa el enlace de Google Fonts a Nunito Sans).
2. Completo, con Git: el sitio tal como estaba antes del rediseño quedó guardado en la rama `respaldo-antes-rediseno` (y en la etiqueta `respaldo-2026-11-21`). Para verlo: `git checkout respaldo-antes-rediseno`; para regresar al rediseño: `git checkout main`.

### Colores
Los colores del diseño actual están al inicio de `css/rediseno.css`. Los de abajo son los de `css/styles.css` (diseño anterior); varios ahora apuntan al sistema nuevo.

Están todos al inicio de `css/styles.css`, dentro de `:root`. Cambia el valor y se actualiza en todo el sitio.

| Variable | Color | Uso |
|---|---|---|
| `--verde` | `#4aa177` | Verde principal de la marca: acentos, íconos, títulos grandes |
| `--verde-logo` | `#62b05a` | Verde del texto "Great": detalles decorativos (bordes, líneas) |
| `--verde-claro` | `#8bc850` | Verde de la hoja: detalles, hover y textos en el pie oscuro |
| `--azul` | `#2582c5` | Azul del globo: color secundario de apoyo |
| `--gris-logo` | `#a0a0a8` | Gris del texto "Life": bordes y detalles |
| `--verde-boton` | `#2f7a55` | Botones y fondos con texto blanco |
| `--verde-oscuro` | `#1b4a33` | Portada y tarjeta de la calculadora |
| `--verde-noche` | `#12301f` | Pie de página |
| `--azul-enlace` | `#1f6fa8` | Enlaces de texto |
| `--texto-suave` | `#63636b` | Texto secundario |
| `--fondo-suave` | `#f5f6f8` | Fondos claros |

**¿Por qué hay "versiones oscuras"?** Por accesibilidad. Las normas WCAG AA piden un contraste mínimo de 4.5:1 para leer texto normal (3:1 para texto grande y bordes de campos):

| Combinación | Contraste | ¿Cumple para texto normal? |
|---|---|---|
| Blanco sobre `#4aa177` (verde de marca) | 3.16:1 | ❌ Solo texto grande |
| Blanco sobre `#2f7a55` (verde de botón) | 5.20:1 | ✅ |
| `#62b05a` (verde del logo) sobre blanco | 2.67:1 | ❌ Solo decoración |
| `#8bc850` (verde claro) sobre blanco | 2.00:1 | ❌ Solo decoración |
| `#8bc850` sobre `#12301f` (pie) | 7.13:1 | ✅ |
| `#2582c5` (azul del logo) sobre blanco | 4.14:1 | ❌ Solo texto grande |
| `#1f6fa8` (azul de enlace) sobre blanco | 5.39:1 | ✅ |
| `#a0a0a8` (gris del logo) sobre blanco | 2.60:1 | ❌ Solo bordes y detalles |
| `#63636b` (texto suave) sobre blanco | 5.95:1 | ✅ |
| Blanco sobre `#1b4a33` (verde oscuro) | 10.1:1 | ✅ |

Por eso los colores originales del logo se usan en acentos, íconos, bordes y títulos grandes, y sus versiones oscuras en botones, enlaces y textos. No se usa amarillo en el resto del sitio.

El naranja del sol (#FFAA01, el mismo del logo de SolarStrom) se usa solo en los dos soles de SolarStrom, que son decorativos. No se usa para texto.

### Logo
- **Barra superior:** `assets/logo-barra.png` (fondo transparente), a 56 px de alto. En el CSS solo se fija la altura (`height`) y el ancho queda en `auto`, así nunca se deforma.
- **Pie de página:** `assets/logo-pie.png` dentro de una tarjeta blanca, para que se lea sobre el fondo oscuro.
- **Copias ligeras:** las páginas usan copias de unas 2 a 3 veces el tamaño en que se ven (para pantallas "retina"), de 24 a 29 KB cada una en lugar de 200–245 KB. La de la tarjeta del carrusel (`logo-tarjeta.png`, 428 px) pesa ~102 KB porque se ve más grande (hasta 214 px).
- **Originales:** están en `assets/originales/` (`logo.png`, `logo-fondo-blanco.png` y `logo-claro.png`, de 683–691 × 600 px). Úsalos solo para sacar nuevas copias o para imprenta; no los pongas en las páginas. `assets/logo.png` se quedó en su lugar porque lo usan los datos para Google (JSON-LD) en `index.html` e `insumos-medicos.html`.
- Todos se generaron a partir de `GREATLIFE LOGO.pdf`. Si te dan una versión nueva: guarda el original en `assets/originales/`, saca copias del mismo ancho que las de ahora (192 px la barra, 220 px el pie y la portada, 428 px la tarjeta) y reemplázalas **con el mismo nombre**. Si la proporción cambia, ajusta `width` y `height` en las etiquetas `<img>` de todas las páginas.
- Si un archivo del logo llegara a faltar, la página muestra el texto "GreatLife" en su lugar.

### Fotos
Las fotos son bloques de color con la leyenda **"FOTO: …"**. Para cambiar una:

1. Guarda la foto en `assets/fotos/`. Usa JPG o WebP, de unos 1600 px de ancho y menos de 300 KB (puedes comprimirla gratis en [squoosh.app](https://squoosh.app)).
2. En `index.html`, reemplaza el bloque `<div class="foto" ...>...</div>` por:
   ```html
   <img class="foto-real" src="assets/fotos/paneles.jpg" alt="Paneles solares instalados en el techo de una casa" loading="lazy" width="1600" height="900">
   ```
   - `alt` describe la foto para personas ciegas y para Google.
   - `loading="lazy"` hace que la foto cargue solo cuando la persona se acerca a ella, así la página carga más rápido.
3. **La foto de portada es distinta:** reemplaza `<div class="portada__fondo portada__fondo--marcador" ...></div>` por
   `<img class="portada__fondo" src="assets/fotos/portada.jpg" alt="" fetchpriority="high">` (sin `lazy`, porque es lo primero que se ve).

| # | Dónde | Foto sugerida | Tamaño |
|---|---|---|---|
| 1 | Portada (fondo) | ✅ Ya está: foto libre `assets/fotos/portada.jpg` (paneles en un techo) | 1920 × 1080 px |
| 2 | Servicios: Sistemas fotovoltaicos | Paneles en techo o terreno | 1600 × 900 px |
| 3 | Servicios: Inversores | Inversor instalado en muro | 1600 × 900 px |
| 4 | Servicios: Aires acondicionados | Equipo de aire acondicionado | 1600 × 900 px |
| 5 | Servicios: Ingeniería y auditoría | Revisión de tablero eléctrico | 1600 × 900 px |
| 6 | Redes sociales (`assets/og-image.jpg`) | Ya tiene el logo; opcionalmente rehacerla con una foto real | 1200 × 630 px |
| 7 | SolarStrom → Soluciones: Sistemas fotovoltaicos (`assets/fotos/solarstrom-paneles.jpg`) | ✅ Ya está: foto libre ilustrativa (instalador en un techo). Cámbiala por una de un trabajo real cuando la tengan | 1200 × 900 px |
| 8 | SolarStrom → Soluciones: Inversores (`assets/fotos/solarstrom-inversor.png`) | ✅ Ya está: inversor Solis sobre fondo blanco (350 × 350 px). Si consiguen una más grande, reemplázala con el mismo nombre | 1200 × 900 px |
| 9 | SolarStrom → Soluciones: Ingeniería y auditoría (`assets/fotos/solarstrom-ingenieria.jpg`) | Revisión de una instalación eléctrica | 1200 × 900 px |
| 10 | SolarStrom → Soluciones: Baterías de almacenamiento (`assets/fotos/solarstrom-baterias.jpg`) | Batería de almacenamiento solar | 1200 × 900 px |

### Fotos libres, "Imagen ilustrativa" y créditos
Algunas fotos son **fotos libres** de Wikimedia Commons (dominio público, CC0 o CC BY; nunca NC, ND ni SA). Reglas:
- Cada foto libre está anotada en `assets/fotos/CREDITOS.md` (archivo, título, autor, enlace, licencia y fecha). Si agregas, cambias o quitas una, actualiza ese registro.
- Las fotos **CC BY** exigen dar crédito visible: está en `creditos-imagenes.html` (enlace "Créditos de imágenes" en el pie de todas las páginas). Si quitas o cambias una foto CC BY, actualiza también esa página.
- Las fotos de las tarjetas llevan la etiqueta visible **"Imagen ilustrativa"** (clase `foto-ilustrativa`) porque no son trabajos de GreatLife. Cuando tengan fotos propias, quita la etiqueta.
- Portadas de las divisiones: la foto va a todo lo ancho con una sombra oscura (clase `ss-portada--foto`) y el texto en blanco. La sombra es la misma en todas las páginas (la de SolarStrom: verde casi negro, que se ve neutro; variable `--portada-sombra` en `css/styles.css`), así la foto no se tiñe con el color de cada división: 66 % pareja hasta 1279 px de ancho, y desde 1280 px un degradado: 70 % a la izquierda, 66 % hasta el 60 % del ancho (ahí terminan el título, el párrafo y los botones) y luego baja hasta 6 % a la derecha. Con eso el texto blanco pasa AA aunque la foto sea blanca. No le pongas filtros, mezclas ni fondos de color a la foto. Mientras una portada no tiene foto, su marcador es gris neutro oscuro (no del color de la página). La portada del inicio (`index.html`, clase `.portada`) usa la misma sombra neutra y el mismo alto que las divisiones; ahí la etiqueta de arriba del título va en verde muy pálido (`#d9f2c6`) para pasar AA. Medidas: 1920 × 1080 px, JPG, idealmente menos de 350 KB.

En `solarstrom.html`, las fotos 7 a 10 van en las tarjetas de "Soluciones": cambia cada `<div class="foto ss-solucion__foto">…</div>` por `<img class="foto-real ss-solucion__foto" src="assets/fotos/…" alt="…" loading="lazy" width="1200" height="900">`.

### Animación de las portadas
La página de inicio y las 7 páginas de división (no la historia, el aviso de privacidad ni los créditos) tienen una portada que se anima al bajar con el scroll. En el inicio aparecen la etiqueta de arriba y los botones (no tiene logo ni párrafo), y su sombra pareja inicial es de 66 % (no 62 %) porque su etiqueta verde pálido necesita más contraste:

- **Al abrir la página:** la foto ocupa toda la pantalla, también detrás del menú, y el menú se "camufla": fondo transparente con logo, enlaces y botón en blanco (si se abre el menú del celular, vuelve a ser blanco). Solo se ve el título, abajo a la izquierda: a 56 px del borde de abajo de la pantalla (36 px en celular), alineado con el margen del contenido. Tamaño: clamp(2rem, 4.5vw, 3.75rem) en tableta y escritorio, clamp(1.75rem, 8vw, 2.5rem) en celular.
- **Al bajar:** la portada se encoge hasta su alto normal, el título sube a su lugar, aparecen el logo y la insignia (arriba del título) y después el texto y los botones (abajo), sin encimarse nunca; a la mitad del recorrido el menú vuelve a ser blanco con letras oscuras; la foto se aleja un poco (zoom 1.08 → 1) y la sombra pareja se vuelve la sombra normal.
- **Al subir:** todo regresa. La animación sigue al dedo o la rueda del mouse; no hay saltos ni scroll "secuestrado".
- **Alto final de la portada (la normal):** lo que pida el contenido, pero al menos clamp(480px, 62svh, 680px) en tableta y escritorio (unos 500–590 px en una laptop de 800 px y 670 px en 1920 × 1080). En celular manda el contenido. Para que quepa, el logo va al lado de la insignia y se limita por alto (96 px; 80 px en celular), y los rellenos son más cortos (48/56 px).
- **El estado final es idéntico a la portada normal.** Sin JavaScript, con "reducir movimiento" activado en el sistema, al imprimir o en pantallas de menos de 420 px de alto, se ve la portada normal desde el principio.

Dónde está y cómo ajustarla:

| Qué | Dónde |
|---|---|
| Distancia de la animación D = pantalla visible − alto final, con mínimo de 25 % de la pantalla (unos 180–340 px) | `PORTADA_RECORRIDO_MINIMO` en `js/main.js` |
| Cuándo aparece cada cosa (de 0 = inicio a 1 = final) | `PORTADA_VENTANAS` en `js/main.js` |
| Tamaño y posición del título al inicio (clamp y margen de 56 / 36 px) | función `medirPortada()` en `js/main.js` |
| En qué punto el menú deja de ser transparente (0.5 = a la mitad) | `PORTADA_MENU_TRANSPARENTE_HASTA` en `js/main.js`; los colores, en "MENÚ SOBRE LA FOTO" de `css/styles.css` |
| Zoom inicial de la foto (1.08) | sección "1-B. Portada ANIMADA" en `css/styles.css` |
| Sombra pareja del inicio (62 %) | `--sombra-inicial` en la misma sección. No la bajes de .62: con una foto blanca el título dejaría de pasar AA |

En el HTML, todo el contenido de la portada va dentro de `<div class="ss-portada__escenario">`. **Para quitar la animación** borra la línea `if (portadaAnimada) iniciarPortadaAnimada(portadaAnimada);` en `js/main.js`: la portada se verá normal.

### Número de WhatsApp y mensaje
Al inicio de `js/main.js` están `WHATSAPP_NUMERO` y `WHATSAPP_MENSAJE` ("Hola GreatLife, me gustaría recibir una cotización."). Desde ahí se actualizan todos los botones de WhatsApp.
Los enlaces de `index.html` también traen el número escrito, para que funcionen aunque el JavaScript falle. Si cambias de número, busca `524491835772` con `Ctrl + F` y reemplázalo en todos los archivos.

### Formulario de contacto
El sitio no tiene servidor propio, así que el formulario usa un servicio externo gratuito. La dirección se configura al inicio de `js/main.js`:

```js
const FORM_ENDPOINT = '';     // dirección del servicio
const FORM_ACCESS_KEY = '';   // solo para Web3Forms
```

- **Si `FORM_ENDPOINT` está vacío (como ahora):** al enviar el formulario se abre WhatsApp con los datos ya escritos. La persona solo presiona "Enviar".
- **Con Formspree:** crea una cuenta en [formspree.io](https://formspree.io), crea un formulario y copia su dirección (algo como `https://formspree.io/f/abcd1234`). Pégala en `FORM_ENDPOINT`. Los mensajes llegarán a tu correo.
- **Con Web3Forms:** entra a [web3forms.com](https://web3forms.com), escribe tu correo y recibirás una *Access Key*. Pon `FORM_ENDPOINT = 'https://api.web3forms.com/submit'` y la llave en `FORM_ACCESS_KEY`. Esa llave está pensada para ir en la página: no es una contraseña.

### Ocultar la página de insumos médicos
> **Estado actual (desde el 19/11/2026): OCULTA**, hasta confirmar la parte legal (registro sanitario y autorización de publicidad de COFEPRIS). La página **no se borró**: sigue en `insumos-medicos.html` y quien tenga el enlace puede abrirla, pero no aparece en el sitio ni debe aparecer en Google.

Lo que está activado ahora:

1. **`js/main.js`**: `const OCULTAR_INSUMOS = true;`. Quita la tarjeta del carrusel (quedan 6 empresas), el enlace del pie en todas las páginas y la opción del formulario, y la página pide a Google que no la muestre (`noindex`).
2. **`sitemap.xml`**: la página ya no está en la lista. En su lugar hay una nota "INSUMOS MÉDICOS" con el bloque listo para volver a pegarlo.
3. **`_headers`**: el bloque "Ocultar insumos médicos" está encendido (`X-Robots-Tag: noindex`), así Google tampoco la indexa aunque no ejecute el JavaScript.

**Para volver a mostrarla** (cuando el asesor legal lo autorice), haz los 3 cambios al revés:

1. En `js/main.js` cambia `const OCULTAR_INSUMOS = true;` por `false` (y actualiza el comentario "ESTADO ACTUAL" de arriba).
2. En `sitemap.xml`, copia las 4 líneas del bloque `<url>` que están dentro de la nota "INSUMOS MÉDICOS" y pégalas justo debajo de la nota, fuera de ella, con la fecha del día.
3. En `_headers`, pon un `#` al principio de las 2 líneas `/insumos-medicos.html` y `X-Robots-Tag: noindex`.

Después sube los cambios (`git push`) y, si ya está publicado, pide a Google que vuelva a revisar la página desde Search Console.

---

## 4. Publicar el sitio

### Antes de publicar
- [x] **Insumos médicos**: ya está OCULTA (desde el 19/11/2026) hasta confirmar COFEPRIS. Ver "Ocultar la página de insumos médicos" para volver a mostrarla.
- [ ] **Aviso de privacidad** redactado (es obligatorio). Cuando esté, quita el `noindex` de `aviso-privacidad.html` y agrégalo al `sitemap.xml`.
- [ ] **Razón social**: decidir si y dónde se muestra (lo normal es en el aviso de privacidad).
- [ ] **Formulario**: decidir si sigue abriendo WhatsApp o se conecta a Formspree o Web3Forms (sección 3).
- [ ] **Enlace a solarstrom.mx** en el pie: hoy ese sitio tiene un certificado de seguridad no válido y el navegador muestra una advertencia. Arreglar su certificado o borrar ese `<li>` del pie en todas las páginas.
- [ ] Revisar los textos marcados con `CONFIRMAR con el dueño`.
- [ ] Después de publicar, abrir el sitio en un celular real (iPhone y Android) y revisar la portada animada y el menú.

**Lo que ya está listo:** `404.html` y `_headers` funcionan solos en Netlify y Cloudflare Pages, sin configurar nada. La 404 aparece cuando alguien abre una dirección que no existe. `_headers` agrega cabeceras de seguridad sencillas y guarda las imágenes de `assets/` 30 días en el navegador (si reemplazas una foto con el mismo nombre, puede tardar hasta 30 días en verse nueva para quien ya visitó el sitio; súbela con otro nombre si es urgente). No hay ningún paso de "build": se publica la carpeta tal cual.

Netlify y Cloudflare Pages son gratuitos para un sitio como este, se conectan a repositorios privados de GitHub y vuelven a publicar el sitio cada vez que haces `git push`.

### Opción A: Netlify
1. Entra a [app.netlify.com](https://app.netlify.com) e inicia sesión con tu cuenta de GitHub.
2. **Add new site → Import an existing project → GitHub.**
3. Autoriza el acceso y elige el repositorio `Chiquiado/GreeneLife-web`.
4. Configuración: **Branch** `main`, **Build command** vacío, **Publish directory** vacío (o `.`).
5. **Deploy.** En un minuto tendrás una dirección provisional como `algo.netlify.app`.

### Opción B: Cloudflare Pages
1. Entra a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Conecta GitHub y elige `Chiquiado/GreeneLife-web`.
3. Configuración: **Framework preset** `None`, **Build command** vacío, **Build output directory** `/`.
4. **Save and Deploy.** Tendrás una dirección como `algo.pages.dev`.

---

## 5. Conectar greenlife.mx (dominio en GoDaddy)

> Los cambios de DNS pueden tardar desde unos minutos hasta 48 horas. El certificado HTTPS (el candado) lo generan Netlify y Cloudflare de forma automática y gratuita.
> Usa siempre los valores exactos que te muestre el panel de Netlify o Cloudflare: los de abajo son los habituales, pero pueden cambiar.

### Si publicaste en Netlify
1. En Netlify: **Domain management → Add a domain** → escribe `greenlife.mx`.
2. En GoDaddy: **Mis productos → greenlife.mx → DNS → Administrar DNS**.
3. Edita o crea estos registros (borra otros registros `A` de `@` que apunten a "Parked"):

   | Tipo | Nombre | Valor |
   |---|---|---|
   | A | `@` | `75.2.60.5` |
   | CNAME | `www` | `tu-sitio.netlify.app` (la dirección que te dio Netlify) |

4. Regresa a Netlify y espera a que diga que el dominio está verificado y el HTTPS activo.

### Si publicaste en Cloudflare Pages
Para usar el dominio principal (`greenlife.mx`, sin `www`), Cloudflare necesita administrar el DNS:
1. En Cloudflare: **Add a domain** → `greenlife.mx` → plan **Free**. Cloudflare te dará **dos nameservers** (por ejemplo `ana.ns.cloudflare.com`).
2. En GoDaddy: **greenlife.mx → DNS → Servidores de nombres → Cambiar → "Usaré mis propios servidores de nombres"** y pega los dos de Cloudflare.
3. Cuando Cloudflare confirme que el dominio está activo: **Workers & Pages → tu proyecto → Custom domains → Set up a custom domain** → `greenlife.mx` (y repite con `www.greenlife.mx`).

⚠️ Si ya tienes correo con el dominio (por ejemplo en GoDaddy o Google Workspace), revisa que los registros `MX` se copien a Cloudflare antes de cambiar los nameservers, o dejarás de recibir correos.

---

## 6. Subir cambios a GitHub

Después de editar archivos, desde la carpeta del proyecto:

```bash
git add .
```

```bash
git commit -m "Describe aquí el cambio"
```

```bash
git push
```

Netlify o Cloudflare publicarán la nueva versión solos en uno o dos minutos.

---

### Calculadora de ahorro (SolarStrom): precios por tarifa de CFE

La calculadora de `solarstrom.html` pide la **tarifa de CFE** del recibo (01, DAC, PDBT, GDMTO, GDMTH, RAMT o "No sé").
Al elegir la tarifa marca sola el periodo (casas: bimestral; negocios, industria y riego: mensual).
Con el precio de esa tarifa convierte lo que paga el cliente a kWh y calcula cuánto cubren los paneles:
quita el IVA (16 %) y el cargo fijo, y en media tensión (GDMTO, GDMTH, RAMT) solo toma la parte de energía, porque la demanda (kW) no se quita con paneles.
Con "No sé" usa la estimación general (pago × porcentaje).

**Cómo actualizar los precios (en un solo lugar):**
1. Abre `js/main.js` y busca `CONFIRMAR con el dueño: precios por tarifa`.
2. En la tabla `CALC_TARIFAS` cambia solo los números. Son pesos **sin IVA**, como los publica CFE:
   - `fijo`: cargo fijo, $ al mes.
   - `precio`: $ por kWh.
   - `escalones`: solo para la tarifa 01.
   - `demanda`: distribución + capacidad, $ por kW.
3. Los precios salen de la página oficial de CFE (las direcciones están en el comentario). En las tarifas de negocio elige el mes, estado **Aguascalientes**, municipio **Aguascalientes** y división **Bajío**. Para DAC usamos la región **Central**.
4. Actualiza la fecha de consulta en el comentario. Las tarifas de negocio cambian **cada mes**.

Valores actuales: cuotas de noviembre de 2026, consultadas el 23/11/2026. Quedan dos supuestos **provisionales** marcados con CONFIRMAR:
- `CALC_FACTOR_CARGA_MT = 0.5`: qué parte del recibo de media tensión es energía. No viene de CFE.
- En GDMTH se usa el precio **intermedio**, porque los paneles producen de día.

La región "Central" de DAC para Aguascalientes también está por confirmar.

## 7. Pendientes

### Páginas del sitio
- `index.html`: portada (introducción, cifras, sectores, carrusel de empresas, cómo funciona y contacto).
- `historia.html`: Nuestra historia (historia, misión y visión, clientes y marcas).
- `solarstrom.html`: página completa de SolarStrom en estilo claro, con la paleta y los textos de su sitio propio solarstrom.mx (portada, banda verde "¿Por qué energía fotovoltaica?" con cifras y razones, soluciones, cómo funciona, calculadora de ahorro mensual/bimestral, 6 ventajas, certificaciones, marcas, cierre y contacto). Sus estilos están en la sección "4.4-F Página SolarStrom" de `css/styles.css` (clases que empiezan con `ss-`) y su comportamiento en `js/main.js` (bloques "CALCULADORA DE AHORRO" y "PÁGINA SOLARSTROM").
- `solarheat.html`: página completa de SolarHeat en el estilo claro de SolarStrom (portada con foto, beneficios, cómo funciona, 6 soluciones + minisplits, marcas, cierre y contacto). Ver pendientes.
- `ownlight.html`: página completa de Ownlight en el estilo claro de SolarStrom, con paleta azul cielo (portada con foto, beneficios, escena "Un día con Ownlight" con botón Día / Noche, 3 soluciones, dónde se usa, marcas, cierre y contacto). Ver pendientes.
- `solarwatch.html`: página completa de SolarWatch en el estilo claro de SolarStrom, con paleta gris acero (portada con foto, el reto, "La torre por dentro" con 6 puntos interactivos, dos versiones, teléfono con avisos de ejemplo, dónde se usa, respaldo RENIECYT, marcas, cierre y contacto). Ver pendientes.
- `the-best-force.html`: página completa de The Best Force en el estilo claro de SolarStrom, con paleta índigo claro (portada con foto, lo que la eficiencia te aporta, panel de consumo interactivo, dos soluciones, escena "Sin Cooledge / Con Cooledge", dónde se usa, cierre y contacto). No lleva marcas ni certificaciones. Ver pendientes.
- `geodrill.html`: página completa de Geodrill en el estilo claro de SolarStrom, con paleta arena y ocre (portada con foto, "Segura, cómoda y efectiva", 8 categorías de productos, banda de brocas, marcas, cierre y contacto). Ver pendientes.
- `insumos-medicos.html`: página de la línea médica y veterinaria en el estilo claro de SolarStrom, con paleta rosa pastel y vino (portada con logo, qué ofrecemos, inyectores sin aguja con aviso médico, esquema "Principio general", "Antes de elegir un producto de salud", más productos, cierre y contacto). No lleva marcas ni certificaciones. **Oculta por ahora** (ver sección 3, "Ocultar la página de insumos médicos").
- Todas las páginas de división tienen la misma estructura que SolarStrom (portada con logo, secciones, contacto final y botón para regresar). El botón "Ver más" de cada tarjeta del carrusel lleva a su página. **Marcas (desde el 22/11/2026):** la lista "Marcas que manejamos" (22 logos) solo está en SolarStrom, y "Marcas propias y distribuidas" (Oku, GP Solar, Astrorey, Aufit, Bicentenario, Solar Center y Sunnergy) solo en SolarHeat. Ownlight, SolarWatch, Geodrill y Nuestra historia ya no tienen sección de marcas.
- `aviso-privacidad.html`: pendiente (ver abajo).

Todas las páginas (también el aviso de privacidad, los créditos y la 404) repiten la misma barra superior y el mismo pie. Si cambias el menú o el pie, cámbialo en todas. En `404.html` las direcciones empiezan con `/` (por ejemplo `/index.html`): déjalas así.

Los logos de empresas, certificaciones, clientes y marcas se tomaron de la presentación "Greenlife Systems.pptx" y están en `assets/empresas/`, `assets/certificaciones/`, `assets/clientes/` y `assets/marcas/`. Los logos de `assets/marcas/` tienen el fondo blanco quitado (transparente) para que tomen el color de su recuadro; los originales con fondo blanco están en `assets/originales/marcas/`.

### Lista de pendientes
- [ ] **Fotos reales**: las de la tabla de la sección 3.
- [ ] **Logo de la línea de insumos médicos y veterinarios**: la presentación no trae uno; por ahora la tarjeta del carrusel usa el logo de GreatLife.
- [x] **Dirección unificada**: la única dirección es "Av. Independencia #124 Int 1, Loc. Miravalle, Jesús María, Aguascalientes, México". Aparece en el JSON-LD y el contacto de `index.html`, en el pie de todas las páginas y en el bloque de contacto final de cada división. Cada lugar lleva el comentario `DIRECCIÓN: si cambia, actualizar en todo el sitio`: si cambia, busca ese texto y actualízala en todos.
- [ ] **Imágenes de las divisiones**: por ahora cada página solo tiene el logo de la división. Agregar fotos reales de los productos cuando las haya.
- [x] **Fotos de portada**: SolarStrom, SolarHeat, Ownlight, SolarWatch, The Best Force, Geodrill y el inicio ya tienen foto libre de 1920 × 1080 px (ver `assets/fotos/CREDITOS.md`). La foto anterior de SolarStrom (800 × 531 px, de origen desconocido) se reemplazó por una CC0. Falta insumos médicos (se ve con su marcador gris, ya con la sombra oscura y el texto blanco).
- [ ] **SolarStrom con la paleta y los textos de solarstrom.mx** (21/11/2026): la clase `sst-pagina` del `<body>` (solo en `solarstrom.html`; las demás divisiones también llevan `ss-pagina`) cambia el valor de las variables de color: verde hoja `#6abe52` (botones, con texto oscuro), verde bosque `#118442` (banda verde, bordes y gráficos), amarillo `#e2e659` (marcador y cifras) y gris cálido `#f4f3f0` (fondos). Están en el bloque "SOLARSTROM: PALETA" de la sección 4.4-F de `css/styles.css`, con su tabla de contraste. La calculadora y el esquema "Cómo funciona" siguen igual. **CONFIRMAR con el dueño** (marcado en el HTML): "Más de 100 clientes y socios" y "Más de 6 años" (solarstrom.mx es de 2020 y pueden haber crecido) y el dato de Aguascalientes (7.º lugar del país, 5.6 kWh por m² al día).
- [ ] **Pesos de foto arriba de lo ideal**: `geodrill-portada.jpg` (~405 KB) y `solarwatch-portada.jpg` (~584 KB) tienen mucho detalle y no bajan de 350 KB sin perder nitidez (en la revisión del 19 de noviembre se probó recomprimirlas a calidad 65–85 y salieron iguales o más pesadas: ya están muy optimizadas). Si consigues otras fotos, cámbialas.
- [ ] **Logo original de SolarHeat con marca de agua**: `assets/empresas/solarheat.png` trae la marca "Paint X Lite" (abajo a la derecha). En `solarheat-claro.png` (portada) ya se borró. Pedir al dueño el logo original limpio.
- [ ] **Foto del inversor** (`assets/fotos/solarstrom-inversor.png`): la dio el dueño. CONFIRMAR que se tiene permiso para usarla.
- [ ] **SolarHeat (`solarheat.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-` del CSS y su JavaScript; no tiene CSS propio salvo 3 variantes pequeñas en la sección 4.4-F). Los textos salen de la página anterior y del resto del sitio: **solarstrom.mx no se pudo consultar** porque su certificado de seguridad no es válido (conviene que lo revise quien administra ese sitio).
  - **Fotos que faltan** (cada una tiene un marcador con la leyenda "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    `solarheat-gravedad.jpg`, `solarheat-alta-presion.jpg`, `solarheat-albercas.jpg`, `solarheat-camaras-frias.jpg`, `solarheat-condensadores.jpg` y `solarheat-minisplits.jpg` (unos 1200 × 900 px). Ya están (fotos libres): `solarheat-portada.jpg` y `solarheat-hornos.jpg`.
  - **Cómo cambiar un marcador por la foto**: en la portada, cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/solarheat-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En las tarjetas, cambia cada `<div class="foto ss-solucion__foto">…</div>` por `<img class="foto-real ss-solucion__foto" src="assets/fotos/solarheat-….jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">` (si es un producto sobre fondo blanco, agrega también la clase `ss-solucion__foto--producto` para que se vea completo).
  - **CONFIRMAR con el dueño** (marcado en el HTML): que el mantenimiento de sus equipos sea sencillo; modelos, capacidades y garantía del calentador por gravedad; modelos, capacidades, garantía y presiones del calentador de alta presión; modelos y tamaños de alberca; qué hacen exactamente las unidades controladoras para cámaras frías; qué son y para qué equipos sirven los condensadores solares; tipos de hornos solares, usos y para quién; cuál es la "marca líder" de minisplits y sus modelos.
  - **Paleta terracota**: SolarHeat no usa la menta de SolarStrom. La clase `sh-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (terracota `#C2582B`, terracota pastel `#F6C3A0`, cremas y café oscuro `#3B1E10`). Están en `:root` (variables `--terracota-*`, `--cafe-*` y `--crema-*`) y en el bloque ".sh-pagina" de la sección 4.4-F de `css/styles.css`.
  - Colores: el agua caliente del esquema "Cómo funciona" usa `--calor` (#FC9A0A, el naranja del logo de SolarHeat) y el sol usa `--sol`. Los dos son solo para dibujos decorativos, nunca para texto.
- [ ] **Ownlight (`ownlight.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-` y su JavaScript). Lo propio de Ownlight usa clases `ol-` en la sección 4.4-F de `css/styles.css` y el bloque "Ownlight" de `js/main.js`. Los datos salen solo de la página anterior de Ownlight; las explicaciones de cómo funciona cada tecnología son generales.
  - **Fotos que faltan** (cada una tiene un marcador "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    `ownlight-led.jpg`, `ownlight-lamparas-solares.jpg` y `ownlight-tubos-solares.jpg` (unos 1200 × 900 px). Ya está (foto libre CC BY): `ownlight-portada.jpg`.
  - **Cómo cambiar un marcador por la foto**: igual que en SolarHeat. En la portada cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/ownlight-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En las tarjetas cambia cada `<div class="foto ss-solucion__foto">…</div>` por `<img class="foto-real ss-solucion__foto" src="assets/fotos/ownlight-….jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">`.
  - **CONFIRMAR con el dueño** (marcado en el HTML): que el mantenimiento sea sencillo; modelos, potencias y garantía de los focos LED; modelos, potencias, autonomía y garantía de las lámparas solares; modelos, medidas y garantía de los tubos solares; ejemplos concretos de instalaciones en cada lugar de "Dónde se usa", y en qué lugares instalan iluminación LED (la página anterior no lo decía; por ahora aparece en hogares, industria y comercio).
  - **Paleta azul cielo**: la clase `ol-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (azul del logo `#2C85C9`, pastel `#BFE0F7`, azul oscuro `#1A5C92` para texto chico y casi marino `#0E2A47` para texto principal y pie). Están en `:root` (variables `--ol-*`). El ámbar del logo (`--luz`, `#F6AA00`) es solo para la luz de los dibujos, nunca para texto.
  - **Escena "Un día con Ownlight"**: sin JavaScript, sin IntersectionObserver o con "reducir movimiento" se ve de día y quieta. Con JavaScript, al llegar a ella empieza de día y pasa a noche una sola vez (unos 6 s); después el interruptor "Día | Noche" (todo el botón; la perilla se desliza al lado elegido) cambia entre día y noche.
- [ ] **SolarWatch (`solarwatch.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-` y su JavaScript; "Dónde se usa" reutiliza las tarjetas `ol-uso` de Ownlight). Lo propio usa clases `sw-` en la sección 4.4-F de `css/styles.css` y el bloque "SolarWatch" de `js/main.js`. Los datos salen solo de la página anterior; las explicaciones de cada componente son generales.
  - **Fotos que faltan** (cada una tiene un marcador "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    `solarwatch-normal.jpg` y `solarwatch-explosivos.jpg` (unos 1200 × 900 px). Ya está (foto libre): `solarwatch-portada.jpg` (cámaras en un parque; cámbiala por una de la torre SolarWatch cuando la tengan).
  - **Cómo cambiar un marcador por la foto**: igual que en SolarHeat y Ownlight. En la portada cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/solarwatch-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En las tarjetas cambia cada `<div class="foto ss-solucion__foto">…</div>` por `<img class="foto-real ss-solucion__foto" src="assets/fotos/solarwatch-….jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">`.
  - **CONFIRMAR con el dueño** (marcado en el HTML): que exista el centro de vigilancia 24/7 y que se pueda mencionar el monitoreo por SEDENA; que la patente siga en trámite (o su número si ya se otorgó); el nombre actual del organismo (Conacyt ahora se llama SECIHTI); qué normas o certificaciones cumple la versión apta para lugares explosivos (la página no menciona ninguna) y si tiene las mismas funciones que la normal; en qué lugares se instala la versión normal (por ahora: ranchos, granjas e industrias); ejemplos concretos de instalaciones en cada lugar.
  - **Paleta gris acero**: la clase `sw-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (acero medio `#4F6A85`, pastel acero `#D7E0EA`, acero oscuro `#3A5168` para texto chico y casi negro azulado `#141E2A` para texto principal y pie). Están en `:root` (variables `--sw-*`). El verde lima del logo (`--sw-estado`, `#8FD05A`) es solo para luces de estado decorativas, nunca para texto ni botones.
  - **La torre por dentro**: los 6 números son botones de verdad encima del dibujo. Su posición está en el atributo `style` de cada botón (`--x`/`--y` en escritorio y `--xm`/`--ym` en celular, en porcentaje del dibujo). Si cambias el dibujo, ajusta esos números.
  - **Teléfono**: es un ejemplo ilustrativo (lo dice la etiqueta), sin horas, nombres ni números reales. Los avisos aparecen uno a uno una sola vez; sin JavaScript o con "reducir movimiento" se ven todos.
- [ ] **The Best Force (`the-best-force.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-` y su JavaScript; el interruptor y las listas de la escena reutilizan las clases `ol-escena__…` de Ownlight y "Dónde se usa" sus tarjetas `ol-uso`). Lo propio usa clases `tbf-` en la sección 4.4-G de `css/styles.css` y el bloque "The Best Force" de `js/main.js`. Los textos son generales y sin cifras.
  - **Fotos que faltan** (cada una tiene un marcador "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    `the-best-force-monitoreo.jpg` y `the-best-force-cooledge.jpg` (unos 1200 × 900 px). Ya está (foto libre CC BY 2.0): `the-best-force-portada.jpg` (sala de máquinas de una planta de energía; se le borraron dos etiquetas de marca).
  - **Cómo cambiar un marcador por la foto**: igual que en SolarWatch. En la portada cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/the-best-force-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En las tarjetas cambia cada `<div class="foto ss-solucion__foto">…</div>` por `<img class="foto-real ss-solucion__foto" src="assets/fotos/the-best-force-….jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">`.
  - **CONFIRMAR con el dueño** (marcado en el HTML): qué hace exactamente el Eniscope y cada uno de sus periféricos; a qué cámaras frías y equipos de enfriamiento sirve Cooledge; si la instalación y el servicio están incluidos; en qué casos aplica a residencias; ejemplos concretos de cada lugar en "Dónde se usa".
  - **Paleta índigo claro**: la clase `tbf-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (lavanda pastel `#D9DEF5`, índigo medio `#4A58A8`, índigo del logo `#32458C` para texto chico y casi negro índigo `#171533` para texto principal y pie). Están en `:root` (variables `--tbf-*`). El verde del logo (`--tbf-hoja`, `#93C549`) y el naranja del aire caliente (`--tbf-calor`) son solo para dibujos decorativos, nunca para texto ni botones.
  - **Panel de consumo**: es un ejemplo ilustrativo (lo dice la etiqueta), sin números. El alto de cada barra está en el atributo `style="--alto: …"` de cada botón y la frase en `data-frase`; si cambias una frase, cámbiala también en la lista de abajo.
  - **Escena Sin / Con Cooledge**: el dibujo se genera con coordenadas fijas (versión horizontal y vertical). Sin JavaScript o con "reducir movimiento" se ve "Con Cooledge" quieto; con JavaScript corre una vez (sin → con) al entrar en pantalla.
- [ ] **Geodrill (`geodrill.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-` y su JavaScript; las tarjetas de productos reutilizan las tarjetas `ol-uso` de Ownlight). Lo propio usa clases `gd-` en la sección 4.4-H de `css/styles.css` y el bloque "Geodrill" de `js/main.js`. Los datos salen solo de la página anterior (proveeduría minera, la promesa "segura, cómoda y efectiva", las brocas y las 8 categorías con sus artículos tal cual); las explicaciones de cada etapa son generales y sin cifras. No se mencionan voladuras ni explosivos.
  - **Fotos que faltan** (cada una tiene un marcador "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    ninguna por ahora. Ya están (fotos libres): `geodrill-portada.jpg` (mina a cielo abierto) y `geodrill-catalogo.jpg` (brocas de diamante, ilustrativa; cámbiala por una del catálogo real).
  - **Cómo cambiar un marcador por la foto**: en la portada cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/geodrill-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En la banda de brocas cambia el `<div class="foto gd-brocas__foto">…</div>` por `<img class="foto-real gd-brocas__foto" src="assets/fotos/geodrill-catalogo.jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">`.
  - **CONFIRMAR con el dueño** (marcado en el HTML): qué marcas de brocas y refacciones manejan; si trabajan con catálogo o a pedido; si hay cotización a medida y envíos; si las brocas son de varios diámetros o tipos.
  - **Paleta arena y ocre**: la clase `gd-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (arena pastel `#EFE3C2`, ocre medio `#8A6420`, ocre oscuro `#6B4C14` para texto chico y grafito `#1E1C19` para texto principal y pie). Están en `:root` (variables `--gd-*`). El verde del logo (`--gd-hoja`, `#187830`) es solo el brillo de la etapa activa, nunca texto ni botones.
  - **De la roca al mineral**: se quitó de la página el 28/11/2026 a pedido del dueño (está en el historial de git). Su código en `js/main.js` y `css/styles.css` se quedó, pero no hace nada porque la sección ya no existe.
- [ ] **Insumos médicos y veterinarios (`insumos-medicos.html`)**: página en el mismo estilo claro que SolarStrom (reutiliza sus clases `ss-`; las tarjetas de "Qué ofrecemos" reutilizan las tarjetas `ol-uso` de Ownlight). Lo propio usa clases `im-` en la sección 4.4-I de `css/styles.css`; no necesita JavaScript propio (la gota usa el observador general `data-flujo` de `js/main.js`). Lo único que se sabe: GreatLife distribuye productos e insumos para la industria médica y veterinaria y vende inyectores sin aguja para personas con diabetes. No hay productos, marcas, cifras, estudios ni promesas médicas inventadas, ni instrucciones de uso o dosis.
  - **⚠️ La página está OCULTA (OCULTAR_INSUMOS = true) y no debe volver a mostrarse hasta confirmar con el asesor legal el registro sanitario y la autorización de publicidad.** Los inyectores son un dispositivo médico: antes de publicar, un asesor legal debe revisar el registro sanitario de COFEPRIS de los modelos que se venden y si la página necesita autorización de publicidad. Ajustar los textos según lo que indique.
  - **Aviso médico**: aparece dos veces (en "Inyectores" y debajo del "Principio general") con el texto "La información de esta página es general y no sustituye la indicación de tu médico. Consulta siempre a tu médico y las instrucciones del fabricante." No lo quites.
  - **Reglas de texto**: decir "personas con diabetes" (nunca "diabéticos"). No usar frases como "sin dolor", "indoloro", "más seguro", "más cómodo", "mejor control", "reemplaza la aguja", "cura" ni porcentajes, a menos que el asesor legal y el fabricante lo aprueben por escrito.
  - **CONFIRMAR con el dueño** (marcado en el HTML): marca y modelo de los inyectores; quién los fabrica; registro sanitario de COFEPRIS y autorización de publicidad (asesor legal ANTES de publicar); a quién se venden (personas, médicos, farmacias, veterinarios); si requieren receta; qué incluyen (kit, consumibles, garantía); si hay capacitación o asesoría; qué otros productos médicos y veterinarios distribuyen. **CONFIRMAR con el fabricante** que las 3 frases del "Principio general" corresponden a sus modelos.
  - **Fotos que faltan** (cada una tiene un marcador "FOTO: …" y un comentario REEMPLAZAR en el HTML). Guárdalas en `assets/fotos/` con estos nombres:
    `insumos-portada.jpg` (insumos médicos y veterinarios, horizontal, unos 1920 × 1080 px) y `insumos-inyector.jpg` (inyector sin aguja, unos 1200 × 900 px; solo de los modelos que realmente distribuyen).
  - **Cómo cambiar un marcador por la foto**: en la portada cambia el `<div class="ss-portada__fondo ss-portada__fondo--marcador" …>` por `<img class="ss-portada__fondo" src="assets/fotos/insumos-portada.jpg" alt="" fetchpriority="high">` y borra el `<span class="foto__leyenda ss-portada__leyenda">`. En "Inyectores" cambia el `<div class="foto im-inyector__foto">…</div>` por `<img class="foto-real im-inyector__foto" src="assets/fotos/insumos-inyector.jpg" alt="(describe la foto)" loading="lazy" width="1200" height="900">`.
  - **Logo**: la portada usa por ahora el logo de GreatLife para fondo oscuro (`assets/logo-claro-portada.png`). Cuando exista el de la línea, guárdalo como `assets/empresas/insumos-medicos.png`, cambia el `src` del `<img class="ss-portada__logo">`, ajusta `width`, `height` y `alt` a la imagen nueva (hay un comentario REEMPLAZAR justo arriba).
  - **Paleta rosa y vino**: la clase `im-pagina` del `<body>` cambia el valor de las variables de color solo en esta página (rosa pastel `#F6D3DD`, ciruela medio `#8E3A5E`, vino `#7A2848` para texto chico y casi negro vino `#240E18` para texto principal y pie). Están en `:root` (variables `--im-*`). El azul de la marca (`--im-gota`, `#2582C5`) es solo la gota del dibujo, nunca texto ni botones.
  - **Principio general**: el dibujo es una ilustración general (no es un producto) con versión horizontal y vertical. La gota baja una sola vez (unos 3 s) cuando la sección aparece en pantalla; sin JavaScript o con "reducir movimiento" se ve quieta en su lugar final.
- [ ] **CONFIRMAR con el dueño (datos de solarstrom.mx usados en `solarstrom.html`)**. Cada uno está marcado en el HTML con el comentario "CONFIRMAR con el dueño":
  - Sistemas fotovoltaicos: celdas de alta eficiencia, cajas de conexión resistentes a lluvia y calor extremo, vida útil de 20 a 25 años y mantenimiento mínimo.
  - Inversores: tecnología MPPT y garantía inicial de 60 meses, ampliable hasta 120.
  - Ingeniería y auditoría: auditoría a instalaciones eléctricas, auditoría a sistemas de energía renovable, diseño a la medida y mantenimiento de sistemas fotovoltaicos.
  - Baterías de almacenamiento: marcas, capacidades, garantía y si se ofrecen sistemas con y sin respaldo (solarstrom.mx no lo detalla; la tarjeta no da cifras ni marcas).
  - Ventajas: vida útil de 20 a 25 años, mantenimiento mínimo, instalación en azoteas, estructuras o lugares sin red eléctrica, e inversores con garantía de 60 meses ampliable a 120.
- [ ] **Aviso de privacidad**: `aviso-privacidad.html` solo dice "en preparación". Es obligatorio en México (Ley Federal de Protección de Datos Personales en Posesión de los Particulares) porque el formulario recibe datos personales. Cuando esté listo, quita `<meta name="robots" content="noindex">` de esa página y agrégala a `sitemap.xml`.
  - El aviso debe mencionar también el **mapa de Contacto** del inicio: al presionar "Ver mapa" se carga contenido de Google (Google Maps), y Google puede recibir datos técnicos del visitante (dirección IP, navegador, cookies propias de Google). Antes de presionar el botón no se carga nada de Google.
- [ ] **Razón social**: por ahora no aparece en ningún texto visible del sitio (el pie dice "© 2026 GreatLife" y el JSON-LD no incluye `legalName`). Decidir con el dueño y con asesoría legal cómo y dónde mostrarla, por ejemplo en el aviso de privacidad, donde normalmente debe identificarse al responsable de los datos.
- [ ] **Endpoint del formulario**: configurar Formspree o Web3Forms (sección 3). Mientras tanto, el formulario abre WhatsApp.
- [ ] **Tipografía de títulos (Myriad Pro en negritas)**: Myriad Pro es una fuente de pago de Adobe y no está en Google Fonts. Por ahora los títulos usan `"Myriad Pro"` si la persona la tiene instalada y, si no, **Source Sans 3 Bold** (gratuita, también de Adobe y muy parecida), que se carga desde Google Fonts. Para que todos vean Myriad Pro de verdad:
  1. Con una cuenta de Adobe Creative Cloud, entra a fonts.adobe.com, agrega "Myriad Pro" (peso Bold 700) a un "proyecto web" y pon `greenlife.mx` como dominio.
  2. Adobe te da una línea `<link rel="stylesheet" href="https://use.typekit.net/XXXX.css">`. Pégala en el `<head>` de todas las páginas `.html`.
  3. En `css/styles.css` cambia `"Myriad Pro"` por `"myriad-pro"` (el nombre que usa Adobe Fonts) en la variable `--fuente-titulos`.
  No copies archivos de la fuente al repositorio: su licencia no lo permite.
- [ ] **Logo en mayor resolución o vectorial (SVG)**: el PDF recibido parece contener el logo como imagen (se notan bordes suaves y un fondo no totalmente blanco), no en vectores. Con un SVG el logo y los favicon se verían perfectamente nítidos en cualquier tamaño.
- [x] **Peso de los logos**: resuelto el 19/11/2026. Las páginas usan copias ligeras (`logo-barra.png`, `logo-pie.png`, `logo-claro-portada.png` y `logo-tarjeta.png`); los originales están en `assets/originales/`. Ver sección 3, "Logo".
- [ ] **Clases de CSS sin uso** (restos de versiones anteriores; se pueden borrar con calma): `bloques`, `bloques__titulo`, `cabecera-pagina__con-logo`, `cabecera-pagina__logo`, `ficha`, `ficha__titulo`, `fichas`, `lista-check--columnas`, `para-quien`, `para-quien__lista`, `para-quien__titulo`, `servicio__cuerpo`, `servicio__icono`, `tarjeta-enlace`, `tarjeta-enlace__titulo` y `texto-destacado`.
- [ ] (Sugerencia) **Correo con dominio propio**, por ejemplo `contacto@greenlife.mx`, que se ve más profesional que una cuenta de Gmail.
