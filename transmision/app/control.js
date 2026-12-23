(function () {
'use strict';
var token = new URLSearchParams(location.search).get('c');
var $control = document.getElementById('control');
var $aviso = document.getElementById('aviso');
var datos = null;
var enviando = false;
var ICONOS = {
bateria: '<rect x="2" y="7" width="17" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><path d="M6 10v4M9.5 10v4"/>',
clima: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/><path d="M8 21l1-2M12 21l1-2M16 21l1-2"/>',
reubicacion: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
breve: '<circle cx="12" cy="12" r="10"/><line x1="10" y1="9" x2="10" y2="15"/><line x1="14" y1="9" x2="14" y2="15"/>',
fin: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
vivo: '<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>',
copiar: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
quitar: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
function icono(id) {
return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONOS[id] || ICONOS.breve) + '</svg>';
}
var MAPA = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return MAPA[c]; }); }
function avisar(texto) {
$aviso.textContent = texto;
$aviso.hidden = false;
clearTimeout(avisar.t);
avisar.t = setTimeout(function () { $aviso.hidden = true; }, 2600);
}
function consultar(metodo, cuerpo) {
var control = new AbortController();
var limite = setTimeout(function () { control.abort(); }, 10000);
var init = { method: metodo, cache: 'no-store', signal: control.signal, headers: {} };
if (cuerpo) { init.body = JSON.stringify(cuerpo); init.headers['Content-Type'] = 'application/json'; }
return fetch('/api/control/' + token + (metodo === 'POST' ? '/pausa' : ''), init)
.then(function (r) {
return r.json().catch(function () { return {}; }).then(function (j) {
if (!r.ok) { var e = new Error(j.error || 'Error ' + r.status); e.codigo = r.status; throw e; }
return j;
});
})
.finally(function () { clearTimeout(limite); });
}
var desfase = 0;
function cronometro(iso) {
var seg = Math.max(0, Math.floor((Date.now() + desfase - Date.parse(iso)) / 1000));
var h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60), x = seg % 60;
var dos = function (n) { return (n < 10 ? '0' : '') + n; };
return (h ? h + ':' + dos(m) : m) + ':' + dos(x);
}
setInterval(function () {
$control.querySelectorAll('[data-desde]').forEach(function (el) { el.textContent = cronometro(el.dataset.desde); });
}, 1000);
function pintar() {
var d = datos;
if (d.ahora) desfase = Date.parse(d.ahora) - Date.now();
var destinos = d.destinos.length
? d.destinos.map(function (x) {
return '<div class="destino">' + icono('reubicacion') + '<span><b>' + esc(x.ubicacion) + '</b> · ' + esc(x.operacion) + '</span></div>';
}).join('')
: '<div class="destino destino--ninguno">' + icono('reubicacion') + '<span>Sin pantalla asignada: el público no verá las cortinillas</span></div>';
var tablero;
if (d.pausa) {
tablero = '<section class="tablero tablero--cortinilla">' +
'<div class="tablero__etiqueta"><i></i>Cortinilla en pantalla</div>' +
'<div class="tablero__motivo">' + icono(d.pausa.motivo) + esc(d.pausa.texto) + '</div>' +
'<div class="tablero__tiempo" data-desde="' + esc(d.pausa.desde) + '">' + cronometro(d.pausa.desde) + '</div>' +
'<p>' + (d.enVivo ? 'El dron sigue transmitiendo, pero el público ve la cortinilla.' : 'Se quita sola cuando el dron vuelva a transmitir.') + '</p>' +
'</section>' +
'<button class="volver" data-quitar>' + icono('vivo') + 'Quitar cortinilla y volver al vivo</button>';
} else if (d.enVivo) {
tablero = '<section class="tablero tablero--vivo">' +
'<div class="tablero__etiqueta"><i></i>Al aire</div>' +
'<div class="tablero__tiempo"' + (d.enVivoDesde ? ' data-desde="' + esc(d.enVivoDesde) + '">' + cronometro(d.enVivoDesde) : '>—') + '</div>' +
'<p>El público está viendo el video del dron.</p>' +
'</section>';
} else {
tablero = '<section class="tablero tablero--apagado">' +
'<div class="tablero__etiqueta"><i></i>Sin señal</div>' +
'<div class="tablero__tiempo"' + (d.ultimaVez ? ' data-desde="' + esc(d.ultimaVez) + '">' + cronometro(d.ultimaVez) : '>—') + '</div>' +
'<p>' + (d.ultimaVez ? 'Tiempo sin señal del dron. ' : 'El dron aún no ha transmitido. ') + 'Si es una pausa, elige el motivo para que el público vea la cortinilla.</p>' +
'</section>';
}
$control.innerHTML =
'<header class="cabeza">' +
'<div class="cabeza__linea">Canal ' + d.piloto.canal + ' · Cortinillas</div>' +
'<h1>' + esc(d.piloto.nombre) + '</h1>' +
(d.piloto.observador ? '<div class="cabeza__obs">Observador: ' + esc(d.piloto.observador) + '</div>' : '') +
'<div class="destinos">' + destinos + '</div>' +
'</header>' +
tablero +
'<h2 class="seccion">Poner cortinilla</h2>' +
'<div class="motivos">' + d.motivos.map(function (m) {
var activo = d.pausa && d.pausa.motivo === m.id;
return '<button class="motivo' + (activo ? ' activo' : '') + '" data-motivo="' + esc(m.id) + '">' + icono(m.id) +
'<span>' + esc(m.texto) + '</span>' + (activo ? '<em>En pantalla</em>' : '') + '</button>';
}).join('') + '</div>' +
'<p class="nota">Cada cambio pide confirmación. Al volver la señal del dron, la cortinilla se quita sola.</p>' +
bloqueLink(d.transmision);
}
function linkTransmision(t) {
var host = t.host || location.hostname;
if (t.protocolo === 'srt') return 'srt://' + host + ':8890?streamid=publish:' + t.ruta;
if (t.protocolo === 'rtsp') return 'rtsp://' + host + ':8554/' + t.ruta;
return 'rtmp://' + host + '/' + t.ruta;
}
function bloqueLink(t) {
if (!t) return '';
return '<section class="link-tx">' +
'<h2 class="seccion">Link de transmisión del piloto (' + esc(t.protocolo.toUpperCase()) + ')</h2>' +
'<div class="link-tx__fila"><code>' + esc(linkTransmision(t)) + '</code>' +
'<button type="button" data-copiar>' + icono('copiar') + 'Copiar</button></div>' +
'<p class="nota">Solo por si hay que volver a configurarlo en el control del dron. No lo compartas: con él cualquiera podría transmitir en este canal.</p>' +
'</section>';
}
function copiarTexto(texto) {
if (navigator.clipboard && window.isSecureContext) {
return navigator.clipboard.writeText(texto).catch(function () { return copiarAlterno(texto); });
}
return copiarAlterno(texto);
}
function copiarAlterno(texto) {
var area = document.createElement('textarea');
area.value = texto;
area.setAttribute('readonly', '');
area.style.position = 'fixed'; area.style.opacity = '0';
document.body.appendChild(area);
area.select();
var ok = false;
try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
document.body.removeChild(area);
return ok ? Promise.resolve() : Promise.reject(new Error('sin permiso'));
}
function mostrarError(titulo, texto) {
$control.innerHTML = '<div class="error"><h1>' + esc(titulo) + '</h1><p>' + esc(texto) + '</p></div>';
}
function leer() {
return consultar('GET').then(function (d) { datos = d; pintar(); })
.catch(function (e) {
if (e.codigo === 404) mostrarError('Link no válido', e.message);
else if (!datos) mostrarError('Sin conexión', 'Revisa el internet del celular. Se reintenta solo.');
});
}
var $confirmar = document.getElementById('confirmar');
var pendiente;
function textoMotivo(id) {
var m = datos.motivos.filter(function (x) { return x.id === id; })[0];
return m ? m.texto : id;
}
function preguntar(motivo) {
pendiente = motivo;
var sinPantalla = !datos.destinos.length;
document.getElementById('confirmar-icono').innerHTML = motivo ? icono(motivo) : icono('vivo');
document.getElementById('confirmar-icono').className = 'confirmar__icono' + (motivo ? '' : ' confirmar__icono--quitar');
document.getElementById('confirmar-titulo').textContent = motivo
? '¿Está seguro de aplicar «' + textoMotivo(motivo) + '»?'
: '¿Está seguro de reanudar la transmisión en vivo?';
document.getElementById('confirmar-texto').textContent = sinPantalla
? 'Atención: este piloto no está asignado a ninguna pantalla, así que el público no la verá.'
: (motivo
? 'El público verá esta cortinilla en: ' + datos.destinos.map(function (x) { return x.ubicacion; }).join(', ') + '.'
: 'Se quita la cortinilla y el público vuelve a ver el vídeo del dron' + (datos.enVivo ? '.' : ' en cuanto transmita.'));
document.getElementById('confirmar-si').textContent = motivo ? 'Sí, aplicar' : 'Sí, reanudar';
$confirmar.hidden = false;
document.getElementById('confirmar-no').focus();
}
function cerrarConfirmacion() { $confirmar.hidden = true; pendiente = undefined; }
document.getElementById('confirmar-no').addEventListener('click', cerrarConfirmacion);
$confirmar.addEventListener('click', function (e) { if (e.target === $confirmar) cerrarConfirmacion(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$confirmar.hidden) cerrarConfirmacion(); });
document.getElementById('confirmar-si').addEventListener('click', function () {
var motivo = pendiente;
cerrarConfirmacion();
if (motivo !== undefined) aplicar(motivo);
});
$control.addEventListener('click', function (e) {
if (e.target.closest('[data-copiar]')) {
copiarTexto(linkTransmision(datos.transmision))
.then(function () { avisar('Link copiado'); })
.catch(function () { avisar('No se pudo copiar: mantén presionado el link para copiarlo'); });
return;
}
var b = e.target.closest('[data-motivo], [data-quitar]');
if (!b || enviando || b.disabled) return;
var motivo = b.hasAttribute('data-quitar') ? null : b.dataset.motivo;
if (motivo && datos.pausa && datos.pausa.motivo === motivo) return;
if (!motivo && !datos.pausa) return;
preguntar(motivo);
});
function aplicar(motivo) {
enviando = true;
$control.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
consultar('POST', { motivo: motivo }).then(function (d) {
datos = d;
pintar();
avisar(motivo ? 'Cortinilla puesta: ' + d.pausa.texto : 'Transmisión en vivo reanudada');
}).catch(function (err) {
avisar('No se pudo cambiar: ' + err.message);
pintar();
}).finally(function () { enviando = false; });
}
if (!token) { mostrarError('Link no válido', 'Pide al administrador el link de control de pausas.'); return; }
leer();
setInterval(function () { if (!enviando) leer(); }, 1200);
})();
