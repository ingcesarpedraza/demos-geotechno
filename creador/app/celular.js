/* El celular de quien vende: abre el WhatsApp, el correo o la página que se toca en el Excel. No sale nada. */
(function(){
'use strict';
var R,CASA;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function tope(t,s,ini){var d=el('div','tope'),b=el('button','','‹');b.type='button';b.setAttribute('aria-label','Volver');b.onclick=function(){CELULAR.inicio();CASA.volver()};d.appendChild(b);if(ini)d.appendChild(el('i','',ini));var x=el('div');x.append(el('b','',t));if(s)x.append(el('small','',s));d.appendChild(x);return d}
function poner(c,h){var d=el('div',c);d.append.apply(d,h);R.replaceChildren(d);return d}
function hora(){return new Date().toTimeString().slice(0,5)}
function num(n){return n.replace(/^\+57(\d{3})(\d{3})(\d{4})$/,'+57 $1 $2 $3')}
var CELULAR=window.CELULAR={
 iniciar:function(r,casa){R=r;CASA=casa},
 inicio:function(){var d=poner('espera',[]);d.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.7a6 6 0 0 1-4.6-2.1L4 15.600a1.500 1.500 0 0 1 2.300-1.900L9 16v-5"/></svg><b>Contacte a una empresa</b><span>Toque WhatsApp o Correo en cualquier empresa. Se abre aquí.</span>'},
 whatsapp:function(f){var ms=el('div','mensajes'),fo=el('form'),i=el('input'),b=el('button');ms.append(el('div','aviso',f.whatsapp_estado==='Confirmado'?'WhatsApp confirmado en la página web de la empresa.':'WhatsApp probable: es el celular que publicó la empresa.'));
  var idea=el('button','idea','Hola, me gustaría hablar con ustedes.');idea.type='button';ms.append(idea);i.placeholder='Mensaje';i.setAttribute('aria-label','Mensaje');i.maxLength=300;b.setAttribute('aria-label','Enviar');b.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 20.500 21.500 12 3 3.500v6.600L15 12 3 13.900z"/></svg>';fo.append(i,b);
  function dar(t){if(!t.trim())return;idea.remove();var m=el('div','mio',t.trim());m.append(el('small','',hora()+' ✓'));ms.append(m);if(!ms.querySelector('.fin'))ms.append(el('div','aviso fin','Demostración: este mensaje no se envía.'));else ms.append(ms.querySelector('.fin'));i.value='';ms.scrollTop=1e6}
  idea.onclick=function(){dar(idea.textContent)};fo.onsubmit=function(e){e.preventDefault();dar(i.value)};poner('chat',[tope(f.nombre,num(f.whatsapp_numero),f.nombre.split(' ').slice(0,2).map(function(x){return x[0]}).join('').toUpperCase()),ms,fo])},
 correo:function(f){var fo=el('form');[['Para',f.correo_principal,true],['Asunto','']].forEach(function(x){var l=el('label','',x[0]),i=el('input');i.value=x[1];i.readOnly=!!x[2];i.maxLength=150;l.append(i);fo.append(l)});var t=el('textarea');t.placeholder='Escriba su mensaje';t.setAttribute('aria-label','Mensaje');var b=el('button','enviar','Enviar');fo.append(t,b);
  var d=poner('carta',[tope('Correo nuevo',f.nombre),fo]);fo.onsubmit=function(e){e.preventDefault();var h=el('div','hecho');h.append(el('b','','Así saldría su correo'),el('span','','Es una demostración: no se envió nada.'));fo.remove();d.append(h)}},
 web:function(f,b,cual){var c=el('div','cara'),k=el('div','cuerpo'),dir=cual==='url_ficha'?'directorio.example/ficha/'+f.fuente_id:(f.web||'https://directorio.example').replace('https://www.','')+(cual==='correo_encontrado_en'?'/contacto':'');c.append(el('b','',f.nombre),el('span','',f.ciudad+(f.departamento&&f.departamento.indexOf(f.ciudad)<0?', '+f.departamento:'')));
  var ev=(f.evidencia||'').split(' | ').filter(Boolean),p=el('p');if(cual!=='correo_encontrado_en'&&ev.length){ev.forEach(function(x){p.append(el('mark','',x.replace(/…/g,'')),' ')});k.append(p)}else k.append(el('p','',cual==='correo_encontrado_en'?'Escríbanos o visítenos.':'Atendemos en '+f.ciudad+' y sus alrededores.'));
  k.append(el('p','',f.direccion));var q=el('p');if(f.correo_principal){q.append(cual==='correo_encontrado_en'?el('mark','',f.correo_principal):f.correo_principal);k.append(q)}if(f.whatsapp_numero)k.append(el('p','',num(f.whatsapp_numero)));
  k.append(el('p','pista',cual==='correo_encontrado_en'?'De esta página salió el correo de la empresa.':ev.length?'Por este texto, el Excel marcó la empresa con el tema: '+f.temas_txt+'.':'El programa revisa páginas como esta para encontrar correos y WhatsApp.'));poner('sitio',[(function(){var t=tope('');t.lastChild.className='url';t.lastChild.textContent=dir;return t})(),c,k])}};
})();
