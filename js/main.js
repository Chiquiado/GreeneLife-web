/* =====================================================================
   GREATLIFE — JAVASCRIPT PRINCIPAL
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
const WHATSAPP_MENSAJE = 'Hola GreatLife, me gustaría recibir una cotización.';

// Dirección del servicio de formularios (Formspree o Web3Forms). Ver README, sección "Formulario".
//   Formspree:  'https://formspree.io/f/TU_CODIGO'
//   Web3Forms:  'https://api.web3forms.com/submit'  (y pon tu llave en FORM_ACCESS_KEY)
// Si lo dejas vacío (''), el formulario abre WhatsApp con los datos escritos.
const FORM_ENDPOINT = '';

// Solo para Web3Forms: la "Access Key" que te dan al registrarte (es pública, no es una contraseña).
const FORM_ACCESS_KEY = '';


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
   "sin-imagen" para que el CSS muestre el texto "GreatLife".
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
    mensaje = 'Hola GreatLife, pago aproximadamente ' + formatoPesos.format(pago) +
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


/* =====================================================================
   PREGUNTAS FRECUENTES (acordeón)
   Al cargar cerramos todas las respuestas. Al tocar una pregunta,
   se abre o se cierra su respuesta y se actualiza aria-expanded.
   ===================================================================== */
document.querySelectorAll('.acordeon__boton').forEach(function (boton) {
  const panel = document.getElementById(boton.getAttribute('aria-controls'));

  // Estado inicial: cerrado
  boton.setAttribute('aria-expanded', 'false');
  panel.hidden = true;

  boton.addEventListener('click', function () {
    const estabaAbierto = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', estabaAbierto ? 'false' : 'true');
    panel.hidden = estabaAbierto; // hidden = true lo oculta
  });
});


/* =====================================================================
   ENLACES "COTIZAR ESTE SERVICIO"
   Los enlaces con data-interes (en las tarjetas de servicios) eligen
   automáticamente la opción correspondiente en el formulario.
   ===================================================================== */
const selectInteres = document.getElementById('interes');
document.querySelectorAll('[data-interes]').forEach(function (enlace) {
  enlace.addEventListener('click', function () {
    selectInteres.value = enlace.dataset.interes;
  });
});


/* =====================================================================
   FORMULARIO DE CONTACTO
   1. Revisa que los datos obligatorios estén bien escritos.
   2. Si FORM_ENDPOINT tiene una dirección, envía los datos a ese servicio.
   3. Si FORM_ENDPOINT está vacío, abre WhatsApp con los datos ya escritos.
   ===================================================================== */
const formContacto = document.getElementById('form-contacto');
const estadoFormulario = document.getElementById('form-estado');

// Muestra (o borra) el mensaje de error de un campo
function marcarError(campo, mensaje) {
  const error = document.getElementById(campo.id + '-error');
  error.textContent = mensaje;
  if (mensaje) {
    campo.setAttribute('aria-invalid', 'true');
  } else {
    campo.removeAttribute('aria-invalid');
  }
}

// ¿Parece un correo? (algo@algo.algo)
function esCorreo(texto) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
}

// ¿Parece un teléfono? (al menos 10 dígitos, ignorando espacios, guiones y paréntesis)
function esTelefono(texto) {
  return texto.replace(/\D/g, '').length >= 10;
}

function validarFormulario() {
  const nombre = formContacto.elements.nombre;
  const medio = formContacto.elements.contacto;
  let valido = true;

  if (nombre.value.trim() === '') {
    marcarError(nombre, 'Escribe tu nombre.');
    valido = false;
  } else {
    marcarError(nombre, '');
  }

  const textoMedio = medio.value.trim();
  if (textoMedio === '') {
    marcarError(medio, 'Escribe un teléfono o un correo para poder responderte.');
    valido = false;
  } else if (!esCorreo(textoMedio) && !esTelefono(textoMedio)) {
    marcarError(medio, 'Revisa el dato: escribe un teléfono de 10 dígitos o un correo válido.');
    valido = false;
  } else {
    marcarError(medio, '');
  }

  // Si hay errores, llevamos el foco al primer campo con problema
  if (!valido) {
    formContacto.querySelector('[aria-invalid="true"]').focus();
  }
  return valido;
}

function mostrarEstado(mensaje, tipo) {
  estadoFormulario.textContent = mensaje;
  estadoFormulario.className = 'formulario__estado ' + tipo;
}

formContacto.addEventListener('submit', async function (evento) {
  evento.preventDefault(); // evitamos que la página se recargue

  // Si el campo trampa viene lleno, probablemente es un robot: no hacemos nada
  if (formContacto.elements._gotcha.value) return;

  if (!validarFormulario()) return;

  // Juntamos los datos escritos
  const datos = {
    nombre: formContacto.elements.nombre.value.trim(),
    contacto: formContacto.elements.contacto.value.trim(),
    tipo: formContacto.elements.tipo.value,
    // Tomamos el texto visible de la opción elegida (por ejemplo "Paneles solares")
    interes: selectInteres.value ? selectInteres.options[selectInteres.selectedIndex].text : 'Sin especificar',
    mensaje: formContacto.elements.mensaje.value.trim()
  };

  // --- Opción A: no hay servicio configurado → WhatsApp ---
  if (!FORM_ENDPOINT) {
    const texto =
      'Hola GreatLife, les escribo desde su sitio web.\n' +
      'Nombre: ' + datos.nombre + '\n' +
      'Contacto: ' + datos.contacto + '\n' +
      'Tipo de cliente: ' + datos.tipo + '\n' +
      'Me interesa: ' + datos.interes +
      (datos.mensaje ? '\nMensaje: ' + datos.mensaje : '');
    window.open(enlaceWhatsApp(texto), '_blank', 'noopener');
    mostrarEstado('Abrimos WhatsApp con tus datos. Solo presiona "Enviar" en WhatsApp.', 'exito');
    return;
  }

  // --- Opción B: enviar al servicio de formularios ---
  const botonEnviar = formContacto.querySelector('.formulario__enviar');
  botonEnviar.disabled = true;
  mostrarEstado('Enviando…', '');

  const envio = new FormData();
  envio.append('nombre', datos.nombre);
  envio.append('contacto', datos.contacto);
  envio.append('tipo_cliente', datos.tipo);
  envio.append('interes', datos.interes);
  envio.append('mensaje', datos.mensaje);
  envio.append('subject', 'Nuevo contacto desde el sitio de GreatLife');
  if (FORM_ACCESS_KEY) envio.append('access_key', FORM_ACCESS_KEY);

  try {
    // fetch envía los datos sin salir de la página; "await" espera la respuesta
    const respuesta = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: envio,
      headers: { Accept: 'application/json' }
    });
    if (!respuesta.ok) throw new Error('Respuesta ' + respuesta.status);

    formContacto.reset();
    mostrarEstado('¡Gracias! Recibimos tu mensaje y te contactaremos pronto.', 'exito');
  } catch (error) {
    // Si algo falla (sin internet, servicio caído…), ofrecemos WhatsApp
    mostrarEstado('No pudimos enviar el mensaje. Intenta de nuevo o escríbenos por WhatsApp al (449) 183 57 72.', 'error');
  } finally {
    botonEnviar.disabled = false; // finally se ejecuta siempre, haya salido bien o mal
  }
});


// Fin de main.js
