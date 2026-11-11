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

// La calculadora solo existe en solarstrom.html. "if (formCalculadora)" evita
// errores en las páginas que no la tienen (si no existe, vale null).
if (formCalculadora) {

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

} // fin de "if (formCalculadora)"


/* =====================================================================
   CARRUSEL DE MARCAS (abanico)
   La idea: guardamos qué tarjeta está al centro (variable "actual") y a
   cada tarjeta le escribimos data-pos con su distancia al centro:
     0 = centro, -1/1 = laterales, -2/2 = extremos, -3/3 = escondidas.
   El CSS se encarga de cómo se ve cada lugar y de animar el cambio.
   ===================================================================== */
const CARRUSEL_INTERVALO = 2800;   // milisegundos entre cada avance automático
const CARRUSEL_PAUSA_INTERACCION = 6000; // tras deslizar o usar el teclado, espera esto antes de seguir solo

document.querySelectorAll('[data-carrusel]').forEach(function (carrusel) {
  const tarjetas = Array.from(carrusel.querySelectorAll('.carrusel__tarjeta'));
  const total = tarjetas.length;
  const escenario = carrusel.querySelector('.carrusel__escenario');
  const anuncio = carrusel.querySelector('[data-carrusel-anuncio]');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  let actual = 0;            // índice de la tarjeta del centro
  let temporizador = null;   // el "reloj" del avance automático
  let esperaInteraccion = null;
  // Motivos por los que el carrusel está en pausa. Mientras haya al menos uno, no avanza.
  // Usamos un Set (una lista sin repetidos): 'mouse', 'foco', 'pestana', 'interaccion', 'arrastre', 'rueda', 'toque'
  const pausas = new Set();

  function nombreDe(i) {
    return tarjetas[i].querySelector('.empresa__nombre').textContent.trim();
  }

  // Distancia de la tarjeta i al centro, dando la vuelta (por eso es infinito).
  // Ejemplo con 8 tarjetas y actual = 0: la tarjeta 7 queda en -1 (a la izquierda).
  function posicion(i) {
    let distancia = (i - actual) % total;
    if (distancia < 0) distancia += total;          // ahora va de 0 a total-1
    if (distancia > total / 2) distancia -= total;  // la mitad de atrás pasa a negativo
    return Math.max(-3, Math.min(3, distancia));    // más allá de 3 = escondida
  }

  // Pinta el estado actual: el lugar de cada tarjeta
  function mostrar() {
    tarjetas.forEach(function (tarjeta, i) {
      const pos = posicion(i);
      tarjeta.dataset.pos = pos;
      // El lector de pantalla solo "ve" la tarjeta del centro
      if (pos === 0) tarjeta.removeAttribute('aria-hidden');
      else tarjeta.setAttribute('aria-hidden', 'true');
      // Con Tab solo se llega al botón "Ver más" de la tarjeta del centro
      const boton = tarjeta.querySelector('.empresa__ver-mas');
      if (boton) boton.tabIndex = pos === 0 ? 0 : -1;
    });
  }

  // Mueve el carrusel a la tarjeta "indice". anunciar = avisar al lector de pantalla.
  function irA(indice, anunciar) {
    // ¿El foco estaba en un botón "Ver más"? Lo pasamos al de la nueva tarjeta del centro
    const teniaFoco = document.activeElement && document.activeElement.classList.contains('empresa__ver-mas');
    actual = ((indice % total) + total) % total; // da la vuelta: -1 → 7, 8 → 0
    cerrarCapas();   // al girar, se cierra la capa verde abierta con el dedo
    quitarCapaMouse(true);      // la capa del mouse desaparece al instante...
    capaAlTerminarGiro();       // ...y vuelve cuando termina el giro, en la tarjeta bajo el cursor
    mostrar();
    if (teniaFoco) tarjetas[actual].querySelector('.empresa__ver-mas').focus({ preventScroll: true });
    if (anunciar) anuncio.textContent = nombreDe(actual) + ', ' + (actual + 1) + ' de ' + total;
    reiniciarReloj();
  }

  // Arranca (o detiene) el avance automático según las pausas activas
  function reiniciarReloj() {
    clearInterval(temporizador);
    temporizador = null;
    if (pausas.size === 0 && !reducirMovimiento.matches) {
      temporizador = setInterval(function () { irA(actual + 1, false); }, CARRUSEL_INTERVALO);
    }
  }
  function pausar(motivo) { pausas.add(motivo); reiniciarReloj(); }
  function reanudar(motivo) { pausas.delete(motivo); reiniciarReloj(); }

  // Tras deslizar o usar el teclado, pausamos un rato y luego sigue solo
  function pausaPorInteraccion() {
    pausar('interaccion');
    clearTimeout(esperaInteraccion);
    esperaInteraccion = setTimeout(function () { reanudar('interaccion'); }, CARRUSEL_PAUSA_INTERACCION);
  }

  // --- Deslizar con DOS DEDOS en el touchpad (mousepad) o con Shift + rueda ---
  // Al deslizar dos dedos de lado, el navegador manda eventos "wheel" con deltaX
  // (movimiento horizontal). Vamos sumando ese movimiento y, cuando pasa de
  // UMBRAL_DESLIZAR píxeles, avanzamos UNA tarjeta.
  // Inercia: el touchpad sigue mandando eventos un rato después de soltar los dedos.
  // Para que un solo gesto no salte varias tarjetas, tras cada paso ignoramos los
  // eventos hasta que pasen BLOQUEO_RUEDA ms Y el gesto se detenga (FIN_GESTO ms sin eventos).
  const UMBRAL_DESLIZAR = 50;       // píxeles acumulados para avanzar una tarjeta
  const BLOQUEO_RUEDA = 400;        // ms mínimos entre un paso y el siguiente
  const FIN_GESTO = 200;            // ms sin eventos = el gesto (y su inercia) terminó
  const PAUSA_RUEDA = 2500;         // ms sin gestos antes de que siga girando solo
  let sumaRueda = 0;
  let gestoUsado = false;           // ¿este gesto ya movió una tarjeta?
  let bloqueoHasta = 0;
  let finGesto = null;
  let finPausaRueda = null;
  escenario.addEventListener('wheel', function (evento) {
    // Shift + rueda del mouse: el movimiento vertical cuenta como horizontal
    // (algunos navegadores ya lo convierten a deltaX; si no, lo hacemos aquí)
    let dx = evento.deltaX;
    const dy = evento.deltaY;
    if (evento.shiftKey && dx === 0) dx = dy;
    else if (Math.abs(dx) <= Math.abs(dy)) return;  // más vertical: scroll normal de la página
    // deltaMode 1 = el navegador mide en "líneas" (rueda en Firefox): ~16 px por línea
    if (evento.deltaMode === 1) dx *= 16;

    evento.preventDefault();   // el carrusel se queda con el gesto (no hace "atrás" en el navegador)

    // Mientras haya gesto, no gira solo; 2.5 s después del último evento, sigue
    pausar('rueda');
    clearTimeout(finPausaRueda);
    finPausaRueda = setTimeout(function () { reanudar('rueda'); }, PAUSA_RUEDA);

    // Cuando dejan de llegar eventos, el gesto terminó: se puede volver a mover
    clearTimeout(finGesto);
    finGesto = setTimeout(function () { sumaRueda = 0; gestoUsado = false; }, FIN_GESTO);

    if (gestoUsado || Date.now() < bloqueoHasta) return;  // inercia del paso anterior
    sumaRueda += dx;
    if (Math.abs(sumaRueda) >= UMBRAL_DESLIZAR) {
      gestoUsado = true;
      bloqueoHasta = Date.now() + BLOQUEO_RUEDA;
      irA(actual + (sumaRueda > 0 ? 1 : -1), true);  // dedos a la izquierda = siguiente
      sumaRueda = 0;
    }
  }, { passive: false });   // passive: false permite usar preventDefault()

  // --- Teclado: flechas izquierda/derecha cuando el foco está dentro del carrusel ---
  carrusel.addEventListener('keydown', function (evento) {
    if (evento.key === 'ArrowLeft') { evento.preventDefault(); irA(actual - 1, true); }
    if (evento.key === 'ArrowRight') { evento.preventDefault(); irA(actual + 1, true); }
  });

  // --- Capa verde al TOCAR (celular) ---
  // En pantallas táctiles no existe "pasar el mouse", así que la capa se abre
  // al tocar la tarjeta: le ponemos la clase "abierta" y el CSS la muestra.
  const sinMouse = window.matchMedia('(hover: none)');
  function cerrarCapas() {
    tarjetas.forEach(function (t) { t.classList.remove('abierta'); });
    reanudar('toque');
  }
  function abrirCapa(tarjeta) {
    cerrarCapas();
    tarjeta.classList.add('abierta');
    pausar('toque');   // mientras la capa está abierta, el carrusel no gira solo
  }
  // Tocar fuera del carrusel cierra la capa
  document.addEventListener('click', function (evento) {
    if (!carrusel.contains(evento.target)) cerrarCapas();
  });

  // --- Capa verde con MOUSE (sin :hover) ---
  // Problema: si el carrusel gira y el mouse se queda quieto, el navegador no
  // recalcula :hover, y la capa se quedaba pegada en la tarjeta que ya se fue.
  // Solución: guardamos dónde está el mouse y, después de cada giro, preguntamos
  // qué tarjeta quedó debajo (elementFromPoint). Solo la tarjeta del CENTRO
  // muestra la capa; las laterales nunca (al hacerles clic vienen al centro).
  let ultimoMouse = null;    // { x, y } del último movimiento del mouse sobre el carrusel
  let esperaCapa = null;

  // instantaneo = true: sin el desvanecido de 0.3 s (se usa al girar, para que la
  // capa no se vea "viajando" en la tarjeta que se va a un lado)
  function quitarCapaMouse(instantaneo) {
    tarjetas.forEach(function (t) {
      if (!t.classList.contains('capa-activa')) return;
      const capa = t.querySelector('.empresa__capa');
      const nombre = t.querySelector('.empresa__nombre');
      if (instantaneo) { capa.style.transition = 'none'; nombre.style.transition = 'none'; }
      t.classList.remove('capa-activa');
      if (instantaneo) {
        void capa.offsetWidth;   // obliga al navegador a aplicar el cambio YA, sin animación
        capa.style.transition = ''; nombre.style.transition = '';
      }
    });
  }

  function actualizarCapaBajoCursor() {
    quitarCapaMouse();
    if (!ultimoMouse || (inicioX !== null && seDeslizo)) return;   // sin mouse encima, o arrastrando
    const debajo = document.elementFromPoint(ultimoMouse.x, ultimoMouse.y);
    const tarjeta = debajo && debajo.closest('.carrusel__tarjeta');
    if (tarjeta && carrusel.contains(tarjeta) && tarjeta.dataset.pos === '0') {
      tarjeta.classList.add('capa-activa');
    }
  }

  // Espera a que termine la animación del giro y vuelve a revisar.
  // Así la capa no parpadea sobre tarjetas que todavía se están moviendo.
  function capaAlTerminarGiro() {
    clearTimeout(esperaCapa);
    const duracion = reducirMovimiento.matches
      ? 80                                                       // movimiento reducido: giro casi instantáneo
      : parseFloat(getComputedStyle(carrusel).getPropertyValue('--duracion')) || 600;
    esperaCapa = setTimeout(actualizarCapaBajoCursor, duracion + 20);
  }

  // Solo mouse o lápiz: en pantallas táctiles la capa se abre al tocar (clase "abierta")
  escenario.addEventListener('pointermove', function (evento) {
    if (evento.pointerType !== 'mouse' && evento.pointerType !== 'pen') return;
    ultimoMouse = { x: evento.clientX, y: evento.clientY };
    actualizarCapaBajoCursor();
  });
  escenario.addEventListener('pointerleave', function () {
    ultimoMouse = null;
    clearTimeout(esperaCapa);
    quitarCapaMouse();
  });
  // Al hacer scroll con la rueda, la página se mueve bajo el mouse quieto: revisamos otra vez
  window.addEventListener('scroll', function () {
    if (ultimoMouse) actualizarCapaBajoCursor();
  }, { passive: true });

  // --- Clic o toque en una tarjeta ---
  let seDeslizo = false;
  tarjetas.forEach(function (tarjeta, i) {
    tarjeta.addEventListener('click', function (evento) {
      if (seDeslizo) { evento.preventDefault(); return; } // fue un arrastre, no un clic
      const enBoton = evento.target.closest('.empresa__ver-mas');
      if (i !== actual) {
        // Las laterales no muestran capa: el clic (o toque) primero la trae al centro
        evento.preventDefault();
        pausaPorInteraccion();
        irA(i, true);
        if (sinMouse.matches) abrirCapa(tarjeta);
        return;
      }
      // Tarjeta del centro en celular: tocarla abre o cierra la capa
      if (sinMouse.matches && !enBoton) {
        if (tarjeta.classList.contains('abierta')) cerrarCapas(); else abrirCapa(tarjeta);
      }
    });
  });

  // --- Arrastrar con el mouse o deslizar con el dedo ---
  // pointer = mouse, dedo o lápiz. Mientras se arrastra, todo el anillo gira siguiendo
  // al cursor. Al soltar, calculamos cuántas tarjetas se recorrió y avanzamos.
  const pista = carrusel.querySelector('.carrusel__pista');
  let inicioX = null;
  let recorrido = 0;

  // Leemos del CSS el tamaño del anillo (--radio) y el ángulo entre tarjetas (--angulo)
  function medidasAnillo() {
    const estilos = getComputedStyle(carrusel);
    const angulo = parseFloat(estilos.getPropertyValue('--angulo')) || 30;
    const radio = parseFloat(estilos.getPropertyValue('--radio')) || 400;
    // Cuántos píxeles hay que arrastrar para pasar a la siguiente tarjeta
    const pasoPx = radio * Math.sin(angulo * Math.PI / 180);
    return { angulo: angulo, pasoPx: pasoPx };
  }

  escenario.addEventListener('pointerdown', function (evento) {
    if (evento.pointerType === 'mouse' && evento.button !== 0) return; // solo botón izquierdo
    inicioX = evento.clientX;
    recorrido = 0;
    seDeslizo = false;
    pista.style.transition = 'none';
    escenario.classList.add('arrastrando');
    pausar('arrastre');
  });

  escenario.addEventListener('pointermove', function (evento) {
    if (inicioX === null) return;
    recorrido = evento.clientX - inicioX;
    if (!seDeslizo && Math.abs(recorrido) > 5) {
      seDeslizo = true;  // ya no cuenta como clic
      // "Captura" el puntero: seguimos recibiendo el movimiento aunque salga del carrusel
      // (try: si el navegador no puede capturarlo, el arrastre sigue funcionando igual)
      try { escenario.setPointerCapture(evento.pointerId); } catch (e) {}
    }
    // Giramos todo el anillo según lo que se ha arrastrado
    const medidas = medidasAnillo();
    pista.style.transform = 'rotateY(' + (recorrido / medidas.pasoPx * medidas.angulo) + 'deg)';
  });

  function soltar() {
    if (inicioX === null) return;
    inicioX = null;
    escenario.classList.remove('arrastrando');
    // ¿Cuántas tarjetas recorrió? (al menos 1 si pasó de 40 px)
    let pasos = Math.round(-recorrido / medidasAnillo().pasoPx);
    if (pasos === 0 && Math.abs(recorrido) > 40) pasos = recorrido < 0 ? 1 : -1;
    // La pista regresa a su lugar con animación mientras las tarjetas cambian de posición
    pista.style.transition = 'transform var(--duracion) ease-in-out';
    pista.style.transform = '';
    reanudar('arrastre');
    if (pasos !== 0) {
      pausaPorInteraccion();
      irA(actual + pasos, true);   // irA ya revisa la capa al terminar el giro
    } else {
      capaAlTerminarGiro();        // el anillo regresa a su lugar: revisamos al terminar
    }
  }
  escenario.addEventListener('pointerup', soltar);
  escenario.addEventListener('pointercancel', soltar);
  // Evita que el navegador intente "arrastrar" la imagen o el texto como archivo
  escenario.addEventListener('dragstart', function (evento) { evento.preventDefault(); });

  // --- Pausas automáticas ---
  carrusel.addEventListener('mouseenter', function () { pausar('mouse'); });
  carrusel.addEventListener('mouseleave', function () { reanudar('mouse'); });
  carrusel.addEventListener('focusin', function () { pausar('foco'); });
  carrusel.addEventListener('focusout', function (evento) {
    // Solo reanudamos si el foco salió del carrusel (no si pasó a otro botón dentro)
    if (!carrusel.contains(evento.relatedTarget)) reanudar('foco');
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pausar('pestana'); else reanudar('pestana');
  });
  // Si la persona cambia la preferencia de "reducir movimiento" con la página abierta
  reducirMovimiento.addEventListener('change', reiniciarReloj);

  // --- Arranque ---
  // Ponemos la duración en 0 para que las tarjetas aparezcan en su lugar sin animarse
  // al cargar; dos cuadros después regresamos la duración normal.
  carrusel.style.setProperty('--duracion', '0ms');
  carrusel.classList.add('carrusel--listo');
  mostrar();
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { carrusel.style.removeProperty('--duracion'); });
  });
  reiniciarReloj();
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

// El formulario solo existe en la portada; en las demás páginas formContacto es null
if (formContacto) formContacto.addEventListener('submit', async function (evento) {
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
