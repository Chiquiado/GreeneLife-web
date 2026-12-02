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

// INTERRUPTOR para ocultar la página de insumos médicos y veterinarios SIN borrarla.
// Cambia false por true y se quita: la tarjeta del carrusel, el enlace del pie (en todas
// las páginas), la opción "Insumos médicos y veterinarios" del formulario, y la página
// le pide a Google que no la muestre (noindex). La página sigue existiendo en su dirección.
// Para ocultarla también de los buscadores sin depender del JavaScript, mira el README
// ("Ocultar la página de insumos médicos"): son dos cambios pequeños en sitemap.xml y _headers.
// ESTADO ACTUAL: ENCENDIDO (true) desde el 19/11/2026, hasta confirmar la parte legal (COFEPRIS).
const OCULTAR_INSUMOS = true;


/* =====================================================================
   OCULTAR INSUMOS MÉDICOS (solo si OCULTAR_INSUMOS = true)
   Va antes que todo lo demás para que el carrusel se arme ya sin esa tarjeta.
   ===================================================================== */
if (OCULTAR_INSUMOS) {
  // Cada enlace a la página se borra junto con su renglón (<li>): en el pie es el renglón
  // de la lista y en el carrusel es la tarjeta completa
  document.querySelectorAll('a[href$="insumos-medicos.html"]').forEach(function (enlace) {
    (enlace.closest('li') || enlace).remove();
  });
  // La opción del menú desplegable "Me interesa" del formulario
  document.querySelectorAll('option[value="insumos-medicos"]').forEach(function (opcion) {
    opcion.remove();
  });
  // En la propia página: noindex (Google ejecuta JavaScript y respeta esta etiqueta)
  if (location.pathname.indexOf('insumos-medicos') !== -1) {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
  }
}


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
   CALCULADORA DE AHORRO (solarstrom.html)
   Cómo calcula (aproximado), según la TARIFA de CFE que elige el cliente:
     1. El pago del recibo se pasa a "pesos por mes, sin IVA":  pago ÷ 1.16 ÷ meses del periodo (1 o 2).
     2. Se resta el cargo fijo de la tarifa: ese no cambia aunque pongas paneles.
     3. En media tensión (GDMTO, GDMTH, RAMT) una parte del recibo es "demanda" (kW),
        que los paneles no quitan: solo se toma la parte de energía (ver CALC_FACTOR_CARGA_MT).
     4. Los pesos de energía se convierten a kWh con el precio de la tarifa.
        En la tarifa 01 se usan sus escalones (básico, intermedio, excedente).
     5. kWh que cubren los paneles = kWh × porcentaje elegido.
     6. Ahorro = esos kWh × precio medio del kWh, más IVA, por los meses del periodo.
   Con "No sé cuál es mi tarifa" se usa la estimación general: ahorro = pago × porcentaje.
     pago con solar = pago − ahorro
     ahorro anual   = ahorro por periodo × periodos al año (12 mensual, 6 bimestral)
   No se guarda ni se envía nada: todo se calcula aquí, en el navegador.
   ===================================================================== */

/* ---- CONFIRMAR con el dueño: precios por tarifa ----
   TODOS los precios de la calculadora están en esta tabla. Para actualizarlos,
   cambia solo los números de aquí: la lógica de abajo no se toca.

   Fuente: página oficial de tarifas de CFE (cuotas de NOVIEMBRE de 2026), consultada el 23/11/2026:
     01    https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRECasa/Tarifas/Tarifa1.aspx
     DAC   https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRECasa/Tarifas/TarifaDAC.aspx  (región "Central")
     PDBT  https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRENegocio/Tarifas/PequenaDemandaBT.aspx
     GDMTO https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRENegocio/Tarifas/GranDemandaMTO.aspx
     GDMTH https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRENegocio/Tarifas/GranDemandaMTH.aspx
     RAMT  https://app.cfe.mx/Aplicaciones/CCFE/Tarifas/TarifasCRENegocio/Tarifas/RiegoAgricolaMT.aspx
   PDBT, GDMTO, GDMTH y RAMT: estado Aguascalientes, municipio Aguascalientes, división Bajío.

   Son VALORES DE REFERENCIA: CFE los actualiza (las tarifas de negocio cambian cada mes)
   y cambian según la región. Precios en pesos, SIN IVA (CFE los publica así).
     fijo      = cargo fijo, $ por mes
     precio    = precio de la energía, $ por kWh
     escalones = solo tarifa 01: límite de kWh al mes de cada escalón y su precio
     demanda   = solo media tensión: distribución + capacidad, $ por kW al mes
     periodo   = cada cuánto se paga normalmente (casas: bimestral; negocios: mensual) */
const CALC_IVA = 0.16;
const CALC_TARIFAS = {
  '01': {
    nombre: '01 – Casa (consumo normal)', periodo: 'bimestral', fijo: 0, nota: '01',
    // 75 kWh básicos a $1.144, 65 intermedios a $1.389 y el resto (excedente) a $4.067
    escalones: [{ hasta: 75, precio: 1.144 }, { hasta: 140, precio: 1.389 }, { hasta: Infinity, precio: 4.067 }]
  },
  // CONFIRMAR con el dueño: tomamos la región "Central" de DAC para Aguascalientes
  'DAC':   { nombre: 'DAC – Casa (alto consumo)', periodo: 'bimestral', fijo: 146.01, precio: 6.869 },
  'PDBT':  { nombre: 'PDBT – Comercio pequeño (baja tensión)', periodo: 'mensual', fijo: 42.72, precio: 3.719 },
  'GDMTO': { nombre: 'GDMTO – Industria / empresa (media tensión, ordinaria)', periodo: 'mensual', fijo: 427.19, precio: 1.487, demanda: 97.88 + 324.69, nota: 'mt' },
  // GDMTH tiene 3 precios: base $1.0228, intermedia $1.8107 y punta $2.0620. Usamos el INTERMEDIO
  // porque los paneles producen de día, que en esta región es casi todo horario intermedio (CONFIRMAR).
  'GDMTH': { nombre: 'GDMTH – Industria / empresa (media tensión, horaria)', periodo: 'mensual', fijo: 427.19, precio: 1.8107, demanda: 97.88 + 377.16, nota: 'mt' },
  'RAMT':  { nombre: 'RAMT – Riego agrícola (media tensión)', periodo: 'mensual', fijo: 427.19, precio: 0.893, demanda: 97.88 + 148.27, nota: 'mt' },
  'nose':  { nombre: 'No sé cuál es mi tarifa', periodo: null, nota: 'nose' }
};
/* CONFIRMAR con el dueño (valor PROVISIONAL, no viene de CFE):
   "factor de carga" de media tensión = qué tanto usa el negocio su demanda contratada (0.5 = 50 %).
   Con él estimamos qué parte del recibo es energía y qué parte es demanda.
   Con 0.5 sale: energía ≈ 56 % del recibo (GDMTO), ≈ 58 % (GDMTH) y ≈ 57 % (RAMT). */
const CALC_FACTOR_CARGA_MT = 0.5;
const CALC_HORAS_MES = 730;   // horas promedio de un mes (8760 ÷ 12)

// Da formato de dinero mexicano: 2500 → "$2,500"
const formatoPesos = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0
});

// ---- Ajustes fáciles de cambiar ----
const CALC_PAGO_MAXIMO = 10000000;    // pago más alto que aceptamos (10 millones)
const CALC_ANIOS_ACUMULADO = [5, 10]; // años del "ahorro acumulado". Para quitarlo, déjalo vacío: []
const CALC_ESPERA_ANUNCIO = 900;      // ms que espera el lector de pantalla antes de leer el resultado
const CALC_DURACION_CONTEO = 500;     // ms del efecto de conteo de los números

// Datos de cada periodo: cuántos hay en un año y cómo se escribe
const PERIODOS = {
  mensual:   { porAnio: 12, meses: 1, texto: 'al mes' },
  bimestral: { porAnio: 6,  meses: 2, texto: 'al bimestre' }
};

// Formato de kWh sin decimales: 1234.5 → "1,235"
const formatoKwh = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });

// Tarifa 01: cuánto cuestan (sin IVA) "kwh" kilowatts-hora en un mes, sumando escalón por escalón
function costoEscalones(escalones, kwh) {
  let costo = 0, desde = 0;
  for (const e of escalones) {
    if (kwh <= desde) break;
    costo += (Math.min(kwh, e.hasta) - desde) * e.precio;
    desde = e.hasta;
  }
  return costo;
}

// Tarifa 01, al revés: con "pesos" (sin IVA) de un mes, ¿cuántos kWh se consumieron?
function kwhDesdeEscalones(escalones, pesos) {
  let kwh = 0, desde = 0;
  for (const e of escalones) {
    const costoEscalon = (e.hasta - desde) * e.precio;   // Infinity en el último escalón
    if (pesos <= costoEscalon) return kwh + pesos / e.precio;
    pesos -= costoEscalon;
    kwh = e.hasta;
    desde = e.hasta;
  }
  return kwh;
}

// Media tensión: qué parte del recibo (sin cargo fijo) es energía. El resto es demanda (kW).
//   energía de 1 kW en un mes = factor de carga × horas del mes × precio del kWh
function parteEnergia(t) {
  const energiaPorKw = CALC_FACTOR_CARGA_MT * CALC_HORAS_MES * t.precio;
  return energiaPorKw / (energiaPorKw + t.demanda);
}

/* Ahorro de UN MES con la tarifa "t".
   pagoMes = lo que paga en un mes, con IVA. pct = porcentaje a cubrir (0 a 1).
   Devuelve { ahorro, kwh, kwhCubiertos, bajoFijo }. kwh es null si la tarifa es "No sé". */
function ahorroMensual(t, pagoMes, pct) {
  // "No sé cuál es mi tarifa": estimación general, sin precios
  if (!t.precio && !t.escalones) return { ahorro: pagoMes * pct, kwh: null, kwhCubiertos: null, bajoFijo: false };

  let energiaPesos = pagoMes / (1 + CALC_IVA) - t.fijo;      // sin IVA y sin cargo fijo
  if (energiaPesos <= 0) return { ahorro: 0, kwh: 0, kwhCubiertos: 0, bajoFijo: true };
  if (t.demanda) energiaPesos *= parteEnergia(t);             // media tensión: solo la energía

  const kwh = t.escalones ? kwhDesdeEscalones(t.escalones, energiaPesos) : energiaPesos / t.precio;
  // Precio MEDIO del kWh. En la 01 los paneles quitan primero los kWh más caros (excedente),
  // así que el ahorro real puede ser algo mayor; usamos el promedio para no prometer de más.
  const precioMedio = energiaPesos / kwh;
  const kwhCubiertos = kwh * pct;
  return { ahorro: kwhCubiertos * precioMedio * (1 + CALC_IVA), kwh: kwh, kwhCubiertos: kwhCubiertos, bajoFijo: false };
}

const formCalculadora = document.getElementById('form-calculadora');

// La calculadora solo existe en solarstrom.html. "if (formCalculadora)" evita
// errores en las páginas que no la tienen (si no existe, vale null).
if (formCalculadora) {

const campoPago = document.getElementById('calc-pago');
const errorPago = document.getElementById('calc-pago-error');
const campoPorcentaje = document.getElementById('calc-porcentaje');         // barra deslizable
const campoPorcentajeNum = document.getElementById('calc-porcentaje-num');  // campo numérico
const textoPorcentaje = document.getElementById('calc-porcentaje-valor');
const textoAhorro = document.getElementById('calc-mensual');
const textoAnual = document.getElementById('calc-anual');
const textoPagoActual = document.getElementById('calc-pago-actual');
const textoPagoSolar = document.getElementById('calc-pago-solar');
const barraActual = document.getElementById('calc-barra-actual');
const barraSolar = document.getElementById('calc-barra-solar');
const listaAcumulado = document.getElementById('calc-acumulado');
const botonCalcWhatsApp = document.getElementById('calc-whatsapp');
const anuncioCalc = document.getElementById('calc-anuncio');
const campoTarifa = document.getElementById('calc-tarifa');
const textoTarifa = document.getElementById('calc-tarifa-nombre');
const textoEnergia = document.getElementById('calc-energia');
// Notas que cambian según la tarifa (solo se ve una a la vez)
const notasTarifa = {
  nose: document.getElementById('calc-nota-nose'),
  '01': document.getElementById('calc-nota-01'),
  mt:   document.getElementById('calc-nota-mt'),
  fijo: document.getElementById('calc-nota-fijo')
};
const reducirMovimientoCalc = window.matchMedia('(prefers-reduced-motion: reduce)');
let pagoTocado = false;     // solo mostramos errores después de que la persona escribe algo
let esperaAnuncio = null;

// ¿Qué periodo eligió? (el radio marcado)
function periodoElegido() {
  return formCalculadora.querySelector('input[name="periodo"]:checked').value;
}

// Revisa el pago. Devuelve { valor, error } (error vacío = todo bien)
function leerPago() {
  const texto = campoPago.value.trim();
  const valor = Number(texto);
  if (texto === '') return { valor: 0, error: 'Escribe cuánto pagas de luz.' };
  if (!Number.isFinite(valor)) return { valor: 0, error: 'Escribe solo números.' };
  if (valor < 0) return { valor: 0, error: 'La cantidad no puede ser negativa.' };
  if (valor === 0) return { valor: 0, error: 'Escribe una cantidad mayor a $0.' };
  if (valor > CALC_PAGO_MAXIMO) return { valor: 0, error: 'Escribe una cantidad menor a ' + formatoPesos.format(CALC_PAGO_MAXIMO) + '.' };
  return { valor: valor, error: '' };
}

// Efecto de conteo: el número "corre" desde el valor anterior hasta el nuevo
function mostrarConConteo(elemento, valorFinal) {
  const inicio = Number(elemento.dataset.valor || 0);
  elemento.dataset.valor = valorFinal;
  cancelAnimationFrame(Number(elemento.dataset.cuadro || 0));
  if (reducirMovimientoCalc.matches || inicio === valorFinal) {
    elemento.textContent = formatoPesos.format(valorFinal);
    return;
  }
  const t0 = performance.now();
  function paso(t) {
    // Math.max(0, …): el primer cuadro puede traer un tiempo un poquito ANTERIOR a t0,
    // y sin este tope el número se iría por un instante a negativo (por ejemplo "-$381").
    const p = Math.max(0, Math.min(1, (t - t0) / CALC_DURACION_CONTEO));
    const suave = 1 - Math.pow(1 - p, 3);   // empieza rápido y frena al final
    elemento.textContent = formatoPesos.format(inicio + (valorFinal - inicio) * suave);
    if (p < 1) elemento.dataset.cuadro = requestAnimationFrame(paso);
  }
  elemento.dataset.cuadro = requestAnimationFrame(paso);
}

function calcularAhorro() {
  const periodo = PERIODOS[periodoElegido()];
  const tarifa = CALC_TARIFAS[campoTarifa.value] || CALC_TARIFAS.nose;
  const pago = leerPago();
  const porcentaje = Number(campoPorcentaje.value);

  // Mensaje de error (solo si ya escribió algo)
  const hayError = pago.error !== '' && pagoTocado;
  errorPago.textContent = hayError ? pago.error : '';
  campoPago.setAttribute('aria-invalid', hayError ? 'true' : 'false');

  // Las cuentas: se calcula un mes con la tarifa y se multiplica por los meses del periodo
  const mes = ahorroMensual(tarifa, pago.valor / periodo.meses, porcentaje / 100);
  const ahorro = Math.min(pago.valor, mes.ahorro * periodo.meses);   // nunca más de lo que paga
  const pagoConSolar = pago.valor - ahorro;
  const anual = ahorro * periodo.porAnio;

  // Textos que dicen "al mes" o "al bimestre"
  document.querySelectorAll('[data-periodo-texto]').forEach(function (s) { s.textContent = periodo.texto; });
  textoPorcentaje.textContent = porcentaje + ' %';

  // Tarifa elegida y kWh que cubrirían los paneles (solo si sabemos la tarifa y hay un pago válido)
  textoTarifa.textContent = tarifa.nombre;
  const hayKwh = pago.valor > 0 && mes.kwh !== null && !mes.bajoFijo;
  textoEnergia.hidden = !hayKwh;
  textoEnergia.textContent = hayKwh
    ? 'Los paneles cubrirían unos ' + formatoKwh.format(mes.kwhCubiertos * periodo.meses) + ' kWh ' + periodo.texto +
      ' de unos ' + formatoKwh.format(mes.kwh * periodo.meses) + ' kWh que consumes en energía.'
    : '';

  // Nota de la tarifa: si el pago no alcanza ni el cargo fijo, se avisa eso en su lugar
  const notaVisible = (pago.valor > 0 && mes.bajoFijo) ? 'fijo' : tarifa.nota;
  Object.keys(notasTarifa).forEach(function (clave) { notasTarifa[clave].hidden = clave !== notaVisible; });

  // Resultados con efecto de conteo
  mostrarConConteo(textoAhorro, ahorro);
  mostrarConConteo(textoAnual, anual);
  mostrarConConteo(textoPagoActual, pago.valor);
  mostrarConConteo(textoPagoSolar, pagoConSolar);

  // Barras: el pago actual es el 100 %; el pago con solar, lo que queda
  // Se usa "scaleX" (estirar de 0 a 1) en vez de cambiar el ancho: el navegador lo anima más fluido.
  barraActual.style.transform = 'scaleX(' + (pago.valor > 0 ? 1 : 0) + ')';
  barraSolar.style.transform = 'scaleX(' + (pago.valor > 0 ? pagoConSolar / pago.valor : 0) + ')';

  // Ahorro acumulado (ahorro anual × años), sin considerar cambios en la tarifa
  listaAcumulado.innerHTML = '';
  if (pago.valor > 0) {
    CALC_ANIOS_ACUMULADO.forEach(function (anios) {
      const li = document.createElement('li');
      li.innerHTML = '<span>Ahorro acumulado en ' + anios + ' años<small>sin considerar cambios en la tarifa</small></span>' +
        '<strong>' + formatoPesos.format(anual * anios) + '</strong>';
      listaAcumulado.appendChild(li);
    });
  }

  // Botón de WhatsApp con los datos escritos
  let mensaje = 'Hola GreatLife, me interesa una cotización de SolarStrom.' +
    ' Tarifa de CFE: ' + tarifa.nombre + '. Recibo ' + periodoElegido() + '.';
  if (pago.valor > 0) {
    mensaje += ' Pago de luz: ' + formatoPesos.format(pago.valor) + ' ' + periodo.texto + '.' +
      ' Quiero cubrir el ' + porcentaje + ' % con energía solar.' +
      ' Ahorro estimado según la calculadora: ' + formatoPesos.format(ahorro) + ' ' + periodo.texto +
      ' (' + formatoPesos.format(anual) + ' al año).';
  }
  botonCalcWhatsApp.href = enlaceWhatsApp(mensaje);

  // Lector de pantalla: espera a que dejes de escribir para leer el resultado
  clearTimeout(esperaAnuncio);
  esperaAnuncio = setTimeout(function () {
    anuncioCalc.textContent = pago.valor > 0
      ? 'Tarifa ' + tarifa.nombre + '. Ahorro aproximado: ' + formatoPesos.format(ahorro) + ' ' + periodo.texto + ', ' + formatoPesos.format(anual) + ' al año.'
      : '';
  }, CALC_ESPERA_ANUNCIO);
}

// Elegir tarifa: marca el periodo con el que se paga esa tarifa (la persona aún puede cambiarlo)
campoTarifa.addEventListener('change', function () {
  const tarifa = CALC_TARIFAS[campoTarifa.value];
  if (tarifa && tarifa.periodo) {
    formCalculadora.querySelector('input[name="periodo"][value="' + tarifa.periodo + '"]').checked = true;
  }
  calcularAhorro();
});

// Escribir en el pago
campoPago.addEventListener('input', function () { pagoTocado = true; calcularAhorro(); });

// La barra y el campo numérico del porcentaje se copian el valor uno al otro
campoPorcentaje.addEventListener('input', function () {
  campoPorcentajeNum.value = campoPorcentaje.value;
  calcularAhorro();
});
campoPorcentajeNum.addEventListener('input', function () {
  const v = Number(campoPorcentajeNum.value);
  if (v >= 10 && v <= 100) { campoPorcentaje.value = v; calcularAhorro(); }
});
// Al salir del campo numérico, si quedó fuera de 10–100 lo ajustamos al límite más cercano
campoPorcentajeNum.addEventListener('change', function () {
  let v = Math.round(Number(campoPorcentajeNum.value));
  if (!Number.isFinite(v) || campoPorcentajeNum.value === '') v = Number(campoPorcentaje.value);
  v = Math.max(10, Math.min(100, v));
  campoPorcentajeNum.value = v;
  campoPorcentaje.value = v;
  calcularAhorro();
});

// Cambiar Mensual / Bimestral recalcula todo
formCalculadora.querySelectorAll('input[name="periodo"]').forEach(function (radio) {
  radio.addEventListener('change', calcularAhorro);
});

// Evita que la página se recargue si alguien presiona Enter dentro de la calculadora
formCalculadora.addEventListener('submit', function (evento) {
  evento.preventDefault();
});

calcularAhorro(); // primer cálculo al cargar la página

} // fin de "if (formCalculadora)"


/* =====================================================================
   PÁGINA SOLARSTROM: "Conocer más" y animaciones
   Todo va dentro de "if (paginaSolar)" para no afectar otras páginas.
   ===================================================================== */
const paginaSolar = document.querySelector('main.ss');
if (paginaSolar) {

  // --- Soluciones: botones "Conocer más" ---
  // Sin JavaScript el detalle se ve; aquí lo escondemos y el botón lo abre o cierra.
  document.querySelectorAll('.ss-solucion__boton').forEach(function (boton) {
    const detalle = document.getElementById(boton.getAttribute('aria-controls'));
    detalle.hidden = true;
    boton.addEventListener('click', function () {
      const abierto = boton.getAttribute('aria-expanded') === 'true';
      boton.setAttribute('aria-expanded', abierto ? 'false' : 'true');
      boton.firstChild.textContent = abierto ? 'Conocer más ' : 'Ver menos ';
      detalle.hidden = abierto;
    });
  });

  // --- Soluciones: misma altura por fila (cerradas) ---
  // El CSS usa align-items: start para que abrir una tarjeta no estire a las de al lado.
  // Pero así, cerradas, podrían medir distinto. Aquí medimos cada fila y les damos a
  // todas el alto de la más alta (min-height). Al abrir una, solo esa crece.
  const tarjetasSol = Array.from(document.querySelectorAll('.ss-solucion'));
  function igualarSoluciones() {
    tarjetasSol.forEach(function (t) { t.style.minHeight = ''; });
    const filas = {};   // tarjetas agrupadas por su posición vertical (misma fila = mismo offsetTop)
    tarjetasSol.forEach(function (t) {
      // Si está abierta, restamos el detalle para conocer su alto "cerrada"
      const detalle = t.querySelector('.ss-solucion__detalle');
      const extra = (detalle && !detalle.hidden)
        ? detalle.offsetHeight + parseFloat(getComputedStyle(detalle).marginTop)
        : 0;
      (filas[t.offsetTop] = filas[t.offsetTop] || []).push({ t: t, alto: t.offsetHeight - extra });
    });
    Object.keys(filas).forEach(function (fila) {
      const grupo = filas[fila];
      if (grupo.length < 2) return;   // celular: una por fila, no hace falta igualar
      const mayor = Math.max.apply(null, grupo.map(function (x) { return x.alto; }));
      grupo.forEach(function (x) { x.t.style.minHeight = mayor + 'px'; });
    });
  }
  igualarSoluciones();
  // Volvemos a medir cuando cargan las fuentes y las imágenes, y al cambiar el tamaño de la ventana
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(igualarSoluciones);
  window.addEventListener('load', igualarSoluciones);
  let esperaIgualar = null;
  window.addEventListener('resize', function () {
    clearTimeout(esperaIgualar);
    esperaIgualar = setTimeout(igualarSoluciones, 150);
  });

  // --- Animaciones que se activan al entrar en pantalla (una sola vez) ---
  if ('IntersectionObserver' in window) {
    // Esquemas animados (Cómo funciona, la torre, el teléfono…): cada elemento con
    // "data-flujo" recibe la clase "en-pantalla" UNA vez, cuando se ve en pantalla.
    const observadorFlujo = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('en-pantalla'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('[data-flujo]').forEach(function (el) { observadorFlujo.observe(el); });

    // Aparición suave de cada bloque. Al terminar quitamos las clases para que
    // no estorben al efecto de mouse encima (que también usa "translate").
    const observadorAparece = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('visible');
        obs.unobserve(el);
        setTimeout(function () { el.classList.remove('ss-aparece', 'visible'); }, 700);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.ss-aparece').forEach(function (el) { observadorAparece.observe(el); });
  } else {
    // Navegador muy viejo: mostramos todo sin animación
    document.querySelectorAll('.ss-aparece').forEach(function (el) { el.classList.remove('ss-aparece'); });
  }

  // --- SolarWatch: "La torre por dentro" (6 puntos que abren su tarjeta) ---
  // Cada punto es un <button>: funciona con clic, toque, Enter y Espacio sin código extra.
  // Solo una tarjeta abierta a la vez. Un segundo toque o la tecla Escape la cierra.
  const puntosTorre = document.querySelectorAll('.sw-punto');
  if (puntosTorre.length) {
    const pistaTorre = document.querySelector('.sw-torre__pista');
    pistaTorre.hidden = false;   // sin JavaScript no hay botones, así que la pista tampoco

    function cerrarPuntos() {
      puntosTorre.forEach(function (p) {
        p.setAttribute('aria-expanded', 'false');
        document.getElementById(p.getAttribute('aria-controls')).hidden = true;
      });
      pistaTorre.hidden = false;
    }

    puntosTorre.forEach(function (punto) {
      punto.addEventListener('click', function () {
        const estabaAbierto = punto.getAttribute('aria-expanded') === 'true';
        cerrarPuntos();
        if (estabaAbierto) return;   // segundo toque: solo cerrar
        punto.setAttribute('aria-expanded', 'true');
        document.getElementById(punto.getAttribute('aria-controls')).hidden = false;
        pistaTorre.hidden = true;
      });
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key !== 'Escape') return;
      const abierto = document.querySelector('.sw-punto[aria-expanded="true"]');
      if (!abierto) return;
      cerrarPuntos();
      abierto.focus();   // el foco regresa al punto que abrió la tarjeta
    });
  }

  // --- Ownlight: escena "Un día con Ownlight" (botón Día / Noche) ---
  // Sin JavaScript se ve el día y el botón queda oculto (no serviría).
  // Con JavaScript: al entrar en pantalla, empieza de día y pasa a noche UNA vez
  // (solo si el navegador avisa cuándo algo entra en pantalla y la persona no pidió
  // reducir movimiento). Después, el botón cambia entre día y noche.
  const escena = document.querySelector('.ol-escena');
  if (escena) {
    const botonNoche = escena.querySelector('.ol-escena__boton');
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let esperaNoche = null;
    let tocado = false;   // true en cuanto la persona usa el botón: ya no hay cambio automático

    function mostrarNoche(noche) {
      escena.classList.toggle('ol-escena--noche', noche);
      botonNoche.setAttribute('aria-pressed', noche ? 'true' : 'false');   // "true" = se ve la noche
    }

    botonNoche.hidden = false;
    // Un <button> ya funciona con clic, toque, Enter y Espacio: no hace falta más código
    botonNoche.addEventListener('click', function () {
      tocado = true;
      clearTimeout(esperaNoche);                     // si la persona ya tocó, no hay cambio automático
      escena.classList.remove('ol-escena--lento');
      mostrarNoche(!escena.classList.contains('ol-escena--noche'));
    });

    if ('IntersectionObserver' in window && !sinMovimiento.matches) {
      const observadorEscena = new IntersectionObserver(function (entradas, obs) {
        if (!entradas[0].isIntersecting) return;
        obs.disconnect();
        escena.classList.add('en-pantalla');         // de día: rayos por el tubo y brillos
        if (tocado) return;
        esperaNoche = setTimeout(function () {       // unos segundos de día…
          escena.classList.add('ol-escena--lento');  // …y un atardecer lento (CSS)
          mostrarNoche(true);
          esperaNoche = setTimeout(function () { escena.classList.remove('ol-escena--lento'); }, 3200);
        }, 2600);
      }, { threshold: 0.35 });
      observadorEscena.observe(escena);
    }
  }

  // --- The Best Force: "Panel de consumo" (cada barra es un botón) ---
  // Al tocar una barra se marca con aria-pressed="true", las demás se atenúan (CSS)
  // y su frase aparece debajo. Un segundo toque la desmarca y vuelve el mensaje inicial.
  // (Que las barras crezcan al entrar en pantalla lo hace el observador "data-flujo" de arriba.)
  const panel = document.querySelector('.tbf-panel');
  if (panel) {
    const barras = panel.querySelectorAll('.tbf-barra');
    const frase = panel.querySelector('.tbf-panel__frase');
    const fraseInicial = frase.textContent;
    barras.forEach(function (barra) {
      barra.addEventListener('click', function () {
        const yaElegida = barra.getAttribute('aria-pressed') === 'true';
        barras.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        if (yaElegida) {
          panel.classList.remove('tbf-panel--elegido');
          frase.textContent = fraseInicial;
        } else {
          barra.setAttribute('aria-pressed', 'true');
          panel.classList.add('tbf-panel--elegido');
          frase.textContent = barra.dataset.frase;   // la frase ya menciona el área
        }
      });
    });
  }

  // --- The Best Force: escena "Sin Cooledge / Con Cooledge" ---
  // Sin JavaScript se ve "Con Cooledge" (puerta abierta, compresor en reposo) y el botón queda oculto.
  // Con JavaScript: si el navegador avisa cuándo algo entra en pantalla y la persona no pidió
  // reducir movimiento, la escena empieza SIN Cooledge con la puerta cerrada y, al entrar en
  // pantalla, corre UNA vez: se abre la puerta (el compresor se enciende) y después se pone
  // Cooledge (el compresor se queda en reposo). Después, el botón cambia entre los dos.
  const cooledge = document.querySelector('.tbf-cooledge');
  if (cooledge) {
    const botonCon = cooledge.querySelector('.tbf-cooledge__boton');
    const sinMovimientoTbf = window.matchMedia('(prefers-reduced-motion: reduce)');
    let esperas = [];
    let tocadoTbf = false;   // true en cuanto la persona usa el botón: se cancela la demostración

    function mostrarCon(con) {
      cooledge.classList.toggle('tbf-cooledge--con', con);
      botonCon.setAttribute('aria-pressed', con ? 'true' : 'false');   // "true" = se ve "Con Cooledge"
    }

    botonCon.hidden = false;
    // Un <button> ya funciona con clic, toque, Enter y Espacio
    botonCon.addEventListener('click', function () {
      tocadoTbf = true;
      esperas.forEach(clearTimeout);
      cooledge.classList.add('tbf-cooledge--abierta');   // el botón siempre compara con la puerta abierta
      mostrarCon(!cooledge.classList.contains('tbf-cooledge--con'));
    });

    if ('IntersectionObserver' in window && !sinMovimientoTbf.matches) {
      // Punto de partida de la demostración (la sección todavía no se ve)
      cooledge.classList.remove('tbf-cooledge--abierta');
      mostrarCon(false);
      const observadorCooledge = new IntersectionObserver(function (entradas, obs) {
        if (!entradas[0].isIntersecting) return;
        obs.disconnect();
        if (tocadoTbf) return;
        esperas.push(setTimeout(function () {          // 1) se abre la puerta: entra aire caliente
          cooledge.classList.add('tbf-cooledge--abierta');
        }, 700));
        esperas.push(setTimeout(function () {          // 2) con Cooledge: el compresor descansa
          mostrarCon(true);
        }, 6200));
      }, { threshold: 0.4 });
      observadorCooledge.observe(cooledge);
    }
  }

  // --- Geodrill: "De la roca al mineral" (5 etapas que abren su tarjeta) ---
  // Cada etapa es un <button>: funciona con clic, toque, Enter y Espacio sin código extra.
  // Solo una abierta a la vez; un segundo toque o la tecla Escape la cierra.
  // "data-activa" en el contenedor le dice al CSS qué escalón resaltar (brillo verde).
  // (Que las piedras bajen al entrar en pantalla lo hace el observador "data-flujo" de arriba.)
  const procesoGd = document.querySelector('.gd-proceso');
  if (procesoGd) {
    const etapasGd = procesoGd.querySelectorAll('.gd-etapa');
    const pistaGd = procesoGd.querySelector('.gd-proceso__pista');
    pistaGd.hidden = false;                                          // sin JavaScript no hay botones ni pista
    etapasGd.forEach(function (etapa) { etapa.hidden = false; });

    function cerrarEtapas() {
      etapasGd.forEach(function (e) {
        e.setAttribute('aria-expanded', 'false');
        document.getElementById(e.getAttribute('aria-controls')).hidden = true;
      });
      delete procesoGd.dataset.activa;
      pistaGd.hidden = false;
    }

    etapasGd.forEach(function (etapa) {
      etapa.addEventListener('click', function () {
        const estabaAbierta = etapa.getAttribute('aria-expanded') === 'true';
        cerrarEtapas();
        if (estabaAbierta) return;   // segundo toque: solo cerrar
        etapa.setAttribute('aria-expanded', 'true');
        document.getElementById(etapa.getAttribute('aria-controls')).hidden = false;
        procesoGd.dataset.activa = etapa.dataset.etapa;
        pistaGd.hidden = true;
      });
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key !== 'Escape') return;
      const abierta = procesoGd.querySelector('.gd-etapa[aria-expanded="true"]');
      if (!abierta) return;
      cerrarEtapas();
      abierta.focus();   // el foco regresa a la etapa que abrió la tarjeta
    });
  }

}


/* =====================================================================
   PORTADA ANIMADA CON EL SCROLL (páginas de división y página de inicio)
   ===================================================================== */
// Escenario "sticky". La usan las 7 páginas de división (.ss-portada--foto) y el inicio (.portada).
// La idea completa está en css/styles.css, sección "1-B. Portada ANIMADA". En resumen:
//   y = píxeles que la persona ha bajado desde que empieza la portada
//   PANTALLA = alto visible (100svh menos el menú)   ALTO_FINAL = alto normal de la portada
//   D = max(PANTALLA − ALTO_FINAL, 25 % de PANTALLA)  (distancia de la animación). El mínimo de 25 %
//       solo entra cuando la portada normal es casi tan alta como la pantalla (algunos celulares):
//       así la animación nunca dura unos pocos píxeles.
//   ALTO_INICIAL = ALTO_FINAL + D  (casi siempre, justo la pantalla visible)
//   p = y / D, limitado entre 0 y 1  (0 = foto a pantalla completa con solo el título, 1 = portada normal)
//   Alto del escenario = max(ALTO_FINAL, ALTO_INICIAL − y). Es LINEAL: cada píxel de scroll le quita
//   un píxel de alto, así su borde de abajo sube a la misma velocidad que la sección siguiente.
// Lo demás (título, zoom, sombra y aparición del contenido) se calcula con p y curvas suaves.
// Ajustes fáciles: cada "ventana" dice en qué parte del recorrido (de p = 0 a p = 1) ocurre cada cosa.
const PORTADA_VENTANAS = {
  titulo:   [0, 0.60],     // el título sube de abajo a la izquierda a su lugar normal
  zoom:     [0, 1],        // la foto se aleja de 1.08 a 1 (el 1.08 está en el CSS)
  sombra:   [0.55, 1],     // la sombra pareja se vuelve la sombra normal (cuando el título ya llegó)
  logo:     [0.30, 0.60],  // aparición escalonada: logo e insignia (quedan ARRIBA del título)...
  insignia: [0.38, 0.66],
  texto:    [0.60, 0.85],  // ...párrafo y botones (quedan ABAJO del título): empiezan cuando el
  botones:  [0.68, 0.94]   //    título ya llegó, para que nunca se encimen
};
const PORTADA_RECORRIDO_MINIMO = 0.25;  // D mínima: 25 % del alto visible de la pantalla
const PORTADA_PANTALLA_MINIMA = 420;    // con menos alto visible (px) no se anima: portada normal
const PORTADA_MENU_TRANSPARENTE_HASTA = 0.5;   // el menú es transparente (texto blanco) hasta la mitad del recorrido
const portadaAnimada = document.querySelector('.ss-portada--foto, .portada');
if (portadaAnimada) iniciarPortadaAnimada(portadaAnimada);

function iniciarPortadaAnimada(seccion) {
  const escenario = seccion.querySelector('.ss-portada__escenario');
  const titulo = seccion.querySelector('h1');
  const barra = document.querySelector('.barra');
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Si falta algo o el navegador es muy viejo, no hacemos nada: se queda la portada normal.
  if (!escenario || !titulo || typeof window.IntersectionObserver !== 'function' || !window.requestAnimationFrame) return;

  // Elementos que aparecen escalonados (y la variable CSS que controla a cada uno)
  const aparecen = [
    ['.ss-portada__logo', '--o-logo', PORTADA_VENTANAS.logo],
    ['.ss-insignia, .portada__contenido > .etiqueta', '--o-insignia', PORTADA_VENTANAS.insignia],
    ['.ss-portada__texto, .portada__contenido > .portada__texto', '--o-texto', PORTADA_VENTANAS.texto],
    ['.portada__botones', '--o-botones', PORTADA_VENTANAS.botones]
  ].map(function (a) { return { el: seccion.querySelector(a[0]), variable: a[1], ventana: a[2] }; })
   .filter(function (a) { return a.el; });

  let activa = false;        // ¿la animación está encendida?
  let altoInicial = 0, altoFinal = 0, altoPantalla = 0, distancia = 0, inicio = 0, ancho = 0;
  let final = null;          // medidas del título en su lugar normal
  let margenTitulo = 56;     // espacio entre el título inicial y el borde de abajo de lo visible
  let topeMenu = 0;          // alto del menú de arriba (el escenario queda detrás de él)
  let pendiente = false;     // ¿ya hay un cuadro (frame) pedido?
  let escuchando = false;
  let ultimoAncho = window.innerWidth, ultimoAlto = window.innerHeight, espera = null;

  // Utilidades: limita un número, lo pasa a una ventana [a, b] y le da una curva suave (lento-rápido-lento)
  function limitar(x, min, max) { return Math.min(max, Math.max(min, x)); }
  function tramo(p, v) { return limitar((p - v[0]) / (v[1] - v[0]), 0, 1); }
  function suave(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // Margen de seguridad de abajo del celular (la rayita del iPhone): env(safe-area-inset-bottom)
  function margenSeguro() {
    const prueba = document.createElement('div');
    prueba.style.cssText = 'position:absolute;visibility:hidden;padding-bottom:env(safe-area-inset-bottom, 0px)';
    document.body.appendChild(prueba);
    const valor = parseFloat(getComputedStyle(prueba).paddingBottom) || 0;
    prueba.remove();
    return valor;
  }

  // Quita todo lo que pone la animación: la portada queda normal.
  function limpiar() {
    seccion.classList.remove('ss-portada--anima', 'ss-portada--en-curso');
    titulo.style.transform = '';
    aparecen.forEach(function (a) { a.el.style.pointerEvents = ''; });
  }

  // MEDIR (solo al iniciar y al cambiar el tamaño de la ventana; nunca durante el scroll).
  // Devuelve false si no hay espacio para animar (por ejemplo, un celular acostado).
  function medir() {
    // Para medir, la portada vuelve un instante a su alto normal. Si el navegador lo nota, su
    // "anclaje del scroll" (overflow-anchor) movería la página D píxeles (por ejemplo, al volver
    // con "atrás"). Lo apagamos mientras medimos y dejamos el scroll exactamente donde estaba.
    const raiz = document.documentElement, y0 = window.scrollY, anclajeAntes = raiz.style.overflowAnchor;
    raiz.style.overflowAnchor = 'none';
    const resultado = medirPortada();
    void seccion.offsetHeight;                  // aplica el diseño nuevo antes de devolver el anclaje
    raiz.style.overflowAnchor = anclajeAntes;
    if (Math.abs(window.scrollY - y0) > 0.5) {
      const suaveAntes = raiz.style.scrollBehavior;
      raiz.style.scrollBehavior = 'auto';
      window.scrollTo(window.scrollX, y0);
      raiz.style.scrollBehavior = suaveAntes;
    }
    return resultado;
  }
  function medirPortada() {
    limpiar();
    // 1) Portada normal: su alto (ALTO_FINAL) y dónde queda el título
    const rs = seccion.getBoundingClientRect();
    altoFinal = rs.height;                                    // exacto, con decimales
    const rt = titulo.getBoundingClientRect();
    final = { x: rt.left - rs.left, y: rt.top - rs.top, ancho: rt.width, alto: rt.height,
              fuente: parseFloat(getComputedStyle(titulo).fontSize) };
    // Dónde empieza el contenido (logo) dentro de la portada normal. En la portada animada el
    // escenario usa exactamente ese relleno arriba, así todo queda en el mismo lugar al final.
    const contenido = titulo.parentElement.getBoundingClientRect();
    seccion.style.setProperty('--portada-relleno-arriba', (contenido.top - rs.top) + 'px');

    // 2) Portada animada: el escenario se pega arriba de todo, DETRÁS del menú
    const tope = barra ? barra.getBoundingClientRect().height : 0;   // exacto (puede tener decimales)
    seccion.style.setProperty('--portada-tope', tope + 'px');
    seccion.style.removeProperty('--portada-alto-inicial');
    seccion.classList.add('ss-portada--anima');
    topeMenu = tope;
    // La sección animada mide 100svh (sube detrás del menú); lo visible DEBAJO del menú es eso − el menú
    altoPantalla = seccion.getBoundingClientRect().height - tope;
    // Pantalla muy bajita (celular acostado): no hay espacio para la foto a pantalla completa.
    if (altoPantalla < PORTADA_PANTALLA_MINIMA) { limpiar(); return false; }
    // D = lo que le sobra a la pantalla sobre la portada normal, pero nunca menos del 25 % de la
    // pantalla (si no, la animación sería demasiado corta). Si la portada normal es casi tan alta
    // como la pantalla (pasa en algunos celulares), el escenario empieza un poco MÁS alto que la
    // pantalla: lo de abajo queda fuera de vista y la foto se ve igual a pantalla completa.
    distancia = Math.max(altoPantalla - altoFinal, Math.round(PORTADA_RECORRIDO_MINIMO * altoPantalla));
    altoInicial = altoFinal + distancia;
    seccion.style.setProperty('--portada-alto-inicial', altoInicial + 'px');
    ancho = seccion.clientWidth;
    // El escenario se pega arriba de todo (detrás del menú) cuando el borde de arriba de la sección llega a 0
    inicio = seccion.getBoundingClientRect().top + window.scrollY;

    // Título al inicio: abajo a la IZQUIERDA de la parte visible de la pantalla.
    //   Tamaño: clamp(2rem, 4.5vw, 3.75rem) en tableta y escritorio; clamp(1.75rem, 8vw, 2.5rem) en celular.
    //   Borde de abajo: 56 px sobre el borde de abajo de lo visible (36 px en celular), más el margen
    //   seguro del iPhone. Su borde izquierdo es el del contenedor (el mismo del logo), igual que al final.
    // innerWidth y matchMedia cuentan la barra de scroll, igual que "vw" y los @media del CSS
    const vw = window.innerWidth;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const celular = window.matchMedia('(max-width: 767px)').matches;
    const objetivo = celular ? limitar(0.08 * vw, 1.75 * rem, 2.5 * rem) : limitar(0.045 * vw, 2 * rem, 3.75 * rem);
    margenTitulo = (celular ? 36 : 56) + margenSeguro();
    // La escala nunca deja que el título se salga por la derecha ni por arriba de lo visible
    final.escala = Math.min(objetivo / final.fuente, (ancho - 2 * final.x) / final.ancho,
                            (altoPantalla - margenTitulo - 24) / final.alto);
    return true;
  }

  // PINTAR un cuadro: solo cuentas y escrituras de estilo (nada de medir), para ir a 60 fps.
  function pintar() {
    pendiente = false;
    if (!activa) return;
    const y = window.scrollY - inicio;
    const p = limitar(y / distancia, 0, 1);
    const alto = Math.max(altoFinal, altoInicial - Math.max(0, y));   // ← lineal con el scroll
    seccion.style.setProperty('--portada-alto', alto + 'px');
    seccion.style.setProperty('--ez', suave(tramo(p, PORTADA_VENTANAS.zoom)).toFixed(4));
    seccion.style.setProperty('--es', suave(tramo(p, PORTADA_VENTANAS.sombra)).toFixed(4));
    aparecen.forEach(function (a) {
      const o = suave(tramo(p, a.ventana));
      seccion.style.setProperty(a.variable, o.toFixed(4));
      a.el.style.pointerEvents = o < 1 ? 'none' : '';     // no se puede tocar algo que aún no se ve
    });
    // Menú transparente sobre la foto solo en la primera parte del recorrido (ver CSS "Menú sobre la foto")
    document.documentElement.classList.toggle('barra-sobre-foto', p < PORTADA_MENU_TRANSPARENTE_HASTA);
    // Título (FLIP): interpolamos su borde de ABAJO y su escala entre "abajo a la izquierda" y su
    // lugar normal. El borde izquierdo no se mueve (transform-origin: 0 0 en el CSS).
    const t = suave(tramo(p, PORTADA_VENTANAS.titulo));
    if (t >= 1) {
      titulo.style.transform = '';
    } else {
      const escala = final.escala + (1 - final.escala) * t;
      // Las medidas son desde el borde de arriba del escenario, que está arriba de todo (detrás del
      // menú): por eso se suma topeMenu. Lo VISIBLE es lo menor entre el alto del escenario y la
      // pantalla (el escenario puede ser más alto).
      const visible = Math.min(alto, altoPantalla) + topeMenu;
      const abajoInicial = altoPantalla + topeMenu - margenTitulo;
      const abajoFinal = topeMenu + final.y + final.alto;
      // Mientras la portada se encoge, el título nunca baja más allá de "margen sobre el borde visible":
      // si el borde de abajo lo alcanza, el título sube con él.
      const abajo = Math.min(abajoInicial + (abajoFinal - abajoInicial) * t, visible - margenTitulo);
      const ty = abajo - escala * final.alto - (topeMenu + final.y);
      titulo.style.transform = 'translateY(' + ty.toFixed(2) + 'px) scale(' + escala.toFixed(4) + ')';
    }
    seccion.classList.toggle('ss-portada--en-curso', p < 1);
  }
  function pedirCuadro() {
    if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); }
  }

  // ANCLA EN LA DIRECCIÓN (por ejemplo "geodrill.html#contacto-empresa"): el navegador calcula a dónde
  // bajar MUY temprano, cuando la portada todavía tiene su alto normal (o la letra aún no carga).
  // Al animarse, la portada crece D píxeles y el destino quedaría corrido. Por eso, mientras la página
  // carga, volvemos a alinear el ancla cada vez que medimos. Solo en una visita nueva (no al recargar
  // ni con "atrás", donde el navegador recuerda el scroll) y solo si la persona no ha movido la página.
  const navegacion = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  let ancla = null;
  try { ancla = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null; } catch (e) { ancla = null; }
  let alinearAncla = !!ancla && !seccion.contains(ancla) && navegacion.type !== 'reload' && navegacion.type !== 'back_forward';
  function soltarAncla() { alinearAncla = false; }
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (evento) {
    window.addEventListener(evento, soltarAncla, { once: true, passive: true });
  });
  window.addEventListener('load', function () { setTimeout(soltarAncla, 1000); });   // la carga ya terminó

  // Enciende o apaga la animación según las preferencias y el tamaño actual
  function configurar() {
    if (reducir.matches) { activa = false; limpiar(); }
    else {
      activa = medir();
      if (activa) pintar();     // primer cuadro de inmediato: sin parpadeo ni saltos
    }
    // Sin animación, el menú siempre es el normal (blanco)
    if (!activa) document.documentElement.classList.remove('barra-sobre-foto');
    if (alinearAncla) {
      const raiz = document.documentElement, antes = raiz.style.scrollBehavior;
      raiz.style.scrollBehavior = 'auto';    // de inmediato (también corta el desplazamiento suave viejo)
      ancla.scrollIntoView({ block: 'start' });
      raiz.style.scrollBehavior = antes;
      pintar();
    }
  }

  // El scroll solo se escucha mientras la portada está cerca de la pantalla
  const observador = new IntersectionObserver(function (entradas) {
    const cerca = entradas[entradas.length - 1].isIntersecting;
    if (cerca && !escuchando) { window.addEventListener('scroll', pedirCuadro, { passive: true }); escuchando = true; }
    if (!cerca && escuchando) { window.removeEventListener('scroll', pedirCuadro); escuchando = false; }
    pintar();   // al alejarse queda en su estado final (p = 1)
  }, { rootMargin: '200px 0px' });

  // Tamaño de la ventana: los cambios pequeños de alto (la barra de direcciones del celular
  // aparece o se oculta) se ignoran; solo se vuelve a medir si el alto de la portada cambió de verdad.
  window.addEventListener('resize', function () {
    const w = window.innerWidth, h = window.innerHeight;
    const grande = w !== ultimoAncho || Math.abs(h - ultimoAlto) >= 120;
    clearTimeout(espera);
    espera = setTimeout(function () {
      if (grande) {
        ultimoAncho = w; ultimoAlto = h;
        configurar();
      }
    }, 200);
  });

  // Teclado: si el foco entra a la portada antes de que termine la animación, la llevamos al final
  // (sin desplazamiento suave) para que lo enfocado siempre se vea.
  seccion.addEventListener('focusin', function () {
    if (!activa || window.scrollY - inicio >= distancia) return;
    const raiz = document.documentElement, antes = raiz.style.scrollBehavior;
    raiz.style.scrollBehavior = 'auto';
    window.scrollTo(window.scrollX, inicio + distancia);
    raiz.style.scrollBehavior = antes;
    pintar();
  });

  // Botón "atrás" (la página vuelve de la memoria del navegador), fuentes que terminan de cargar
  // y cambio de "reducir movimiento": volvemos a medir.
  window.addEventListener('pageshow', configurar);
  window.addEventListener('load', configurar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(configurar);
  if (reducir.addEventListener) reducir.addEventListener('change', configurar);
  else if (reducir.addListener) reducir.addListener(configurar);

  configurar();
  observador.observe(seccion);
}


/* =====================================================================
   CARRUSEL DE EMPRESAS (anillo 3D que se desplaza libremente)
   La idea: guardamos la posición del carrusel en "pos", un número con
   decimales medido en TARJETAS (pos = 2.5 → a medio camino entre la 3.ª y la 4.ª).
   En cada cuadro calculamos, para cada tarjeta, su distancia al centro (d) y
   con ella su lugar en el anillo. Los "lugares" (0, ±1, ±2, ±3) están en el CSS
   (reglas data-pos); aquí los leemos e INTERPOLAMOS para que, a medio camino,
   la tarjeta quede justo entre dos lugares. Así se ve igual que antes, pero
   puede detenerse en cualquier punto y seguir al dedo o al touchpad.
   ===================================================================== */

// ---- Constantes fáciles de ajustar ----
const PIXELES_POR_TARJETA = 350;   // px de touchpad o de arrastre para pasar UNA tarjeta (más grande = más lento)
const PAUSA_SNAP_MS = 120;         // ms sin eventos del touchpad para considerar que soltaste los dedos
const DURACION_SNAP_MS = 300;      // ms que tarda en acomodarse en la tarjeta más cercana
const DURACION_GIRO_AUTO_MS = 600; // ms de cada avance automático
const DURACION_REDUCIDA_MS = 80;   // con "reducir movimiento": se acomoda casi al instante
const FRICCION = 0.94;             // inercia tras arrastrar: cuánto conserva la velocidad en cada cuadro (más alto = desliza más)
const VELOCIDAD_MINIMA = 0.0006;   // tarjetas por ms: por debajo de esto la inercia se detiene
const VELOCIDAD_MAXIMA = 0.02;     // tarjetas por ms: límite para que un arrastre muy rápido no salga disparado
const CARRUSEL_INTERVALO = 2800;   // ms entre cada avance automático
const CARRUSEL_PAUSA_INTERACCION = 6000; // tras arrastrar, tocar o usar el teclado, espera esto antes de seguir solo
const PAUSA_TRAS_RUEDA = 2500;     // tras usar el touchpad, espera esto antes de seguir solo

document.querySelectorAll('[data-carrusel]').forEach(function (carrusel) {
  const tarjetas = Array.from(carrusel.querySelectorAll('.carrusel__tarjeta'));
  const total = tarjetas.length;
  const escenario = carrusel.querySelector('.carrusel__escenario');
  const pista = carrusel.querySelector('.carrusel__pista');
  const anuncio = carrusel.querySelector('[data-carrusel-anuncio]');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sinMouse = window.matchMedia('(hover: none)');
  const escritorio = window.matchMedia('(min-width: 768px)');

  // ---- Estado ----
  let pos = 0;               // posición continua (en tarjetas)
  let animacion = null;      // { desde, hasta, inicio, duracion, curva } mientras hay una animación
  let velocidad = 0;         // tarjetas por ms (inercia después de arrastrar)
  let arrastre = null;       // datos del arrastre con mouse o dedo en curso
  let seDeslizo = false;     // el último arrastre se movió más de 5 px (no cuenta como clic)
  let esperaSnap = null;     // temporizador: "ya soltaste el touchpad, acomódate"
  let rafId = null;          // número del cuadro pedido a requestAnimationFrame (null = bucle detenido)
  let ultimoCuadro = 0;
  let lugares = [];          // valores CSS de los lugares -3 … 3
  let centroAnunciado = 0;   // última tarjeta anunciada al lector de pantalla
  let anunciarAlAsentar = false;
  let abrirAlAsentar = null; // en celular: tarjeta cuya capa se abre cuando llegue al centro
  let focoEnVerMas = false;  // el foco estaba en "Ver más" cuando empezó a moverse

  // Curvas de animación (p va de 0 a 1)
  function curvaSalida(p) { return 1 - Math.pow(1 - p, 3); }                         // rápida al inicio, suave al final
  function curvaSuave(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; } // suave al inicio y al final

  // Residuo que siempre es positivo: modulo(-1, 7) = 6
  function modulo(a, n) { return ((a % n) + n) % n; }
  // Distancia de la tarjeta i al centro, dando la vuelta (por eso es infinito).
  // Queda entre -total/2 y total/2. Ejemplo con 7 tarjetas y pos = 0: la tarjeta 6 está en -1.
  function distancia(i) { return modulo(i - pos + total / 2, total) - total / 2; }
  // Índice de la tarjeta más cercana al centro
  function indiceCentro() { return modulo(Math.round(pos), total); }
  function duracionSnap() { return reducirMovimiento.matches ? DURACION_REDUCIDA_MS : DURACION_SNAP_MS; }
  function nombreDe(i) { return tarjetas[i].querySelector('.empresa__nombre').textContent.trim(); }

  // ---- Leer del CSS los lugares -3 … 3 ----
  // Usamos una tarjeta "sonda" invisible: le ponemos cada data-pos y leemos sus variables.
  // Se vuelve a leer al cruzar los 768 px, porque en escritorio los lugares cambian.
  function leerLugares() {
    const sonda = document.createElement('li');
    sonda.className = 'carrusel__tarjeta';
    sonda.setAttribute('aria-hidden', 'true');
    sonda.style.visibility = 'hidden';
    pista.appendChild(sonda);
    lugares = [];
    for (let p = -3; p <= 3; p++) {
      sonda.dataset.pos = p;
      const e = getComputedStyle(sonda);
      lugares.push({
        y: parseFloat(e.getPropertyValue('--y')) || 0,   // px
        s: parseFloat(e.getPropertyValue('--s')) || 1,   // escala
        r: parseFloat(e.getPropertyValue('--r')) || 0,   // grados
        o: parseFloat(e.getPropertyValue('--o')) || 0    // opacidad
      });
    }
    sonda.remove();
  }

  // Valores a una distancia d con decimales: mezcla los dos lugares vecinos.
  // Ejemplo: d = 0.25 → 75 % del lugar 0 y 25 % del lugar 1.
  function valoresEn(d) {
    const signo = d < 0 ? -1 : 1;
    const a = Math.min(3, Math.abs(d));
    const k = Math.floor(a);
    const f = a - k;
    const uno = lugares[3 + signo * k];
    const otro = lugares[3 + signo * Math.min(3, k + 1)];
    function mezcla(x, y) { return x + (y - x) * f; }
    return { y: mezcla(uno.y, otro.y), s: mezcla(uno.s, otro.s), r: mezcla(uno.r, otro.r), o: mezcla(uno.o, otro.o) };
  }

  // ---- Dibujar: pone a cada tarjeta en su lugar según "pos" ----
  // Escribimos las mismas variables que usa el transform del CSS (--n, --y, --s, --r, --o):
  // la fórmula del anillo no cambia, solo los números.
  function dibujar() {
    tarjetas.forEach(function (tarjeta, i) {
      const d = distancia(i);
      const ad = Math.abs(d);
      const estilo = tarjeta.style;
      if (ad > 3) {               // detrás del anillo: escondida y sin recibir clics
        estilo.setProperty('--o', '0');
        estilo.visibility = 'hidden';
        estilo.pointerEvents = 'none';
        return;
      }
      const v = valoresEn(d);
      estilo.setProperty('--n', d.toFixed(4));
      estilo.setProperty('--y', v.y.toFixed(2) + 'px');
      estilo.setProperty('--s', v.s.toFixed(4));
      estilo.setProperty('--r', v.r.toFixed(3) + 'deg');
      estilo.setProperty('--o', v.o.toFixed(3));
      estilo.setProperty('--sombra', Math.max(0, 1 - ad).toFixed(3));  // sombra solo cerca del centro
      estilo.zIndex = String(100 - Math.round(ad * 10));               // la más cercana al centro, encima
      estilo.visibility = '';
      estilo.pointerEvents = v.o < 0.05 ? 'none' : '';                  // las transparentes no reciben clics
    });
  }

  // ---- Bucle de animación: solo corre mientras algo se mueve ----
  function pedirCuadro() { if (rafId === null) rafId = requestAnimationFrame(cuadro); }

  function cuadro(t) {
    rafId = null;
    const dt = ultimoCuadro ? Math.min(64, t - ultimoCuadro) : 16;  // ms desde el cuadro anterior
    ultimoCuadro = t;
    let sigue = false;

    if (animacion) {
      const p = Math.max(0, Math.min(1, (t - animacion.inicio) / animacion.duracion));
      pos = animacion.desde + (animacion.hasta - animacion.desde) * animacion.curva(p);
      if (p >= 1) { pos = animacion.hasta; animacion = null; } else sigue = true;
    } else if (velocidad !== 0) {
      // Inercia: avanza según la velocidad y la va frenando con la fricción
      pos += velocidad * dt;
      velocidad *= Math.pow(FRICCION, dt / 16.67);
      if (Math.abs(velocidad) < VELOCIDAD_MINIMA) { velocidad = 0; acomodar(); }
      sigue = true;
    }

    dibujar();
    if (sigue || animacion) pedirCuadro();
    else { ultimoCuadro = 0; revisarSiSeAsento(); }
  }

  // Anima pos hasta "destino" (un número de tarjeta)
  function animarA(destino, duracion, curva) {
    velocidad = 0;
    clearTimeout(esperaSnap); esperaSnap = null;
    empezarMovimiento();
    animacion = { desde: pos, hasta: destino, inicio: performance.now(), duracion: duracion, curva: curva || curvaSalida };
    pedirCuadro();
  }

  // Snap: se acomoda en la tarjeta más cercana al centro
  function acomodar() {
    const destino = Math.round(pos);
    if (Math.abs(destino - pos) < 0.001) { pos = destino; pedirCuadro(); return; }
    animarA(destino, duracionSnap(), curvaSalida);
  }

  // ---- Movimiento y asentado ----
  function empezarMovimiento() {
    if (!carrusel.classList.contains('carrusel--moviendo')) {
      const activo = document.activeElement;
      focoEnVerMas = !!(activo && carrusel.contains(activo) && activo.classList.contains('empresa__ver-mas'));
      carrusel.classList.add('carrusel--moviendo');   // CSS: ninguna capa verde mientras se mueve
    }
    quitarCapaMouse();
    if (tarjetas.some(function (t) { return t.classList.contains('abierta'); })) cerrarCapas();
  }

  function quieto() {
    return !animacion && velocidad === 0 && esperaSnap === null &&
      !(arrastre && seDeslizo) && Math.abs(pos - Math.round(pos)) < 0.02;
  }

  // Si ya no hay gesto, inercia ni animación: se acomoda (si quedó a medias) o se asienta
  function revisarSiSeAsento() {
    if (arrastre || esperaSnap !== null || animacion || velocidad !== 0) return;
    if (Math.abs(pos - Math.round(pos)) > 0.001) { acomodar(); return; }
    pos = modulo(Math.round(pos), total);   // dejamos pos entre 0 y total-1 (se ve igual)
    dibujar();
    asentar();
  }

  // El carrusel quedó quieto con una tarjeta al centro
  function asentar() {
    const centro = indiceCentro();
    carrusel.classList.remove('carrusel--moviendo');
    tarjetas.forEach(function (tarjeta, i) {
      const d = Math.round(distancia(i));
      tarjeta.dataset.pos = Math.max(-3, Math.min(3, d));
      // El lector de pantalla y la tecla Tab solo "ven" la tarjeta del centro
      if (i === centro) tarjeta.removeAttribute('aria-hidden');
      else tarjeta.setAttribute('aria-hidden', 'true');
      const boton = tarjeta.querySelector('.empresa__ver-mas');
      if (boton) boton.tabIndex = i === centro ? 0 : -1;
    });
    if (focoEnVerMas) {
      tarjetas[centro].querySelector('.empresa__ver-mas').focus({ preventScroll: true });
      focoEnVerMas = false;
    }
    // Anuncio para lector de pantalla: solo al asentarse y si cambió de tarjeta
    if (anunciarAlAsentar && centro !== centroAnunciado) {
      anuncio.textContent = nombreDe(centro) + ', ' + (centro + 1) + ' de ' + total;
    }
    anunciarAlAsentar = false;
    centroAnunciado = centro;
    if (abrirAlAsentar) {
      if (abrirAlAsentar === tarjetas[centro]) abrirCapa(abrirAlAsentar);
      abrirAlAsentar = null;
    }
    actualizarCapaBajoCursor();
  }

  // ---- Giro automático y pausas ----
  let temporizador = null;
  let esperaInteraccion = null;
  // Motivos de pausa. Mientras haya al menos uno, no gira solo.
  // 'mouse', 'foco', 'pestana', 'interaccion', 'arrastre', 'toque'
  const pausas = new Set();

  function reiniciarReloj() {
    clearInterval(temporizador);
    temporizador = null;
    if (pausas.size === 0 && !reducirMovimiento.matches) {
      temporizador = setInterval(function () {
        if (!quieto() || arrastre) return;   // si algo se está moviendo, este turno se salta
        animarA(Math.round(pos) + 1, DURACION_GIRO_AUTO_MS, curvaSuave);
      }, CARRUSEL_INTERVALO);
    }
  }
  function pausar(motivo) { pausas.add(motivo); reiniciarReloj(); }
  function reanudar(motivo) { pausas.delete(motivo); reiniciarReloj(); }
  // Tras una interacción, pausamos un rato y luego sigue solo
  function pausaPorInteraccion(ms) {
    if (!pausas.has('interaccion')) pausar('interaccion');
    clearTimeout(esperaInteraccion);
    esperaInteraccion = setTimeout(function () { reanudar('interaccion'); }, ms || CARRUSEL_PAUSA_INTERACCION);
  }

  // ---- Touchpad (dos dedos) o Shift + rueda ----
  // El carrusel sigue a los dedos: cada evento suma deltaX / PIXELES_POR_TARJETA a pos.
  // No hay bloqueos: TODOS los eventos mueven el carrusel. Cuando dejan de llegar
  // eventos durante PAUSA_SNAP_MS, se acomoda en la tarjeta más cercana.
  escenario.addEventListener('wheel', function (evento) {
    let dx = evento.deltaX;
    const dy = evento.deltaY;
    if (evento.shiftKey && dx === 0) dx = dy;               // Shift + rueda: lo vertical cuenta como horizontal
    else if (Math.abs(dx) <= Math.abs(dy)) return;          // más vertical: scroll normal de la página
    if (evento.deltaMode === 1) dx *= 16;                   // el navegador mide en "líneas": ~16 px cada una
    else if (evento.deltaMode === 2) dx *= escenario.clientWidth; // mide en "páginas"

    evento.preventDefault();      // el gesto es del carrusel (no hace "atrás" en el navegador)
    if (arrastre && seDeslizo) return;   // si a la vez arrastras con el mouse, manda el arrastre

    animacion = null;             // si se estaba acomodando, retoma el control de inmediato
    velocidad = 0;
    empezarMovimiento();
    pos += dx / PIXELES_POR_TARJETA;   // dedos a la izquierda (deltaX positivo) = avanzar
    anunciarAlAsentar = true;
    pausaPorInteraccion(PAUSA_TRAS_RUEDA);
    pedirCuadro();

    clearTimeout(esperaSnap);
    esperaSnap = setTimeout(function () { esperaSnap = null; acomodar(); }, PAUSA_SNAP_MS);
  }, { passive: false });   // passive: false permite usar preventDefault()

  // ---- Teclado: ← y → mueven exactamente una tarjeta ----
  carrusel.addEventListener('keydown', function (evento) {
    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;
    evento.preventDefault();
    // Si ya va en camino a una tarjeta, la siguiente se cuenta desde ahí
    const base = animacion ? animacion.hasta : Math.round(pos);
    anunciarAlAsentar = true;
    pausaPorInteraccion();
    animarA(base + (evento.key === 'ArrowRight' ? 1 : -1), duracionSnap(), curvaSalida);
  });

  // ---- Capa verde al TOCAR (celular) ----
  // En pantallas táctiles no hay "pasar el mouse": la capa se abre al tocar la tarjeta
  // (clase "abierta") y mientras está abierta el carrusel no gira solo.
  function cerrarCapas() {
    tarjetas.forEach(function (t) { t.classList.remove('abierta'); });
    reanudar('toque');
  }
  function abrirCapa(tarjeta) {
    tarjetas.forEach(function (t) { t.classList.remove('abierta'); });
    tarjeta.classList.add('abierta');
    pausar('toque');
  }
  // Tocar fuera del carrusel cierra la capa
  document.addEventListener('click', function (evento) {
    if (!carrusel.contains(evento.target)) cerrarCapas();
  });

  // ---- Capa verde con MOUSE (sin :hover) ----
  // :hover no se recalcula si el carrusel se mueve y el mouse se queda quieto.
  // Por eso guardamos dónde está el mouse y, cuando el carrusel se asienta,
  // preguntamos qué tarjeta quedó debajo (elementFromPoint). Solo la del centro
  // muestra la capa, y solo si el carrusel está quieto.
  let ultimoMouse = null;   // { x, y } del último movimiento del mouse sobre el carrusel

  function quitarCapaMouse() {
    tarjetas.forEach(function (t) { t.classList.remove('capa-activa'); });
  }
  function actualizarCapaBajoCursor() {
    quitarCapaMouse();
    if (!ultimoMouse || !quieto()) return;
    const debajo = document.elementFromPoint(ultimoMouse.x, ultimoMouse.y);
    const tarjeta = debajo && debajo.closest('.carrusel__tarjeta');
    if (tarjeta && tarjeta === tarjetas[indiceCentro()]) tarjeta.classList.add('capa-activa');
  }
  escenario.addEventListener('pointermove', function (evento) {
    if (evento.pointerType !== 'mouse' && evento.pointerType !== 'pen') return;
    ultimoMouse = { x: evento.clientX, y: evento.clientY };
    actualizarCapaBajoCursor();
  });
  escenario.addEventListener('pointerleave', function () {
    ultimoMouse = null;
    quitarCapaMouse();
  });
  // Al hacer scroll de la página, el contenido se mueve bajo el mouse quieto: revisamos otra vez
  window.addEventListener('scroll', function () {
    if (ultimoMouse) actualizarCapaBajoCursor();
  }, { passive: true });

  // ---- Clic o toque en una tarjeta ----
  tarjetas.forEach(function (tarjeta, i) {
    tarjeta.addEventListener('click', function (evento) {
      if (seDeslizo) { evento.preventDefault(); return; }   // fue un arrastre, no un clic
      const enBoton = evento.target.closest('.empresa__ver-mas');
      if (i !== indiceCentro()) {
        // Tarjeta lateral: primero viaja al centro (por el camino más corto)
        evento.preventDefault();
        anunciarAlAsentar = true;
        pausaPorInteraccion();
        if (sinMouse.matches) abrirAlAsentar = tarjeta;   // en celular, al llegar abre su capa
        animarA(Math.round(pos + distancia(i)), duracionSnap(), curvaSalida);
        return;
      }
      // Tarjeta del centro en celular: tocarla abre o cierra la capa
      if (sinMouse.matches && !enBoton) {
        if (tarjeta.classList.contains('abierta')) cerrarCapas(); else abrirCapa(tarjeta);
      }
    });
  });

  // ---- Arrastrar con el mouse o deslizar con el dedo ----
  // pos sigue al puntero 1:1 (PIXELES_POR_TARJETA px = una tarjeta).
  // Al soltar, sigue un poco por inercia y luego se acomoda.
  escenario.addEventListener('pointerdown', function (evento) {
    if (evento.pointerType === 'mouse' && evento.button !== 0) return;   // solo botón izquierdo
    animacion = null;          // agarrar el carrusel detiene cualquier movimiento
    velocidad = 0;
    clearTimeout(esperaSnap); esperaSnap = null;
    arrastre = { x: evento.clientX, posInicio: pos, ultimoT: performance.now(), v: 0 };
    seDeslizo = false;
    pausar('arrastre');
  });

  escenario.addEventListener('pointermove', function (evento) {
    if (!arrastre) return;
    const movido = evento.clientX - arrastre.x;
    if (!seDeslizo && Math.abs(movido) > 5) {
      seDeslizo = true;   // más de 5 px: ya no cuenta como clic
      // "Captura" el puntero: seguimos recibiendo el movimiento aunque salga del carrusel
      try { escenario.setPointerCapture(evento.pointerId); } catch (e) {}
      escenario.classList.add('arrastrando');
      anunciarAlAsentar = true;
      empezarMovimiento();
    }
    if (!seDeslizo) return;
    const ahora = performance.now();
    const nuevaPos = arrastre.posInicio - movido / PIXELES_POR_TARJETA;   // dedo a la izquierda = avanzar
    const dt = ahora - arrastre.ultimoT;
    if (dt > 0) arrastre.v = 0.8 * ((nuevaPos - pos) / dt) + 0.2 * arrastre.v;   // velocidad suavizada
    pos = nuevaPos;
    arrastre.ultimoT = ahora;
    pedirCuadro();
  });

  function soltar() {
    if (!arrastre) return;
    const datos = arrastre;
    arrastre = null;
    escenario.classList.remove('arrastrando');
    reanudar('arrastre');
    // El "clic" que el navegador manda justo al soltar debe ignorarse si fue arrastre;
    // después borramos la marca para que un Enter con el teclado sí funcione.
    setTimeout(function () { seDeslizo = false; }, 0);
    if (!seDeslizo) {                       // fue un clic: solo nos aseguramos de estar acomodados
      if (Math.abs(pos - Math.round(pos)) > 0.001) acomodar();
      return;
    }
    pausaPorInteraccion();
    // Inercia: solo si el dedo seguía moviéndose al soltar (y sin "reducir movimiento")
    const reciente = performance.now() - datos.ultimoT < 80;
    velocidad = (reciente && !reducirMovimiento.matches)
      ? Math.max(-VELOCIDAD_MAXIMA, Math.min(VELOCIDAD_MAXIMA, datos.v))
      : 0;
    if (velocidad === 0) acomodar(); else pedirCuadro();
  }
  escenario.addEventListener('pointerup', soltar);
  escenario.addEventListener('pointercancel', soltar);
  // Evita que el navegador intente "arrastrar" la imagen o el texto como archivo
  escenario.addEventListener('dragstart', function (evento) { evento.preventDefault(); });

  // ---- Pausas automáticas ----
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
  reducirMovimiento.addEventListener('change', reiniciarReloj);
  // Al cruzar los 768 px cambian los lugares (celular / escritorio): los leemos otra vez
  escritorio.addEventListener('change', function () { leerLugares(); dibujar(); });

  // ---- Arranque ----
  carrusel.classList.add('carrusel--listo');   // activa el modo continuo del CSS
  leerLugares();
  dibujar();
  // Safari (iPhone) puede correr este código ANTES de terminar de aplicar el CSS:
  // entonces lee todos los lugares en 0 y las tarjetas quedan invisibles.
  // Por eso, cuando la página termina de cargar, volvemos a leerlos y a dibujar.
  if (document.readyState !== 'complete') {
    window.addEventListener('load', function () { leerLugares(); dibujar(); }, { once: true });
  }
  asentar();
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


/* ==========================================================
   Mapa de Contacto (solo en index.html)
   Al presionar "Ver mapa", cambia el recuadro con la dirección por el
   mapa de Google (un iframe). Así Google solo se carga si la persona lo pide.
   Sin JavaScript, el botón es un enlace que abre Google Maps en otra pestaña.
   ========================================================== */
const mapaBoton = document.querySelector('[data-mapa-cargar]');
const mapaVista = document.querySelector('[data-mapa-vista]');
if (mapaBoton && mapaVista) {   // si la página no tiene mapa, no hace nada
  mapaBoton.addEventListener('click', (evento) => {
    if (mapaBoton.dataset.mapaListo) return;   // ya cargado: el enlace abre Google Maps normal
    evento.preventDefault();                   // no abras otra pestaña: carga el mapa aquí

    const iframe = document.createElement('iframe');
    iframe.src = mapaBoton.dataset.mapaSrc;
    iframe.title = 'Ubicación de GreatLife en Google Maps';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.className = 'mapa__marco';
    mapaVista.replaceWith(iframe);

    // El mismo botón ahora abre Google Maps completo en otra pestaña
    mapaBoton.dataset.mapaListo = 'si';
    mapaBoton.lastChild.textContent = ' Abrir en Google Maps ';
    const estado = document.querySelector('[data-mapa-estado]');
    if (estado) estado.textContent = 'Mapa cargado debajo de la dirección.';
  });
}


// Fin de main.js
