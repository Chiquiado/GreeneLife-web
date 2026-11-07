/* =====================================================================
   GREENLIFE — JAVASCRIPT PRINCIPAL
   ---------------------------------------------------------------------
   Este archivo se carga con "defer" (ver index.html), así que cuando se
   ejecuta, todo el HTML ya existe y podemos buscar elementos con
   document.querySelector(...).

   Cada bloque hace UNA cosa y está separado con un encabezado.
   ===================================================================== */


/* =====================================================================
   CONFIGURACIÓN — cambia estos datos aquí y se actualizan en todo el sitio
   ===================================================================== */

// Número de WhatsApp en formato internacional: 52 (México) + 10 dígitos, sin espacios ni signos
const WHATSAPP_NUMERO = '524491835772';

// Mensaje que aparece ya escrito cuando alguien abre WhatsApp desde el sitio
const WHATSAPP_MENSAJE = 'Hola Greenlife, me gustaría recibir una cotización.';


/* =====================================================================
   FUNCIONES DE APOYO
   ===================================================================== */

// Arma el enlace de WhatsApp con un mensaje.
// encodeURIComponent convierte espacios y acentos a un formato válido para URL.
function enlaceWhatsApp(mensaje) {
  return 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(mensaje);
}


/* =====================================================================
   ENLACES DE WHATSAPP
   Todos los elementos con el atributo data-whatsapp reciben el enlace
   correcto. Si data-whatsapp trae un texto, se usa como mensaje;
   si viene vacío, se usa WHATSAPP_MENSAJE.
   ===================================================================== */
document.querySelectorAll('[data-whatsapp]').forEach(function (enlace) {
  const mensaje = enlace.dataset.whatsapp || WHATSAPP_MENSAJE;
  enlace.href = enlaceWhatsApp(mensaje);
});


/* =====================================================================
   LOGO PROVISIONAL
   Si assets/logo.jpg no existe (la imagen da error), agregamos la clase
   "sin-imagen" para que el CSS muestre el texto "Greenlife".
   ===================================================================== */
document.querySelectorAll('.logo__imagen').forEach(function (imagen) {
  function usarTexto() {
    const logo = imagen.closest('.logo');
    logo.classList.add('sin-imagen');
  }
  // complete = ya terminó de intentar cargar; naturalWidth 0 = no se pudo cargar
  if (imagen.complete && imagen.naturalWidth === 0) {
    usarTexto();
  } else {
    imagen.addEventListener('error', usarTexto);
  }
});


/* =====================================================================
   MENÚ HAMBURGUESA (celular)
   Al tocar el botón se abre o cierra el menú. También se cierra al
   elegir una opción o al presionar la tecla Escape.
   ===================================================================== */
const botonMenu = document.querySelector('.barra__boton-menu');
const menu = document.getElementById('menu-principal');

function cerrarMenu() {
  menu.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
}

botonMenu.addEventListener('click', function () {
  // toggle agrega la clase si no está y la quita si está; devuelve true si quedó abierto
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
});

menu.addEventListener('click', function (evento) {
  if (evento.target.closest('a')) cerrarMenu();
});

document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
    cerrarMenu();
    botonMenu.focus(); // regresamos el foco al botón para no "perder" al usuario de teclado
  }
});


/* =====================================================================
   SOMBRA EN LA BARRA AL HACER SCROLL
   ===================================================================== */
const barra = document.querySelector('.barra');
window.addEventListener('scroll', function () {
  barra.classList.toggle('con-sombra', window.scrollY > 8);
}, { passive: true }); // passive: le dice al navegador que no bloquearemos el scroll (más fluido)


/* =====================================================================
   CALCULADORA DE AHORRO
   Fórmula (aproximada):
     ahorro mensual = pago mensual × (porcentaje ÷ 100)
     ahorro anual   = ahorro mensual × 12
   ===================================================================== */

// Da formato de dinero mexicano: 2500 → "$2,500"
const formatoPesos = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0
});

const formCalculadora = document.getElementById('form-calculadora');
const campoPago = document.getElementById('calc-pago');
const campoPorcentaje = document.getElementById('calc-porcentaje');
const textoPorcentaje = document.getElementById('calc-porcentaje-valor');
const textoMensual = document.getElementById('calc-mensual');
const textoAnual = document.getElementById('calc-anual');
const botonCalcWhatsApp = document.getElementById('calc-whatsapp');

function calcularAhorro() {
  // Number() convierte el texto del campo en número. Si está vacío o es inválido, usamos 0.
  let pago = Number(campoPago.value);
  if (!pago || pago < 0) pago = 0;

  const porcentaje = Number(campoPorcentaje.value);
  const mensual = pago * (porcentaje / 100);
  const anual = mensual * 12;

  // Mostramos los resultados en la página
  textoPorcentaje.textContent = porcentaje + ' %';
  textoMensual.textContent = formatoPesos.format(mensual);
  textoAnual.textContent = formatoPesos.format(anual);

  // El botón de WhatsApp lleva los datos de la calculadora en el mensaje
  let mensaje = WHATSAPP_MENSAJE;
  if (pago > 0) {
    mensaje = 'Hola Greenlife, pago aproximadamente ' + formatoPesos.format(pago) +
      ' de luz al mes y me interesa cubrir el ' + porcentaje + ' % con energía solar. ¿Me pueden cotizar?';
  }
  botonCalcWhatsApp.href = enlaceWhatsApp(mensaje);
}

// El evento "input" se dispara cada vez que el valor cambia (al escribir o mover la barra)
campoPago.addEventListener('input', calcularAhorro);
campoPorcentaje.addEventListener('input', calcularAhorro);

// Evita que la página se recargue si alguien presiona Enter dentro de la calculadora
formCalculadora.addEventListener('submit', function (evento) {
  evento.preventDefault();
});

calcularAhorro(); // primer cálculo al cargar la página


// Fin de main.js
