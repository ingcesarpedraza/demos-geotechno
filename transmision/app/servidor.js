(function(){
'use strict';
for(var w=window;w!==w.parent;){w=w.parent;try{if(w.SERVIDOR){window.SERVIDOR=w.SERVIDOR;return}}catch(e){break}}
var MOTIVOS={bateria:'Cambio de batería',clima:'Condiciones meteorológicas',reubicacion:'Reubicando el punto de vuelo',breve:'Pausa breve',fin:'Fin de la jornada'};
var PROT={'skydio-x10':'rtsp','otro-rtsp':'rtsp',larix:'srt',hdmi:'srt','otro-srt':'srt'},MIN=60000,DIA=864e5;
function iso(ms){return new Date(Date.now()+(ms||0)).toISOString()}
function azar(n){var a='abcdefghjkmnpqrstuvwxyz23456789',s='';while(n--)s+=a[Math.random()*a.length|0];return s}
function limpio(v,m){return String(v==null?'':v).replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,m)}
function falla(c,m){var e=new Error(m);e.codigo=c;throw e}
var d,oyentes=[];
function crear(){
var P=[['Andrés Molina','Luisa Prada','Vía principal','via',38],['Paula Cárdenas','Óscar Niño','Cantera norte','cantera',52],['Julián Ortega','Diana Salas','Bodega central','bodega',21],['Marcela Duarte','Iván Parra','Cultivo sur','cultivo',null],['Felipe Rincón','Sara Lozano','Paneles solares · térmica','solar',17],['Natalia Suárez','Hugo Beltrán','Embalse','valle',44],['Tomás Acosta','Elisa Mora',null,'cultivo',9],['Elena Vargas','Raúl Peña',null,'valle',6]];
var pil=P.map(function(p,i){return{id:'piloto00'+(i+1),nombre:p[0],observador:p[1],canal:i+1,equipo:i===4?'dji-pilot2':'dji-fly',clave:azar(12),tokenControl:'observador00000'+(i+1),linkGenerado:iso(-9*DIA),creado:iso(-20*DIA),pausa:null,video:p[3],senal:p[4]?iso(-p[4]*MIN):null,ultimaVez:p[4]?null:iso(-MIN),mbps:3.4+i*.23,historial:[]}});
var cas=P.slice(0,6).map(function(p,i){return{id:'pantalla'+(i+1),ubicacion:p[2],pilotoId:pil[i].id,grabar:i<2,grabarDesde:i<2?iso(-(i?52:38)*MIN):null}});
d={usuario:'demo',logoPanel:null,host:'vivo.example.com',pilotos:pil,actividad:[],exportes:[],fin:{},
usuarios:[{usuario:'demo',creado:iso(-60*DIA)},{usuario:'coordinacion',creado:iso(-31*DIA)}],
operaciones:[{id:'operacion1',titulo:'Proyecto El Mirador',estado:'activa',token:'el-mirador',logo:'logo.png',casillas:cas,creada:iso(-3*DIA),actualizada:iso(-MIN),finalizada:null,programa:null,mini:'video/via.jpg'},
{id:'operacion2',titulo:'Inspección de cubierta · Bodega Oriente',estado:'finalizada',token:'bodega-oriente',logo:null,casillas:[{id:'pantalla7',ubicacion:'Cubierta A',pilotoId:pil[2].id},{id:'pantalla8',ubicacion:'Cubierta B',pilotoId:pil[4].id}],creada:iso(-6*DIA),actualizada:iso(-4*DIA),finalizada:iso(-4*DIA),programa:null}]};
var G=[],g=function(o,c,i,n,hace,min,est){var p=pil[i],ini=-hace*MIN;G.push({id:'vuelo'+(G.length+1),operacionId:o.id,operacionTitulo:o.titulo,ubicacion:c,pilotoId:p.id,pilotoNombre:p.nombre,canal:p.canal,numero:n,inicio:iso(ini),fin:est?null:iso(ini+min*MIN),estado:est||'lista',estadoTexto:est?'Grabando':'Lista',cierre:null,vence:o.finalizada?new Date(Date.parse(o.finalizada)+5*DIA).toISOString():null,tamano:Math.round(min*60*p.mbps*125000),resolucion:'1280×720',microcortes:0,error:null,aviso:null,borrado:null,grabadoMs:min*MIN,operacionExiste:true,video:p.video})};
var a=d.operaciones[0],b=d.operaciones[1];
g(b,'Cubierta A',2,1,6010,18);g(b,'Cubierta B',4,1,6004,23);g(a,'Vía principal',0,1,131,24);g(a,'Vía principal',0,2,94,27);g(a,'Cantera norte',1,1,118,26);g(a,'Bodega central',2,1,76,22);g(a,'Embalse',5,1,83,25);
g(a,'Vía principal',0,3,38,38,'grabando');g(a,'Cantera norte',1,2,52,52,'grabando');d.grabaciones=G;
pil[3].pausa={motivo:'bateria',desde:iso(-MIN)};
[[0,-52,'inicio','Paula Cárdenas empezó a transmitir por RTMP (1280×720)',1],[0,-44,'inicio','Natalia Suárez empezó a transmitir por RTMP (1280×720)',5],[0,-38,'inicio','Andrés Molina empezó a transmitir por RTMP (1280×720)',0],[0,-21,'inicio','Julián Ortega empezó a transmitir por RTMP (1280×720)',2],[0,-17,'inicio','Felipe Rincón empezó a transmitir por RTMP (1280×720)',4],[0,-1.2,'fin','Marcela Duarte dejó de transmitir · duración 26 min',3],[0,-1,'sistema','Cortinilla de Marcela Duarte: Cambio de batería',3]].forEach(function(x){var e={t:iso(x[1]*MIN),tipo:x[2],mensaje:x[3],pilotoId:pil[x[4]].id};d.actividad.unshift(e);pil[x[4]].historial.unshift(e)});
clearTimeout(crear.t);crear.t=setTimeout(function(){var p=d.pilotos.filter(function(x){return x.id==='piloto004'})[0];if(p&&!p.senal&&p.pausa&&p.pausa.motivo==='bateria')senal(p,true)},45000);
}
function vaciar(){clearTimeout(crear.t);d={vacia:true,usuario:'demo',logoPanel:null,host:'vivo.example.com',pilotos:[],actividad:[],exportes:[],fin:{},usuarios:[{usuario:'demo',creado:iso()}],operaciones:[],grabaciones:[]}}
function anotar(t,m,p){var e={t:iso(),tipo:t,mensaje:m};if(p){e.pilotoId=p.id;p.historial.unshift(e)}d.actividad.unshift(e);d.actividad.length=Math.min(d.actividad.length,60)}
function cambio(){oyentes.forEach(function(f){try{f()}catch(e){}})}
function dur(ms){var m=Math.round(ms/MIN);return m<1?'menos de 1 min':m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min'}
function senal(p,si){
if(!!p.senal===si)return;
if(si){p.senal=iso();p.ultimaVez=null;p.pausa=null;anotar('inicio',p.nombre+' empezó a transmitir por '+prot(p).toUpperCase()+' (1280×720)',p)}
else{anotar('fin',p.nombre+' dejó de transmitir · duración '+dur(Date.now()-Date.parse(p.senal)),p);p.senal=null;p.ultimaVez=iso();cerrar(p)}
d.operaciones.forEach(function(o){o.casillas.forEach(function(c){if(c.pilotoId===p.id&&c.grabar&&si)abrir(o,c,p)})});cambio()}
function abrir(o,c,p){if(!p.senal||d.grabaciones.some(function(g){return g.pilotoId===p.id&&g.estado==='grabando'}))return;
var n=d.grabaciones.filter(function(g){return g.operacionId===o.id&&g.pilotoId===p.id}).length+1;
d.grabaciones.push({id:'vuelo'+azar(6),operacionId:o.id,operacionTitulo:o.titulo,ubicacion:c.ubicacion,pilotoId:p.id,pilotoNombre:p.nombre,canal:p.canal,numero:n,inicio:iso(),fin:null,estado:'grabando',estadoTexto:'Grabando',cierre:null,vence:null,tamano:0,resolucion:'1280×720',microcortes:0,error:null,aviso:null,borrado:null,grabadoMs:0,operacionExiste:true,video:p.video})}
function cerrar(p){d.grabaciones.forEach(function(g){if(g.pilotoId===p.id&&g.estado==='grabando'){g.estado='lista';g.estadoTexto='Lista';g.fin=iso();g.grabadoMs=Date.now()-Date.parse(g.inicio);g.tamano=Math.max(4e5,Math.round(g.grabadoMs/1000*p.mbps*125000))}})}
function rec(o,c,si){var p=piloto(c.pilotoId);si=si&&!!p;if(si&&!c.grabar)c.grabarDesde=iso();if(!si)c.grabarDesde=null;c.grabar=si;if(p)si?abrir(o,c,p):cerrar(p)}
function prot(p){return PROT[p.equipo]||'rtmp'}
function piloto(id){return d.pilotos.filter(function(p){return p.id===id})[0]||null}
function pil(id){return piloto(id)||falla(404,'Piloto no encontrado')}
function op(id){return d.operaciones.filter(function(o){return o.id===id})[0]||falla(404,'Operación no encontrada')}
function vivo(p){return{enVivo:!!p.senal,recibiendo:!!p.senal,desconocido:false,desde:p.senal,ultimaVez:p.ultimaVez||p.senal,mbps:p.senal?Math.round((p.mbps+Math.sin(Date.now()/4000+p.canal)*.25)*100)/100:null,resolucion:p.senal?'1280×720':null,alto:p.senal?720:null,via:p.senal?prot(p).toUpperCase():null}}
function vPiloto(p){return{grabando:d.grabaciones.some(function(g){return g.pilotoId===p.id&&g.estado==='grabando'}),id:p.id,nombre:p.nombre,observador:p.observador,canal:p.canal,equipo:p.equipo,protocolo:prot(p),ruta:'live/c'+p.canal+'-'+p.clave,linkGenerado:p.linkGenerado,creado:p.creado,control:'control.html?c='+p.tokenControl,pausa:p.pausa&&{motivo:p.pausa.motivo,texto:MOTIVOS[p.pausa.motivo],desde:p.pausa.desde},estado:vivo(p)}}
function proximo(pr){var h=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota',hour:'2-digit',minute:'2-digit'}).format(new Date()),dia=function(n){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(new Date(Date.now()+n*DIA))},f=function(t){return new Date(t+':00-05:00').toISOString()};
if(pr.modo!=='diario')return Date.now()<Date.parse(f(pr.inicio))?{accion:'empieza',en:f(pr.inicio)}:{accion:'termina',en:f(pr.fin)};
return{accion:'empieza',en:f(dia(h<pr.inicio?0:1)+'T'+pr.inicio)}}
function vOp(o){var gr=o.casillas.filter(function(c){return c.grabar});return{id:o.id,titulo:o.titulo,estado:o.estado,token:o.token,enlace:'publico.html?o='+o.token,logo:o.logo,grabar:!!gr.length,miniatura:o.estado==='activa'&&o.mini||null,grabarDesde:gr.length?gr.map(function(c){return c.grabarDesde}).sort()[0]:null,grabaciones:d.grabaciones.filter(function(g){return g.operacionId===o.id}).length,casillas:o.casillas.map(function(c){return{id:c.id,ubicacion:c.ubicacion,pilotoId:c.pilotoId||null,grabar:!!c.grabar,grabarDesde:c.grabarDesde||null}}),creada:o.creada,actualizada:o.actualizada,finalizada:o.finalizada,programa:o.programa?{modo:o.programa.modo,inicio:o.programa.inicio,fin:o.programa.fin,casillas:o.programa.casillas,dentro:false,proximo:o.estado==='activa'?proximo(o.programa):null}:null}}
function trafico(){var b=d.vacia?d.pilotos.reduce(function(s,p){return s+(p.senal?(Date.now()-Date.parse(p.senal))*p.mbps*125:0)},0):2.14e12+(Date.now()%DIA)*3e3;return{mes:iso().slice(0,7),bytes:b,limite:1e13,porcentaje:Math.round(b/1e13*1e4)/100,historial:[]}}
function vControl(t){var p=d.pilotos.filter(function(x){return x.tokenControl===t})[0]||falla(404,'Este link de control no existe o fue reemplazado. Pide el link actualizado.'),de=[];
d.operaciones.forEach(function(o){if(o.estado==='activa')o.casillas.forEach(function(c){if(c.pilotoId===p.id)de.push({operacion:o.titulo,ubicacion:c.ubicacion})})});
var al=p.senal,f=d.fin[p.id];if(al&&f&&f>al)al=f;
return{p:p,v:{piloto:{nombre:p.nombre,observador:p.observador,canal:p.canal},enVivo:!!p.senal,ahora:iso(),enVivoDesde:al,ultimaVez:p.senal?null:p.ultimaVez,pausa:vPiloto(p).pausa,destinos:de,motivos:Object.keys(MOTIVOS).map(function(k){return{id:k,texto:MOTIVOS[k]}}),transmision:{protocolo:prot(p),host:d.host,ruta:'live/c'+p.canal+'-••••••'}}}}
function vPil(e,yo){var n=limpio(e.nombre,60),c=Number(e.canal),i=function(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()};if(!n)falla(400,'Escribe el nombre del piloto');if(!(c>=1&&c<=99&&c%1===0))falla(400,"El canal debe ser un número entre 1 y 99");
d.pilotos.forEach(function(p){if(p.id===yo)return;if(p.canal===c)falla(409,'El canal '+c+' ya es de '+p.nombre);if(i(p.nombre)===i(n))falla(409,'Ya existe un piloto llamado «'+p.nombre+'» (canal '+p.canal+'). Usa otro nombre, por ejemplo con su apellido.')});
return{nombre:n,observador:limpio(e.observador,60),canal:c,equipo:e.equipo||'dji-fly'}}
function vCas(l,antes){if(!Array.isArray(l)||!l.length)falla(400,'La operación necesita al menos una pantalla');if(l.length>12)falla(400,'Máximo 12 pantallas por operación');
return l.map(function(c,i){var a=(antes||[]).filter(function(x){return x.id===c.id&&x.pilotoId===c.pilotoId})[0];return{id:c.id||azar(10),ubicacion:limpio(c.ubicacion,60)||'Pantalla '+(i+1),pilotoId:c.pilotoId||null,grabar:!!(a&&a.grabar),grabarDesde:a?a.grabarDesde:null}})}
function libres(cs,id){cs.forEach(function(c){if(!c.pilotoId)return;d.operaciones.forEach(function(o){if(o.id!==id&&o.estado==='activa'&&o.casillas.some(function(x){return x.pilotoId===c.pilotoId}))falla(409,piloto(c.pilotoId).nombre+' ya está en la operación «'+o.titulo+'». Quítalo de allá o finalízala primero.')})})}
function token(t){return(t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,28)||'operacion')+'-'+azar(12)}
function pedir(clave,g){var x=d.exportes.filter(function(e){return e.clave===clave})[0];if(!x){x={id:'x'+azar(8),tipo:'mp4',clave:clave,grabaciones:[g.id],nombre:'Vuelo de muestra ('+g.ubicacion+')',t:Date.now(),tamano:g.tamano,error:null,video:g.video};d.exportes.push(x)}return vExp(x)}
function vExp(x){var a=Math.min(1,(Date.now()-x.t)/3500);return{id:x.id,tipo:x.tipo,clave:x.clave,grabaciones:x.grabaciones,nombre:x.nombre,estado:a<1?'preparando':'lista',progreso:Math.round(a*1000)/10,tamano:x.tamano,error:null,url:a<1?null:'video/'+x.video+'.mp4'}}
function porToken(t){return d.operaciones.filter(function(o){return o.token===t})[0]||(window.parent===window&&!window.CASA?d.operaciones[0]:null)}
var R=[
['GET','/v/([^/]+)/([^/]+)/index.m3u8',function(e,t,id){var o=porToken(t),c=o&&o.estado==='activa'&&o.casillas.filter(function(x){return x.id===id})[0],p=c&&piloto(c.pilotoId);return p&&p.senal?{texto:'#EXTM3U',video:p.video}:falla(404,'')}],
['GET','/api/publico/operacion/([^/]+)',function(e,t){var o=porToken(t);if(!o)return{estado:'no-disponible'};if(o.estado!=='activa')return{estado:'finalizada',titulo:o.titulo,logo:o.logo};
return{estado:'activa',titulo:o.titulo,logo:o.logo,casillas:o.casillas.map(function(c){var p=piloto(c.pilotoId);return{id:c.id,ubicacion:c.ubicacion,canal:p?p.canal:null,enVivo:!!(p&&p.senal),recibiendo:!!(p&&p.senal),pausa:p&&p.pausa?p.pausa.motivo:null,piloto:p?p.nombre:null}})}}],
['GET','/api/publico/marca',function(){return{logo:d.logoPanel}}],
['GET','/api/sesion',function(){return d.usuario?{usuario:d.usuario,version:'2.4.0'}:falla(401,'Sin sesión')}],
['POST','/api/login',function(e){d.usuario=limpio(e.usuario,64)||'demo';return{usuario:d.usuario}}],
['POST','/api/logout',function(){d.usuario=null;return{ok:true}}],
['GET','/api/tablero',function(){return{pilotos:d.pilotos.slice().sort(function(a,b){return a.canal-b.canal}).map(vPiloto),operaciones:d.operaciones.filter(function(o){return o.estado==='activa'}).map(vOp),actividad:d.actividad.slice(0,40),trafico:trafico(),servidorVideo:true,canalesAlDia:true}}],
['GET','/api/pilotos',function(){var n=1;while(d.pilotos.some(function(p){return p.canal===n}))n++;return{pilotos:d.pilotos.map(vPiloto),canalSugerido:n}}],
['POST','/api/pilotos',function(e){var v=vPil(e),p=Object.assign({id:azar(10),clave:azar(12),tokenControl:azar(16),linkGenerado:iso(),creado:iso(),pausa:null,senal:null,ultimaVez:null,mbps:3.6,historial:[],video:['via','cantera','bodega','cultivo','solar','valle'][v.canal%6]},v);d.pilotos.push(p);d.hecho=true;anotar('link','Se creó el piloto '+p.nombre+' en el canal '+p.canal,p);return vPiloto(p)}],
['PUT','/api/pilotos/([^/]+)',function(e,id){var p=pil(id);Object.assign(p,vPil(e,id));return vPiloto(p)}],
['POST','/api/pilotos/([^/]+)/regenerar',function(e,id){var p=pil(id);if(p.senal)senal(p,false);p.clave=azar(12);p.linkGenerado=iso();anotar('link','Se generaron links nuevos (transmisión y control de pausas) para '+p.nombre+'; los anteriores quedaron desactivados',p);return vPiloto(p)}],
['PUT','/api/pilotos/([^/]+)/pantalla',function(e,id){var p=pil(id),z=null;if(e.operacionId){var o=op(e.operacionId);z=o.casillas.filter(function(c){return c.id===e.casillaId})[0]||falla(400,'Esa pantalla ya no existe o la operación no está activa');anotar('sistema',p.nombre+' asignado a «'+z.ubicacion+'» ('+o.titulo+')',p)}else anotar('sistema',p.nombre+' quedó sin pantalla asignada',p);
d.operaciones.forEach(function(o){if(o.estado==='activa')o.casillas.forEach(function(c){if(c.pilotoId===id&&c!==z){rec(o,c,false);c.pilotoId=null}if(c===z&&c.pilotoId!==id){rec(o,c,false);c.pilotoId=id}})});return{ok:true}}],
['GET','/api/pilotos/([^/]+)/historial',function(e,id){return{historial:pil(id).historial}}],
['DELETE','/api/pilotos/([^/]+)',function(e,id){var p=pil(id);cerrar(p);d.pilotos=d.pilotos.filter(function(x){return x!==p});d.operaciones.forEach(function(o){o.casillas.forEach(function(c){if(c.pilotoId===id){c.pilotoId=null;c.grabar=false}})});anotar('link','Se eliminó el piloto '+p.nombre+' (canal '+p.canal+')');return{ok:true}}],
['GET','/api/operaciones',function(){return{operaciones:d.operaciones.slice().sort(function(a,b){return a.estado===b.estado?(b.actualizada>a.actualizada?1:-1):a.estado==='activa'?-1:1}).map(vOp)}}],
['GET','/api/operaciones/([^/]+)',function(e,id){return vOp(op(id))}],
['POST','/api/operaciones',function(e){var t=limpio(e.titulo,90)||falla(400,'Escribe el título de la operación'),c=vCas(e.casillas);libres(c);var o={id:azar(10),titulo:t,estado:'activa',token:token(t),logo:null,casillas:c,creada:iso(),actualizada:iso(),finalizada:null,programa:null};if(e.grabar===true)c.forEach(function(x){rec(o,x,true)});d.operaciones.push(o);d.hecho=true;d.ultima=o.token;anotar('sistema','Se creó la operación «'+t+'» con '+c.length+' pantalla(s)');return vOp(o)}],
['PUT','/api/operaciones/([^/]+)',function(e,id){var o=op(id),t=limpio(e.titulo,90)||falla(400,'Escribe el título de la operación'),c=vCas(e.casillas,o.casillas),g=o.casillas.some(function(x){return x.grabar});if(o.estado==='activa')libres(c,id);o.titulo=t;o.casillas=c;if(typeof e.grabar==='boolean'&&e.grabar!==g)c.forEach(function(x){rec(o,x,e.grabar)});o.actualizada=iso();return vOp(o)}],
['POST','/api/operaciones/([^/]+)/regenerar-link',function(e,id){var o=op(id);o.token=token(o.titulo);o.actualizada=iso();anotar('link','Nuevo link público para «'+o.titulo+'»; el anterior ya no está disponible');return vOp(o)}],
['POST','/api/operaciones/([^/]+)/finalizar',function(e,id){var o=op(id);o.casillas.forEach(function(c){rec(o,c,false)});o.estado='finalizada';o.finalizada=o.actualizada=iso();anotar('sistema','Operación «'+o.titulo+'» finalizada');return vOp(o)}],
['POST','/api/operaciones/([^/]+)/reactivar',function(e,id){var o=op(id);libres(o.casillas,id);o.estado='activa';o.finalizada=null;o.actualizada=iso();anotar('sistema','Operación «'+o.titulo+'» reactivada');return vOp(o)}],
['DELETE','/api/operaciones/([^/]+)',function(e,id){var o=op(id);d.operaciones=d.operaciones.filter(function(x){return x!==o});d.grabaciones.forEach(function(g){if(g.operacionId===id){g.operacionExiste=false;if(g.estado==='grabando')cerrar(piloto(g.pilotoId))}});anotar('sistema','Se eliminó la operación «'+o.titulo+'»');return{ok:true}}],
['POST','/api/operaciones/([^/]+)/logo',function(e,id){var o=op(id);if(!/^image\/(png|jpeg|webp)$/.test(e.type))falla(400,'La imagen debe ser PNG, JPG o WEBP');if(e.size>2097152)falla(413,'El archivo es demasiado grande');o.logo=URL.createObjectURL(e);o.actualizada=iso();return vOp(o)}],
['DELETE','/api/operaciones/([^/]+)/logo',function(e,id){var o=op(id);o.logo=null;return vOp(o)}],
['PUT','/api/operaciones/([^/]+)/programa',function(e,id){var o=op(id);if(!e.casillas||!e.casillas.length)falla(400,'Elige al menos un piloto');if(!e.inicio||!e.fin||e.inicio===e.fin||(e.modo!=='diario'&&e.fin<e.inicio))falla(400,'Revisa las horas de inicio y fin');o.programa={modo:e.modo,inicio:e.inicio,fin:e.fin,casillas:e.casillas};anotar('sistema','Grabación programada en «'+o.titulo+'»');return vOp(o)}],
['DELETE','/api/operaciones/([^/]+)/programa',function(e,id){var o=op(id);o.programa=null;return vOp(o)}],
['PUT','/api/operaciones/([^/]+)/grabar',function(e,id){var o=op(id);o.casillas.forEach(function(c){rec(o,c,e.grabar)});anotar('sistema','REC '+(e.grabar?'activado':'detenido')+' para todos los pilotos de «'+o.titulo+'»');return vOp(o)}],
['PUT','/api/operaciones/por-link/([^/]+)/casillas/([^/]+)/nombre',function(e,t,id){var o=porToken(t),c=o.casillas.filter(function(x){return x.id===id})[0];c.ubicacion=limpio(e.nombre,60)||falla(400,'Escribe el nombre de la pantalla');return{ok:true,nombre:c.ubicacion}}],
['PUT','/api/operaciones/([^/]+)/casillas/([^/]+)/grabar',function(e,id,cid){var o=op(id),c=o.casillas.filter(function(x){return x.id===cid})[0],p=piloto(c.pilotoId)||falla(400,'Esa pantalla no tiene piloto asignado');rec(o,c,e.grabar);anotar('sistema','REC '+(e.grabar?'activado':'detenido')+': '+p.nombre+' en «'+c.ubicacion+'» ('+o.titulo+')',p);return vOp(o)}],
['GET','/api/grabaciones',function(){var t={};d.grabaciones.forEach(function(g){var k=g.operacionId+':'+g.pilotoId;t[k]=t[k]||{grabadoMs:0,aviso:false,tope:false};t[k].grabadoMs+=g.estado==='grabando'?Date.now()-Date.parse(g.inicio):g.grabadoMs});
return{exportes:d.exportes.map(vExp),topeZip:1e10,topes:t,topeMs:216e5,avisoTopeMs:198e5,grabaciones:d.grabaciones.slice().reverse().map(function(g){var x=Object.assign({},g);delete x.video;var p=piloto(g.pilotoId);if(g.estado==='grabando'){x.duracionMs=Date.now()-Date.parse(g.inicio);x.tamano=Math.round(x.duracionMs/1000*(p?p.mbps:3.5)*125000)}else x.duracionMs=Date.parse(g.fin)-Date.parse(g.inicio);return x}),disco:{libre:1.38e11,total:2e11,aviso:false,detenido:false},error:null,toleranciaMin:2,diasConservacion:5,diasMaximos:15}}],
['POST','/api/grabaciones/([^/]+)/preparar',function(e,id){return pedir('mp4:'+id,d.grabaciones.filter(function(g){return g.id===id})[0]||falla(404,'Esa grabación no existe'))}],
['DELETE','/api/grabaciones/([^/]+)',function(e,id){d.grabaciones=d.grabaciones.filter(function(g){return g.id!==id});return{ok:true}}],
['POST','/api/operaciones/([^/]+)/preparar-zip',function(){falla(409,'En esta demostración descargue los vuelos uno por uno, con el botón MP4')}],
['POST','/api/operaciones/([^/]+)/pilotos/([^/]+)/preparar-mp4',function(e,o,p){return pedir('piloto:'+o+':'+p,d.grabaciones.filter(function(g){return g.operacionId===o&&g.pilotoId===p&&g.estado==='lista'})[0]||falla(404,'Este piloto no tiene grabaciones listas'))}],
['GET','/api/control/([^/]+)',function(e,t){return vControl(t).v}],
['POST','/api/control/([^/]+)/pausa',function(e,t){var p=vControl(t).p;if(e.motivo){p.pausa={motivo:e.motivo,desde:iso()};anotar('sistema','Cortinilla de '+p.nombre+': '+MOTIVOS[e.motivo],p)}else if(p.pausa){p.pausa=null;d.fin[p.id]=iso();anotar('sistema','Se quitó la cortinilla de '+p.nombre,p)}return vControl(t).v}],
['GET','/api/ajustes',function(){return{logoPanel:d.logoPanel,hostRtmp:d.host,hostSugerido:'vivo.example.com',trafico:trafico(),version:'2.4.0'}}],
['PUT','/api/ajustes',function(e){d.host=limpio(e.hostRtmp,120).replace(/^rtmp:\/\//i,'').replace(/\/.*$/,'');return{ok:true,hostRtmp:d.host}}],
['POST','/api/ajustes/logo',function(e){d.logoPanel=URL.createObjectURL(e);return{logo:d.logoPanel}}],
['DELETE','/api/ajustes/logo',function(){d.logoPanel=null;return{logo:null}}],
['GET','/api/usuarios',function(){return{usuarios:d.usuarios.map(function(u){return{usuario:u.usuario,creado:u.creado,yo:u.usuario===d.usuario}})}}],
['POST','/api/usuarios',function(e){var u=limpio(e.usuario,64);if(!/^[\w.@+-]{3,64}$/.test(u))falla(400,'El usuario debe tener de 3 a 64 caracteres');if(d.usuarios.some(function(x){return x.usuario===u}))falla(409,'Ese usuario ya existe');d.usuarios.push({usuario:u,creado:iso()});return{ok:true}}],
['PUT','/api/usuarios/([^/]+)/contrasena',function(){return{ok:true}}],
['DELETE','/api/usuarios/([^/]+)',function(e,u){u=decodeURIComponent(u);if(d.usuarios.length<2)falla(400,'Debe quedar al menos un usuario');d.usuarios=d.usuarios.filter(function(x){return x.usuario!==u});return{ok:true}}]
].map(function(r){return[r[0],new RegExp('^'+r[1]+'$'),r[2]]});
crear();
window.SERVIDOR={
atender:function(m,ruta,cuerpo){ruta=ruta.split('?')[0];
for(var i=0;i<R.length;i++){var x=R[i][0]===m&&R[i][1].exec(ruta);if(!x)continue;
try{var r=R[i][2].apply(null,[cuerpo||{}].concat(x.slice(1)));if(m!=='GET')cambio();return{codigo:200,cuerpo:r}}catch(e){if(!e.codigo)console.error(ruta,e);return{codigo:e.codigo||500,cuerpo:{error:e.message}}}}
console.error('sin respuesta',m,ruta);return{codigo:404,cuerpo:{error:'No disponible en la demostración'}}},
alCambiar:function(f){oyentes.push(f)},reiniciar:function(){crear();cambio()},vaciar:function(){vaciar();cambio()},
resumen:function(){var ac=d.operaciones.filter(function(o){return o.estado==='activa'}),con={};ac.forEach(function(o){o.casillas.forEach(function(c){if(c.pilotoId)con[c.pilotoId]=1})});
return{vacia:!!d.vacia,hecho:!!d.hecho,ultima:d.ultima||null,operaciones:ac.map(function(o){return o.token}),pilotos:d.pilotos.map(function(p){return{control:p.tokenControl,nombre:p.nombre,vuela:!!p.senal,conPantalla:!!con[p.id]}})}},
dron:function(t){var p=vControl(t).p;return{nombre:p.nombre,vuela:!!p.senal}},
observadorDe:function(t){var o=porToken(t),c=o&&o.casillas.filter(function(x){return x.pilotoId})[0],p=c&&piloto(c.pilotoId);return p?p.tokenControl:null},
volar:function(t,si){senal(vControl(t).p,si)}};
})();
