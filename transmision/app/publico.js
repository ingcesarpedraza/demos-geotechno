(function () {
'use strict';
var CONFIG = {
sondeoMs: 1000,
avisoSinAvanceMs: 2000,
cubrirSinAvanceMs: 5000,
corteSinAvanceMs: 15000,
arranqueMaxMs: 20000,
congeladoMinMs: 1000,
operacionMs: 1000,
operacionInactivaMs: 15000,
plazoConsultaMs: 8000,
hls: {
lowLatencyMode: true,
liveSyncDuration: 3,
liveMaxLatencyDuration: 7,
maxLiveSyncPlaybackRate: 1.15,
maxBufferLength: 8,
maxMaxBufferLength: 12,
backBufferLength: 6,
enableWorker: true
}
};
var parametros = new URLSearchParams(window.location.search);
var DEBUG = parametros.get('debug') === '1';
var USA_HLSJS = !!(window.Hls && window.Hls.isSupported());
var TIENE_RVFC = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;
var plantilla = document.getElementById('plantilla-casilla');
var mosaico = document.getElementById('mosaico');
var encabezado = document.getElementById('encabezado');
var casillas = [];
var maximizada = null;
function ahora() { return performance.now(); }
function hora() { return new Date().toLocaleTimeString('es-CO', { hour12: false }); }
var bitacora = [];
function registrar(texto) {
var linea = '[' + hora() + '] ' + texto;
bitacora.push(linea);
if (bitacora.length > 500) bitacora.shift();
console.info(linea);
}
function Casilla(datos) {
this.id = datos.id;
this.canal = undefined;
this.ubicacion = '';
this.el = plantilla.content.firstElementChild.cloneNode(true);
this.marco = this.el.querySelector('.casilla__marco');
this.video = this.el.querySelector('.casilla__video');
this.debug = this.el.querySelector('.casilla__debug');
this.estado = null;
this.hls = null;
this.nativo = false;
this.sesion = 0;
this.tSondeo = null;
this.cuadros = 0;
this.presentadosVistos = -1;
this.decodificadosVistos = -1;
this.stats = {
conexiones: 0,
finesSenal: 0,
cortesDronActivo: 0,
cortesSinConfirmar: 0,
reconexionesForzadas: 0,
peorCongeladoMs: 0,
congelamientos: 0,
congeladoMs: 0,
congeladoAntesDeFinMs: 0,
atascos: 0,
ultimoArranqueMs: null,
arranques: [],
perdidosAcum: 0,
totalesAcum: 0,
bytes: []
};
this.tramoQuietoMs = 0;
if (DEBUG) this.debug.hidden = false;
var yo = this;
var ampliar = this.el.querySelector('.casilla__ampliar');
ampliar.addEventListener('click', function (e) { e.stopPropagation(); alternarMaximizada(yo); });
ampliar.addEventListener('dblclick', function (e) { e.stopPropagation(); });
ampliar.addEventListener('pointerup', function (e) { e.stopPropagation(); });
this.marco.addEventListener('dblclick', function (e) { e.preventDefault(); alternarMaximizada(yo); });
this.marco.addEventListener('keydown', function (e) {
if (e.key === 'Enter') { e.preventDefault(); alternarMaximizada(yo); }
});
var ultimoToque = 0;
this.marco.addEventListener('pointerup', function (e) {
if (e.pointerType !== 'touch') return;
var t = Date.now();
if (t - ultimoToque < 350) { ultimoToque = 0; alternarMaximizada(yo); } else { ultimoToque = t; }
});
this.video.addEventListener('error', function () {
if (yo.nativo) yo.terminar('se cortó la reproducción (reproductor nativo)', false);
});
this.actualizar(datos);
}
Casilla.prototype.nombreLog = function () {
return 'Pantalla «' + this.ubicacion + '»' + (this.canal ? ' (canal ' + this.canal + ')' : '');
};
Casilla.prototype.url = function () { return '/v/' + token + '/' + this.id + '/index.m3u8'; };
Casilla.prototype.actualizar = function (datos) {
var nombre = datos.ubicacion || 'Pantalla';
if (nombre !== this.ubicacion) {
this.ubicacion = nombre;
this.el.querySelector('.casilla__nombre').textContent = nombre;
this.el.querySelector('.casilla__nombre').title = nombre;
this.el.querySelector('.casilla__nombre-completa').textContent = nombre;
this.el.querySelector('.cortinilla__ubicacion').textContent = nombre;
}
var piloto = datos.piloto || '';
if (piloto !== this.piloto) {
this.piloto = piloto;
var etiqueta = this.el.querySelector('.casilla__piloto');
etiqueta.lastChild.textContent = piloto;
etiqueta.title = 'Piloto: ' + piloto;
etiqueta.hidden = !piloto;
}
var canal = datos.canal || null;
if (canal !== this.canal) {
this.canal = canal;
this.yaTuvoVideo = false;
this.destruirReproductor();
clearTimeout(this.tSondeo);
this.ponerEstado('espera');
if (canal) this.programarSondeo(Math.random() * 300);
}
this.ponerPausa(datos.pausa || null);
};
var MENSAJES = {
bateria: ['bateria', 'Cambio de batería', 'Volvemos en unos minutos'],
clima: ['clima', 'Pausa por condiciones meteorológicas', 'Reanudaremos en cuanto el clima lo permita'],
reubicacion: ['reubicacion', 'Reubicando el punto de vuelo', 'Volvemos en breve'],
breve: ['breve', 'Pausa breve', 'Volvemos en breve'],
fin: ['fin', 'Transmisión finalizada en este punto', 'Gracias por acompañarnos'],
sinDron: ['sinDron', 'Sin dron asignado', 'Esta ubicación se activará en breve'],
esperando: ['dron', 'Esperando transmisión', 'La transmisión inicia en breve'],
volvemos: ['dron', 'Volvemos en breve', 'Restableciendo la transmisión']
};
Casilla.prototype.pintarMensaje = function () {
var m;
if (this.pausa && MENSAJES[this.pausa]) m = MENSAJES[this.pausa];
else if (!this.canal) m = MENSAJES.sinDron;
else m = this.yaTuvoVideo ? MENSAJES.volvemos : MENSAJES.esperando;
var t = this.el.querySelector('.casilla__texto-espera');
if (t.textContent !== m[1]) {
t.textContent = m[1];
this.el.querySelector('.casilla__subtexto').textContent = m[2];
this.el.querySelector('.cortinilla__icono use').setAttribute('href', '#icono-' + m[0]);
}
};
Casilla.prototype.ponerPausa = function (motivo) {
if (motivo === this.pausa) return;
this.pausa = motivo;
if (motivo && MENSAJES[motivo]) this.el.dataset.pausa = motivo; else delete this.el.dataset.pausa;
registrar(this.nombreLog() + ': ' + (motivo ? 'cortinilla «' + motivo + '»' : 'sin cortinilla'));
this.pintarMensaje();
this.pintarCubierta();
};
Casilla.prototype.pintarCubierta = function () {
var cubierta = !!this.pausa || this.estado === 'espera' || this.estado === 'cargando' ||
(this.estado === 'inestable' && this.congeladaLarga);
if (this.el.dataset.cubierta !== String(cubierta)) this.el.dataset.cubierta = String(cubierta);
};
Casilla.prototype.ponerEstado = function (estado) {
if (estado === 'vivo') { this.yaTuvoVideo = true; this.congeladaLarga = false; }
if (this.estado === estado) return;
registrar(this.nombreLog() + ': ' + (this.estado || 'inicio') + ' -> ' + estado);
this.estado = estado;
this.el.dataset.estado = estado;
this.pintarMensaje();
this.pintarCubierta();
};
Casilla.prototype.programarSondeo = function (ms) {
var yo = this;
clearTimeout(this.tSondeo);
this.tSondeo = setTimeout(function () { yo.sondear(); }, ms);
};
Casilla.prototype.sondear = function () {
var yo = this;
if (this.hls || this.nativo || !this.canal) return;
var canal = this.canal;
var control = typeof AbortController !== 'undefined' ? new AbortController() : null;
var limite = setTimeout(function () { if (control) control.abort(); }, 6000);
fetch(this.url(), { cache: 'no-store', signal: control ? control.signal : undefined })
.then(function (r) { return r.ok ? r.text() : ''; })
.catch(function () { return ''; })
.then(function (texto) {
clearTimeout(limite);
if (yo.hls || yo.nativo || yo.canal !== canal || yo.eliminada) return;
if (texto.indexOf('#EXTM3U') !== -1) yo.arrancar();
else yo.programarSondeo(CONFIG.sondeoMs + Math.random() * 400);
});
};
Casilla.prototype.arrancar = function () {
var yo = this;
var sesion = ++this.sesion;
this.stats.conexiones++;
this.tArranque = ahora();
this.ultimoTiempo = null;
this.reiniciarCuadros();
this.ultimoAvance = ahora();
this.tramoQuietoMs = 0;
this.ponerEstado('cargando');
if (USA_HLSJS) {
var hls = new window.Hls(CONFIG.hls);
this.hls = hls;
hls.on(window.Hls.Events.ERROR, function (_, datos) { yo.alError(datos, sesion); });
hls.on(window.Hls.Events.MANIFEST_PARSED, function () { yo.reproducir(); });
hls.loadSource(this.url());
hls.attachMedia(this.video);
} else if (this.video.canPlayType('application/vnd.apple.mpegurl')) {
this.nativo = true;
this.video.src = this.url();
this.reproducir();
} else {
this.el.querySelector('.casilla__texto-espera').textContent = 'Este navegador no puede reproducir el vídeo';
return;
}
if (TIENE_RVFC) {
var contar = function () {
if (sesion !== yo.sesion) return;
yo.cuadros++;
yo.video.requestVideoFrameCallback(contar);
};
this.video.requestVideoFrameCallback(contar);
}
};
Casilla.prototype.reproducir = function () {
var p = this.video.play();
if (p && p.catch) p.catch(function () {  });
};
Casilla.prototype.alError = function (datos, sesion) {
if (sesion !== this.sesion || !this.hls) return;
var Hls = window.Hls;
if (datos.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR) this.stats.atascos++;
if (!datos.fatal) return;
if (datos.type === Hls.ErrorTypes.MEDIA_ERROR) {
var t = ahora();
if (!this.ultimaRecuperacion || t - this.ultimaRecuperacion > 10000) {
this.ultimaRecuperacion = t;
registrar(this.nombreLog() + ': error de vídeo, recuperando sin reconectar');
this.hls.recoverMediaError();
return;
}
}
this.terminar('se cortó la reproducción (' + datos.details + ')', false);
};
Casilla.prototype.cuadrosAvanzan = function () {
var q = this.video.getVideoPlaybackQuality ? this.video.getVideoPlaybackQuality() : null;
var decodificados = q ? q.totalVideoFrames - q.droppedVideoFrames : null;
var presentados = TIENE_RVFC ? this.cuadros : null;
var avanzan;
if (decodificados === null && presentados === null) avanzan = true;
else {
avanzan = (presentados !== null && this.presentadosVistos >= 0 && presentados > this.presentadosVistos) ||
(decodificados !== null && this.decodificadosVistos >= 0 && decodificados > this.decodificadosVistos);
}
this.presentadosVistos = presentados === null ? -1 : presentados;
this.decodificadosVistos = decodificados === null ? -1 : decodificados;
return avanzan;
};
Casilla.prototype.reiniciarCuadros = function () {
this.presentadosVistos = -1;
this.decodificadosVistos = -1;
};
Casilla.prototype.acumularCuadros = function () {
var q = this.video.getVideoPlaybackQuality ? this.video.getVideoPlaybackQuality() : null;
if (q) {
this.stats.perdidosAcum += q.droppedVideoFrames;
this.stats.totalesAcum += q.totalVideoFrames;
}
};
Casilla.prototype.pausarVigilancia = function (t) {
this.ultimoAvance = t;
this.ultimoTiempo = null;
this.reiniciarCuadros();
this.tramoQuietoMs = 0;
};
Casilla.prototype.destruirReproductor = function () {
if (this.hls || this.nativo) this.acumularCuadros();
this.sesion++;
if (this.hls) { this.hls.destroy(); this.hls = null; }
this.nativo = false;
try {
this.video.pause();
this.video.removeAttribute('src');
this.video.load();
} catch (e) {  }
};
Casilla.prototype.terminar = function (motivo, forzada) {
var activa = this.estado === 'vivo' || this.estado === 'inestable';
var quieto = this.tramoQuietoMs;
var nombre = this.nombreLog();
var canal = this.canal;
var st = this.stats;
this.tramoQuietoMs = 0;
if (forzada && activa) st.reconexionesForzadas++;
this.destruirReproductor();
this.ponerEstado('espera');
if (this.canal) this.programarSondeo(600);
if (!activa) { registrar(nombre + ': ' + motivo); return; }
consultarCanal(canal).then(function (info) {
var causa;
if (info && !info.recibiendo) {
st.finesSenal++;
st.congeladoAntesDeFinMs += quieto;
causa = 'el dron dejó de enviar (aterrizaje o corte en campo)';
} else if (info && info.recibiendo) {
st.cortesDronActivo++;
st.congeladoMs += quieto;
st.peorCongeladoMs = Math.max(st.peorCongeladoMs, quieto);
causa = 'el dron seguía enviando: falla de entrega';
} else {
st.cortesSinConfirmar++;
st.congeladoMs += quieto;
causa = 'sin confirmar con el servidor';
}
registrar(nombre + ': ' + motivo + ' · ' + causa);
});
};
Casilla.prototype.revisar = function (t, paso) {
if (!this.hls && !this.nativo) return;
if (document.hidden) { this.ultimoAvance = t; return; }
var v = this.video;
var hayImagen = v.readyState >= 2 && !v.seeking;
var tiempoAvanza = this.ultimoTiempo !== null && v.currentTime > this.ultimoTiempo + 0.01;
var cuadrosAvanzan = this.cuadrosAvanzan();
var primera = this.ultimoTiempo === null;
this.ultimoTiempo = v.currentTime;
if (hayImagen && !primera && tiempoAvanza && cuadrosAvanzan) {
if (this.estado === 'cargando') {
this.stats.ultimoArranqueMs = Math.round(t - this.tArranque);
this.stats.arranques.push(this.stats.ultimoArranqueMs);
if (this.stats.arranques.length > 50) this.stats.arranques.shift();
registrar(this.nombreLog() + ': primera imagen en ' + this.stats.ultimoArranqueMs + ' ms');
}
if (this.tramoQuietoMs >= CONFIG.congeladoMinMs) {
this.stats.congelamientos++;
this.stats.congeladoMs += this.tramoQuietoMs;
this.stats.peorCongeladoMs = Math.max(this.stats.peorCongeladoMs, this.tramoQuietoMs);
}
this.tramoQuietoMs = 0;
this.ultimoAvance = t;
this.ponerEstado('vivo');
return;
}
if (this.estado === 'cargando') {
if (v.paused) this.reproducir();
if (t - this.tArranque > CONFIG.arranqueMaxMs) this.terminar('no arrancó a tiempo', true);
return;
}
var quieto = t - this.ultimoAvance;
this.tramoQuietoMs = quieto;
if (quieto > CONFIG.corteSinAvanceMs) {
this.terminar('imagen detenida más de ' + Math.round(CONFIG.corteSinAvanceMs / 1000) + ' s', true);
} else if (quieto > CONFIG.avisoSinAvanceMs) {
this.ponerEstado('inestable');
if (quieto > CONFIG.cubrirSinAvanceMs && !this.congeladaLarga) {
this.congeladaLarga = true;
this.pintarMensaje();
this.pintarCubierta();
}
if (v.paused) this.reproducir();
}
};
Casilla.prototype.alVolverVisible = function () {
this.ultimoAvance = ahora();
this.ultimoTiempo = null;
this.reiniciarCuadros();
var v = this.video;
if (this.hls && this.hls.liveSyncPosition && v.currentTime < this.hls.liveSyncPosition - 1.5) {
v.currentTime = this.hls.liveSyncPosition;
} else if (this.nativo && v.seekable && v.seekable.length) {
var fin = v.seekable.end(v.seekable.length - 1);
if (v.currentTime < fin - 6) v.currentTime = Math.max(0, fin - 3);
}
if ((this.hls || this.nativo) && v.paused) this.reproducir();
};
Casilla.prototype.eliminar = function () {
this.eliminada = true;
clearTimeout(this.tSondeo);
this.destruirReproductor();
if (maximizada === this) salirDeMaximizada();
this.el.remove();
};
Casilla.prototype.resumen = function () {
var v = this.video;
var q = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
var activo = this.hls || this.nativo;
var buffer = 0;
if (v.buffered && v.buffered.length) buffer = Math.max(0, v.buffered.end(v.buffered.length - 1) - v.currentTime);
var t = ahora();
var recientes = this.stats.bytes.filter(function (b) { return t - b[0] <= 5000; });
var bytes = recientes.reduce(function (s, b) { return s + b[1]; }, 0);
var ventana = recientes.length ? Math.min(5, (t - recientes[0][0]) / 1000) : 0;
return {
id: this.id,
canal: this.canal,
nombre: this.ubicacion,
estado: this.estado,
retrasoReproductorS: this.hls && this.hls.latency ? +this.hls.latency.toFixed(2) : null,
bufferS: +buffer.toFixed(2),
resolucion: v.videoWidth ? v.videoWidth + 'x' + v.videoHeight : null,
mbps: ventana > 0.5 ? +((bytes * 8) / ventana / 1e6).toFixed(2) : null,
cuadrosPerdidos: this.stats.perdidosAcum + (activo && q ? q.droppedVideoFrames : 0),
cuadrosTotales: this.stats.totalesAcum + (activo && q ? q.totalVideoFrames : 0),
conexiones: this.stats.conexiones,
finesSenal: this.stats.finesSenal,
cortesDronActivo: this.stats.cortesDronActivo,
cortesSinConfirmar: this.stats.cortesSinConfirmar,
reconexionesForzadas: this.stats.reconexionesForzadas,
peorCongeladoS: Math.round(this.stats.peorCongeladoMs / 100) / 10,
congelamientos: this.stats.congelamientos,
congeladoS: Math.round(this.stats.congeladoMs / 1000),
congeladoAntesDeFinS: Math.round(this.stats.congeladoAntesDeFinMs / 1000),
atascos: this.stats.atascos,
ultimoArranqueMs: this.stats.ultimoArranqueMs,
arranquesMs: this.stats.arranques.slice()
};
};
Casilla.prototype.pintarDebug = function () {
var r = this.resumen();
this.debug.textContent =
(r.canal ? 'canal ' + r.canal + '  ' : 'sin piloto  ') + r.estado +
'  retraso reproductor ' + (r.retrasoReproductorS === null ? '-' : r.retrasoReproductorS + ' s') +
'  búfer ' + r.bufferS + ' s\n' +
(r.resolucion || '-') + '  ' + (r.mbps === null ? '-' : r.mbps + ' Mbps') +
'  perdidos ' + r.cuadrosPerdidos + '/' + r.cuadrosTotales + '\n' +
'arranque ' + (r.ultimoArranqueMs === null ? '-' : r.ultimoArranqueMs + ' ms') +
'  conexiones ' + r.conexiones + '  fines ' + r.finesSenal + '  fallas entrega ' + r.cortesDronActivo +
'  congel. ' + r.congelamientos + ' (' + r.congeladoS + ' s, peor ' + r.peorCongeladoS + ' s)';
};
function elementoCompleto() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
var tMaximizada = 0;
var huboPantallaCompleta = false;
function alternarMaximizada(c) {
if (maximizada) { salirDeMaximizada(); return; }
maximizada = c;
tMaximizada = Date.now();
huboPantallaCompleta = false;
c.el.classList.add('casilla--maximizada');
document.body.classList.add('con-maximizada');
var raiz = document.documentElement;
var pedir = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
if (pedir) {
try {
var p = pedir.call(raiz);
if (p && p.catch) p.catch(function () {  });
} catch (e) {  }
}
}
function salirDeMaximizada() {
var c = maximizada;
maximizada = null;
if (elementoCompleto()) {
var salir = document.exitFullscreen || document.webkitExitFullscreen;
if (salir) { try { var p = salir.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) {  } }
}
if (c) c.el.classList.remove('casilla--maximizada');
document.body.classList.remove('con-maximizada');
acomodar();
}
function alCambiarCompleta() {
if (elementoCompleto()) { huboPantallaCompleta = true; return; }
if (maximizada && huboPantallaCompleta && Date.now() - tMaximizada > 800) salirDeMaximizada();
}
window.addEventListener('resize', alCambiarCompleta);
setInterval(function () { if (maximizada) alCambiarCompleta(); }, 500);
document.addEventListener('fullscreenchange', alCambiarCompleta);
document.addEventListener('webkitfullscreenchange', alCambiarCompleta);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && maximizada) salirDeMaximizada(); });
function acomodar() {
var n = casillas.length;
if (!n) return;
var raiz = document.documentElement;
var estilo = getComputedStyle(raiz);
var sep = parseFloat(estilo.getPropertyValue('--separacion')) || 16;
var altoNombre = parseFloat(estilo.getPropertyValue('--alto-nombre')) || 34;
var W = mosaico.clientWidth - 2 * sep;
var H = mosaico.clientHeight - 2 * sep;
if (W <= 0 || H <= 0) return;
var mejor = { ancho: 0, columnas: 1 };
for (var columnas = 1; columnas <= n; columnas++) {
var filas = Math.ceil(n / columnas);
var porAncho = (W - (columnas - 1) * sep) / columnas;
var porAlto = ((H - (filas - 1) * sep) / filas - altoNombre - 2) * 16 / 9;
var ancho = Math.floor(Math.min(porAncho, porAlto));
if (ancho > mejor.ancho) mejor = { ancho: ancho, columnas: columnas };
}
var anchoFinal = Math.max(mejor.ancho, 120);
var columnas = mejor.columnas;
function aplicar(ancho) {
var fila = columnas * ancho + (columnas - 1) * sep;
raiz.style.setProperty('--ancho-casilla', ancho + 'px');
mosaico.style.paddingLeft = mosaico.style.paddingRight = Math.max(sep, (mosaico.clientWidth - fila) / 2 - 2) + 'px';
}
aplicar(anchoFinal);
for (var intento = 0; intento < 12 && anchoFinal > 120; intento++) {
var filasReales = new Set(casillas.map(function (c) { return c.el.offsetTop; })).size;
var cabe = mosaico.scrollHeight <= mosaico.clientHeight + 1 && filasReales <= Math.ceil(n / columnas);
if (cabe) break;
anchoFinal = Math.max(120, Math.floor(anchoFinal * 0.97));
aplicar(anchoFinal);
}
}
var token = parametros.get('o') || 'el-mirador';
var ultimaOperacion = '';
var logoActual;
function mostrarAviso(titulo, texto, logo) {
casillas.forEach(function (c) { c.eliminar(); });
casillas = [];
encabezado.hidden = true;
mosaico.hidden = true;
var aviso = document.getElementById('aviso');
aviso.hidden = false;
document.getElementById('aviso-titulo').textContent = titulo;
document.getElementById('aviso-texto').textContent = texto;
var img = document.getElementById('aviso-logo');
if (logo) { img.src = logo; img.hidden = false; } else { img.hidden = true; img.removeAttribute('src'); }
aplicarMarca(logo || logoPanel || null);
document.title = titulo;
}
function ponerEncabezado(titulo, logo) {
document.getElementById('aviso').hidden = true;
mosaico.hidden = false;
encabezado.hidden = false;
document.getElementById('titulo').textContent = titulo;
document.title = titulo + ' · En vivo';
var img = document.getElementById('logo');
if (logo !== logoActual) {
logoActual = logo;
document.getElementById('logo-marco').hidden = !logo;
if (logo) img.src = logo; else img.removeAttribute('src');
aplicarMarca(logo || logoPanel || null);
}
}
var pantallaPedida = new URLSearchParams(location.search).get('pantalla');
function sincronizarCasillas(lista) {
var porId = {};
casillas.forEach(function (c) { porId[c.id] = c; });
var nuevas = [];
lista.forEach(function (d) {
var c = porId[d.id];
if (c) { c.actualizar(d); delete porId[d.id]; } else { c = new Casilla(d); }
nuevas.push(c);
});
Object.keys(porId).forEach(function (id) { porId[id].eliminar(); });
nuevas.forEach(function (c, i) {
if (mosaico.children[i] !== c.el) mosaico.insertBefore(c.el, mosaico.children[i] || null);
});
casillas = nuevas;
acomodar();
if (pantallaPedida) {
var pedida = casillas.filter(function (c) { return c.id === pantallaPedida; })[0];
pantallaPedida = null;
if (pedida && !maximizada) alternarMaximizada(pedida);
}
}
function aplicarOperacion(op) {
var firma = JSON.stringify({
e: op.estado, t: op.titulo, l: op.logo,
c: (op.casillas || []).map(function (c) { return [c.id, c.ubicacion, c.canal, c.piloto]; })
});
if (firma === ultimaOperacion) {
if (op.estado === 'activa') {
var porId = {};
(op.casillas || []).forEach(function (c) { porId[c.id] = c; });
casillas.forEach(function (c) { if (porId[c.id]) c.ponerPausa(porId[c.id].pausa || null); });
}
return;
}
ultimaOperacion = firma;
if (op.estado === 'activa') {
ponerEncabezado(op.titulo, op.logo);
sincronizarCasillas(op.casillas || []);
registrar('Operación «' + op.titulo + '» con ' + (op.casillas || []).length + ' pantalla(s)');
} else if (op.estado === 'finalizada') {
mostrarAviso(op.titulo, 'Transmisión finalizada', op.logo);
} else {
mostrarAviso('Este link ya no está disponible', 'Solicita el link actualizado a quien te lo compartió.', null);
}
}
function consultarJson(url, plazoMs) {
var control = typeof AbortController !== 'undefined' ? new AbortController() : null;
var limite = setTimeout(function () { if (control) control.abort(); }, plazoMs);
return fetch(url, { cache: 'no-store', signal: control ? control.signal : undefined })
.then(function (r) {
if (!r.ok) throw new Error('HTTP ' + r.status);
return r.json();
})
.then(function (j) { clearTimeout(limite); return j; }, function (e) { clearTimeout(limite); throw e; });
}
function consultarCanal(canal) {
if (!token || !canal) return Promise.resolve(null);
return consultarJson('/api/publico/operacion/' + token, 4000)
.then(function (op) {
var c = op && op.casillas ? op.casillas.filter(function (x) { return x.canal === canal; })[0] : null;
return c ? { recibiendo: !!c.recibiendo } : null;
})
.catch(function () { return null; });
}
function leerOperacion() {
consultarJson('/api/publico/operacion/' + token, CONFIG.plazoConsultaMs)
.then(function (op) {
aplicarOperacion(op);
setTimeout(leerOperacion, op.estado === 'activa' ? CONFIG.operacionMs : CONFIG.operacionInactivaMs);
})
.catch(function () {
if (!ultimaOperacion) mostrarAviso('Conectando…', 'Cargando la transmisión.', null);
setTimeout(leerOperacion, CONFIG.operacionMs);
});
}
function rgbAHsl(r, g, b) {
r /= 255; g /= 255; b /= 255;
var max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, h = 0, s = 0;
if (max !== min) {
var d = max - min;
s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
h *= 60;
}
return { h: h, s: s, l: l };
}
function coloresDelLogo(img) {
try {
var ancho = 72;
var alto = Math.max(1, Math.round(ancho * img.naturalHeight / img.naturalWidth));
var lienzo = document.createElement('canvas');
lienzo.width = ancho; lienzo.height = alto;
var ctx = lienzo.getContext('2d', { willReadFrequently: true });
ctx.drawImage(img, 0, 0, ancho, alto);
var px = ctx.getImageData(0, 0, ancho, alto).data;
var cubos = {};
for (var i = 0; i < px.length; i += 4) {
if (px[i + 3] < 140) continue;
var c = rgbAHsl(px[i], px[i + 1], px[i + 2]);
if (c.s < 0.22 || c.l < 0.1 || c.l > 0.93) continue;
var k = Math.round(c.h / 24) % 15;
var cubo = cubos[k] || (cubos[k] = { n: 0, h: 0, s: 0, l: 0 });
cubo.n++; cubo.h += c.h; cubo.s += c.s; cubo.l += c.l;
}
var lista = Object.keys(cubos).map(function (k) {
var c = cubos[k];
return { n: c.n, h: c.h / c.n, s: c.s / c.n, l: c.l / c.n };
}).filter(function (c) { return c.n > 6; }).sort(function (a, b) { return b.n - a.n; });
if (!lista.length) return null;
var minimo = lista[0].n * 0.12;
var vivo = function (c) { return c.s * (1 - Math.abs(c.l - 0.55)); };
var acento = lista.filter(function (c) { return c.n >= minimo; })
.sort(function (a, b) { return vivo(b) - vivo(a); })[0];
var segundo = lista.filter(function (c) {
var dif = Math.abs(c.h - acento.h);
return Math.min(dif, 360 - dif) > 30;
})[0] || acento;
return [acento, segundo];
} catch (e) {
return null;
}
}
function patronConEspacio(img) {
try {
var lado = 1400, tam = 680;
var pieza = document.createElement('canvas');
pieza.width = pieza.height = tam;
var pc = pieza.getContext('2d');
var escala = Math.min(tam / img.naturalWidth, tam / img.naturalHeight);
var w = img.naturalWidth * escala, h = img.naturalHeight * escala;
pc.drawImage(img, (tam - w) / 2, (tam - h) / 2, w, h);
pc.globalCompositeOperation = 'destination-in';
var fundido = pc.createRadialGradient(tam / 2, tam / 2, tam * 0.3, tam / 2, tam / 2, tam * 0.5);
fundido.addColorStop(0, 'rgba(0,0,0,1)');
fundido.addColorStop(1, 'rgba(0,0,0,0)');
pc.fillStyle = fundido;
pc.fillRect(0, 0, tam, tam);
var lienzo = document.createElement('canvas');
lienzo.width = lienzo.height = lado;
var ctx = lienzo.getContext('2d');
ctx.drawImage(pieza, 5, 5);
ctx.drawImage(pieza, 715, 715);
return lienzo.toDataURL('image/png');
} catch (e) {
return null;
}
}
var logoPanel = null;
function leerLogoPanel() {
fetch('/api/publico/marca', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
var nuevo = (d && d.logo) || null;
if (nuevo === logoPanel) return;
logoPanel = nuevo;
if (logoActual !== undefined && !logoActual) aplicarMarca(logoPanel);
}).catch(function () {  });
}
leerLogoPanel();
setInterval(leerLogoPanel, 120000);
var marcaActual;
function aplicarMarca(logo) {
if (logo === marcaActual) return;
marcaActual = logo;
var raiz = document.documentElement;
var fondo = document.getElementById('fondo-marca');
['--h1', '--s1', '--h2', '--s2'].forEach(function (v) { raiz.style.removeProperty(v); });
raiz.style.removeProperty('--logo-cliente');
var patronFondo = fondo.querySelector('.fondo-marca__patron');
if (!logo) {
fondo.classList.add('fondo-marca--generico');
patronFondo.style.backgroundImage = 'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22350%22%20height%3D%22350%22%3E%3Cg%20transform%3D%22translate(88%2092)%20rotate(12)%20scale(1.5)%22%20fill%3D%22none%22%20stroke%3D%22%23f97316%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%3E%3Ccircle%20cx%3D%22-14%22%20cy%3D%22-14%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%22-14%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%22-14%22%20cy%3D%2214%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2214%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M-8-8L8%208M8-8L-8%208%22%2F%3E%3Crect%20x%3D%22-6%22%20y%3D%22-6%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%223%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(262%20262)%20rotate(-8)%20scale(1.5)%22%20fill%3D%22none%22%20stroke%3D%22%23f97316%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%3E%3Ccircle%20cx%3D%22-14%22%20cy%3D%22-14%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%22-14%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%22-14%22%20cy%3D%2214%22%20r%3D%228%22%2F%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2214%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M-8-8L8%208M8-8L-8%208%22%2F%3E%3Crect%20x%3D%22-6%22%20y%3D%22-6%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%223%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E")';
fondo.hidden = false;
return;
}
fondo.classList.remove('fondo-marca--generico');
raiz.style.setProperty('--logo-cliente', 'url("' + logo + '")');
var patron = fondo.querySelector('.fondo-marca__patron');
patron.style.backgroundImage = '';
fondo.hidden = false;
var muestra = new Image();
muestra.onload = function () {
if (logo !== marcaActual) return;
if (muestra.naturalWidth && muestra.naturalHeight) {
raiz.style.setProperty('--logo-proporcion', (muestra.naturalWidth / muestra.naturalHeight).toFixed(3));
}
var mosaicoLogo = patronConEspacio(muestra);
if (mosaicoLogo) patron.style.backgroundImage = 'url("' + mosaicoLogo + '")';
var colores = coloresDelLogo(muestra);
if (!colores) return;
var sat = function (s) { return Math.round(Math.min(0.92, Math.max(0.55, s)) * 100) + '%'; };
raiz.style.setProperty('--h1', Math.round(colores[0].h));
raiz.style.setProperty('--s1', sat(colores[0].s));
raiz.style.setProperty('--h2', Math.round(colores[1].h));
raiz.style.setProperty('--s2', sat(colores[1].s));
};
muestra.src = logo;
}
function pintarFecha() {
var texto = new Date().toLocaleDateString('es-CO', {
weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota'
}).replace(/,/g, '');
texto = texto.charAt(0).toUpperCase() + texto.slice(1);
var el = document.getElementById('subtitulo');
if (el && el.textContent !== texto) el.textContent = texto;
}
pintarFecha();
setInterval(pintarFecha, 60000);
var conteoPrevio = '';
function pintarConteo() {
var conPiloto = casillas.filter(function (c) { return c.canal; });
var vivos = conPiloto.filter(function (c) { return c.estado === 'vivo' && !c.pausa; }).length;
var firma = vivos + '/' + conPiloto.length;
if (firma === conteoPrevio) return;
conteoPrevio = firma;
document.getElementById('conteo-vivo').textContent = vivos;
document.getElementById('conteo-total').textContent = conPiloto.length;
document.getElementById('estado-drones').classList.toggle('hay-vivo', vivos > 0);
}
var bloqueoPantalla = null;
function mantenerPantallaEncendida() {
if (!('wakeLock' in navigator) || document.visibilityState !== 'visible' || bloqueoPantalla) return;
navigator.wakeLock.request('screen').then(function (b) {
bloqueoPantalla = b;
b.addEventListener('release', function () { bloqueoPantalla = null; });
}).catch(function () {  });
}
function medirTrafico() {
if (!('PerformanceObserver' in window)) return;
try {
new PerformanceObserver(function (lista) {
lista.getEntries().forEach(function (e) {
var m = /\/v\/[a-z0-9-]+\/([a-z0-9]+)\//.exec(e.name);
if (!m) return;
casillas.forEach(function (c) {
if (c.id === m[1]) c.stats.bytes.push([ahora(), e.transferSize || e.encodedBodySize || 0]);
});
});
performance.clearResourceTimings();
casillas.forEach(function (c) {
var t = ahora();
while (c.stats.bytes.length && t - c.stats.bytes[0][0] > 6000) c.stats.bytes.shift();
});
}).observe({ type: 'resource', buffered: false });
} catch (e) {  }
}
function iniciar() {
window.addEventListener('resize', acomodar);
if (window.ResizeObserver) {
var pendienteAcomodo = 0;
new ResizeObserver(function () {
clearTimeout(pendienteAcomodo);
pendienteAcomodo = setTimeout(acomodar, 30);
}).observe(mosaico);
}
var PASO = 500;
setInterval(function () {
var t = ahora();
casillas.forEach(function (c) {
if (maximizada && c !== maximizada) c.pausarVigilancia(t);
else c.revisar(t, PASO);
});
pintarConteo();
}, PASO);
if (DEBUG) {
medirTrafico();
setInterval(function () { casillas.forEach(function (c) { c.pintarDebug(); }); }, 1000);
}
document.addEventListener('visibilitychange', function () {
if (document.visibilityState === 'visible') {
casillas.forEach(function (c) { c.alVolverVisible(); });
mantenerPantallaEncendida();
}
});
mantenerPantallaEncendida();
document.addEventListener('click', mantenerPantallaEncendida);
window.transmision = {
version: '2.0.0',
resumen: function () { return casillas.map(function (c) { return c.resumen(); }); },
registro: function () { return bitacora.slice(); }
};
if (!token) {
mostrarAviso('Transmisión en vivo', 'Abre el link de la operación que te compartieron.', null);
return;
}
leerOperacion();
activarRenombrar();
registrar('Página lista. Reproductor: ' + (USA_HLSJS ? 'hls.js ' + window.Hls.version : 'nativo'));
}
function activarRenombrar() {
fetch('/api/sesion', { cache: 'no-store', credentials: 'same-origin' })
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (s) {
if (!s || !s.usuario) return;
document.body.classList.add('puede-renombrar');
document.addEventListener('dblclick', function (e) {
var h = e.target.closest('.casilla__nombre');
if (!h || h.isContentEditable) return;
var c = casillas.filter(function (x) { return x.el.contains(h); })[0];
if (c) editarNombre(c, h);
});
}).catch(function () {});
}
function editarNombre(c, h) {
var anterior = c.ubicacion;
h.contentEditable = 'true';
h.classList.add('editando');
h.focus();
var rango = document.createRange(); rango.selectNodeContents(h);
var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rango);
var terminado = false;
function cerrar(guardar) {
if (terminado) return;
terminado = true;
h.contentEditable = 'false';
h.classList.remove('editando');
h.removeEventListener('keydown', teclas);
var nuevo = h.textContent.replace(/\s+/g, ' ').trim().slice(0, 60);
if (!guardar || !nuevo || nuevo === anterior) { h.textContent = anterior; return; }
h.textContent = nuevo;
fetch('/api/operaciones/por-link/' + token + '/casillas/' + c.id + '/nombre', {
method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: nuevo })
}).then(function (r) {
if (!r.ok) throw new Error();
c.actualizar({ ubicacion: nuevo, piloto: c.piloto, canal: c.canal, pausa: c.pausa });
h.classList.add('guardado'); setTimeout(function () { h.classList.remove('guardado'); }, 1200);
}).catch(function () { h.textContent = anterior; h.classList.add('error-nombre'); setTimeout(function () { h.classList.remove('error-nombre'); }, 1500); });
}
function teclas(e) {
if (e.key === 'Enter') { e.preventDefault(); cerrar(true); }
if (e.key === 'Escape') { e.preventDefault(); cerrar(false); }
}
h.addEventListener('keydown', teclas);
h.addEventListener('blur', function () { cerrar(true); }, { once: true });
}
iniciar();
})();
