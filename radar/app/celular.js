/* El celular: llega el aviso, se abre el correo y desde ahí se abre cada contrato */
(function(){
'use strict';
var D=DATOS,R,CASA,C=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;for(var i=3;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e}
function bt(c,f){var b=el('button',c);b.type='button';b.addEventListener('click',f);return b}
function bloqueo(){
 var h=D.hoy(),z=function(n){return('0'+n).slice(-2)},d=el('div','bloqueo',null,el('b','hora',C&&C.lunes?'5:17':(h.getHours()%12||12)+':'+z(h.getMinutes())),el('span','dia',D.fecha(h)));
 if(C){var b=bt('avisa',function(){correo()});b.append(el('small','','Correo · ahora'),el('b','',C.titulo),el('span','',C.resumen));d.append(b,el('span','toque','Toque el aviso para abrirlo'))}else d.append(el('span','toque','Cuando termine una búsqueda, el aviso llega aquí.'));R.replaceChildren(d)}
function correo(){
 var l=el('ul'),x=bt('',bloqueo);x.textContent='‹';x.setAttribute('aria-label','Volver');
 C.l.forEach(function(z){var b=bt('',function(){CASA.contrato(z.c.id)});b.append(el('b','',z.c.objeto),el('span','',z.c.entidad),el('span','pie-c',null,el('strong','',D.plata(z.c.valor)),el('em',D.dias(z.c)<4?'pronto':'',PROGRAMA.falta(z.c))));if(z.c.cambio)b.append(el('span','cambio',z.c.cambio));l.append(el('li','',null,b))});
 R.replaceChildren(el('div','mail',null,el('div','tope',null,x,el('div','',null,el('b','','Radar de oportunidades'),el('small','','para usted'))),el('div','cuerpo-m',null,el('h2','',C.titulo),el('p','texto',C.intro),l,el('p','texto chico','Antes de ofertar, confirme en la página oficial que el proceso sigue abierto.'))))}
window.CELULAR={iniciar:function(r,casa){R=r;CASA=casa},vacio:function(){C=null;bloqueo()},
 llega:function(nov){var L=D.lista(),si=L.filter(function(z){return z.e.res==='si'}),l;
  if(nov){l=L.filter(function(z){return z.c.cambio}).concat(si.filter(function(z){return z.c.nuevo&&!z.c.cambio}));var n=si.filter(function(z){return z.c.nuevo}).length;C={lunes:true,titulo:n===1?'1 contrato nuevo le sirve':n?n+' contratos nuevos le sirven':'Hay cambios en sus contratos',resumen:nov.cambio?'Y a uno le cambiaron la fecha de cierre.':'Ya están ordenados para usted.',intro:'Esta semana salieron '+nov.nuevos+' contratos de su actividad'+(nov.vencidos?' y se cerraron '+nov.vencidos:'')+'. Estos son los que le sirven:',l:l}}
  else{l=si.slice(0,6);C={titulo:si.length===1?'1 contrato le sirve':si.length+' contratos le sirven',resumen:l[0]?l[0].c.objeto+', '+D.plata(l[0].c.valor)+'.':'Revise los que faltan por confirmar.',intro:l.length?'Revisamos '+D.miles(D.estado().revisados)+' contratos abiertos. '+(si.length>l.length?'Estos son los '+l.length+' mejores para su empresa:':'Estos le sirven a su empresa:'):'Esta vez ninguno cumple todo lo que usted pidió. En la aplicación puede ver los que faltan por confirmar.',l:l}}
  bloqueo()}};
})();
