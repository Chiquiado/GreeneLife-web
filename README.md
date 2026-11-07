# Greenlife — sitio web

Sitio web de **Green Life Systems S.A. de C.V.** (nombre comercial: Greenlife), empresa de Aguascalientes que instala paneles solares y equipos de energía en todo México.

- Dominio: **greenlife.mx**
- Tecnología: HTML, CSS y JavaScript puros. No hay frameworks ni paso de compilación: los archivos se publican tal cual.

---

## 1. Estructura de archivos

```
index.html              Página principal (todas las secciones)
aviso-privacidad.html   Página del aviso de privacidad (PENDIENTE)
css/styles.css          Estilos: colores, tipografía y diseño de cada sección
js/main.js              Comportamiento: menú, calculadora, preguntas, formulario
assets/
  favicon.svg           Ícono de la pestaña del navegador (provisional)
  og-image.jpg          Imagen que aparece al compartir el enlace (provisional)
  logo.jpg              ← AQUÍ va el logo (todavía no está)
  fotos/                ← aquí van las fotos reales cuando las tengas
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

### Colores
Están todos al inicio de `css/styles.css`, dentro de `:root`. Cambia el valor y se actualiza en todo el sitio.

| Variable | Color | Uso |
|---|---|---|
| `--verde` | `#4aa177` | Verde principal de la marca: acentos, íconos, títulos grandes |
| `--verde-claro` | `#8ece6e` | Detalles y efectos al pasar el mouse |
| `--azul` | `#4684ad` | Color secundario de apoyo |
| `--verde-boton` | `#2f7a55` | Botones y fondos con texto blanco |
| `--verde-oscuro` | `#1b4a33` | Portada y tarjeta de la calculadora |
| `--verde-noche` | `#12301f` | Pie de página |
| `--azul-enlace` | `#33698f` | Enlaces de texto |
| `--texto-suave` | `#5c6863` | Texto secundario |
| `--fondo-suave` | `#f4f7f5` | Fondos claros |

**¿Por qué hay "versiones oscuras"?** Por accesibilidad. Las normas WCAG AA piden un contraste mínimo de 4.5:1 para leer texto normal:

| Combinación | Contraste | ¿Cumple? |
|---|---|---|
| Blanco sobre `#4aa177` (verde de marca) | 3.16:1 | ❌ Solo sirve para texto grande |
| Blanco sobre `#2f7a55` (verde de botón) | 5.20:1 | ✅ |
| `#4684ad` (azul de marca) sobre blanco | 4.07:1 | ❌ Solo sirve para texto grande |
| `#33698f` (azul de enlace) sobre blanco | 5.90:1 | ✅ |
| Blanco sobre `#1b4a33` (verde oscuro) | 10.1:1 | ✅ |

Por eso el verde y el azul originales se usan en acentos, íconos y títulos grandes, y sus versiones más oscuras en botones y enlaces. No se usa amarillo.

### Logo
1. Guarda el logo con el nombre exacto **`logo.jpg`** dentro de la carpeta `assets/`.
2. Listo: aparece solo en la barra superior y en el pie de página (con `alt="Greenlife"`).
   Mientras no exista, se muestra el texto "Greenlife" como logotipo provisional.

Si el JPG trae fondo gris: en la barra se atenúa con `mix-blend-mode: multiply`, y en el pie va sobre una placa blanca. Aun así, **conviene pedir una versión PNG con fondo transparente (o SVG)**. Si usas PNG, cambia `logo.jpg` por `logo.png` en `index.html` (aparece 2 veces) y en el JSON-LD.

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
| 1 | Portada (fondo) | Paneles solares instalados en un techo, foto horizontal | 1920 × 1080 px |
| 2 | Servicios: Sistemas fotovoltaicos | Paneles en techo o terreno | 1600 × 900 px |
| 3 | Servicios: Inversores | Inversor instalado en muro | 1600 × 900 px |
| 4 | Servicios: Aires acondicionados | Equipo de aire acondicionado | 1600 × 900 px |
| 5 | Servicios: Ingeniería y auditoría | Revisión de tablero eléctrico | 1600 × 900 px |
| 6 | Redes sociales (`assets/og-image.jpg`) | Imagen con logo y foto real | 1200 × 630 px |

### Número de WhatsApp y mensaje
Al inicio de `js/main.js` están `WHATSAPP_NUMERO` y `WHATSAPP_MENSAJE`. Desde ahí se actualizan todos los botones de WhatsApp.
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

---

## 4. Publicar el sitio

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

## 7. Pendientes

### Cifras de ejemplo (aviso interno, no aparece en el sitio)
Las cifras de la franja bajo la portada son **valores de ejemplo y no deben publicarse sin confirmarlas**:
- **+100 clientes** y **+6 años**: vienen del sitio de la empresa hermana SolarStrom, que tiene copyright de 2020. No están confirmadas y pueden estar desactualizadas.
- **32 estados**: se dedujo de "atendemos en todo México".
- **$0 cotización**: confirmar que la cotización siempre es gratuita.

En `index.html` cada una está marcada con el comentario `REEMPLAZAR con datos reales`.

### Lista de pendientes
- [ ] **Logo en alta calidad**: `assets/logo.jpg`. Mejor aún, PNG transparente o SVG, más una versión blanca para el pie de página.
- [ ] **Fotos reales**: las 6 de la tabla de la sección 3.
- [ ] **Aires acondicionados**: detalles del dueño. La tarjeta tiene texto genérico (`REEMPLAZAR`) y una lista `fichas` oculta lista para añadir una ficha por tipo de equipo. No se inventaron marcas, modelos, capacidades ni precios.
- [ ] **Cifras reales**: ver el aviso de arriba.
- [ ] **Confirmar con el dueño** los datos de referencia de SolarStrom que se usan en Preguntas frecuentes:
  - vida útil de los sistemas de 20 a 25 años;
  - garantía de inversores de 60 meses, ampliable a 120.
- [ ] **Aviso de privacidad**: `aviso-privacidad.html` solo dice "en preparación". Es obligatorio en México (Ley Federal de Protección de Datos Personales en Posesión de los Particulares) porque el formulario recibe datos personales. Cuando esté listo, quita `<meta name="robots" content="noindex">` de esa página y agrégala a `sitemap.xml`.
- [ ] **Endpoint del formulario**: configurar Formspree o Web3Forms (sección 3). Mientras tanto, el formulario abre WhatsApp.
- [ ] **Marcas con las que trabajan**: paneles, inversores y aires acondicionados. Se pueden agregar como una franja de logos cuando estén confirmadas.
- [ ] **Favicon e imagen para redes**: rehacerlos con el logo real.
- [ ] (Sugerencia) **Correo con dominio propio**, por ejemplo `contacto@greenlife.mx`, que se ve más profesional que una cuenta de Gmail.
