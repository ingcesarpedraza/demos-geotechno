(function () {
'use strict';
var $app = document.getElementById('app');
var $modales = document.getElementById('modales');
var $avisos = document.getElementById('avisos');
var estado = {
usuario: null,
ajustes: null,
tablero: null,
alActualizar: null,
sondeo: null,
sucio: false,
hashAnterior: location.hash,
ignorarHash: false,
logoPanel: null
};
function logoEmpresa() {
return estado.logoPanel ? '<img src="' + esc(estado.logoPanel) + '" alt="Logo de la empresa">' : '';
}
function iconoMarca(clase) {
if (estado.logoPanel) return '<div class="' + clase + ' con-logo"><img src="' + esc(estado.logoPanel) + '" alt=""></div>';
return '<div class="' + clase + '">' + ic('senal') + '</div>';
}
var MAPA_ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return MAPA_ESC[c]; }); }
var ICONOS = {
abajo: '<polyline points="6 9 12 15 18 9"/>',
senal: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49"/><path d="M7.76 16.24a6 6 0 0 1 0-8.49"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14"/>',
tablero: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
pilotos: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
operaciones: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><circle cx="12" cy="10.5" r="2.2"/>',
ajustes: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
copiar: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h.01M17.5 17.5H21V21h-3.5z"/>',
refrescar: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
reloj: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
editar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
eliminar: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
asa: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
abrir: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
subir: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
mas: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
detener: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
dron: '<circle cx="5.5" cy="5.5" r="3"/><circle cx="18.5" cy="5.5" r="3"/><circle cx="5.5" cy="18.5" r="3"/><circle cx="18.5" cy="18.5" r="3"/><path d="M8 8l2.5 2.5M16 8l-2.5 2.5M8 16l2.5-2.5M16 16l-2.5-2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1.2"/>',
persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
ubicacion: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
rec: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/>',
reanudar: '<polygon points="7 4 20 12 7 20 7 4"/>',
menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
cerrar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
usuario: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
llave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
actividad: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
imagen: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
ok: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
nube: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
descargar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'
};
function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONOS[n] || '') + '</svg>'; }
function api(metodo, ruta, cuerpo, opciones) {
opciones = opciones || {};
var control = new AbortController();
var limite = setTimeout(function () { control.abort(); }, opciones.plazo || 20000);
var init = { method: metodo, headers: {}, credentials: 'same-origin', signal: control.signal };
if (cuerpo instanceof Blob) {
init.body = cuerpo;
init.headers['Content-Type'] = cuerpo.type || 'application/octet-stream';
} else if (cuerpo !== undefined) {
init.body = JSON.stringify(cuerpo);
init.headers['Content-Type'] = 'application/json';
}
return fetch('/api' + ruta, init)
.catch(function (e) {
clearTimeout(limite);
throw new Error(e && e.name === 'AbortError' ? 'El servidor tardó demasiado en responder' : 'No hay conexión con el servidor');
})
.then(function (r) {
return r.json().catch(function () { return null; }).then(function (datos) {
clearTimeout(limite);
if (r.status === 401 && !opciones.sinRedireccion) {
estado.usuario = null;
mostrarLogin('Tu sesión terminó. Vuelve a entrar.');
throw new Error('Sesión terminada');
}
if (!r.ok) throw new Error((datos && datos.error) || ('Error ' + r.status));
return datos;
});
});
}
function fechaHora(iso) {
if (!iso) return '';
return new Date(iso).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
}
function horaCorta(iso) {
return iso ? new Date(iso).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false }) : '';
}
function hace(iso) {
if (!iso) return '';
var s = (Date.now() - Date.parse(iso)) / 1000;
if (s < 45) return 'hace un momento';
if (s < 3600) return 'hace ' + Math.max(1, Math.round(s / 60)) + ' min';
if (s < 86400) return 'hace ' + Math.round(s / 3600) + ' h';
return fechaHora(iso);
}
function duracionDesde(iso) {
var s = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000));
var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
if (h) return h + ' h ' + m + ' min';
if (m) return m + ' min';
return s + ' s';
}
function bytesTexto(b) {
var u = ['B', 'KB', 'MB', 'GB', 'TB'];
var i = 0;
while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
return (i >= 3 ? b.toFixed(2) : Math.round(b)) + ' ' + u[i];
}
function idAleatorio() {
var a = 'abcdefghjkmnpqrstuvwxyz23456789', s = '';
var v = new Uint8Array(10);
crypto.getRandomValues(v);
for (var i = 0; i < v.length; i++) s += a[v[i] % a.length];
return s;
}
function toast(mensaje, tipo) {
tipo = tipo || 'exito';
var el = document.createElement('div');
el.className = 'toast toast--' + tipo;
el.innerHTML = ic(tipo === 'error' ? 'alerta' : 'ok') + '<span>' + esc(mensaje) + '</span>';
$avisos.appendChild(el);
setTimeout(function () { el.classList.add('saliendo'); setTimeout(function () { el.remove(); }, 250); }, tipo === 'error' ? 5000 : 2800);
}
function copiar(texto, mensaje) {
var hecho = function () { toast(mensaje || 'Copiado al portapapeles'); };
if (navigator.clipboard && window.isSecureContext) {
navigator.clipboard.writeText(texto).then(hecho, function () { copiarAlterno(texto); hecho(); });
} else {
copiarAlterno(texto);
hecho();
}
}
function copiarAlterno(texto) {
var ta = document.createElement('textarea');
ta.value = texto;
ta.setAttribute('readonly', '');
ta.style.position = 'fixed';
ta.style.opacity = '0';
document.body.appendChild(ta);
ta.select();
try { document.execCommand('copy'); } catch (e) {  }
ta.remove();
}
function abrirWhatsapp(texto) {
toast('Aquí se abre WhatsApp con el mensaje y el link listos para enviar');
}
function hostPilotos() { return (estado.ajustes && estado.ajustes.hostRtmp) || location.hostname; }
var EQUIPOS = [
{ id: 'dji-fly', grupo: 'DJI', nombre: 'DJI Fly (Mini, Air, Mavic, Avata)', protocolo: 'rtmp', unCampo: true,
pasos: ['Abre DJI Fly con el dron conectado.',
'En la vista de cámara toca ••• (Ajustes) › Transmisión › Transmisión en vivo › RTMP (el nombre exacto puede variar según la versión).',
'Pega el link y toca Iniciar. DJI Fly lo recuerda: en los próximos vuelos solo tocas Iniciar.'],
aviso: 'El control DJI RC básico (con pantalla) no permite transmitir; los controles con celular (RC-N1, RC-N2, RC-N3) sí. Con RC 2, RC Pro o Smart Controller, las versiones recientes de DJI Fly piden un micrófono conectado.' },
{ id: 'dji-pilot2', grupo: 'DJI', nombre: 'DJI Pilot 2 (Matrice, Mavic 3E/3T)', protocolo: 'rtmp', unCampo: true,
pasos: ['Abre DJI Pilot 2 y entra a la vista de cámara.',
'Toca ••• › Transmisión › Transmisión en vivo y elige RTMP.',
'Pega el link y toca Iniciar.'],
aviso: 'Usa la opción RTMP (no RTSP ni GB28181).' },
{ id: 'autel-max', grupo: 'Autel', nombre: 'Autel EVO Max 4T / 4N (Live RC)', protocolo: 'rtmp',
pasos: ['En el control abre la Caja de herramientas › Live (RC).',
'Escribe un título, pega el link en la dirección de transmisión y toca Iniciar.'],
aviso: 'Según usuarios, transmite la cámara visible y no permite elegir la térmica. Mantén el firmware actualizado.' },
{ id: 'autel-enterprise', grupo: 'Autel', nombre: 'Autel Enterprise App (EVO II / Lite Enterprise)', protocolo: 'rtmp',
pasos: ['En la Autel Enterprise App abre Ajustes › Transmisión en vivo.',
'Elige el protocolo RTMP y pega el link.',
'Recomendado: 1080p a 30 fps. Toca Iniciar.'] },
{ id: 'skydio-x10', grupo: 'Skydio', nombre: 'Skydio X10 / X10D (RTSP externo)', protocolo: 'rtsp',
pasos: ['Conecta el control a internet (Wi-Fi de la Starlink o Ethernet) y ponlo en modo en línea.',
'En el control, en la transmisión RTSP, elige servidor externo y pega el link.',
'Activa la transmisión antes o durante el vuelo.'],
aviso: 'Algunas opciones de RTSP las habilita Skydio a pedido de la empresa (Skydio Cloud › Live Streaming › Live APIs). La calidad varía entre 0,5 y 2,1 Mbps según el enlace con el dron.' },
{ id: 'larix', grupo: 'Cualquier marca', nombre: 'Captura de pantalla Android (Larix Screencaster)', protocolo: 'srt',
pasos: ['Instala Larix Screencaster (gratis) en el celular o control Android con el que vuelas (también sirve en DJI RC Plus, Herelink o Siyi si permiten instalar apps).',
'En Larix: Ajustes › Conexiones › Nueva conexión. Pega el link.',
'Abre la app de vuelo y en Larix toca Iniciar: se transmite la pantalla.'],
aviso: 'Se verá también la interfaz de la app de vuelo: usa la vista más limpia posible. Mantén el equipo cargando.' },
{ id: 'hdmi', grupo: 'Cualquier marca', nombre: 'Codificador HDMI (control con salida HDMI)', protocolo: 'srt',
pasos: ['Conecta la salida HDMI del control al codificador y el codificador a internet (Starlink).',
'En la configuración del codificador elige salida SRT en modo «caller» (llamador) y pega el link.',
'Ajusta 1080p o 720p, H.264, entre 3 y 5 Mbps, e inicia la transmisión.'],
aviso: 'Si el codificador no tiene SRT, elige «Otro equipo · RTMP».' },
{ id: 'otro-rtmp', grupo: 'Otro equipo', nombre: 'Otro equipo · RTMP', protocolo: 'rtmp',
pasos: ['En la opción de transmisión en vivo de tu app o equipo elige RTMP.', 'Pega el link e inicia.'] },
{ id: 'otro-srt', grupo: 'Otro equipo', nombre: 'Otro equipo · SRT', protocolo: 'srt',
pasos: ['Elige salida SRT en modo «caller» (llamador).', 'Pega el link e inicia.'] },
{ id: 'otro-rtsp', grupo: 'Otro equipo', nombre: 'Otro equipo · RTSP (envío a servidor)', protocolo: 'rtsp',
pasos: ['Elige enviar RTSP a un servidor externo (publicar).', 'Pega el link e inicia.'],
aviso: 'Solo sirve si el equipo ENVÍA el vídeo. Si solo ofrece una dirección local (rtsp://192.168…), usa la captura de pantalla o un codificador HDMI.' }
];
var NOMBRE_PROTOCOLO = { rtmp: 'RTMP', rtsp: 'RTSP', srt: 'SRT' };
function equipoDe(p) { return EQUIPOS.filter(function (e) { return e.id === p.equipo; })[0] || EQUIPOS[0]; }
function protocoloDe(p) { return equipoDe(p).protocolo; }
function datosLink(p, conClave) {
var host = hostPilotos();
var ruta = conClave === false ? 'live/c' + p.canal + '-••••••' : p.ruta;
var proto = protocoloDe(p);
if (proto === 'srt') {
return { link: 'srt://' + host + ':8890?streamid=publish:' + ruta, servidor: 'srt://' + host + ':8890', streamId: 'publish:' + ruta };
}
if (proto === 'rtsp') return { link: 'rtsp://' + host + ':8554/' + ruta };
var clave = ruta.replace(/^live\//, '');
return { link: 'rtmp://' + host + '/' + ruta, servidor: 'rtmp://' + host + '/live', clave: clave };
}
function linkPiloto(p) { return datosLink(p).link; }
function linkPilotoOculto(p) { return datosLink(p, false).link; }
function linkPublico(op) { return new URL(op.enlace, location.href).href; }
function linkControl(p) { return new URL(p.control, location.href).href; }
function textoWhatsappControl(p) {
return 'Link de cortinillas de ' + p.nombre + ' (canal ' + p.canal + ').\n' +
'Para el observador: ábrelo en el celular. Cuando el dron baje, toca el motivo ' +
'(cambio de batería, clima…), confirma, y el público verá la cortinilla. Al volver a transmitir se quita sola.\n\n' + linkControl(p);
}
function textoWhatsappPiloto(p) {
var e = equipoDe(p), d = datosLink(p);
return 'Hola ' + p.nombre + ', este es tu link de transmisión (canal ' + p.canal + ', ' + e.nombre + ', ' + NOMBRE_PROTOCOLO[e.protocolo] + '):\n\n' + d.link + '\n\n' +
'Pasos:\n' + e.pasos.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') +
(e.aviso ? '\n\nImportante: ' + e.aviso : '');
}
function textoWhatsappOperacion(op) {
return op.titulo + ' · Transmisión en vivo:\n' + linkPublico(op);
}
function abrirModal(cfg) {
var fondo = document.createElement('div');
fondo.className = 'modal-fondo';
fondo.innerHTML =
'<div class="modal' + (cfg.ancho ? ' modal--ancho' : '') + '" role="dialog" aria-modal="true">' +
'<div class="modal__cabeza"><h2>' + esc(cfg.titulo) + '</h2>' +
'<button class="boton boton--fantasma boton--icono" data-cerrar title="Cerrar">' + ic('cerrar') + '</button></div>' +
'<div class="modal__cuerpo">' + (cfg.cuerpo || '') + '</div>' +
'<div class="modal__pie"></div>' +
'</div>';
var pie = fondo.querySelector('.modal__pie');
var cerrado = false;
function cerrar() {
if (cerrado) return;
cerrado = true;
document.removeEventListener('keydown', alTeclado);
fondo.remove();
if (cfg.alCerrar) cfg.alCerrar();
}
function alTeclado(e) { if (e.key === 'Escape') cerrar(); }
(cfg.botones || [{ texto: 'Cerrar' }]).forEach(function (b) {
var boton = document.createElement('button');
boton.className = 'boton ' + (b.clase || '');
boton.innerHTML = (b.icono ? ic(b.icono) : '') + esc(b.texto);
boton.addEventListener('click', function () {
if (!b.accion) { cerrar(); return; }
boton.disabled = true;
Promise.resolve(b.accion(fondo)).then(function (r) {
boton.disabled = false;
if (r !== false) cerrar();
}, function (e) {
boton.disabled = false;
var error = fondo.querySelector('.error-form');
if (error) error.textContent = e.message; else toast(e.message, 'error');
});
});
pie.appendChild(boton);
});
fondo.addEventListener('mousedown', function (e) { if (e.target === fondo) cerrar(); });
fondo.querySelector('[data-cerrar]').addEventListener('click', cerrar);
document.addEventListener('keydown', alTeclado);
$modales.appendChild(fondo);
var primero = fondo.querySelector('input, select');
if (primero) setTimeout(function () { primero.focus(); }, 30);
if (cfg.alAbrir) cfg.alAbrir(fondo);
return { cerrar: cerrar, el: fondo };
}
function confirmar(cfg) {
return new Promise(function (resolver) {
var respondido = false;
abrirModal({
titulo: cfg.titulo,
cuerpo: '<p>' + cfg.mensaje + '</p>',
botones: [
{ texto: 'Cancelar' },
{ texto: cfg.boton || 'Confirmar', clase: cfg.peligro ? 'boton--peligro-lleno' : 'boton--primario', accion: function () { respondido = true; resolver(true); } }
],
alCerrar: function () { if (!respondido) resolver(false); }
});
});
}
function modalQr(url, titulo) {
var qr = window.qrcode(0, 'M');
qr.addData(url);
qr.make();
var src = qr.createDataURL(8, 3);
abrirModal({
titulo: 'Código QR',
cuerpo: '<div class="qr"><img src="' + src + '" alt="Código QR del link"></div>' +
'<p style="text-align:center"><strong>' + esc(titulo) + '</strong></p>' +
'<span class="codigo-link" style="white-space:normal;word-break:break-all">' + esc(url) + '</span>',
botones: [
{ texto: 'Descargar', icono: 'descargar', accion: function () {
var a = document.createElement('a');
a.href = src;
a.download = 'qr-' + (titulo || 'operacion').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-') + '.gif';
document.body.appendChild(a);
a.click();
a.remove();
return false;
} },
{ texto: 'Cerrar', clase: 'boton--primario' }
]
});
}
function marcaLogin(subtitulo) {
return '<div class="login__marca">' + iconoMarca('login__icono') +
'<div><h1>Transmisión en vivo</h1><p>' + esc(subtitulo) + '</p></div></div>';
}
function mostrarLogin(mensaje) {
detenerSondeo();
$modales.innerHTML = '';
$app.className = '';
$app.innerHTML =
'<div class="login"><div class="login__tarjeta">' + marcaLogin('Panel de administración') +
'<form id="form-login" autocomplete="on">' +
'<div class="campo"><label for="l-usuario">Usuario</label><input class="entrada" id="l-usuario" name="username" autocomplete="username" required></div>' +
'<div class="campo"><label for="l-clave">Contraseña</label><input class="entrada" id="l-clave" name="password" type="password" autocomplete="current-password" required></div>' +
'<div class="error-form" id="l-error">' + esc(mensaje || '') + '</div>' +
'<button class="boton boton--primario" type="submit">Entrar</button>' +
'</form></div></div>';
var form = document.getElementById('form-login');
document.getElementById('l-usuario').focus();
form.addEventListener('submit', function (e) {
e.preventDefault();
var boton = form.querySelector('button');
boton.disabled = true;
boton.innerHTML = '<span class="giro"></span> Entrando…';
api('POST', '/login', {
usuario: document.getElementById('l-usuario').value,
contrasena: document.getElementById('l-clave').value
}, { sinRedireccion: true }).then(function (r) {
estado.usuario = r.usuario;
return entrar();
}).catch(function (err) {
document.getElementById('l-error').textContent = err.message;
boton.disabled = false;
boton.textContent = 'Entrar';
});
});
}
function mostrarConfiguracionInicial() {
$app.className = '';
$app.innerHTML =
'<div class="login"><div class="login__tarjeta">' + marcaLogin('Configuración inicial') +
'<form id="form-inicial">' +
'<p class="login__nota">Crea el primer usuario del panel. El <strong>código de instalación</strong> aparece en la terminal del servidor (<code>docker compose logs panel</code>).</p>' +
'<div class="campo"><label for="i-codigo">Código de instalación</label><input class="entrada" id="i-codigo" placeholder="XXXX-XXXX" autocomplete="off" required></div>' +
'<div class="campo"><label for="i-usuario">Usuario</label><input class="entrada" id="i-usuario" autocomplete="username" required></div>' +
'<div class="campo"><label for="i-clave">Contraseña</label><input class="entrada" id="i-clave" type="password" autocomplete="new-password" required><span class="ayuda">Mínimo 8 caracteres.</span></div>' +
'<div class="campo"><label for="i-clave2">Confirmar contraseña</label><input class="entrada" id="i-clave2" type="password" autocomplete="new-password" required></div>' +
'<div class="error-form" id="i-error"></div>' +
'<button class="boton boton--primario" type="submit">Crear usuario y entrar</button>' +
'</form></div></div>';
var form = document.getElementById('form-inicial');
document.getElementById('i-codigo').focus();
form.addEventListener('submit', function (e) {
e.preventDefault();
var error = document.getElementById('i-error');
var clave = document.getElementById('i-clave').value;
if (clave !== document.getElementById('i-clave2').value) { error.textContent = 'Las contraseñas no coinciden'; return; }
var usuario = document.getElementById('i-usuario').value.trim();
api('POST', '/configuracion-inicial', {
codigo: document.getElementById('i-codigo').value,
usuario: usuario,
contrasena: clave
}, { sinRedireccion: true }).then(function () {
estado.usuario = usuario;
toast('Usuario creado. ¡Bienvenido!');
return entrar();
}).catch(function (err) { error.textContent = err.message; });
});
}
function entrar() {
return api('GET', '/ajustes').then(function (a) {
estado.ajustes = a;
if (!/^#\/(tablero|pilotos|operaciones|grabaciones|en-vivo|ajustes)/.test(location.hash)) {
estado.ignorarHash = true;
location.hash = '#/tablero';
}
pintarMarco();
iniciarSondeo();
renderizar();
});
}
function salir() {
api('POST', '/logout', {}, { sinRedireccion: true }).catch(function () {}).then(function () {
estado.usuario = null;
estado.sucio = false;
mostrarLogin();
});
}
function pintarMarco() {
$app.className = 'app';
$app.innerHTML =
'<aside class="lateral">' +
'<div class="logo-empresa" id="logo-empresa">' + logoEmpresa() + '</div>' +
'<div class="marca"><div class="marca__icono">' + ic('senal') + '</div>' +
'<div class="marca__texto"><strong>Transmisión en vivo</strong><span>Panel de administración</span></div></div>' +
'<nav class="navegacion">' +
'<a href="#/tablero" data-sec="tablero">' + ic('tablero') + 'Centro de control<span class="contador vivo" id="nav-vivo" hidden></span></a>' +
'<a href="#/pilotos" data-sec="pilotos">' + ic('pilotos') + 'Pilotos<span class="contador" id="nav-pilotos"></span></a>' +
'<a href="#/operaciones" data-sec="operaciones">' + ic('operaciones') + 'Operaciones<span class="contador" id="nav-ops"></span></a>' +
'<a href="#/grabaciones" data-sec="grabaciones">' + ic('rec') + 'Grabaciones<span class="contador rec" id="nav-rec" hidden></span></a>' +
'<a href="#/en-vivo" data-sec="en-vivo">' + ic('senal') + 'En vivo<span class="punto-vivo" id="nav-punto-vivo" hidden title="Hay pilotos transmitiendo"></span></a>' +
'<a href="#/ajustes" data-sec="ajustes">' + ic('ajustes') + 'Ajustes</a>' +
'</nav>' +
'<div class="lateral__pie"><div class="avatar">' + esc((estado.usuario || '?').charAt(0)) + '</div>' +
'<div class="lateral__usuario"><strong>' + esc(estado.usuario) + '</strong><span>Administrador</span></div>' +
'<button class="boton boton--fantasma boton--icono" id="b-salir" title="Cerrar sesión">' + ic('salir') + '</button></div>' +
'</aside>' +
'<div class="principal">' +
'<header class="barra">' +
'<button class="boton boton--fantasma boton--icono boton-menu" id="b-menu" title="Menú">' + ic('menu') + '</button>' +
'<div><h1 id="titulo-vista"></h1></div>' +
'<div class="barra__acciones" id="acciones-vista"></div>' +
'</header>' +
'<section class="vista" id="vista"></section>' +
'</div>';
document.getElementById('b-salir').addEventListener('click', salir);
document.getElementById('b-menu').addEventListener('click', function () { $app.classList.toggle('menu-abierto'); });
$app.querySelector('.navegacion').addEventListener('click', function () { $app.classList.remove('menu-abierto'); });
$app.addEventListener('click', function (e) {
if ($app.classList.contains('menu-abierto') && !e.target.closest('.lateral') && !e.target.closest('#b-menu')) {
$app.classList.remove('menu-abierto');
}
});
}
function ponerTitulo(titulo, acciones) {
document.getElementById('titulo-vista').textContent = titulo;
document.getElementById('acciones-vista').innerHTML = acciones || '';
document.title = titulo + ' · Panel';
}
function marcarNavegacion(seccion) {
$app.querySelectorAll('.navegacion a').forEach(function (a) {
a.classList.toggle('activo', a.dataset.sec === seccion);
});
}
function vista() { return document.getElementById('vista'); }
function iniciarSondeo() {
detenerSondeo();
var ciclo = estado.cicloSondeo = {};
var leer = function () {
if (estado.cicloSondeo !== ciclo) return;
api('GET', '/tablero', undefined, { plazo: 8000 }).then(function (d) {
estado.tablero = d;
actualizarContadores(d);
if (estado.alActualizar) estado.alActualizar(d);
}).catch(function () {  }).then(function () {
if (estado.cicloSondeo === ciclo) estado.sondeo = setTimeout(leer, 1500);
});
};
leer();
}
function detenerSondeo() { clearTimeout(estado.sondeo); estado.sondeo = null; estado.cicloSondeo = null; }
function actualizarContadores(d) {
var vivos = d.pilotos.filter(function (p) { return p.estado.enVivo; }).length;
var nv = document.getElementById('nav-vivo');
if (!nv) return;
nv.hidden = !vivos;
nv.textContent = vivos + ' en vivo';
var pv = document.getElementById('nav-punto-vivo');
if (pv) { pv.hidden = !vivos; pv.title = vivos + ' transmitiendo en vivo'; }
document.getElementById('nav-pilotos').textContent = d.pilotos.length;
document.getElementById('nav-ops').textContent = d.operaciones.length || '';
var grabando = d.pilotos.filter(function (p) { return p.grabando; }).length;
var nr = document.getElementById('nav-rec');
if (nr) { nr.hidden = !grabando; nr.textContent = '● ' + grabando; nr.title = grabando + ' grabando ahora'; }
}
function pilotoPorId(id) {
var lista = (estado.tablero && estado.tablero.pilotos) || [];
for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
return null;
}
window.addEventListener('hashchange', function () {
if (estado.ignorarHash) { estado.ignorarHash = false; estado.hashAnterior = location.hash; return; }
if (estado.sucio && !window.confirm('Hay cambios sin guardar en la operación. ¿Salir sin guardar?')) {
estado.ignorarHash = true;
location.hash = estado.hashAnterior;
return;
}
estado.sucio = false;
estado.hashAnterior = location.hash;
renderizar();
});
window.addEventListener('beforeunload', function (e) {
if (estado.sucio) { e.preventDefault(); e.returnValue = ''; }
});
function renderizar() {
if (!estado.usuario) return;
estado.alActualizar = null;
$modales.innerHTML = '';
var anterior = vista();
var nuevo = anterior.cloneNode(false);
anterior.parentNode.replaceChild(nuevo, anterior);
var partes = location.hash.replace(/^#\/?/, '').split('/');
var seccion = partes[0] || 'tablero';
marcarNavegacion(seccion);
window.scrollTo(0, 0);
if (seccion === 'tablero') return vistaTablero();
if (seccion === 'pilotos') return vistaPilotos();
if (seccion === 'operaciones' && partes[1] === 'nueva') return vistaEditor(null);
if (seccion === 'operaciones' && partes[1]) return vistaEditor(partes[1]);
if (seccion === 'operaciones') return vistaOperaciones();
if (seccion === 'en-vivo') return vistaEnVivo(partes[1] || null, partes[2] || null);
if (seccion === 'grabaciones') return vistaGrabaciones(partes[1] || null);
if (seccion === 'ajustes') return vistaAjustes();
location.hash = '#/tablero';
}
function vistaTablero() {
ponerTitulo('Centro de control',
'<button class="boton boton--primario" id="b-nuevo-piloto">' + ic('mas') + 'Nuevo piloto</button>' +
'<a class="boton boton--primario" href="#/operaciones/nueva">' + ic('mas') + 'Nueva operación</a>');
document.getElementById('b-nuevo-piloto').addEventListener('click', function () { modalPiloto(null); });
vista().innerHTML =
'<div id="t-aviso-consumo"></div>' +
'<div class="kpis" id="t-kpis"></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2 id="t-pilotos-titulo">Pilotos</h2><span class="sub" id="t-sub-pilotos"></span>' +
'<div class="acciones"><a class="boton boton--chico" href="#/pilotos">Administrar</a></div></div><div id="t-pilotos"></div></div>' +
'<div id="t-en-vivo"></div>' +
'<div class="editor">' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Operaciones activas</h2>' +
'<div class="acciones"><a class="boton boton--chico" href="#/operaciones">Ver todas</a></div></div><div id="t-ops" class="tarjeta__cuerpo--lista"></div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Actividad reciente</h2><span class="sub">Conexiones y cambios</span></div><div id="t-actividad"></div></div>' +
'</div>';
vista().addEventListener('click', function (e) {
var tarjeta = e.target.closest('[data-piloto]');
if (tarjeta) return modalHistorial(tarjeta.dataset.piloto);
var b = e.target.closest('[data-accion]');
if (!b) return;
if (b.dataset.accion === 'copiar-op') copiar(b.dataset.url, 'Link de la operación copiado');
});
var vivo = recuadroEnVivo(document.getElementById('t-en-vivo'), false);
estado.alActualizar = function (d) { vivo.actualizar(d); pintarTablero(d); };
document.getElementById('t-en-vivo').addEventListener('change', function (e) {
if (e.target.matches('[data-selector]') && estado.tablero) setTimeout(function () { pintarTablero(estado.tablero); }, 0);
});
if (estado.tablero) estado.alActualizar(estado.tablero);
}
function pintarTablero(d) {
var kpis = document.getElementById('t-kpis');
if (!kpis) return;
var vivos = d.pilotos.filter(function (p) { return p.estado.enVivo; }).length;
var t = d.trafico;
var $aviso = document.getElementById('t-aviso-consumo');
if ($aviso) {
$aviso.innerHTML = t.porcentaje >= 70
? '<div class="banner ' + (t.porcentaje >= 85 ? 'banner--error' : 'banner--aviso') + '">' + ic('alerta') + '<span><strong>Consumo de internet del servidor: ' + Math.floor(t.porcentaje) + ' % de los 10 TB del mes.</strong> ' +
(t.porcentaje >= 85 ? 'Limita espectadores y descargas hasta fin de mes.' : 'Vigila los espectadores y las descargas grandes.') + '</span></div>'
: '';
}
var nivel = t.porcentaje >= 85 ? 'critico' : t.porcentaje >= 70 ? 'alto' : '';
kpis.innerHTML =
'<div class="tarjeta kpi"><div class="kpi__titulo">' + ic('senal') + 'Transmitiendo ahora</div>' +
'<div class="kpi__valor">' + vivos + ' <small>de ' + d.pilotos.length + ' pilotos</small></div>' +
'<div class="kpi__nota">' + (vivos ? 'Drones en el aire' : 'Ningún dron transmitiendo') + '</div></div>' +
'<div class="tarjeta kpi"><div class="kpi__titulo">' + ic('operaciones') + 'Operaciones activas</div>' +
'<div class="kpi__valor">' + d.operaciones.length + '</div>' +
'<div class="kpi__nota">Links públicos disponibles</div></div>' +
'<div class="tarjeta kpi"><div class="kpi__titulo">' + ic('nube') + 'Tráfico del mes</div>' +
'<div class="kpi__valor">' + bytesTexto(t.bytes) + ' <small>de 10 TB</small></div>' +
'<div class="barra-uso ' + nivel + '"><span style="width:' + Math.min(100, Math.max(0.5, t.porcentaje)) + '%"></span></div></div>' +
'<div class="tarjeta kpi"><div class="kpi__titulo">' + ic('servidor') + 'Servidor de vídeo</div>' +
'<div class="kpi__valor" style="font-size:18px;margin-top:6px">' +
(d.servidorVideo ? '<span class="estado estado--ok">Funcionando</span>' : '<span class="estado estado--desconocido">Sin respuesta</span>') +
'</div><div class="kpi__nota">' + (d.canalesAlDia === false ? '⚠ Actualizando la tabla de canales…' : 'Recibe y distribuye el vídeo') + '</div></div>';
var contPilotos = document.getElementById('t-pilotos');
var opElegida = d.operaciones.filter(function (o) { return o.id === operacionEnVivo; })[0] || d.operaciones[0];
var filas = [];
if (opElegida) {
opElegida.casillas.forEach(function (c) {
var p = c.pilotoId && pilotoPorId(c.pilotoId);
if (p) filas.push({ p: p, ubicacion: c.ubicacion });
});
} else {
filas = d.pilotos.map(function (p) { return { p: p, ubicacion: null }; });
}
var vivosOp = filas.filter(function (x) { return x.p.estado.enVivo; }).length;
document.querySelector('#t-pilotos-titulo').textContent = opElegida ? 'Pilotos de ' + opElegida.titulo : 'Pilotos';
document.getElementById('t-sub-pilotos').textContent = vivosOp + ' en vivo · ' + (filas.length - vivosOp) + ' sin señal';
if (!d.pilotos.length) {
contPilotos.innerHTML = '<div class="vacio">' + ic('pilotos') + '<p>Aún no hay pilotos.</p><a class="boton boton--primario" href="#/pilotos">' + ic('mas') + 'Agregar piloto</a></div>';
} else if (!filas.length) {
contPilotos.innerHTML = '<div class="vacio">' + ic('pilotos') + '<p>Esta operación no tiene pilotos asignados a sus pantallas.</p><a class="boton" href="#/operaciones/' + esc(opElegida.id) + '">' + ic('editar') + 'Asignar pilotos</a></div>';
} else {
contPilotos.innerHTML = '<div class="rejilla-pilotos">' + filas.map(function (x) { return tarjetaPiloto(x.p, x.ubicacion); }).join('') + '</div>';
}
var ops = document.getElementById('t-ops');
if (!d.operaciones.length) {
ops.innerHTML = '<div class="vacio">' + ic('operaciones') + '<p>No hay operaciones activas.</p><a class="boton boton--primario" href="#/operaciones/nueva">' + ic('mas') + 'Nueva operación</a></div>';
} else {
ops.innerHTML = d.operaciones.map(function (op) {
var enVivo = op.casillas.filter(function (c) { var p = pilotoPorId(c.pilotoId); return p && p.estado.enVivo; }).length;
return '<div class="fila-operacion"><div class="info"><strong>' + esc(op.titulo) + '</strong>' +
'<span>' + op.casillas.length + ' pantalla(s) · ' + (enVivo ? '<span class="estado estado--vivo">' + enVivo + ' en vivo</span>' : 'sin señal') + '</span></div>' +
'<button class="boton boton--chico boton--icono" data-accion="copiar-op" data-url="' + esc(linkPublico(op)) + '" title="Copiar link">' + ic('copiar') + '</button>' +
'<a class="boton boton--chico boton--icono" href="' + esc(op.enlace) + '" target="_blank" rel="noopener" title="Abrir">' + ic('abrir') + '</a>' +
'<a class="boton boton--chico" href="#/operaciones/' + esc(op.id) + '">Editar</a></div>';
}).join('');
}
var act = document.getElementById('t-actividad');
act.innerHTML = d.actividad.length
? '<ul class="lista-actividad">' + d.actividad.slice(0, 25).map(itemActividad).join('') + '</ul>'
: '<div class="vacio">' + ic('actividad') + '<p>Sin actividad todavía.</p></div>';
}
function tarjetaPiloto(p, ubicacion) {
var e = p.estado;
var detalle;
var lugar = ubicacion ? '<div class="lugar-piloto">' + ic('ubicacion') + esc(ubicacion) + '</div>' : '';
if (p.pausa) {
return '<div class="tarjeta-piloto en-pausa" data-piloto="' + esc(p.id) + '" title="Ver historial">' +
'<div class="tarjeta-piloto__arriba"><span class="insignia insignia--canal">Canal ' + p.canal + '</span><span class="estado estado--pausa">En pausa</span></div>' +
'<h3 class="nombre-piloto">' + ic('persona') + '<span>' + esc(p.nombre) + '</span></h3>' + lugar +
'<div class="observador">' + textoObservador(p) + '</div>' +
'<div class="detalle">Cortinilla: ' + esc(p.pausa.texto) + ' · ' + esc(hace(p.pausa.desde)) + '</div></div>';
}
if (e.desconocido) detalle = 'Estado desconocido: el servidor de vídeo no responde';
else if (e.enVivo) detalle = 'En el aire ' + (e.desde ? duracionDesde(e.desde) : '') + (e.resolucion ? ' · ' + e.resolucion : '') + (e.mbps ? ' · ' + e.mbps.toFixed(1) + ' Mbps' : '');
else detalle = e.ultimaVez ? 'Última transmisión ' + hace(e.ultimaVez) : 'Aún no ha transmitido';
return '<div class="tarjeta-piloto' + (e.enVivo ? ' en-vivo' : '') + '" data-piloto="' + esc(p.id) + '" title="Ver historial">' +
'<div class="tarjeta-piloto__arriba"><span class="insignia insignia--canal">Canal ' + p.canal + '</span>' + (p.grabando ? '<span class="rec-mini" title="Se está grabando">REC</span>' : '') + estadoHtml(e) + '</div>' +
'<h3 class="nombre-piloto">' + ic('persona') + '<span>' + esc(p.nombre) + '</span></h3>' + lugar +
'<div class="observador">' + textoObservador(p) + '</div>' +
'<div class="detalle">' + esc(detalle) + '</div></div>';
}
function estadoHtml(e) {
if (e.desconocido) return '<span class="estado estado--desconocido">Desconocido</span>';
return e.enVivo ? '<span class="estado estado--vivo">En vivo</span>' : '<span class="estado estado--apagado">Sin señal</span>';
}
var ICONO_TIPO = { inicio: 'senal', fin: 'detener', rechazo: 'alerta', link: 'llave', sistema: 'actividad' };
function itemActividad(a) {
return '<li><span class="punto-tipo tipo-' + esc(a.tipo) + '">' + ic(ICONO_TIPO[a.tipo] || 'actividad') + '</span>' +
'<div class="texto">' + esc(a.mensaje) + '</div><span class="cuando" title="' + esc(fechaHora(a.t)) + '">' + esc(hace(a.t)) + '</span></li>';
}
function vistaPilotos() {
ponerTitulo('Pilotos', '<button class="boton boton--primario" id="b-nuevo-piloto">' + ic('mas') + 'Nuevo piloto</button>');
vista().innerHTML = '<div id="p-banner"></div><div class="filtros" id="p-filtros"></div><div class="tarjeta"><div id="p-tabla"><div class="vacio"><span class="giro"></span></div></div></div>';
document.getElementById('b-nuevo-piloto').addEventListener('click', function () { modalPiloto(null); });
var host = (estado.ajustes && estado.ajustes.hostRtmp) || '';
if (!host) {
document.getElementById('p-banner').innerHTML =
'<div class="banner">' + ic('alerta') + '<span>Los links de los pilotos usan la dirección <strong>' + esc(location.hostname) +
'</strong>. Antes de enviarlos, revisa en Ajustes la dirección que deben usar los celulares.</span>' +
'<a class="boton boton--chico" href="#/ajustes">Ir a Ajustes</a></div>';
}
vista().addEventListener('click', function (e) {
var fb = e.target.closest('[data-filtro-pilotos]');
if (fb) {
filtroPilotos = fb.dataset.filtroPilotos;
if (estado.tablero) pintarTablaPilotos(estado.tablero);
return;
}
var b = e.target.closest('[data-accion]');
if (!b) return;
var p = pilotoPorId(b.dataset.id);
if (!p) return;
var accion = b.dataset.accion;
if (accion === 'copiar') copiar(linkPiloto(p), 'Link de ' + p.nombre + ' copiado');
else if (accion === 'whatsapp') abrirWhatsapp(textoWhatsappPiloto(p));
else if (accion === 'instrucciones') modalLinkPiloto(p, 'Link e instrucciones · ' + p.nombre);
else if (accion === 'control') modalControl(p);
else if (accion === 'copiar-control') copiar(linkControl(p), 'Link de cortinillas de ' + p.nombre + ' copiado');
else if (accion === 'whatsapp-control') abrirWhatsapp(textoWhatsappControl(p));
else if (accion === 'historial') modalHistorial(p.id);
else if (accion === 'editar') modalPiloto(p);
else if (accion === 'regenerar') regenerarLinkPiloto(p);
else if (accion === 'eliminar') eliminarPiloto(p);
});
vista().addEventListener('change', function (e) {
var s = e.target.closest('[data-asignar]');
if (s) asignarPantalla(s);
});
estado.alActualizar = pintarTablaPilotos;
api('GET', '/tablero').then(function (d) { estado.tablero = d; pintarTablaPilotos(d); });
}
var filtroPilotos = 'todos';
function pintarTablaPilotos(d) {
var cont = document.getElementById('p-tabla');
if (!cont) return;
if (!d.pilotos.length) {
cont.innerHTML = '<div class="vacio">' + ic('pilotos') + '<p>Agrega a cada piloto con su observador y su canal.<br>El sistema genera su link de transmisión.</p>' +
'<button class="boton boton--primario" id="b-primer-piloto">' + ic('mas') + 'Nuevo piloto</button></div>';
document.getElementById('b-primer-piloto').addEventListener('click', function () { modalPiloto(null); });
cont.dataset.firma = '';
return;
}
var ops = d.operaciones || [];
if (filtroPilotos !== 'todos' && filtroPilotos !== 'sin' && !ops.some(function (o) { return o.id === filtroPilotos; })) filtroPilotos = 'todos';
var asignados = {};
ops.forEach(function (o) { o.casillas.forEach(function (c) { if (c.pilotoId) asignados[c.pilotoId] = true; }); });
var $f = document.getElementById('p-filtros');
if ($f) {
$f.innerHTML = [['todos', 'Todos (' + d.pilotos.length + ')']].concat(ops.map(function (o) {
var n = o.casillas.filter(function (c) { return c.pilotoId; }).length;
return [o.id, o.titulo + ' (' + n + ')'];
})).concat([['sin', 'Sin pantalla (' + d.pilotos.filter(function (p) { return !asignados[p.id]; }).length + ')']]).map(function (x) {
return '<button class="filtro' + (x[0] === filtroPilotos ? ' activo' : '') + '" data-filtro-pilotos="' + esc(x[0]) + '">' + esc(x[1]) + '</button>';
}).join('');
}
var visibles = d.pilotos;
if (filtroPilotos === 'sin') {
visibles = d.pilotos.filter(function (p) { return !asignados[p.id]; });
} else if (filtroPilotos !== 'todos') {
var op = ops.filter(function (o) { return o.id === filtroPilotos; })[0];
visibles = [];
op.casillas.forEach(function (c) { var p = c.pilotoId && pilotoPorId(c.pilotoId); if (p && visibles.indexOf(p) === -1) visibles.push(p); });
}
var firma = filtroPilotos + JSON.stringify(visibles.map(function (p) { return [p.id, p.nombre, p.observador, p.canal, p.ruta, p.equipo]; })) + hostPilotos() +
JSON.stringify((d.operaciones || []).map(function (o) { return [o.id, o.titulo, o.casillas]; }));
if (cont.dataset.firma !== firma) {
cont.dataset.firma = firma;
cont.innerHTML = visibles.length
? '<div class="lista-pilotos">' + visibles.map(function (p) { return tarjetaGestionPiloto(p, d.operaciones || []); }).join('') + '</div>'
: '<div class="vacio">' + ic('pilotos') + '<p>' + (filtroPilotos === 'sin' ? 'Todos los pilotos tienen pantalla asignada.' : 'Esta operación no tiene pilotos asignados.') + '</p></div>';
}
d.pilotos.forEach(function (p) {
var fila = cont.querySelector('[data-fila="' + p.id + '"]');
var celda = fila && fila.querySelector('.celda-estado');
if (!celda) return;
var e = p.estado;
var extra = e.enVivo
? (e.via ? e.via + ' · ' : '') + (e.resolucion || '') + (e.mbps ? ' · ' + e.mbps.toFixed(1) + ' Mbps' : '') + (e.desde ? ' · ' + duracionDesde(e.desde) : '')
: (e.ultimaVez ? 'Última vez ' + hace(e.ultimaVez) : 'Aún no ha transmitido');
if (p.pausa) extra = 'Cortinilla: ' + p.pausa.texto;
celda.innerHTML = (p.pausa ? '<span class="estado estado--pausa">Cortinilla activa</span>' : estadoHtml(e)) +
(p.grabando ? '<span class="rec-mini">REC</span>' : '') + '<span class="secundario">' + esc(extra) + '</span>';
fila.classList.toggle('en-vivo', !!e.enVivo && !p.pausa);
});
}
function tarjetaGestionPiloto(p, operaciones) {
var e = equipoDe(p);
var id = esc(p.id);
var controlOculto = linkControl(p).replace(/[a-z0-9]{10}$/, '••••••••••');
return '<div class="tarjeta tarjeta-piloto-p" data-fila="' + id + '">' +
'<div class="tarjeta-piloto-p__cabeza">' +
'<span class="insignia insignia--canal">Canal ' + p.canal + '</span>' +
'<div class="tarjeta-piloto-p__quien"><h3 class="nombre-piloto">' + ic('persona') + '<span>' + esc(p.nombre) + '</span></h3>' +
'<div class="secundario">' + textoObservador(p) + ' · <span class="equipo-piloto">' + esc(e.nombre) + '</span></div></div>' +
'<div class="celda-estado"></div>' +
'<div class="tarjeta-piloto-p__acciones">' +
'<button class="boton boton--chico boton--icono" data-accion="historial" data-id="' + id + '" title="Historial de conexiones">' + ic('reloj') + '</button>' +
'<button class="boton boton--chico boton--icono" data-accion="editar" data-id="' + id + '" title="Editar piloto">' + ic('editar') + '</button>' +
'<button class="boton boton--chico boton--icono boton--peligro" data-accion="eliminar" data-id="' + id + '" title="Eliminar piloto">' + ic('eliminar') + '</button>' +
'</div>' +
'</div>' +
'<div class="tarjeta-piloto-p__cuerpo">' +
'<div class="bloque-link bloque-link--pantalla">' +
'<div class="bloque-link__titulo">' + ic('ubicacion') + '<div><strong>Pantalla asignada</strong><span>Dónde aparece en la operación</span></div></div>' +
selectorPantalla(p, operaciones) +
'</div>' +
'<div class="bloque-link">' +
'<div class="bloque-link__titulo">' + ic('senal') + '<div><strong>1 · Link de transmisión</strong><span>Para el <b>piloto</b>: lo pega una vez en su equipo</span></div>' +
'<span class="insignia insignia--proto">' + NOMBRE_PROTOCOLO[e.protocolo] + '</span></div>' +
'<span class="codigo-link" title="El link completo se copia con el botón">' + esc(linkPilotoOculto(p)) + '</span>' +
'<div class="bloque-link__botones">' +
'<button class="boton boton--chico boton--primario" data-accion="whatsapp" data-id="' + id + '">' + ic('whatsapp') + 'Enviar por WhatsApp</button>' +
'<button class="boton boton--chico" data-accion="copiar" data-id="' + id + '">' + ic('copiar') + 'Copiar</button>' +
'<button class="boton boton--chico" data-accion="instrucciones" data-id="' + id + '">' + ic('info') + 'Ver pasos</button>' +
'<button class="boton boton--chico boton--fantasma" data-accion="regenerar" data-id="' + id + '" title="El link actual deja de funcionar">' + ic('refrescar') + 'Generar nuevo</button>' +
'</div>' +
'<span class="secundario">Generado ' + esc(fechaHora(p.linkGenerado)) + '</span>' +
'</div>' +
'<div class="bloque-link bloque-link--cortinillas">' +
'<div class="bloque-link__titulo">' + ic('detener') + '<div><strong>2 · Link de cortinillas</strong><span>Para el <b>observador</b>: pone «Cambio de batería», «Clima»… desde su celular</span></div></div>' +
'<span class="codigo-link" title="El link completo se copia con el botón">' + esc(controlOculto) + '</span>' +
'<div class="bloque-link__botones">' +
'<button class="boton boton--chico boton--primario" data-accion="whatsapp-control" data-id="' + id + '">' + ic('whatsapp') + 'Enviar por WhatsApp</button>' +
'<button class="boton boton--chico" data-accion="copiar-control" data-id="' + id + '">' + ic('copiar') + 'Copiar</button>' +
'<a class="boton boton--chico" href="' + esc(linkControl(p)) + '" target="_blank" rel="noopener">' + ic('abrir') + 'Abrir</a>' +
'</div>' +
'<span class="secundario">Se renueva junto con el link de transmisión</span>' +
'</div>' +
'</div>' +
'</div>';
}
function selectorPantalla(p, operaciones) {
if (!operaciones.length) return '<span class="secundario">No hay operaciones activas.<br><a href="#/operaciones/nueva">Crear una</a></span>';
var actual = '';
operaciones.forEach(function (o) {
o.casillas.forEach(function (c) { if (c.pilotoId === p.id && !actual) actual = o.id + ':' + c.id; });
});
var grupos = operaciones.map(function (o) {
return '<optgroup label="' + esc(o.titulo) + '">' + o.casillas.map(function (c) {
var valor = o.id + ':' + c.id;
var otro = c.pilotoId && c.pilotoId !== p.id ? pilotoPorId(c.pilotoId) : null;
return '<option value="' + esc(valor) + '"' + (actual === valor ? ' selected' : '') + '>' +
esc(c.ubicacion) + (otro ? ' (ahora: ' + esc(otro.nombre) + ')' : '') + '</option>';
}).join('') + '</optgroup>';
}).join('');
return '<select class="entrada selector-pantalla' + (actual ? '' : ' sin-asignar') + '" data-asignar="' + esc(p.id) + '" data-actual="' + esc(actual) + '" aria-label="Pantalla de ' + esc(p.nombre) + '">' +
'<option value=""' + (actual ? '' : ' selected') + '>— Sin asignar —</option>' + grupos + '</select>';
}
function asignarPantalla(sel) {
var p = pilotoPorId(sel.dataset.asignar);
if (!p) return;
var partes = sel.value ? sel.value.split(':') : [null, null];
var op = null, casilla = null;
((estado.tablero && estado.tablero.operaciones) || []).forEach(function (o) {
if (o.id === partes[0]) { op = o; o.casillas.forEach(function (c) { if (c.id === partes[1]) casilla = c; }); }
});
var otro = casilla && casilla.pilotoId && casilla.pilotoId !== p.id ? pilotoPorId(casilla.pilotoId) : null;
var listo = otro
? confirmar({
titulo: 'Reemplazar piloto',
mensaje: 'La pantalla <strong>' + esc(casilla.ubicacion) + '</strong> tiene a <strong>' + esc(otro.nombre) + '</strong>. ¿Asignar a <strong>' + esc(p.nombre) + '</strong> en su lugar? ' + esc(otro.nombre) + ' quedará sin pantalla.',
boton: 'Sí, reemplazar'
})
: Promise.resolve(true);
listo.then(function (si) {
if (!si) { sel.value = sel.dataset.actual; return; }
sel.disabled = true;
return api('PUT', '/pilotos/' + p.id + '/pantalla', { operacionId: partes[0], casillaId: partes[1] }).then(function () {
toast(casilla ? p.nombre + ' asignado a ' + casilla.ubicacion + ' (' + op.titulo + ')' : p.nombre + ' quedó sin pantalla');
return refrescarDatos();
});
}).catch(function (e) {
sel.disabled = false;
sel.value = sel.dataset.actual;
toast(e.message, 'error');
});
}
function textoObservador(p) {
return p.observador ? 'Observador: ' + esc(p.observador) : 'Sin observador';
}
function modalPiloto(p) {
var nuevo = !p;
var conObservador = nuevo ? true : !!p.observador;
var sugerido = 1;
var usados = ((estado.tablero && estado.tablero.pilotos) || []).map(function (x) { return x.canal; });
while (usados.indexOf(sugerido) !== -1) sugerido++;
abrirModal({
titulo: nuevo ? 'Nuevo piloto' : 'Editar piloto',
alAbrir: function (m) {
m.querySelector('#m-con-observador').addEventListener('click', function (e) {
var b = e.target.closest('[data-si]');
if (!b) return;
var si = b.dataset.si === '1';
this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('activo', x === b); });
m.querySelector('#m-campo-observador').hidden = !si;
if (si) m.querySelector('#m-observador').focus();
});
var $eq = m.querySelector('#m-equipo');
var ayudaEquipo = function () {
var e = EQUIPOS.filter(function (x) { return x.id === $eq.value; })[0];
m.querySelector('#m-equipo-ayuda').textContent = 'Transmite por ' + NOMBRE_PROTOCOLO[e.protocolo] + '. El panel le dará el link y los pasos para este equipo.';
};
$eq.addEventListener('change', ayudaEquipo);
ayudaEquipo();
},
cuerpo:
'<div class="formulario">' +
'<div class="campo"><label>Nombre del piloto</label><input class="entrada" id="m-nombre" maxlength="60" value="' + esc(p ? p.nombre : '') + '"></div>' +
'<div class="campo"><label>¿Vuela con observador?</label>' +
'<div class="selector-si-no" id="m-con-observador">' +
'<button type="button" data-si="1" class="' + (conObservador ? 'activo' : '') + '">Sí</button>' +
'<button type="button" data-si="0" class="' + (conObservador ? '' : 'activo') + '">No</button>' +
'</div></div>' +
'<div class="campo" id="m-campo-observador"' + (conObservador ? '' : ' hidden') + '><label>Nombre del observador</label><input class="entrada" id="m-observador" maxlength="60" value="' + esc(p ? p.observador : '') + '"></div>' +
'<div class="campo"><label>Equipo con el que transmite</label>' +
'<select class="entrada" id="m-equipo">' + opcionesEquipo(p ? p.equipo : 'dji-fly') + '</select>' +
'<span class="ayuda" id="m-equipo-ayuda"></span></div>' +
'<div class="campo"><label>Canal asignado</label><input class="entrada" id="m-canal" type="number" min="1" max="99" value="' + (p ? p.canal : sugerido) + '">' +
'<span class="ayuda">' + (nuevo ? 'Número único del piloto (1 a 99). Se genera su link de transmisión.' : 'Si cambias el canal se genera un link nuevo y el anterior deja de funcionar.') + '</span></div>' +
'<div class="error-form"></div>' +
'</div>',
botones: [
{ texto: 'Cancelar' },
{ texto: nuevo ? 'Crear piloto' : 'Guardar', clase: 'boton--primario', accion: function (m) {
var datos = {
nombre: m.querySelector('#m-nombre').value,
observador: m.querySelector('#m-campo-observador').hidden ? '' : m.querySelector('#m-observador').value,
canal: Number(m.querySelector('#m-canal').value),
equipo: m.querySelector('#m-equipo').value
};
var cambiaCanal = !nuevo && datos.canal !== p.canal;
var cambiaEquipo = !nuevo && datos.equipo !== p.equipo;
return api(nuevo ? 'POST' : 'PUT', nuevo ? '/pilotos' : '/pilotos/' + p.id, datos).then(function (r) {
refrescarDatos();
if (nuevo || cambiaCanal || cambiaEquipo) {
setTimeout(function () { modalLinkPiloto(r, nuevo ? 'Piloto creado' : cambiaCanal ? 'Canal cambiado: link nuevo' : 'Equipo cambiado: envíale este link'); }, 50);
} else {
toast('Piloto actualizado');
}
});
} }
]
});
}
function opcionesEquipo(actual) {
var grupos = [];
EQUIPOS.forEach(function (e) { if (grupos.indexOf(e.grupo) === -1) grupos.push(e.grupo); });
return grupos.map(function (g) {
return '<optgroup label="' + esc(g) + '">' + EQUIPOS.filter(function (e) { return e.grupo === g; }).map(function (e) {
return '<option value="' + e.id + '"' + (e.id === actual ? ' selected' : '') + '>' + esc(e.nombre) + ' · ' + NOMBRE_PROTOCOLO[e.protocolo] + '</option>';
}).join('') + '</optgroup>';
}).join('');
}
function modalControl(p) {
abrirModal({
titulo: 'Link de cortinillas · ' + p.nombre,
cuerpo:
'<p>Este link es para el <strong>observador</strong> de <strong>' + esc(p.nombre) + '</strong> (canal ' + p.canal + '). ' +
'Desde su celular elige el motivo de cada pausa y el público ve la cortinilla en la pantalla de este piloto. ' +
'Al volver a transmitir, la cortinilla se quita sola.</p>' +
'<span class="codigo-link" style="white-space:normal;word-break:break-all;font-size:13px;padding:10px">' + esc(linkControl(p)) + '</span>' +
(p.pausa ? '<p>Ahora mismo: <strong>' + esc(p.pausa.texto) + '</strong>.</p>' : ''),
botones: [
{ texto: 'Abrir', icono: 'abrir', accion: function () { window.ABRIR(linkControl(p)); return false; } },
{ texto: 'WhatsApp', icono: 'whatsapp', accion: function () { abrirWhatsapp(textoWhatsappControl(p)); return false; } },
{ texto: 'Copiar link', icono: 'copiar', clase: 'boton--primario', accion: function () { copiar(linkControl(p), 'Link de control copiado'); return false; } }
]
});
}
function modalLinkPiloto(p, titulo) {
var e = equipoDe(p), d = datosLink(p);
var dato = function (etiqueta, valor) {
return '<div class="dato-link"><span>' + etiqueta + '</span><code>' + esc(valor) + '</code>' +
'<button type="button" class="boton boton--chico boton--icono" data-copiar="' + esc(valor) + '" title="Copiar">' + ic('copiar') + '</button></div>';
};
abrirModal({
titulo: titulo,
alAbrir: function (m) {
m.addEventListener('click', function (ev) {
var b = ev.target.closest('[data-copiar]');
if (b) copiar(b.dataset.copiar, 'Copiado');
});
},
cuerpo:
'<p>Link de <strong>' + esc(p.nombre) + '</strong> (canal ' + p.canal + ') para <strong>' + esc(e.nombre) + '</strong> · ' +
'<span class="insignia insignia--proto">' + NOMBRE_PROTOCOLO[e.protocolo] + '</span></p>' +
'<span class="codigo-link" style="white-space:normal;word-break:break-all;font-size:13px;padding:10px">' + esc(d.link) + '</span>' +
'<ol class="pasos-equipo">' + e.pasos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
(e.aviso ? '<div class="aviso-equipo">' + ic('alerta') + '<span>' + esc(e.aviso) + '</span></div>' : ''),
botones: [
{ texto: 'WhatsApp', icono: 'whatsapp', accion: function () { abrirWhatsapp(textoWhatsappPiloto(p)); return false; } },
{ texto: 'Copiar link', icono: 'copiar', clase: 'boton--primario', accion: function () { copiar(linkPiloto(p), 'Link copiado'); return false; } },
{ texto: 'Listo' }
]
});
}
function regenerarLinkPiloto(p) {
confirmar({
titulo: 'Generar link nuevo',
mensaje: 'El link actual de <strong>' + esc(p.nombre) + '</strong> dejará de funcionar de inmediato' +
(p.estado.enVivo ? ' y <strong>su transmisión en curso se cortará</strong>' : '') +
'. Deberá pegar el link nuevo en su equipo (' + esc(equipoDe(p).nombre) + ').',
boton: 'Generar link nuevo',
peligro: true
}).then(function (si) {
if (!si) return;
api('POST', '/pilotos/' + p.id + '/regenerar').then(function (r) {
refrescarDatos();
modalLinkPiloto(r, 'Link nuevo generado');
}).catch(function (e) { toast(e.message, 'error'); });
});
}
function eliminarPiloto(p) {
confirmar({
titulo: 'Eliminar piloto',
mensaje: '¿Eliminar a <strong>' + esc(p.nombre) + '</strong> (canal ' + p.canal + ')? Su link dejará de funcionar y sus pantallas en las operaciones quedarán sin piloto asignado.',
boton: 'Eliminar',
peligro: true
}).then(function (si) {
if (!si) return;
api('DELETE', '/pilotos/' + p.id).then(function () { toast('Piloto eliminado'); refrescarDatos(); })
.catch(function (e) { toast(e.message, 'error'); });
});
}
function modalHistorial(id) {
var p = pilotoPorId(id);
if (!p) return;
var m = abrirModal({
titulo: 'Historial · ' + p.nombre,
ancho: true,
cuerpo: '<p>Canal ' + p.canal + ' · ' + textoObservador(p) + '</p><div id="h-lista"><div class="vacio"><span class="giro"></span></div></div>'
});
api('GET', '/pilotos/' + id + '/historial').then(function (r) {
var cont = m.el.querySelector('#h-lista');
if (!cont) return;
cont.innerHTML = r.historial.length
? '<ul class="lista-actividad" style="max-height:60vh;margin:0 -20px">' + r.historial.map(function (a) {
return '<li><span class="punto-tipo tipo-' + esc(a.tipo) + '">' + ic(ICONO_TIPO[a.tipo] || 'actividad') + '</span>' +
'<div class="texto">' + esc(a.mensaje) + '</div><span class="cuando">' + esc(fechaHora(a.t)) + '</span></li>';
}).join('') + '</ul>'
: '<div class="vacio">' + ic('reloj') + '<p>Sin conexiones registradas todavía.</p></div>';
}).catch(function (e) { toast(e.message, 'error'); });
}
function refrescarDatos() {
return api('GET', '/tablero').then(function (d) {
estado.tablero = d;
actualizarContadores(d);
if (estado.alActualizar) estado.alActualizar(d);
return d;
});
}
var filtroOperaciones = 'activas';
function vistaOperaciones() {
ponerTitulo('Operaciones', '<a class="boton boton--primario" href="#/operaciones/nueva">' + ic('mas') + 'Nueva operación</a>');
vista().innerHTML =
'<div class="filtros" id="o-filtros">' +
['activas', 'finalizadas', 'todas'].map(function (f) {
return '<button class="filtro' + (f === filtroOperaciones ? ' activo' : '') + '" data-filtro="' + f + '">' + f.charAt(0).toUpperCase() + f.slice(1) + '</button>';
}).join('') +
'</div><div id="o-lista"><div class="vacio"><span class="giro"></span></div></div>';
var operaciones = [];
function pintar() {
var lista = operaciones.filter(function (o) {
return filtroOperaciones === 'todas' || (filtroOperaciones === 'activas' ? o.estado === 'activa' : o.estado === 'finalizada');
});
var cont = document.getElementById('o-lista');
if (!cont) return;
if (!lista.length) {
cont.innerHTML = '<div class="tarjeta"><div class="vacio">' + ic('operaciones') +
'<p>' + (filtroOperaciones === 'finalizadas' ? 'No hay operaciones finalizadas.' : 'No hay operaciones ' + (filtroOperaciones === 'activas' ? 'activas' : '') + '.') + '</p>' +
'<a class="boton boton--primario" href="#/operaciones/nueva">' + ic('mas') + 'Nueva operación</a></div></div>';
return;
}
cont.innerHTML = '<div class="rejilla-operaciones">' + lista.map(tarjetaOperacion).join('') + '</div>';
}
function cargar() {
return api('GET', '/operaciones').then(function (r) { operaciones = r.operaciones; pintar(); });
}
vista().addEventListener('click', function (e) {
var f = e.target.closest('[data-filtro]');
if (f) {
filtroOperaciones = f.dataset.filtro;
vista().querySelectorAll('.filtro').forEach(function (x) { x.classList.toggle('activo', x === f); });
return pintar();
}
var b = e.target.closest('[data-accion]');
if (!b) return;
var op = operaciones.filter(function (o) { return o.id === b.dataset.id; })[0];
if (!op) return;
accionOperacion(b.dataset.accion, op, cargar);
});
estado.alActualizar = function () { pintar(); };
cargar().catch(function (e) { toast(e.message, 'error'); });
}
function imagenOperacion(op, hayVivo) {
if (op.miniatura) {
return '<a class="logo-op logo-op--foto" href="#/en-vivo/' + esc(op.id) + '" title="Imagen en vivo · ver la operación">' +
'<img src="' + esc(op.miniatura) + '" alt="" loading="lazy">' +
(hayVivo ? '<span class="logo-op__vivo">EN VIVO</span>' : '<span class="logo-op__ultima">Última imagen</span>') + '</a>';
}
var logo = op.logo || estado.logoPanel;
if (logo) return '<div class="logo-op logo-op--logo"><img src="' + esc(logo) + '" alt=""></div>';
return '<div class="logo-op logo-op--icono">' + ic('dron') + '</div>';
}
function tarjetaOperacion(op) {
var enVivo = 0;
var activa = op.estado === 'activa';
var pantallas = op.casillas.map(function (c) {
var p = pilotoPorId(c.pilotoId);
var vivo = activa && p && p.estado.enVivo;
if (vivo) enVivo++;
var clase = !p ? 'sin-piloto' : !activa ? '' : p.pausa ? 'pausa' : vivo ? 'vivo' : 'apagado';
var estadoTxt = !p ? 'Sin piloto' : !activa ? 'Canal ' + p.canal : p.pausa ? esc(p.pausa.texto) : vivo ? 'En vivo' : 'Sin señal';
var etiqueta = activa ? 'a href="#/en-vivo/' + esc(op.id) + '/' + esc(c.id) + '" title="Ver la transmisión de ' + esc(c.ubicacion) + '"' : 'div';
return '<' + etiqueta + ' class="ficha-pantalla ' + clase + (activa ? ' ficha-pantalla--enlace' : '') + '">' +
'<div class="ficha-pantalla__lugar">' + ic('ubicacion') + '<span title="' + esc(c.ubicacion) + '">' + esc(c.ubicacion) + '</span>' +
(activa ? '<span class="ficha-pantalla__ver">Ver ' + ic('abrir') + '</span>' : '') + '</div>' +
'<div class="ficha-pantalla__piloto">' + (p ? esc(p.nombre) + ' <span>· canal ' + p.canal + '</span>' : '—') + '</div>' +
'<div class="ficha-pantalla__estado">' + estadoTxt + (p && p.grabando ? '<b class="rec-mini">REC</b>' : '') + '</div>' +
'</' + (activa ? 'a' : 'div') + '>';
}).join('');
return '<div class="tarjeta tarjeta-operacion' + (activa ? '' : ' finalizada') + (op.grabar ? ' grabando' : '') + '">' +
'<div class="tarjeta-operacion__cabeza">' +
imagenOperacion(op, activa && enVivo > 0) +
'<div class="tarjeta-operacion__titulo"><h3 title="' + esc(op.titulo) + '">' + esc(op.titulo) + '</h3>' +
'<div class="meta"><span class="insignia insignia--' + (activa ? 'activa' : 'finalizada') + '">' + (activa ? 'Activa' : 'Finalizada') + '</span>' +
'<span>' + op.casillas.length + ' pantalla' + (op.casillas.length === 1 ? '' : 's') + '</span>' +
(activa ? '<span class="estado ' + (enVivo ? 'estado--vivo' : 'estado--apagado') + '">' + enVivo + ' en vivo</span>' : '') +
'<span>Actualizada ' + esc(hace(op.actualizada)) + '</span></div></div>' +
'<div class="tarjeta-operacion__principal">' +
(activa ? botonRec(op) : '') +
(activa ? '<a class="boton boton--chico boton--primario" href="#/en-vivo/' + esc(op.id) + '">' + ic('senal') + 'Ver en vivo</a>' : '') +
'<a class="boton boton--chico" href="#/operaciones/' + esc(op.id) + '">' + ic('editar') + 'Editar</a>' +
'</div>' +
'</div>' +
'<div class="tarjeta-operacion__pantallas">' + pantallas + '</div>' +
'<div class="tarjeta-operacion__pie">' +
'<div class="tarjeta-operacion__link"><span class="etiqueta">Link público</span><span class="codigo-link">' + esc(linkPublico(op)) + '</span>' +
'<button class="boton boton--chico boton--icono" data-accion="copiar" data-id="' + esc(op.id) + '" title="Copiar link">' + ic('copiar') + '</button>' +
'<a class="boton boton--chico boton--icono" href="' + esc(op.enlace) + '" target="_blank" rel="noopener" title="Abrir">' + ic('abrir') + '</a>' +
'<button class="boton boton--chico boton--icono" data-accion="qr" data-id="' + esc(op.id) + '" title="Código QR">' + ic('qr') + '</button>' +
'<button class="boton boton--chico boton--icono" data-accion="whatsapp" data-id="' + esc(op.id) + '" title="Enviar por WhatsApp">' + ic('whatsapp') + '</button>' +
'</div>' +
'<div class="der">' +
(op.grabaciones ? '<a class="boton boton--chico" href="#/grabaciones/' + esc(op.id) + '">' + ic('descargar') + 'Grabaciones (' + op.grabaciones + ')</a>' : '') +
(activa
? '<button class="boton boton--chico" data-accion="finalizar" data-id="' + esc(op.id) + '">' + ic('detener') + 'Finalizar</button>'
: '<button class="boton boton--chico boton--exito" data-accion="reactivar" data-id="' + esc(op.id) + '">' + ic('reanudar') + 'Reactivar</button>') +
'<button class="boton boton--chico boton--icono boton--peligro" data-accion="eliminar" data-id="' + esc(op.id) + '" title="Eliminar">' + ic('eliminar') + '</button>' +
'</div>' +
'</div></div>';
}
function cronometro(iso) {
var s = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 1000));
var dos = function (n) { return (n < 10 ? '0' : '') + n; };
return dos(Math.floor(s / 3600)) + ':' + dos(Math.floor((s % 3600) / 60)) + ':' + dos(s % 60);
}
setInterval(function () {
document.querySelectorAll('[data-cronometro]').forEach(function (el) { el.textContent = cronometro(el.dataset.cronometro); });
}, 1000);
function botonRec(op, id) {
return op.grabar
? '<button class="boton boton--chico boton--rec activo" data-accion="rec"' + (id === false ? '' : ' data-id="' + esc(op.id) + '"') + ' title="Detener la grabación">' + ic('rec') +
'REC <span class="cronometro" data-cronometro="' + esc(op.grabarDesde) + '">' + cronometro(op.grabarDesde) + '</span> · Detener</button>'
: '<button class="boton boton--chico boton--rec" data-accion="rec"' + (id === false ? '' : ' data-id="' + esc(op.id) + '"') + ' title="Grabar cada vuelo en el servidor">' + ic('rec') + 'REC</button>';
}
function accionOperacion(accion, op, despues) {
despues = despues || function () {};
if (accion === 'rec') {
var encender = !op.grabar;
var listo = encender ? confirmar({
titulo: 'Iniciar la grabación',
mensaje: '¿Iniciar REC de <strong>todos los pilotos</strong> de <strong>' + esc(op.titulo) + '</strong>? Se guardará en el servidor cada vuelo, separado por piloto y por vuelo, hasta que lo detengas o finalices la operación. La transmisión en vivo no se interrumpe. (En Grabaciones puedes grabar piloto por piloto.)',
boton: 'Sí, iniciar REC'
}) : confirmar({
titulo: 'Detener la grabación',
mensaje: 'Se detiene el REC de <strong>todos los pilotos</strong> de <strong>' + esc(op.titulo) + '</strong> y se cierran sus vuelos. Lo ya grabado se conserva. La transmisión en vivo no se interrumpe.',
boton: 'Sí, detener REC',
peligro: true
});
return listo.then(function (si) {
if (!si) return;
return api('PUT', '/operaciones/' + op.id + '/grabar', { grabar: encender }).then(function (r) {
toast(encender ? 'REC activo: se grabará cada vuelo de esta operación' : 'Grabación detenida');
refrescarDatos();
return despues(r);
});
}).catch(function (e) { toast(e.message, 'error'); });
}
if (accion === 'copiar') return copiar(linkPublico(op), 'Link de la operación copiado');
if (accion === 'whatsapp') return abrirWhatsapp(textoWhatsappOperacion(op));
if (accion === 'qr') return modalQr(linkPublico(op), op.titulo);
if (accion === 'regenerar') {
return confirmar({
titulo: 'Generar link nuevo',
mensaje: 'El link actual de <strong>' + esc(op.titulo) + '</strong> mostrará «Este link ya no está disponible». Tendrás que compartir el link nuevo.',
boton: 'Generar link nuevo',
peligro: true
}).then(function (si) {
if (!si) return;
return api('POST', '/operaciones/' + op.id + '/regenerar-link').then(function (r) {
toast('Link nuevo generado');
return despues(r);
});
}).catch(function (e) { toast(e.message, 'error'); });
}
if (accion === 'finalizar') {
return confirmar({
titulo: 'Finalizar operación',
mensaje: 'Quienes tengan abierto el link de <strong>' + esc(op.titulo) + '</strong> verán «Transmisión finalizada» con el logo del cliente. Podrás reactivarla después.',
boton: 'Finalizar'
}).then(function (si) {
if (!si) return;
return api('POST', '/operaciones/' + op.id + '/finalizar').then(function (r) { toast('Operación finalizada'); refrescarDatos(); return despues(r); });
}).catch(function (e) { toast(e.message, 'error'); });
}
if (accion === 'reactivar') {
return api('POST', '/operaciones/' + op.id + '/reactivar').then(function (r) { toast('Operación reactivada'); refrescarDatos(); return despues(r); })
.catch(function (e) { toast(e.message, 'error'); });
}
if (accion === 'eliminar') {
return confirmar({
titulo: 'Eliminar operación',
mensaje: '¿Eliminar <strong>' + esc(op.titulo) + '</strong>? Su link dejará de estar disponible. Esta acción no se puede deshacer.',
boton: 'Eliminar',
peligro: true
}).then(function (si) {
if (!si) return;
return api('DELETE', '/operaciones/' + op.id).then(function () { toast('Operación eliminada'); refrescarDatos(); return despues(null, true); });
}).catch(function (e) { toast(e.message, 'error'); });
}
}
function vistaEditor(id) {
var nueva = !id;
var ed = {
id: id,
op: null,
titulo: '',
casillas: [],
logoUrl: null,
logoArchivo: null,
quitarLogo: false,
grabar: false
};
estado.sucio = false;
ponerTitulo(nueva ? 'Nueva operación' : 'Editar operación',
'<a class="boton" href="#/operaciones">Cancelar</a><button class="boton boton--primario" id="b-guardar">' + ic('ok') + (nueva ? 'Crear operación' : 'Guardar cambios') + '</button>');
vista().innerHTML =
'<div class="editor">' +
'<div class="editor__columna">' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Datos de la operación</h2></div><div class="tarjeta__cuerpo formulario">' +
'<div class="campo"><label for="e-titulo">Título de la operación</label>' +
'<input class="entrada" id="e-titulo" maxlength="90" placeholder="Ej: Inspección de redes · Empresa ABC"><span class="ayuda">Aparece arriba de la página pública, junto al logo del cliente.</span></div>' +
'<div class="campo"><label>Logo del cliente</label>' +
'<div class="subida-logo"><div class="subida-logo__vista" id="e-logo-vista">' + ic('imagen') + '</div>' +
'<div class="subida-logo__acciones"><button class="boton boton--chico" id="e-logo-subir">' + ic('subir') + 'Subir logo</button>' +
'<button class="boton boton--chico boton--fantasma" id="e-logo-quitar" hidden>' + ic('eliminar') + 'Quitar</button>' +
'<span class="ayuda">PNG, JPG o WEBP · máximo 2 MB.<br>Mejor con fondo transparente.</span></div></div>' +
'<input type="file" id="e-logo-archivo" accept="image/png,image/jpeg,image/webp" hidden></div>' +
'<div class="campo"><label>Modo</label>' +
'<div class="selector-modo" id="e-modo">' +
'<button type="button" data-modo="no">' + ic('senal') + '<span><strong>Solo transmitir</strong><small>En vivo, sin guardar video</small></span></button>' +
'<button type="button" data-modo="si">' + ic('rec') + '<span><strong>Transmitir y grabar</strong><small>Guarda cada vuelo en el servidor (5 días)</small></span></button>' +
'</div><span class="ayuda">También puedes activar o detener REC en cualquier momento desde la lista de operaciones.</span></div>' +
'</div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Pantallas</h2><span class="sub">Una por cada piloto en campo</span></div><div class="tarjeta__cuerpo formulario">' +
'<div class="campo"><label>Cantidad de pantallas</label><div class="selector-cantidad" id="e-cantidad"></div></div>' +
'<div class="campo"><label>Ubicación y piloto de cada pantalla <span class="ayuda" style="font-weight:400">· arrastra ' + ic('asa').replace('class="ic"', 'class="ic" style="width:14px;height:14px;vertical-align:-2px"') + ' para cambiar el orden</span></label>' +
'<div class="lista-pantallas" id="e-pantallas"></div></div>' +
'</div></div>' +
'</div>' +
'<div class="editor__columna">' +
'<div id="e-link"></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Vista previa</h2><span class="sub">Así se verá la página pública</span></div>' +
'<div class="tarjeta__cuerpo"><div class="vista-previa" id="e-previa"></div></div></div>' +
'</div>' +
'</div>';
var $titulo = document.getElementById('e-titulo');
var $pantallas = document.getElementById('e-pantallas');
function marcarSucio() { estado.sucio = true; pintarLink(); }
function pintarCantidad() {
var html = '';
for (var n = 1; n <= 12; n++) html += '<button type="button" data-n="' + n + '" class="' + (n === ed.casillas.length ? 'activo' : '') + '">' + n + '</button>';
document.getElementById('e-cantidad').innerHTML = html;
}
document.getElementById('e-cantidad').addEventListener('click', function (e) {
var b = e.target.closest('[data-n]');
if (!b) return;
var n = Number(b.dataset.n);
while (ed.casillas.length < n) ed.casillas.push({ id: idAleatorio(), ubicacion: '', pilotoId: null });
if (ed.casillas.length > n) ed.casillas.length = n;
marcarSucio();
pintarCantidad();
pintarPantallas();
pintarPrevia();
});
function opcionesPiloto(sel) {
var pilotos = (estado.tablero && estado.tablero.pilotos) || [];
var ocupado = {};
((estado.tablero && estado.tablero.operaciones) || []).forEach(function (o) {
if (o.id === id) return;
o.casillas.forEach(function (c) { if (c.pilotoId) ocupado[c.pilotoId] = o.titulo; });
});
return '<option value="">— Sin piloto asignado —</option>' + pilotos.map(function (p) {
var en = ocupado[p.id] && p.id !== sel ? ocupado[p.id] : null;
return '<option value="' + esc(p.id) + '"' + (p.id === sel ? ' selected' : '') + (en ? ' disabled' : '') + '>Canal ' + p.canal + ' · ' + esc(p.nombre) +
(en ? '  (en «' + esc(en) + '»)' : p.estado.enVivo ? '  (en vivo)' : '') + '</option>';
}).join('');
}
function pintarPantallas() {
$pantallas.innerHTML = ed.casillas.map(function (c, i) {
return '<div class="fila-pantalla" data-id="' + esc(c.id) + '">' +
'<span class="asa" title="Arrastrar para ordenar">' + ic('asa') + '</span>' +
'<span class="numero-pantalla">' + (i + 1) + '</span>' +
'<input class="entrada" data-campo="ubicacion" maxlength="60" placeholder="Ubicación (ej: Bogotá)" value="' + esc(c.ubicacion) + '">' +
'<select class="entrada" data-campo="pilotoId">' + opcionesPiloto(c.pilotoId) + '</select>' +
'</div>';
}).join('');
if (!ed.casillas.length) $pantallas.innerHTML = '<div class="vacio">Elige la cantidad de pantallas.</div>';
}
$pantallas.addEventListener('input', function (e) {
var fila = e.target.closest('.fila-pantalla');
if (!fila) return;
var c = ed.casillas.filter(function (x) { return x.id === fila.dataset.id; })[0];
if (!c) return;
c[e.target.dataset.campo] = e.target.value || (e.target.dataset.campo === 'pilotoId' ? null : '');
marcarSucio();
pintarPrevia();
});
$pantallas.addEventListener('pointerdown', function (e) {
var asa = e.target.closest('.asa');
if (!asa) return;
e.preventDefault();
var fila = asa.closest('.fila-pantalla');
fila.classList.add('arrastrando');
function mover(ev) {
var filas = Array.prototype.slice.call($pantallas.querySelectorAll('.fila-pantalla:not(.arrastrando)'));
var despues = null;
for (var i = 0; i < filas.length; i++) {
var r = filas[i].getBoundingClientRect();
if (ev.clientY < r.top + r.height / 2) { despues = filas[i]; break; }
}
if (despues) { if (fila.nextSibling !== despues) $pantallas.insertBefore(fila, despues); }
else if ($pantallas.lastElementChild !== fila) $pantallas.appendChild(fila);
}
function soltar() {
document.removeEventListener('pointermove', mover);
document.removeEventListener('pointerup', soltar);
document.removeEventListener('pointercancel', soltar);
fila.classList.remove('arrastrando');
var orden = Array.prototype.map.call($pantallas.querySelectorAll('.fila-pantalla'), function (f) { return f.dataset.id; });
var antes = ed.casillas.map(function (c) { return c.id; }).join();
ed.casillas.sort(function (a, b) { return orden.indexOf(a.id) - orden.indexOf(b.id); });
if (antes !== orden.join()) { marcarSucio(); pintarPantallas(); pintarPrevia(); }
}
document.addEventListener('pointermove', mover);
document.addEventListener('pointerup', soltar);
document.addEventListener('pointercancel', soltar);
});
$titulo.addEventListener('input', function () { ed.titulo = $titulo.value; marcarSucio(); pintarPrevia(); });
var $archivo = document.getElementById('e-logo-archivo');
document.getElementById('e-logo-subir').addEventListener('click', function () { $archivo.click(); });
$archivo.addEventListener('change', function () {
var f = $archivo.files[0];
$archivo.value = '';
if (!f) return;
if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { toast('El logo debe ser PNG, JPG o WEBP', 'error'); return; }
if (f.size > 2 * 1024 * 1024) { toast('El logo pesa más de 2 MB', 'error'); return; }
ed.logoArchivo = f;
ed.quitarLogo = false;
if (ed.logoUrl && ed.logoUrl.indexOf('blob:') === 0) URL.revokeObjectURL(ed.logoUrl);
ed.logoUrl = URL.createObjectURL(f);
marcarSucio();
pintarLogo();
pintarPrevia();
});
document.getElementById('e-logo-quitar').addEventListener('click', function () {
ed.logoArchivo = null;
ed.quitarLogo = true;
ed.logoUrl = null;
marcarSucio();
pintarLogo();
pintarPrevia();
});
var $modo = document.getElementById('e-modo');
$modo.addEventListener('click', function (e) {
var b = e.target.closest('[data-modo]');
if (!b) return;
var grabar = b.dataset.modo === 'si';
if (grabar === ed.grabar) return;
ed.grabar = grabar;
marcarSucio();
pintarModo();
});
function pintarModo() {
$modo.querySelectorAll('[data-modo]').forEach(function (b) {
b.classList.toggle('activo', (b.dataset.modo === 'si') === !!ed.grabar);
});
}
function pintarLogo() {
var v = document.getElementById('e-logo-vista');
if (ed.logoUrl) {
v.style.backgroundImage = 'url("' + ed.logoUrl + '")';
v.classList.add('con-imagen');
v.innerHTML = '';
} else {
v.style.backgroundImage = '';
v.classList.remove('con-imagen');
v.innerHTML = ic('imagen');
}
document.getElementById('e-logo-quitar').hidden = !ed.logoUrl;
}
function pintarPrevia() {
var n = ed.casillas.length;
var columnas = n <= 1 ? 1 : n <= 4 ? 2 : n <= 9 ? 3 : 4;
if (n === 3) columnas = 3;
var html = '<div class="vista-previa__encabezado">' + (ed.logoUrl ? '<img src="' + esc(ed.logoUrl) + '" alt="">' : '') +
'<span>' + esc(ed.titulo || 'Título de la operación') + '</span></div>' +
'<div class="vista-previa__mosaico" style="grid-template-columns:repeat(' + columnas + ',minmax(0,1fr))">' +
ed.casillas.map(function (c, i) {
var p = pilotoPorId(c.pilotoId);
var vivo = p && p.estado.enVivo;
return '<div class="vista-previa__casilla"><b>' + esc(c.ubicacion || 'Pantalla ' + (i + 1)) + '</b>' +
'<div class="' + (vivo ? 'vivo' : '') + '">' + (p ? (vivo ? '● En vivo<br>' : '') + esc(p.nombre) : 'Sin piloto') + '</div></div>';
}).join('') + '</div>';
document.getElementById('e-previa').innerHTML = html;
}
function pintarLink() {
var cont = document.getElementById('e-link');
if (!cont) return;
if (!ed.op) {
cont.innerHTML = '<div class="tarjeta"><div class="tarjeta__cuerpo" style="color:var(--suave)">' + ic('senal').replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') +
'El link público se genera al crear la operación.</div></div>';
return;
}
var op = ed.op;
var activa = op.estado === 'activa';
cont.innerHTML =
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Link público</h2>' +
'<span class="insignia insignia--' + (activa ? 'activa' : 'finalizada') + '">' + (activa ? 'Activa' : 'Finalizada') + '</span></div>' +
'<div class="tarjeta__cuerpo caja-link">' +
(estado.sucio ? '<div class="aviso-cambios">' + ic('alerta') + 'Hay cambios sin guardar. Al guardar se publican en las pantallas abiertas.</div>' : '') +
'<span class="codigo-link">' + esc(linkPublico(op)) + '</span>' +
'<div class="botonera">' +
'<button class="boton boton--chico boton--primario" data-accion="copiar">' + ic('copiar') + 'Copiar</button>' +
'<a class="boton boton--chico" href="' + esc(op.enlace) + '" target="_blank" rel="noopener">' + ic('abrir') + 'Abrir</a>' +
'<button class="boton boton--chico" data-accion="whatsapp">' + ic('whatsapp') + 'WhatsApp</button>' +
'<button class="boton boton--chico" data-accion="qr">' + ic('qr') + 'QR</button>' +
(activa ? '<a class="boton boton--chico" href="#/en-vivo/' + esc(op.id) + '">' + ic('senal') + 'Ver en vivo</a>' : '') +
'</div>' +
'<div class="botonera" style="border-top:1px solid var(--borde);padding-top:12px">' +
(activa ? botonRec(op, false) : '') +
(op.grabaciones ? '<a class="boton boton--chico" href="#/grabaciones/' + esc(op.id) + '">' + ic('descargar') + 'Grabaciones (' + op.grabaciones + ')</a>' : '') +
'</div>' +
'<div class="botonera" style="border-top:1px solid var(--borde);padding-top:12px">' +
'<button class="boton boton--chico" data-accion="regenerar">' + ic('refrescar') + 'Generar link nuevo</button>' +
(activa
? '<button class="boton boton--chico" data-accion="finalizar">' + ic('detener') + 'Finalizar operación</button>'
: '<button class="boton boton--chico boton--exito" data-accion="reactivar">' + ic('reanudar') + 'Reactivar</button>') +
'<button class="boton boton--chico boton--peligro" data-accion="eliminar">' + ic('eliminar') + 'Eliminar</button>' +
'</div>' +
'</div></div>';
}
document.getElementById('e-link').addEventListener('click', function (e) {
var b = e.target.closest('[data-accion]');
if (!b || !ed.op) return;
var accion = b.dataset.accion;
if ((accion === 'finalizar' || accion === 'eliminar') && estado.sucio) {
toast('Guarda o descarta los cambios primero', 'error');
return;
}
accionOperacion(accion, ed.op, function (r, eliminada) {
if (eliminada) { estado.sucio = false; location.hash = '#/operaciones'; return; }
if (r) {
ed.op = r;
if (accion === 'rec' && !estado.sucio) { ed.grabar = !!r.grabar; pintarModo(); }
pintarLink();
}
});
});
document.getElementById('b-guardar').addEventListener('click', function () {
var boton = this;
ed.titulo = $titulo.value.trim();
if (!ed.titulo) { toast('Escribe el título de la operación', 'error'); $titulo.focus(); return; }
if (!ed.casillas.length) { toast('Elige al menos una pantalla', 'error'); return; }
boton.disabled = true;
var cuerpo = {
titulo: ed.titulo,
grabar: ed.grabar,
casillas: ed.casillas.map(function (c) { return { id: c.id, ubicacion: c.ubicacion.trim(), pilotoId: c.pilotoId || null }; })
};
var guardado = nueva && !ed.op ? api('POST', '/operaciones', cuerpo) : api('PUT', '/operaciones/' + ed.op.id, cuerpo);
guardado.then(function (op) {
ed.op = op;
if (ed.logoArchivo) return api('POST', '/operaciones/' + op.id + '/logo', ed.logoArchivo);
if (ed.quitarLogo && op.logo) return api('DELETE', '/operaciones/' + op.id + '/logo');
return op;
}).then(function (op) {
ed.op = op;
ed.logoArchivo = null;
ed.quitarLogo = false;
estado.sucio = false;
boton.disabled = false;
refrescarDatos();
if (nueva) {
toast('Operación creada. Ya puedes compartir el link.');
estado.ignorarHash = true;
location.hash = '#/operaciones/' + op.id;
renderizar();
return;
}
toast('Cambios publicados: las pantallas abiertas se actualizan en segundos');
pintarLink();
}).catch(function (e) {
boton.disabled = false;
toast(e.message, 'error');
});
});
estado.alActualizar = function () {
pintarPrevia();
$pantallas.querySelectorAll('select[data-campo="pilotoId"]').forEach(function (s) {
if (document.activeElement === s) return;
var valor = s.value;
s.innerHTML = opcionesPiloto(valor);
});
};
var listo = refrescarDatos();
if (nueva) {
listo.then(function () {
ed.casillas = [0, 1, 2].map(function () { return { id: idAleatorio(), ubicacion: '', pilotoId: null }; });
pintarCantidad(); pintarPantallas(); pintarLogo(); pintarModo(); pintarPrevia(); pintarLink();
$titulo.focus();
});
} else {
Promise.all([listo, api('GET', '/operaciones/' + id)]).then(function (r) {
var op = r[1];
ed.op = op;
ed.titulo = op.titulo;
ed.grabar = !!op.grabar;
ed.casillas = op.casillas.map(function (c) { return { id: c.id, ubicacion: c.ubicacion, pilotoId: c.pilotoId }; });
ed.logoUrl = op.logo;
$titulo.value = op.titulo;
pintarCantidad(); pintarPantallas(); pintarLogo(); pintarModo(); pintarPrevia(); pintarLink();
}).catch(function (e) {
toast(e.message, 'error');
location.hash = '#/operaciones';
});
}
}
var operacionEnVivo = null;
function recuadroEnVivo(cont, grande, pantalla) {
var actualId = null;
var actualLink = null;
function pintar(d) {
var ops = (d && d.operaciones) || [];
if (!ops.length) {
actualId = actualLink = null;
cont.innerHTML = '<div class="tarjeta"><div class="tarjeta__cabeza"><h2>En vivo</h2></div>' +
'<div class="vacio en-vivo__vacio">' + ic('senal') + '<p>No hay operaciones activas para mostrar.</p>' +
'<a class="boton boton--primario" href="#/operaciones/nueva">' + ic('mas') + 'Nueva operación</a></div></div>';
return;
}
var elegida = ops.filter(function (o) { return o.id === operacionEnVivo; })[0] || ops[0];
operacionEnVivo = elegida.id;
var selector = ops.length > 1
? '<select class="entrada en-vivo__selector" data-selector>' + ops.map(function (o) {
return '<option value="' + esc(o.id) + '"' + (o.id === elegida.id ? ' selected' : '') + '>' + esc(o.titulo) + '</option>';
}).join('') + '</select>'
: '<span class="sub">' + esc(elegida.titulo) + '</span>';
var vivos = elegida.casillas.filter(function (c) { var p = pilotoPorId(c.pilotoId); return p && p.estado.enVivo; }).length;
var cabeza = '<div class="tarjeta__cabeza"><h2>En vivo</h2>' + selector +
'<span class="estado ' + (vivos ? 'estado--vivo' : 'estado--apagado') + '" data-contador>' + vivos + ' de ' + elegida.casillas.length + ' en vivo</span>' +
'<div class="acciones">' +
botonRec(elegida) +
(grande ? '' : '<a class="boton boton--chico" href="#/en-vivo/' + esc(elegida.id) + '">Ampliar</a>') +
'<a class="boton boton--chico" href="' + esc(elegida.enlace) + '" target="_blank" rel="noopener">' + ic('abrir') + 'Abrir link público</a>' +
'</div></div>';
if (actualId === elegida.id && actualLink === elegida.enlace && cont.querySelector('iframe')) {
cont.querySelector('.tarjeta__cabeza').outerHTML = cabeza;
return;
}
actualId = elegida.id;
actualLink = elegida.enlace;
cont.innerHTML = '<div class="tarjeta">' + cabeza +
'<iframe class="en-vivo__marco' + (grande ? ' en-vivo__marco--grande' : '') + '" src="' + esc(elegida.enlace + (pantalla && elegida.id === operacionEnVivo ? '&pantalla=' + encodeURIComponent(pantalla) : '')) + '" title="Vista en vivo de la operación" allow="fullscreen; screen-wake-lock"></iframe></div>';
}
cont.addEventListener('click', function (e) {
var b = e.target.closest('[data-accion="rec"]');
if (!b) return;
var op = ((estado.tablero && estado.tablero.operaciones) || []).filter(function (o) { return o.id === b.dataset.id; })[0];
if (op) accionOperacion('rec', op);
});
cont.addEventListener('change', function (e) {
if (!e.target.matches('[data-selector]')) return;
operacionEnVivo = e.target.value;
pantalla = null;
if (grande) { estado.ignorarHash = true; location.hash = '#/en-vivo/' + operacionEnVivo; }
pintar(estado.tablero);
});
return { actualizar: pintar };
}
function vistaEnVivo(id, pantalla) {
if (id) operacionEnVivo = id;
ponerTitulo('En vivo', '<a class="boton" href="#/operaciones">Operaciones</a>');
var vivo = recuadroEnVivo(vista(), true, pantalla);
estado.alActualizar = vivo.actualizar;
if (estado.tablero) vivo.actualizar(estado.tablero);
else refrescarDatos();
}
var filtroGrabaciones = null;
function vistaGrabaciones(opId) {
filtroGrabaciones = opId || null;
ponerTitulo('Grabaciones', '');
vista().innerHTML = '<div id="g-resumen"></div><div id="g-lista"><div class="vacio"><span class="giro"></span></div></div>';
vista().addEventListener('change', function (e) {
if (e.target.id !== 'g-filtro') return;
estado.ignorarHash = true;
location.hash = '#/grabaciones' + (e.target.value ? '/' + e.target.value : '');
filtroGrabaciones = e.target.value || null;
cargar(true);
});
vista().addEventListener('click', function (e) {
var pliegue = e.target.closest('[data-plegar]');
if (pliegue && !e.target.closest('button, a')) {
plegados[pliegue.dataset.plegar] = !plegados[pliegue.dataset.plegar];
if (ultimoDato) pintar(ultimoDato);
return;
}
var prog = e.target.closest('[data-programar]');
if (prog) return modalPrograma(operacionActiva(prog.dataset.programar), function () { refrescarDatos(); setTimeout(function () { cargar(true); }, 300); });
var todos = e.target.closest('[data-rec-todos]');
if (todos) return recTodos(operacionActiva(todos.dataset.op), todos.dataset.recTodos === 'si');
var uno = e.target.closest('[data-rec-casilla]');
if (uno) return recPiloto(operacionActiva(uno.dataset.op), uno.dataset.recCasilla);
var b = e.target.closest('[data-borrar]');
if (!b) return;
confirmar({
titulo: 'Eliminar grabación',
mensaje: 'Se elimina del servidor el <strong>' + esc(b.dataset.nombre) + '</strong>. No se puede deshacer.',
boton: 'Eliminar',
peligro: true
}).then(function (si) {
if (!si) return;
return api('DELETE', '/grabaciones/' + b.dataset.borrar).then(function () { toast('Grabación eliminada'); cargar(true); });
}).catch(function (err) { toast(err.message, 'error'); });
});
var firma = '';
var ultimoDato = null;
function cargar(forzar) {
return api('GET', '/grabaciones').then(function (d) {
var recs = ((estado.tablero && estado.tablero.operaciones) || []).map(function (o) {
return o.id + ':' + o.titulo + ':' + o.casillas.map(function (c) { return c.id + (c.pilotoId || '-') + (c.grabar ? 'R' : ''); }).join('.') + JSON.stringify(o.programa);
}).join(',');
var f = JSON.stringify(d) + filtroGrabaciones + recs;
if (!forzar && f === firma) return;
firma = f;
ultimoDato = d;
ultimoDatoGrabaciones = d;
actualizarExportes(d);
pintar(d);
}).catch(function (e) { toast(e.message, 'error'); });
}
estado.alActualizar = function () { cargar(false); };
cargar(true);
function pintar(d) {
var r = document.getElementById('g-resumen');
var l = document.getElementById('g-lista');
if (!r || !l) return;
var disco = d.disco;
var usadoGrab = d.grabaciones.reduce(function (s, g) { return s + (g.estado === 'borrada' ? 0 : g.tamano); }, 0);
var ops = {};
((estado.tablero && estado.tablero.operaciones) || []).forEach(function (o) { ops[o.id] = o.titulo; });
d.grabaciones.forEach(function (g) { if (!ops[g.operacionId]) ops[g.operacionId] = g.operacionTitulo + (g.operacionExiste ? '' : ' (eliminada)'); });
if (!document.getElementById('g-almacen')) {
r.innerHTML = '<div id="g-avisos"></div>' +
'<div class="tarjeta"><div class="tarjeta__cuerpo resumen-rec">' +
'<div id="g-almacen" class="almacen"></div>' +
'<div class="resumen-rec__lado"><div class="resumen-rec__filtro" id="g-filtro-caja"></div>' +
'<div class="resumen-rec__reglas" id="g-reglas"></div></div>' +
'</div></div>';
}
document.getElementById('g-avisos').innerHTML =
(d.error ? '<div class="banner banner--error">' + ic('alerta') + '<span><strong>La grabación tiene un problema:</strong> ' + esc(d.error) + '. La transmisión en vivo no se ve afectada.</span></div>' : '') +
(disco && disco.aviso ? '<div class="banner banner--error">' + ic('alerta') + '<span>' + (disco.detenido ? '<strong>Sin espacio: la grabación está detenida.</strong> ' : '<strong>Queda poco espacio.</strong> ') + 'Descarga y elimina grabaciones que ya entregaste.</span></div>' : '');
document.getElementById('g-almacen').innerHTML = bloqueAlmacen(disco, d.grabaciones, usadoGrab);
var reglas = 'Cada vuelo se guarda tal como lo envía el dron (misma calidad). Un corte de menos de ' + (d.toleranciaMin >= 1 ? Math.round(d.toleranciaMin) + ' min' : Math.round(d.toleranciaMin * 60) + ' s') +
' sigue siendo el mismo vuelo; una cortinilla o un corte más largo inicia otro. Se eliminan solas <strong>' + d.diasConservacion + ' días después de finalizar la operación</strong>' +
(d.diasMaximos ? ', y como máximo <strong>' + d.diasMaximos + ' días</strong> después de grabadas aunque la operación siga activa' : '') + '.';
var $reglas = document.getElementById('g-reglas');
if ($reglas.innerHTML !== reglas) $reglas.innerHTML = reglas;
var filtroHtml = '<label for="g-filtro">Operación</label><select class="entrada" id="g-filtro"><option value="">Todas</option>' +
Object.keys(ops).map(function (id) { return '<option value="' + esc(id) + '"' + (id === filtroGrabaciones ? ' selected' : '') + '>' + esc(ops[id]) + '</option>'; }).join('') + '</select>';
var $filtro = document.getElementById('g-filtro-caja');
if ($filtro.dataset.html !== filtroHtml) { $filtro.innerHTML = filtroHtml; $filtro.dataset.html = filtroHtml; }
var activas = ((estado.tablero && estado.tablero.operaciones) || []).filter(function (o) {
return o.casillas.some(function (c) { return c.pilotoId; });
});
var grupos = [];
var porOp = {};
function grupo(id, titulo) {
if (!porOp[id]) { porOp[id] = { id: id, titulo: titulo, filas: [] }; grupos.push(porOp[id]); }
return porOp[id];
}
activas.forEach(function (o) { if (!filtroGrabaciones || o.id === filtroGrabaciones) grupo(o.id, o.titulo); });
d.grabaciones.filter(function (g) { return !filtroGrabaciones || g.operacionId === filtroGrabaciones; }).sort(function (a, b) {
return a.ubicacion.localeCompare(b.ubicacion, 'es', { numeric: true }) || a.pilotoNombre.localeCompare(b.pilotoNombre, 'es', { numeric: true }) || a.numero - b.numero;
}).forEach(function (g) { grupo(g.operacionId, ops[g.operacionId]).filas.push(g); });
if (!grupos.length) {
l.innerHTML = '<div class="tarjeta"><div class="vacio">' + ic('rec') + '<p>Aún no hay grabaciones.<br>Crea una operación y asígnale pilotos: aquí podrás grabar a cada uno.</p>' +
'<a class="boton boton--primario" href="#/operaciones">Ir a Operaciones</a></div></div>';
return;
}
l.innerHTML = grupos.map(function (gr) { return tarjetaOperacionRec(gr, operacionActiva(gr.id), d.diasConservacion); }).join('');
}
function recTodos(op, encender) {
if (!op) return;
confirmar(encender ? {
titulo: 'Grabar a todos los pilotos',
mensaje: 'Se empieza a grabar a <strong>todos los pilotos</strong> de <strong>' + esc(op.titulo) + '</strong> (los que ya graban siguen igual). La transmisión en vivo no se interrumpe.',
boton: 'Sí, grabar a todos'
} : {
titulo: 'Detener la grabación de todos',
mensaje: 'Se detiene el REC de <strong>todos los pilotos</strong> de <strong>' + esc(op.titulo) + '</strong>. Sus vuelos se cierran y quedan listos para descargar. La transmisión en vivo no se interrumpe.',
boton: 'Sí, detener todos',
peligro: true
}).then(function (si) {
if (!si) return;
return api('PUT', '/operaciones/' + op.id + '/grabar', { grabar: encender }).then(function () {
toast(encender ? 'REC activo para todos los pilotos' : 'Grabación detenida para todos');
refrescarDatos();
setTimeout(function () { cargar(true); }, 300);
});
}).catch(function (err) { toast(err.message, 'error'); });
}
function recPiloto(op, casillaId) {
var c = op && op.casillas.filter(function (x) { return x.id === casillaId; })[0];
var p = c && c.pilotoId && pilotoPorId(c.pilotoId);
if (!c || !p) return;
var encender = !c.grabar;
confirmar(encender ? {
titulo: 'Grabar a ' + p.nombre,
mensaje: '¿Empezar a grabar a <strong>' + esc(p.nombre) + '</strong> en <strong>' + esc(c.ubicacion) + '</strong>? Cada vuelo se guardará aparte. La transmisión en vivo no se interrumpe.',
boton: 'Sí, grabar'
} : {
titulo: 'Detener la grabación de ' + p.nombre,
mensaje: 'Se cierra el vuelo de <strong>' + esc(p.nombre) + '</strong> en <strong>' + esc(c.ubicacion) + '</strong> y queda listo para descargar. Los demás pilotos siguen igual.',
boton: 'Sí, detener',
peligro: true
}).then(function (si) {
if (!si) return;
return api('PUT', '/operaciones/' + op.id + '/casillas/' + c.id + '/grabar', { grabar: encender }).then(function () {
toast(encender ? 'Grabando a ' + p.nombre : 'Grabación de ' + p.nombre + ' detenida');
refrescarDatos();
setTimeout(function () { cargar(true); }, 300);
});
}).catch(function (err) { toast(err.message, 'error'); });
}
}
function operacionActiva(id) {
return ((estado.tablero && estado.tablero.operaciones) || []).filter(function (o) { return o.id === id; })[0] || null;
}
function botonesRecTodos(op) {
var conPiloto = op.casillas.filter(function (c) { return c.pilotoId; });
var grabando = conPiloto.filter(function (c) { return c.grabar; }).length;
return (grabando < conPiloto.length
? '<button class="boton boton--chico boton--rojo" data-rec-todos="si" data-op="' + esc(op.id) + '" title="Empieza a grabar a todos los pilotos de la operación">' + ic('rec') + 'Grabar todos</button>' : '') +
(grabando
? '<button class="boton boton--chico boton--peligro" data-rec-todos="no" data-op="' + esc(op.id) + '" title="Cierra los vuelos de todos para poder descargarlos">' + ic('rec') + 'Detener todos</button>' : '');
}
function botonRecPiloto(op, c) {
var p = pilotoPorId(c.pilotoId);
var quien = p ? p.nombre : 'este piloto';
return c.grabar
? '<button class="boton boton--chico boton--rec activo" data-rec-casilla="' + esc(c.id) + '" data-op="' + esc(op.id) + '" title="Detener la grabación de ' + esc(quien) + ' (su vuelo queda listo para descargar)">' + ic('rec') +
'<span class="cronometro" data-cronometro="' + esc(c.grabarDesde) + '">' + cronometro(c.grabarDesde) + '</span> · Detener</button>'
: '<button class="boton boton--chico boton--rec" data-rec-casilla="' + esc(c.id) + '" data-op="' + esc(op.id) + '" title="Grabar a ' + esc(quien) + '">' + ic('rec') + 'REC</button>';
}
var exportesPorClave = {};
var ultimoDatoGrabaciones = null;
var topeZip = 10 * 1024 * 1024 * 1024;
var autoDescargar = {};
var loteAbierto = null;
var topesRec = {}, topeMs = 6 * 3600e3, avisoTopeMs = 5.5 * 3600e3;
function actualizarExportes(d) {
exportesPorClave = {};
(d.exportes || []).forEach(function (x) { exportesPorClave[x.clave] = x; });
if (d.topeZip) topeZip = d.topeZip;
topesRec = d.topes || {};
if (d.topeMs) { topeMs = d.topeMs; avisoTopeMs = d.avisoTopeMs; }
(d.exportes || []).forEach(function (x) {
if (!autoDescargar[x.id]) return;
if (x.estado === 'lista') { delete autoDescargar[x.id]; descargarArchivo(x.url); toast('Descargando ' + x.nombre); }
if (x.estado === 'error') { delete autoDescargar[x.id]; toast(x.error, 'error'); }
});
if (loteAbierto) pintarLote();
}
function descargarArchivo(url) {
var a = document.createElement('a');
a.href = url; a.download = ''; a.style.display = 'none';
document.body.appendChild(a); a.click(); a.remove();
}
function botonExporte(x, pedir, texto, primario, titulo) {
var clase = 'boton boton--chico' + (primario ? ' boton--primario' : '');
if (!x || x.estado === 'error') {
return '<button class="' + clase + '" ' + pedir + ' title="' + esc(x && x.error ? 'No se pudo: ' + x.error + ' · toca para reintentar' : titulo) + '">' +
ic(x ? 'refrescar' : 'descargar') + esc(x ? 'Reintentar' : texto) + '</button>';
}
if (x.estado === 'cola') return '<button class="boton boton--chico" disabled title="Se prepara una descarga a la vez">' + ic('reloj') + 'En cola' + (x.enCola ? ' (' + x.enCola + ')' : '') + '</button>';
if (x.estado === 'preparando') {
return '<button class="boton boton--chico boton--avance" disabled style="--avance:' + x.progreso + '%" title="Preparando el archivo en el servidor">' +
'<span>Preparando ' + Math.floor(x.progreso) + ' %</span></button>';
}
return '<a class="boton boton--chico boton--listo" href="' + esc(x.url) + '" download title="Listo · ' + esc(tamanoTexto(x.tamano)) + '. Baja al instante y, si se corta internet, la descarga puede reanudarse.">' +
ic('ok') + esc(texto) + (/^MP4$/.test(texto) ? ' listo' : '') + '</a>';
}
function botonMp4(g) {
return botonExporte(exportesPorClave['mp4:' + g.id], 'data-preparar-mp4="' + esc(g.id) + '"', 'MP4', true, 'Preparar el MP4 en la calidad original y descargarlo');
}
function botonLote(opId, pilotoId, vuelos, texto, primario, enCurso) {
var listas = vuelos.filter(function (g) { return g.estado === 'lista'; });
var total = listas.reduce(function (s, g) { return s + (g.tamano || 0); }, 0);
var datosLote = 'data-op="' + esc(opId) + '"' + (pilotoId ? ' data-piloto="' + esc(pilotoId) + '"' : '');
if (total > topeZip) {
return '<button class="boton boton--chico' + (primario ? ' boton--primario' : '') + '" data-lote ' + datosLote +
' title="Son ' + esc(tamanoTexto(total)) + ': se descargan como MP4 separados, cada uno reanudable">' + ic('descargar') + esc(texto) + '</button>';
}
var x = exportesPorClave['zip:' + opId + (pilotoId ? ':' + pilotoId : '')];
var ids = listas.map(function (g) { return g.id; }).sort().join(',');
if (x && x.grabaciones.slice().sort().join(',') !== ids) x = null;
return botonExporte(x, 'data-preparar-zip ' + datosLote, texto, primario,
'Un ZIP con los MP4 de ' + (pilotoId ? 'sus vuelos' : 'todos los pilotos') + ' (' + tamanoTexto(total) + ')' + (enCurso ? '; los que se están grabando no se incluyen' : ''));
}
function pedirMp4(gid) {
return api('POST', '/grabaciones/' + gid + '/preparar').then(function (x) {
exportesPorClave[x.clave] = x;
if (x.estado === 'lista') { descargarArchivo(x.url); return x; }
autoDescargar[x.id] = true;
return x;
});
}
function pedirZip(opId, pilotoId) {
return api('POST', '/operaciones/' + opId + '/preparar-zip', { pilotoId: pilotoId || null }).then(function (x) {
exportesPorClave[x.clave] = x;
if (x.estado === 'lista') descargarArchivo(x.url);
else { autoDescargar[x.id] = true; toast('Preparando el ZIP en el servidor: la descarga empieza sola al terminar'); }
}, function (e) {
if (/tope del ZIP/.test(e.message)) abrirLote(opId, pilotoId); else throw e;
});
}
function vuelosDelLote() {
var d = ultimoDatoGrabaciones;
if (!d || !loteAbierto) return [];
return d.grabaciones.filter(function (g) {
return g.estado === 'lista' && g.operacionId === loteAbierto.opId && (!loteAbierto.pilotoId || g.pilotoId === loteAbierto.pilotoId);
}).sort(function (a, b) { return a.ubicacion.localeCompare(b.ubicacion, 'es', { numeric: true }) || a.pilotoNombre.localeCompare(b.pilotoNombre, 'es', { numeric: true }) || a.numero - b.numero; });
}
function pintarLote() {
var cont = loteAbierto && loteAbierto.modal.el.querySelector('#lote-lista');
if (!cont) { loteAbierto = null; return; }
var vuelos = vuelosDelLote();
var total = vuelos.reduce(function (s, g) { return s + (g.tamano || 0); }, 0);
var listos = vuelos.filter(function (g) { var x = exportesPorClave['mp4:' + g.id]; return x && x.estado === 'lista'; }).length;
loteAbierto.modal.el.querySelector('#lote-resumen').textContent = vuelos.length + ' vuelos · ' + tamanoTexto(total) + ' · ' + listos + ' listos para descargar';
cont.innerHTML = vuelos.map(function (g) {
return '<div class="lote-fila"><div><span><strong>' + esc(g.ubicacion) + '</strong> · ' + esc(g.pilotoNombre) + ' · Vuelo ' + g.numero + '</span>' +
'<span class="secundario">' + esc(duracionTexto(g.duracionMs)) + ' · ' + esc(tamanoTexto(g.tamano)) + '</span></div>' + botonMp4(g) + '</div>';
}).join('') || '<p class="secundario">No hay vuelos listos.</p>';
}
function abrirLote(opId, pilotoId) {
var m = abrirModal({
titulo: 'Descargar por vuelos',
ancho: true,
cuerpo: '<p class="ayuda" style="margin-top:0">El lote supera el tope del ZIP (' + tamanoTexto(topeZip) + '), así que cada vuelo se descarga como su propio MP4. ' +
'El servidor los prepara de uno en uno y cada descarga empieza sola al quedar lista. Si se corta internet, el navegador puede reanudarla; si falla uno, se reintenta solo ese.</p>' +
'<p class="lote-resumen" id="lote-resumen"></p><div class="lote-lista" id="lote-lista"></div>',
botones: [
{ texto: 'Cerrar' },
{ texto: 'Preparar todos', clase: 'boton--primario', icono: 'descargar', accion: function () {
var pendientes = vuelosDelLote().filter(function (g) { var x = exportesPorClave['mp4:' + g.id]; return !x || x.estado === 'error'; });
if (!pendientes.length) { toast('Ya están todos pedidos'); return false; }
return pendientes.reduce(function (p, g) { return p.then(function () { return pedirMp4(g.id); }); }, Promise.resolve()).then(function () {
toast(pendientes.length + ' vuelos en preparación: se descargan solos, uno tras otro');
pintarLote();
return false;
});
} }
],
alCerrar: function () { loteAbierto = null; }
});
loteAbierto = { opId: opId, pilotoId: pilotoId || null, modal: m };
pintarLote();
}
document.addEventListener('click', function (e) {
var mp4 = e.target.closest('[data-preparar-mp4]');
if (mp4) {
mp4.disabled = true;
pedirMp4(mp4.dataset.prepararMp4).then(function (x) {
if (x.estado !== 'lista') toast('Preparando el MP4 en el servidor: la descarga empieza sola al terminar');
if (loteAbierto) pintarLote();
}).catch(function (err) { mp4.disabled = false; toast(err.message, 'error'); });
return;
}
var zip = e.target.closest('[data-preparar-zip]');
if (zip) {
zip.disabled = true;
pedirZip(zip.dataset.op, zip.dataset.piloto).catch(function (err) { zip.disabled = false; toast(err.message, 'error'); });
return;
}
var piloto = e.target.closest('[data-preparar-piloto]');
if (piloto) {
piloto.disabled = true;
api('POST', '/operaciones/' + piloto.dataset.op + '/pilotos/' + piloto.dataset.piloto + '/preparar-mp4').then(function (x) {
exportesPorClave[x.clave] = x;
if (x.estado === 'lista') descargarArchivo(x.url);
else { autoDescargar[x.id] = true; toast('Preparando el MP4 del piloto: la descarga empieza sola al terminar'); }
}).catch(function (err) { piloto.disabled = false; toast(err.message, 'error'); });
return;
}
var lote = e.target.closest('[data-lote]');
if (lote) abrirLote(lote.dataset.op, lote.dataset.piloto);
});
var plegados = {};
function bloqueAlmacen(disco, grabaciones, usadoGrab) {
var vigentes = grabaciones.filter(function (g) { return g.estado !== 'borrada'; });
if (!disco || !disco.total) {
return '<div class="almacen__cabeza"><span class="etiqueta">Almacenamiento</span></div><p class="secundario">No se pudo leer el disco del servidor.</p>' +
'<div class="almacen__leyenda"><span><i class="almacen__punto almacen__punto--rec"></i>Grabaciones <strong>' + tamanoTexto(usadoGrab) + '</strong> · ' + vigentes.length + ' vuelo(s)</span></div>';
}
var total = disco.total, libre = Math.max(0, disco.libre);
var otros = Math.max(0, total - libre - usadoGrab);
var pct = function (b) { return (b / total) * 100; };
var ancho = function (b) { return b > 0 ? 'max(3px, ' + pct(b).toFixed(3) + '%)' : '0'; };
var pLibre = Math.round(pct(libre));
var bytes = 0, seg = 0;
vigentes.forEach(function (g) { if (g.tamano > 0 && g.duracionMs > 10000) { bytes += g.tamano; seg += g.duracionMs / 1000; } });
var pilotos = 0;
((estado.tablero && estado.tablero.operaciones) || []).forEach(function (o) { o.casillas.forEach(function (c) { if (c.pilotoId) pilotos++; }); });
var alcance = '';
if (seg > 30 && bytes > 0) {
var horas = libre / (bytes / seg) / 3600 / Math.max(1, pilotos);
alcance = '<div class="almacen__alcance">' + ic('reloj') + 'Alcanza para unas <strong>' + (horas >= 100 ? Math.round(horas).toLocaleString('es-CO') : horas.toFixed(1)) + ' h</strong> de grabación' +
(pilotos > 1 ? ' con los ' + pilotos + ' pilotos a la vez' : '') + ', a la calidad actual.</div>';
}
return '<div class="almacen__cifras">' +
'<div><span class="etiqueta">Espacio libre</span><strong class="' + (disco.aviso ? 'aviso' : '') + '">' + tamanoTexto(libre) + '</strong><span class="secundario">de ' + tamanoTexto(total) + ' · ' + pLibre + ' % libre</span></div>' +
'<div><span class="etiqueta">Grabaciones guardadas</span><strong>' + tamanoTexto(usadoGrab) + '</strong><span class="secundario">' + vigentes.length + ' vuelo(s)</span></div>' +
'</div>' +
'<div class="almacen__barra" role="img" aria-label="Grabaciones ' + tamanoTexto(usadoGrab) + ', otros ' + tamanoTexto(otros) + ', libre ' + tamanoTexto(libre) + '">' +
'<span class="almacen__seg almacen__seg--rec" style="width:' + ancho(usadoGrab) + '" title="Grabaciones: ' + tamanoTexto(usadoGrab) + '"></span>' +
'<span class="almacen__seg almacen__seg--otros" style="width:' + ancho(otros) + '" title="Sistema y otros archivos: ' + tamanoTexto(otros) + '"></span>' +
'</div>' +
'<div class="almacen__leyenda">' +
'<span><i class="almacen__punto almacen__punto--rec"></i>Grabaciones <strong>' + tamanoTexto(usadoGrab) + '</strong></span>' +
'<span><i class="almacen__punto almacen__punto--otros"></i>Sistema y otros <strong>' + tamanoTexto(otros) + '</strong></span>' +
'<span><i class="almacen__punto almacen__punto--libre"></i>Libre <strong>' + tamanoTexto(libre) + '</strong></span>' +
'</div>' + alcance;
}
function textoProgramaCorto(pr) {
var f = function (t) { return fechaHora(t + ':00-05:00'); };
return pr.modo === 'diario' ? 'Todos los días de ' + pr.inicio + ' a ' + pr.fin : 'Del ' + f(pr.inicio) + ' al ' + f(pr.fin);
}
function lineaPrograma(op) {
var pr = op.programa;
if (!pr) return '';
var n = pr.casillas.length;
var estadoTxt = pr.proximo
? (pr.proximo.accion === 'termina' ? '<span class="prog-linea__vivo">grabando</span> · termina ' : 'empieza ') + esc(fechaHora(pr.proximo.en))
: 'en pausa (operación finalizada)';
return '<span class="prog-linea" data-programar="' + esc(op.id) + '" title="Cambiar la programación">' + ic('reloj') +
'<span>Programada: ' + esc(textoProgramaCorto(pr)) + ' · ' + n + ' piloto' + (n === 1 ? '' : 's') + ' · ' + estadoTxt + '</span></span>';
}
function botonProgramar(op) {
return '<button class="boton boton--chico" data-programar="' + esc(op.id) + '" title="Grabar automáticamente a una hora">' + ic('reloj') +
(op.programa ? 'Programación' : 'Programar') + '</button>';
}
function hoyColombia(dias) {
return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Bogota' }).format(new Date(Date.now() + (dias || 0) * 864e5));
}
function modalPrograma(op, despues) {
if (!op) return;
var pr = op.programa;
var modo = pr ? pr.modo : 'diario';
var conPiloto = op.casillas.filter(function (c) { return c.pilotoId && pilotoPorId(c.pilotoId); });
var elegidas = pr ? pr.casillas : conPiloto.map(function (c) { return c.id; });
var diaIni = pr && pr.modo === 'unaVez' ? pr.inicio.slice(0, 10) : hoyColombia();
var diaFin = pr && pr.modo === 'unaVez' ? pr.fin.slice(0, 10) : hoyColombia();
var horaIni = pr ? pr.inicio.slice(-5) : '14:00';
var horaFin = pr ? pr.fin.slice(-5) : '21:00';
var botones = [{ texto: 'Cancelar' }];
if (pr) botones.push({ texto: 'Quitar programación', clase: 'boton--peligro', accion: function () {
return api('DELETE', '/operaciones/' + op.id + '/programa').then(function () { toast('Programación quitada'); despues(); });
} });
botones.push({ texto: 'Guardar', clase: 'boton--primario', icono: 'reloj', accion: function (m) {
var modoSel = m.querySelector('#pr-modo .activo').dataset.modo;
var hi = m.querySelector('#pr-hora-ini').value, hf = m.querySelector('#pr-hora-fin').value;
var cuerpo = {
modo: modoSel,
inicio: modoSel === 'diario' ? hi : m.querySelector('#pr-dia-ini').value + 'T' + hi,
fin: modoSel === 'diario' ? hf : m.querySelector('#pr-dia-fin').value + 'T' + hf,
casillas: [].map.call(m.querySelectorAll('#pr-pilotos input:checked'), function (x) { return x.value; })
};
return api('PUT', '/operaciones/' + op.id + '/programa', cuerpo).then(function (r) {
var p = r.programa && r.programa.proximo;
toast(p ? (p.accion === 'termina' ? 'Programada: ya está grabando, termina ' : 'Programada: empieza ') + fechaHora(p.en) : 'Grabación programada');
despues();
});
} });
abrirModal({
titulo: 'Programar grabación',
cuerpo:
'<div class="formulario">' +
'<p class="ayuda" style="margin:0">' + esc(op.titulo) + ' · hora de Colombia. Al llegar la hora de inicio empieza a grabar a los pilotos elegidos y a la hora de fin los detiene. En medio puedes grabar o detener a cualquiera a mano.</p>' +
'<div class="campo"><label>¿Cuándo?</label><div class="selector-si-no" id="pr-modo">' +
'<button type="button" data-modo="diario" class="' + (modo === 'diario' ? 'activo' : '') + '">Todos los días</button>' +
'<button type="button" data-modo="unaVez" class="' + (modo === 'unaVez' ? 'activo' : '') + '">Una sola vez</button>' +
'</div></div>' +
'<div class="prog-horas">' +
'<div class="campo"><label>Empieza</label><div class="prog-fila">' +
'<input class="entrada" type="date" id="pr-dia-ini" value="' + esc(diaIni) + '"' + (modo === 'diario' ? ' hidden' : '') + '>' +
'<input class="entrada" type="time" id="pr-hora-ini" value="' + esc(horaIni) + '"></div></div>' +
'<div class="campo"><label>Termina</label><div class="prog-fila">' +
'<input class="entrada" type="date" id="pr-dia-fin" value="' + esc(diaFin) + '"' + (modo === 'diario' ? ' hidden' : '') + '>' +
'<input class="entrada" type="time" id="pr-hora-fin" value="' + esc(horaFin) + '"></div></div>' +
'</div>' +
'<span class="ayuda" id="pr-ayuda-modo">' + (modo === 'diario' ? 'Se repite cada día mientras la operación esté activa. Si la hora de fin es menor, termina al día siguiente.' : 'Se cumple una vez y luego se borra sola.') + '</span>' +
'<div class="campo"><label>Pilotos que se graban</label><div class="prog-pilotos" id="pr-pilotos">' +
(conPiloto.length ? conPiloto.map(function (c) {
var p = pilotoPorId(c.pilotoId);
return '<label class="prog-piloto"><input type="checkbox" value="' + esc(c.id) + '"' + (elegidas.indexOf(c.id) !== -1 ? ' checked' : '') + '>' +
'<span><strong>' + esc(c.ubicacion) + '</strong> · ' + esc(p.nombre) + ' <span class="secundario">Canal ' + p.canal + '</span></span></label>';
}).join('') : '<span class="ayuda">Esta operación no tiene pilotos asignados.</span>') +
'</div></div>' +
'<span class="ayuda">Si guardas dentro del horario, la grabación empieza de inmediato.</span>' +
'<div class="error-form"></div>' +
'</div>',
alAbrir: function (m) {
m.querySelector('#pr-modo').addEventListener('click', function (e) {
var b = e.target.closest('[data-modo]');
if (!b) return;
this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('activo', x === b); });
var diario = b.dataset.modo === 'diario';
m.querySelector('#pr-dia-ini').hidden = diario;
m.querySelector('#pr-dia-fin').hidden = diario;
m.querySelector('#pr-ayuda-modo').textContent = diario
? 'Se repite cada día mientras la operación esté activa. Si la hora de fin es menor, termina al día siguiente.'
: 'Se cumple una vez y luego se borra sola.';
});
},
botones: botones
});
}
function tarjetaOperacionRec(gr, op, dias) {
var bloques = [];
var porPiloto = {};
function bloque(pid, nombre, ubicacion, canal) {
if (!porPiloto[pid]) { porPiloto[pid] = { pilotoId: pid, nombre: nombre, ubicacion: ubicacion, canal: canal, vuelos: [], casilla: null }; bloques.push(porPiloto[pid]); }
return porPiloto[pid];
}
if (op) op.casillas.forEach(function (c) {
var p = c.pilotoId && pilotoPorId(c.pilotoId);
if (p) bloque(p.id, p.nombre, c.ubicacion, p.canal).casilla = c;
});
gr.filas.forEach(function (g) { bloque(g.pilotoId, g.pilotoNombre, g.ubicacion, g.canal).vuelos.push(g); });
bloques.forEach(function (b) { b.vuelos.sort(function (x, y) { return x.numero - y.numero; }); });
bloques.sort(function (a, b) { return a.ubicacion.localeCompare(b.ubicacion, 'es', { numeric: true }) || a.nombre.localeCompare(b.nombre, 'es', { numeric: true }); });
var total = gr.filas.length;
var listas = gr.filas.filter(function (g) { return g.estado === 'lista'; }).length;
var enCurso = gr.filas.filter(function (g) { return g.estado === 'grabando' || g.estado === 'cortada'; }).length;
var vence = gr.filas.filter(function (g) { return g.vence && g.estado !== 'borrada'; }).map(function (g) { return g.vence; }).sort()[0];
var todo = listas ? botonLote(gr.id, null, gr.filas, 'Descargar todo (' + listas + ')', true, enCurso) : '';
return '<div class="tarjeta"><div class="tarjeta__cabeza"><div class="rec-titulo"><h2>' + esc(gr.titulo) + '</h2>' +
'<span class="sub">' + total + ' vuelo(s) · ' + (vence ? 'se eliminan el ' + esc(fechaHora(vence)) : 'se eliminan ' + dias + ' días después de finalizar la operación') + '</span>' +
(op ? lineaPrograma(op) : '') + '</div>' +
(op || todo ? '<div class="acciones">' + todo + (op ? botonProgramar(op) + botonesRecTodos(op) : '') + '</div>' : '') + '</div>' +
'<div class="tabla-desplazable"><table class="tabla tabla-rec"><thead><tr><th>Vuelo</th><th>Inicio</th><th>Duración</th><th>Tamaño</th><th>Estado</th><th style="text-align:right">Archivo</th></tr></thead>' +
bloques.map(function (b) { return bloquePilotoRec(gr.id, op, b); }).join('') +
'</table></div></div>';
}
function bloquePilotoRec(opId, op, b) {
var clave = opId + ':' + b.pilotoId;
var plegado = !!plegados[clave];
var p = pilotoPorId(b.pilotoId);
var vivo = p && p.estado && p.estado.enVivo;
var listas = b.vuelos.filter(function (g) { return g.estado === 'lista'; }).length;
var abiertos = b.vuelos.some(function (g) { return g.estado === 'grabando' || g.estado === 'cortada'; });
var t = topesRec[opId + ':' + b.pilotoId] || { grabadoMs: 0 };
var contador = b.vuelos.length || t.grabadoMs
? '<span class="rec-horas' + (t.tope ? ' tope' : t.grabadoMs >= avisoTopeMs ? ' aviso' : '') + '" title="Tiempo grabado en esta operación, sin contar los cortes de señal. Al llegar al tope se detiene solo su grabación (el directo sigue).">' +
ic('reloj') + duracionTexto(t.grabadoMs) + ' de ' + duracionTexto(topeMs) + (t.tope ? ' · tope alcanzado' : '') + '</span>'
: '';
var rec = op && b.casilla
? (t.tope && !b.casilla.grabar
? '<button class="boton boton--chico" disabled title="Llegó al tope de horas grabadas en esta operación; el directo sigue">' + ic('rec') + 'Tope ' + duracionTexto(topeMs) + '</button>'
: botonRecPiloto(op, b.casilla))
: '';
var mp4Piloto = listas && !abiertos
? botonExporte(exportesPorClave['piloto:' + opId + ':' + b.pilotoId], 'data-preparar-piloto data-op="' + esc(opId) + '" data-piloto="' + esc(b.pilotoId) + '"',
'MP4 del piloto', true, 'Un solo MP4 con todos sus vuelos unidos en orden (hasta ' + duracionTexto(topeMs) + ')')
: listas ? '<button class="boton boton--chico" disabled title="Detén su REC para armar su MP4">' + ic('descargar') + 'MP4 del piloto</button>' : '';
var tramosLink = b.vuelos.length
? '<a class="boton boton--chico" href="/api/operaciones/' + esc(opId) + '/pilotos/' + esc(b.pilotoId) + '/tramos.txt" download title="Lista aparte con las horas de corte y regreso">' + ic('reloj') + 'Tramos</a>'
: '';
var acciones = rec + mp4Piloto + tramosLink;
var cabeza = '<tr class="rec-grupo' + (plegado ? ' plegado' : '') + '" data-plegar="' + esc(clave) + '" title="' + (plegado ? 'Mostrar' : 'Ocultar') + ' sus vuelos">' +
'<td colspan="5"><div class="rec-grupo__quien">' +
'<span class="rec-grupo__flecha">' + ic('abajo') + '</span>' +
'<strong>' + esc(b.ubicacion) + '</strong><span class="rec-grupo__sep">·</span>' + esc(b.nombre) +
'<span class="secundario">Canal ' + b.canal + (op && b.casilla ? (vivo ? ' · <span class="rec-grupo__vivo">transmitiendo</span>' : ' · sin señal') : '') + ' · ' +
(b.vuelos.length ? b.vuelos.length + ' vuelo(s)' : (b.casilla && b.casilla.grabar ? 'esperando la señal del dron' : 'sin vuelos grabados')) + '</span>' +
contador +
'</div></td>' +
'<td><div class="acciones">' + acciones + '</div></td></tr>';
return '<tbody class="rec-bloque">' + cabeza + (plegado ? '' : b.vuelos.map(filaVuelo).join('')) + '</tbody>';
}
function filaVuelo(g) {
var nombre = 'vuelo ' + g.numero + ' de ' + g.pilotoNombre + ' en ' + g.ubicacion;
var estadoClase = { grabando: 'estado--vivo', cortada: 'estado--pausa', lista: 'estado--listo', borrada: 'estado--apagado', error: 'estado--error' }[g.estado] || '';
var estadoTexto = g.estado === 'lista' ? 'Lista' : g.estadoTexto;
var detalle = g.error || g.aviso || (g.microcortes ? g.microcortes + ' microcorte(s) unidos' : '');
if (g.estado === 'borrada' && g.borrado) detalle = 'Eliminada ' + fechaHora(g.borrado.en);
var ayuda = g.estado === 'lista' && g.cierre ? ' title="Se cerró por: ' + esc(g.cierre) + '"' : '';
var acciones = '';
if (g.estado === 'lista') {
acciones = botonMp4(g) +
'<button class="boton boton--chico boton--icono boton--peligro" data-borrar="' + esc(g.id) + '" data-nombre="' + esc(nombre) + '" title="Eliminar ya">' + ic('eliminar') + '</button>';
} else if (g.estado === 'error' && !g.borrado) {
acciones = '<button class="boton boton--chico boton--icono boton--peligro" data-borrar="' + esc(g.id) + '" data-nombre="' + esc(nombre) + '" title="Eliminar">' + ic('eliminar') + '</button>';
} else if (g.estado === 'error') {
acciones = '<button class="boton boton--chico" data-borrar="' + esc(g.id) + '" data-nombre="' + esc(nombre) + '">' + ic('refrescar') + 'Reintentar</button>';
} else if (g.estado === 'grabando' || g.estado === 'cortada') {
acciones = '<span class="secundario">Detén su REC para descargar</span>';
}
return '<tr class="rec-vuelo' + (g.estado === 'borrada' ? ' tenue' : '') + '">' +
'<td>Vuelo ' + g.numero + '</td>' +
'<td>' + esc(fechaHora(g.inicio)) + '</td>' +
'<td>' + esc(duracionTexto(g.duracionMs)) + '</td>' +
'<td>' + (g.tamano ? tamanoTexto(g.tamano) : '—') + '</td>' +
'<td><span class="estado ' + estadoClase + '"' + ayuda + '>' + esc(estadoTexto) + '</span>' + (detalle ? '<div class="secundario">' + esc(detalle) + '</div>' : '') + '</td>' +
'<td><div class="acciones">' + acciones + '</div></td></tr>';
}
function tamanoTexto(b) {
if (!b) return '0 MB';
if (b >= 1e9) return (b / 1e9).toFixed(1) + ' GB';
return Math.max(1, Math.round(b / 1e6)) + ' MB';
}
function duracionTexto(ms) {
var s = Math.round(ms / 1000);
var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
return h ? h + ' h ' + m + ' min' : m ? m + ' min ' + (x < 10 ? '0' : '') + x + ' s' : x + ' s';
}
function vistaAjustes() {
ponerTitulo('Ajustes', '');
vista().innerHTML =
'<div class="rejilla-ajustes">' +
'<div class="editor__columna">' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Dirección para los pilotos</h2></div><div class="tarjeta__cuerpo formulario">' +
'<div class="campo"><label for="a-host">Dominio o IP del servidor</label><input class="entrada" id="a-host" placeholder="Ej: vivo.example.com">' +
'<span class="ayuda">Es la dirección que llevan los links RTMP de los celulares. En el servidor real: el dominio. En pruebas en la red local: la IP del PC.</span></div>' +
'<div class="campo"><label>Así se verá el link</label><span class="codigo-link" id="a-ejemplo"></span></div>' +
'<div><button class="boton boton--primario" id="a-guardar-host">Guardar</button></div>' +
'</div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Logo del panel</h2><span class="sub">Arriba a la izquierda y en la entrada</span></div><div class="tarjeta__cuerpo">' +
'<div class="subida-logo"><div class="subida-logo__vista" id="a-logo-vista">' + ic('imagen') + '</div>' +
'<div class="subida-logo__acciones"><button class="boton boton--chico" id="a-logo-subir">' + ic('subir') + 'Subir logo</button>' +
'<button class="boton boton--chico boton--fantasma" id="a-logo-quitar" hidden>' + ic('eliminar') + 'Quitar</button>' +
'<span class="ayuda">PNG, JPG o WEBP · máximo 2 MB. Solo se ve en el panel, no en la página pública.</span></div></div>' +
'<input type="file" id="a-logo-archivo" accept="image/png,image/jpeg,image/webp" hidden>' +
'</div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Tráfico del mes</h2><span class="sub">Salida de vídeo hacia los espectadores</span></div><div class="tarjeta__cuerpo" id="a-trafico"></div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Sistema</h2></div><div class="tarjeta__cuerpo formulario">' +
'<div style="color:var(--suave)">Versión <strong id="a-version"></strong> · Sesión iniciada como <strong>' + esc(estado.usuario) + '</strong></div>' +
'<div><button class="boton" id="a-salir">' + ic('salir') + 'Cerrar sesión</button></div>' +
'</div></div>' +
'</div>' +
'<div class="editor__columna">' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Usuarios</h2><span class="sub">Pueden entrar al panel</span></div><div id="a-usuarios" class="tarjeta__cuerpo--lista"></div></div>' +
'<div class="tarjeta"><div class="tarjeta__cabeza"><h2>Crear usuario</h2></div><div class="tarjeta__cuerpo">' +
'<form class="formulario" id="a-form-usuario" autocomplete="off">' +
'<div class="campo"><label for="a-u">Usuario</label><input class="entrada" id="a-u" autocomplete="off" maxlength="64"><span class="ayuda">3 a 64 caracteres: letras, números, punto, guion o @ (puede ser un correo).</span></div>' +
'<div class="fila-campos">' +
'<div class="campo"><label for="a-c1">Contraseña</label><input class="entrada" id="a-c1" type="password" autocomplete="new-password"></div>' +
'<div class="campo"><label for="a-c2">Confirmar</label><input class="entrada" id="a-c2" type="password" autocomplete="new-password"></div>' +
'</div><span class="ayuda" style="margin-top:-8px">Mínimo 8 caracteres.</span>' +
'<div class="error-form" id="a-error-usuario"></div>' +
'<div><button class="boton boton--primario" type="submit">' + ic('usuario') + 'Crear usuario</button></div>' +
'</form></div></div>' +
'</div>' +
'</div>';
var $host = document.getElementById('a-host');
function pintarEjemplo() {
document.getElementById('a-ejemplo').textContent = 'rtmp://' + ($host.value.trim() || $host.placeholder.replace('Ej: ', '')) + '/live/c1-••••••';
}
$host.addEventListener('input', pintarEjemplo);
document.getElementById('a-salir').addEventListener('click', salir);
function cargarAjustes() {
return api('GET', '/ajustes').then(function (a) {
estado.ajustes = a;
$host.value = a.hostRtmp || '';
$host.placeholder = 'Ej: ' + (a.hostSugerido || 'vivo.example.com');
document.getElementById('a-version').textContent = a.version;
pintarEjemplo();
var t = a.trafico;
var nivel = t.porcentaje >= 85 ? 'critico' : t.porcentaje >= 70 ? 'alto' : '';
document.getElementById('a-trafico').innerHTML =
'<div class="kpi__valor">' + bytesTexto(t.bytes) + ' <small>de 10 TB (' + t.porcentaje.toFixed(2) + ' %)</small></div>' +
'<div class="barra-uso ' + nivel + '" style="margin-top:10px"><span style="width:' + Math.min(100, Math.max(0.5, t.porcentaje)) + '%"></span></div>' +
'<p class="ayuda" style="margin-top:10px;color:var(--tenue);font-size:12.5px">Estimado por el servidor de vídeo.</p>' +
(t.historial && t.historial.length ? '<div class="historial-trafico">' + t.historial.map(function (h) {
return '<div><span>' + esc(h.mes) + '</span><strong>' + bytesTexto(h.bytes) + '</strong></div>';
}).join('') + '</div>' : '');
});
}
document.getElementById('a-guardar-host').addEventListener('click', function () {
api('PUT', '/ajustes', { hostRtmp: $host.value }).then(function (r) {
estado.ajustes.hostRtmp = r.hostRtmp;
toast('Dirección guardada. Los links de los pilotos ya la usan.');
}).catch(function (e) { toast(e.message, 'error'); });
});
function cargarUsuarios() {
return api('GET', '/usuarios').then(function (r) {
document.getElementById('a-usuarios').innerHTML = r.usuarios.map(function (u) {
return '<div class="fila-usuario"><div class="avatar">' + esc(u.usuario.charAt(0)) + '</div>' +
'<div class="info"><strong>' + esc(u.usuario) + (u.yo ? ' <span class="insignia insignia--canal">Tú</span>' : '') + '</strong>' +
'<span>Creado ' + esc(fechaHora(u.creado)) + '</span></div>' +
'<button class="boton boton--chico" data-clave="' + esc(u.usuario) + '">' + ic('llave') + 'Cambiar contraseña</button>' +
(u.yo ? '' : '<button class="boton boton--chico boton--icono boton--peligro" data-borrar="' + esc(u.usuario) + '" title="Eliminar">' + ic('eliminar') + '</button>') +
'</div>';
}).join('');
});
}
document.getElementById('a-usuarios').addEventListener('click', function (e) {
var c = e.target.closest('[data-clave]');
var b = e.target.closest('[data-borrar]');
if (c) {
var usuario = c.dataset.clave;
abrirModal({
titulo: 'Cambiar contraseña · ' + usuario,
cuerpo: '<div class="formulario">' +
'<div class="campo"><label>Contraseña nueva</label><input class="entrada" id="m-c1" type="password" autocomplete="new-password"></div>' +
'<div class="campo"><label>Confirmar</label><input class="entrada" id="m-c2" type="password" autocomplete="new-password"><span class="ayuda">Mínimo 8 caracteres. Se cerrarán las sesiones abiertas de este usuario.</span></div>' +
'<div class="error-form"></div></div>',
botones: [
{ texto: 'Cancelar' },
{ texto: 'Cambiar contraseña', clase: 'boton--primario', accion: function (m) {
var c1 = m.querySelector('#m-c1').value;
if (c1 !== m.querySelector('#m-c2').value) return Promise.reject(new Error('Las contraseñas no coinciden'));
return api('PUT', '/usuarios/' + encodeURIComponent(usuario) + '/contrasena', { contrasena: c1 })
.then(function () { toast('Contraseña actualizada'); });
} }
]
});
} else if (b) {
var u = b.dataset.borrar;
confirmar({ titulo: 'Eliminar usuario', mensaje: '¿Eliminar el usuario <strong>' + esc(u) + '</strong>? Ya no podrá entrar al panel.', boton: 'Eliminar', peligro: true })
.then(function (si) {
if (!si) return;
api('DELETE', '/usuarios/' + encodeURIComponent(u)).then(function () { toast('Usuario eliminado'); cargarUsuarios(); })
.catch(function (e) { toast(e.message, 'error'); });
});
}
});
document.getElementById('a-form-usuario').addEventListener('submit', function (e) {
e.preventDefault();
var error = document.getElementById('a-error-usuario');
var c1 = document.getElementById('a-c1').value;
if (c1 !== document.getElementById('a-c2').value) { error.textContent = 'Las contraseñas no coinciden'; return; }
error.textContent = '';
api('POST', '/usuarios', { usuario: document.getElementById('a-u').value.trim(), contrasena: c1 }).then(function () {
toast('Usuario creado');
e.target.reset();
cargarUsuarios();
}).catch(function (err) { error.textContent = err.message; });
});
function pintarLogoPanel() {
var v = document.getElementById('a-logo-vista');
if (!v) return;
if (estado.logoPanel) { v.style.backgroundImage = 'url("' + estado.logoPanel + '")'; v.classList.add('con-imagen'); v.innerHTML = ''; }
else { v.style.backgroundImage = ''; v.classList.remove('con-imagen'); v.innerHTML = ic('imagen'); }
document.getElementById('a-logo-quitar').hidden = !estado.logoPanel;
var caja = document.getElementById('logo-empresa');
if (caja) caja.innerHTML = logoEmpresa();
}
var $logo = document.getElementById('a-logo-archivo');
document.getElementById('a-logo-subir').addEventListener('click', function () { $logo.click(); });
$logo.addEventListener('change', function () {
var f = $logo.files[0];
$logo.value = '';
if (!f) return;
if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { toast('El logo debe ser PNG, JPG o WEBP', 'error'); return; }
if (f.size > 2 * 1024 * 1024) { toast('El logo pesa más de 2 MB', 'error'); return; }
api('POST', '/ajustes/logo', f).then(function (r) { estado.logoPanel = r.logo; pintarLogoPanel(); toast('Logo del panel actualizado'); })
.catch(function (e) { toast(e.message, 'error'); });
});
document.getElementById('a-logo-quitar').addEventListener('click', function () {
api('DELETE', '/ajustes/logo').then(function () { estado.logoPanel = null; pintarLogoPanel(); toast('Logo quitado'); })
.catch(function (e) { toast(e.message, 'error'); });
});
pintarLogoPanel();
cargarAjustes().catch(function (e) { toast(e.message, 'error'); });
cargarUsuarios().catch(function (e) { toast(e.message, 'error'); });
}
fetch('/api/publico/marca', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; })
.catch(function () { return {}; })
.then(function (m) { estado.logoPanel = m.logo || null; return api('GET', '/sesion', undefined, { sinRedireccion: true }); })
.then(function (s) {
if (s.requiereConfiguracion) return mostrarConfiguracionInicial();
estado.usuario = s.usuario;
return entrar();
}).catch(function () { mostrarLogin(); });
})();
