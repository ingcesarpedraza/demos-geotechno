/* La aplicación: preguntar qué se busca, ver cómo aparecen las empresas en el mapa y contactarlas */
(function(){
'use strict';
var D=DATOS,m=D.miles,R,P,MP,CASA,vez=0,parar=false,V={p:'inicio'},NS='http://www.w3.org/2000/svg';
var BORDE='-67.26,1.72 -67.54,2.04 -67.87,1.69 -69.82,1.71 -69.8,1.09 -69.22,.99 -69.25,.6 -69.45,.71 -70.02,.54 -70.02,-.19 -69.58,-.55 -69.42,-1.12 -69.44,-1.56 -69.89,-4.3 -70.39,-3.77 -70.69,-3.74 -70.05,-2.73 -70.81,-2.26 -71.41,-2.34 -71.77,-2.17 -72.33,-2.43 -73.07,-2.31 -73.66,-1.26 -74.12,-1 -74.44,-.53 -75.11,-.06 -75.37,-.15 -75.8,.08 -76.29,.42 -76.58,.26 -77.42,.4 -77.67,.83 -77.86,.81 -78.86,1.38 -78.99,1.69 -78.62,1.77 -78.66,2.27 -78.43,2.63 -77.93,2.7 -77.51,3.33 -77.13,3.85 -77.5,4.09 -77.31,4.67 -77.53,5.58 -77.32,5.85 -77.48,6.69 -77.88,7.22 -77.75,7.71 -77.43,7.64 -77.24,7.94 -77.47,8.52 -77.35,8.67 -76.84,8.64 -76.09,9.34 -75.67,9.44 -75.66,9.77 -75.48,10.62 -74.91,11.08 -74.28,11.1 -74.2,11.31 -73.41,11.23 -72.63,11.73 -72.24,11.96 -71.75,12.44 -71.4,12.38 -71.14,12.11 -71.33,11.78 -71.97,11.61 -72.23,11.11 -72.61,10.82 -72.91,10.45 -73.03,9.74 -73.3,9.15 -72.79,9.09 -72.66,8.63 -72.44,8.41 -72.36,8 -72.48,7.63 -72.44,7.42 -72.2,7.34 -71.96,6.99 -70.67,7.09 -70.09,6.96 -69.39,6.1 -68.99,6.21 -68.27,6.15 -67.7,6.27 -67.34,6.1 -67.52,5.56 -67.74,5.22 -67.82,4.5 -67.62,3.84 -67.34,3.54 -67.3,3.32 -67.81,2.82 -67.45,2.6 -67.18,2.25 -66.88,1.25 -67.07,1.13';
var IC={wa:'<path d="M4 20l1.300-4A8 8 0 1 1 8.300 18.800z"/><path d="M9 9.500c.3 2.900 2.600 5.200 5.500 5.500"/>',co:'<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',we:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c3 3 3 14 0 17M12 3.500c-3 3-3 14 0 17"/>',ex:'<rect x="3.500" y="4" width="17" height="16" rx="2"/><path d="M3.500 9.500h17M3.500 14.800h17M9.500 4v16"/>',ir:'<path d="M5 12h14M13 6l6 6-6 6"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>'};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;for(var i=3;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e}
function ic(n){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');s.innerHTML=IC[n];return s}
function bt(c,t,f,i){var b=el('button',c);b.type='button';if(i)b.append(ic(i));if(t)b.append(el('span','',t));b.addEventListener('click',f);return b}
function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function mayus(t){return t.charAt(0).toUpperCase()+t.slice(1)}
function espera(ms){var v=vez;return new Promise(function(si){setTimeout(function(){if(v===vez)si()},ms)})}
function X(c){return(c.x+79.4)*20}function Y(c){return(12.8-c.y)*20}
/* ---- mapa: un círculo por ciudad, más grande cuantas más empresas */
function mapa(cs,pie,o){
 o=o||{};var g=MP.querySelector('.luces'),t=MP.querySelector('.rotulos'),ya={},rot=[];g.querySelectorAll('circle.luz').forEach(function(c){ya[c.dataset.n]=c});t.textContent='';
 cs=cs.filter(function(c){return c.x!=null}).sort(function(a,b){return b.c-a.c});var vivos={};
 cs.forEach(function(c){vivos[c.n]=1;var e=ya[c.n],r=o.elegir?(c.on?o.todas?4.5:7:3.6):c.c?2+Math.sqrt(c.c)*1.55:1.3;if(!e){e=sv('circle',{cx:X(c),cy:Y(c),r:0});e.dataset.n=c.n;e.append(sv('title',{}));e.getBoundingClientRect()}
  g.append(e);e.setAttribute('class','luz'+(c.on?' on':'')+(o.elegir||c.c?'':' vacia'));e.lastChild.textContent=c.n+(o.elegir?'':': '+m(c.c));requestAnimationFrame(function(){e.style.r=r+'px'});
  if((o.elegir?c.on:c.c)&&rot.length<(o.todas?5:o.elegir?8:6)&&!rot.some(function(z){return Math.abs(Y(z)-Y(c))<13&&Math.abs(X(z)-X(c))<62})){rot.push(c);var iz=X(c)<58,l=sv('text',{x:X(c)+(iz?-1:1)*(r+4),y:Y(c)+3.6,'text-anchor':iz?'end':'start'});if(iz&&X(c)<50)l.setAttribute('text-anchor','start'),l.setAttribute('x',X(c)+r+4);l.textContent=c.n;t.append(l)}});
 Object.keys(ya).forEach(function(n){if(!vivos[n])ya[n].remove()});MP.querySelector('.leyenda').replaceChildren.apply(MP.querySelector('.leyenda'),pie);MP.tocar=o.tocar||null;MP.classList.toggle('toca',!!o.tocar)}
function contar(f,sel){var n={};f.forEach(function(x){n[x.ciudad]=(n[x.ciudad]||0)+1});return D.ciudades.map(function(c){return{n:c.n,x:c.x,y:c.y,c:n[c.n]||0,on:sel===c.n}})}
function late(c){if(!c||c.x==null)return;var o=sv('circle',{cx:X(c),cy:Y(c),r:5,'class':'onda'});MP.querySelector('.ondas').append(o);setTimeout(function(){o.remove()},1100)}
function pieBase(b,f){var c=Array.from(new Set(f.map(function(x){return x.ciudad})));return[el('b','',m(f.length)),el('span','',(f.length===1?'empresa':'empresas')+(c.length?' en '+(c.length===1?c[0]:c.length+' ciudades'):''))]}
function pinta(cl,h){R.dataset.p=cl;P.className='panel '+cl;P.replaceChildren.apply(P,h.filter(Boolean));P.scrollTop=0}
/* ---- inicio */
function falta(b){return b.av<1?'Sin terminar':b.wav<1?'Por completar':!b.verif?'Por revisar':'Lista'}
function inicio(){
 V={p:'inicio'};var l=D.estado().bases,f=el('form','pregunta'),i=el('input');i.type='text';i.maxLength=50;i.placeholder='Por ejemplo, dentistas';i.setAttribute('aria-label','Qué empresas busca');i.autocomplete='off';
 var go=el('button','ir','');go.type='submit';go.append(el('span','','Buscar'),ic('ir'));f.append(i,go);f.addEventListener('submit',function(e){e.preventDefault();if(D.slug(i.value))nueva(i.value.trim());else i.focus()});
 var ej=el('div','ejemplos');['Dentistas','Hoteles','Constructoras','Veterinarias'].forEach(function(x){ej.append(bt('ficha',x,function(){nueva(x)}))});
 var u=el('ul','bases');l.slice().reverse().forEach(function(b){var fs=D.filas(b),q=falta(b),x=bt('base','',function(){detalle(b)});x.append(el('b','',b.nombre),el('span','',m(fs.length)+' empresas'),el('i',q==='Lista'?'lista':'',q));function ver(){mapa(contar(fs),[el('small','',b.nombre)].concat(pieBase(b,fs)))}x.addEventListener('mouseenter',ver);x.addEventListener('focus',ver);u.append(el('li','',null,x))});
 pinta('inicio',[el('h2','','¿Qué empresas busca?'),f,ej,l.length?el('h3','','Mis bases'):null,l.length?u:null]);
 var b=l.slice().sort(function(a,z){return D.filas(z).length-D.filas(a).length})[0];if(b){var fs=D.filas(b);mapa(contar(fs),[el('small','',b.nombre)].concat(pieBase(b,fs)))}else{mapa(contar([]),[el('span','','Aquí verá en qué ciudades están las empresas.')]);if(matchMedia('(min-width:901px)').matches)setTimeout(function(){i.focus({preventScroll:true})},0)}}
/* ---- base nueva */
function etiquetas(lista,rot,alCambiar){var d=el('div','etiquetas'),i=el('input');i.type='text';i.maxLength=40;i.placeholder=rot;i.setAttribute('aria-label',rot);
 function dib(){d.querySelectorAll('.etq').forEach(function(x){x.remove()});lista.forEach(function(t){var x=bt('etq',t,function(){lista.splice(lista.indexOf(t),1);dib()});x.append(el('em','','×'));x.setAttribute('aria-label','Quitar '+t);d.insertBefore(x,i)});i.hidden=lista.length>=8;if(alCambiar)alCambiar()}
 function mete(){i.value.split(/[,;]/).forEach(function(t){t=t.trim();if(t&&lista.length<8&&!lista.some(function(z){return D.slug(z)===D.slug(t)}))lista.push(t)});i.value='';dib()}
 i.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===','){e.preventDefault();mete()}else if(e.key==='Backspace'&&!i.value&&lista.length){lista.pop();dib()}});i.addEventListener('blur',function(){if(i.value.trim())mete()});d.append(i);d.dib=dib;dib();return d}
var SUG=[[/construct|obra|ingenier/,['Vivienda','Vías','Licencias']],[/abogad|bufete|jurid/,['Propiedad horizontal','Licencias','Contratación estatal']],[/dent|odont/,['Ortodoncia','Implantes','Niños']],[/hotel|hostal/,['Eventos','Restaurante','Piscina']],[/veterin|mascot/,['Urgencias','Peluquería','Vacunas']]];
function nueva(n){
 V={p:'nueva'};var pal=D.variantes(n),temas=[],ciu=[],todo=true,s=D.slug(n),sg=(SUG.filter(function(x){return x[0].test(s)})[0]||[0,[]])[1];
 var seg=el('div','seg'),A=bt('','Todo Colombia',function(){todo=true;donde()}),B=bt('','Elegir ciudades',function(){todo=false;donde()}),lc=el('div','ciudades'),tg=el('div','ejemplos chicas'),av=el('p','error');seg.append(A,B);
 var otra=el('input','otra');otra.type='text';otra.maxLength=30;otra.placeholder='Otra ciudad';otra.setAttribute('aria-label','Otra ciudad');otra.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sumar()}});otra.addEventListener('blur',sumar);
 function sumar(){var t=otra.value.trim();otra.value='';if(!t)return;var c=D.ciudades.filter(function(x){return D.slug(x.n)===D.slug(t)})[0],k=c?c.n:mayus(t);if(ciu.indexOf(k)<0&&ciu.length<8)ciu.push(k);donde()}
 function pone(c){var i=ciu.indexOf(c);if(i>=0)ciu.splice(i,1);else if(ciu.length<8)ciu.push(c);todo=false;donde()}
 function donde(){A.setAttribute('aria-pressed',todo);B.setAttribute('aria-pressed',!todo);lc.hidden=todo;av.textContent='';lc.textContent='';if(!todo){var l=D.ciudades.slice().sort(function(a,b){return b.k-a.k}).slice(0,9).map(function(c){return c.n});ciu.forEach(function(c){if(l.indexOf(c)<0)l.push(c)});l.forEach(function(c){var b=bt('ficha',c,function(){pone(c)});b.setAttribute('aria-pressed',ciu.indexOf(c)>=0);lc.append(b)});if(ciu.length<8)lc.append(otra)}
  mapa(D.ciudades.map(function(c){return{n:c.n,x:c.x,y:c.y,c:c.k,on:todo||ciu.indexOf(c.n)>=0}}),[el('span','',todo?'Se buscará en todo el país.':ciu.length?ciu.join(', '):'Toque las ciudades en el mapa.')],{elegir:true,todas:todo,tocar:pone})}
 var te=etiquetas(temas,'Escriba un tema',function(){tg.querySelectorAll('button').forEach(function(b){b.hidden=temas.indexOf(b.textContent)>=0})});sg.forEach(function(t){tg.append(bt('ficha',t,function(){temas.push(t);te.dib()}))});
 var va=bt('btn fuerte grande','Reunir las empresas',function(){if(!pal.length){av.textContent='Escriba al menos una palabra para buscar.';return}if(!todo&&!ciu.length){av.textContent='Elija al menos una ciudad.';return}var b=D.crear(mayus(n),pal.slice(),todo?['Colombia']:ciu.slice(),temas.slice());CASA.cambio();reunir(b)});
 pinta('nueva',[bt('atras','‹ Mis bases',inicio),el('h2','',mayus(n)),el('h3','','Palabras para buscar'),etiquetas(pal,'Otra palabra'),el('h3','','¿Dónde?'),seg,lc,el('h3','','¿Le interesa algún tema?'),el('p','ayuda','Opcional. Las empresas que lo mencionen saldrán primero.'),te,sg.length?tg:null,av,va]);donde()}
/* ---- reunir: buscar, visitar las páginas web y revisar los correos */
function gana(c){return!c.muerta&&(c.coW||c.waW||c.correo2)}
async function reunir(b){
 V={p:'avance'};parar=false;var E=['Buscar las empresas','Visitar sus páginas web','Revisar los correos'],ol=el('ol','etapas'),num=el('strong','','0'),que=el('span','','empresas'),fe=el('ul','llegan'),lis=E.map(function(t){var l=el('li','',null,el('i'),el('b','',t),el('span'),el('u','',null,el('s')));ol.append(l);return l});
 var det=bt('btn','Detener',function(){parar=true;det.disabled=true});pinta('avance',[el('h2','',b.nombre),el('div','cuenta',null,num,que),ol,fe,det]);
 function et(k,p,t){lis.forEach(function(l,i){l.className=i<k||i===k&&p>=1?'ya':i===k?'va':''});lis[k].children[2].textContent=t||'';lis[k].querySelector('s').style.width=p*100+'%'}
 function cifra(){var f=D.filas(b);num.textContent=m(f.length);mapa(contar(f),pieBase(b,f));CASA.cambio()}
 function llega(c,t,i){var l=el('li','',null,ic(i||'ok'),el('b','',c.nombre),el('span','',t));fe.prepend(l);while(fe.children.length>5)fe.lastChild.remove()}
 function lugar(c){return D.ciudades.filter(function(x){return x.n===c.ciudad})[0]}
 cifra();if(!b.fdesc)b.fdesc=D.sello().f;D.estado().hecho=true;
 et(0,b.av,'');for(var k=Math.floor(b.av*18);k<18&&!parar;k++){var a=b.av;b.av=(k+1)/18;var g=b.em.filter(function(c){return c.i>=b.n*a&&c.i<b.n*b.av});g.slice(0,5).forEach(function(c){late(lugar(c))});g.slice(0,2).forEach(function(c){llega(c,c.ciudad)});cifra();et(0,b.av,m(D.filas(b).length)+' encontradas');await espera(300)}
 if(!parar){b.av=1;et(0,1,m(D.filas(b).length)+' encontradas');var W=b.em.filter(function(c){return c.web});et(1,b.wav,'');await espera(300);
  for(k=Math.floor(b.wav*14);k<14&&!parar;k++){a=b.wav;b.wav=(k+1)/14;g=W.filter(function(c){return c.i>=b.n*a&&c.i<b.n*b.wav});g.filter(gana).slice(0,2).forEach(function(c){late(lugar(c));llega(c,c.coW||c.correo2?'Correo encontrado':'WhatsApp confirmado',c.coW||c.correo2?'co':'wa')});cifra();et(1,b.wav,W.filter(function(c){return c.i<b.n*b.wav}).length+' de '+W.length);await espera(300)}}
 if(!parar){b.wav=1;var co=D.filas(b).filter(function(x){return x.correo_principal}).length;for(k=0;k<=6&&!parar;k++){et(2,k/6,Math.round(co*k/6)+' de '+co);await espera(200)}if(!parar){b.verif=2;b.fverif=D.sello().f;et(2,1,co+' revisados')}}
 cifra();det.disabled=true;await espera(parar?200:700);detalle(b)}
/* ---- una base */
function detalle(b){V={p:'detalle',b:b,q:'',ciudad:'',tema:'',abierta:null,tope:40};dibujar()}
function dibujar(){
 var b=V.b,F=D.filas(b),c=D.cobertura(b),lista=el('ul','empresas'),lado=el('div','filtros'),q=falta(b);
 function pasa(x){return(!V.q||x[V.q]!=null)&&(!V.ciudad||x.ciudad===V.ciudad)&&(!V.tema||(x.temas_txt||'').split(', ').indexOf(V.tema)>=0)}
 var nums=el('div','numeros');[['','empresas',c.empresas],['whatsapp_numero','con WhatsApp',c.wa],['correo_principal','con correo',c.correo],['web','con página web',c.web]].forEach(function(z){var x=bt('','',function(){V.q=z[0];lineas()});x.dataset.q=z[0];x.append(el('b','',m(z[2])),el('span','',z[1]));nums.append(x)});
 function sel(k,t,l){var s=el('select');s.setAttribute('aria-label',t);s.add(new Option(t,''));l.forEach(function(x){s.add(new Option(x,x))});s.value=V[k];s.onchange=function(){V[k]=s.value;lineas()};return s}
 var cs=Array.from(new Set(F.map(function(x){return x.ciudad}))).sort(function(a,z){return a.localeCompare(z,'es')}),sc=sel('ciudad','Todas las ciudades',cs),ts=Object.keys(b.temas);lado.append(sc);if(ts.length)lado.append(sel('tema','Todos los temas',ts));var cu=el('span','cuantas');lado.append(cu);
 function lineas(){
  nums.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.q===V.q)});sc.value=V.ciudad;var f=F.filter(pasa);cu.textContent=f.length===F.length?'Las mejores primero':m(f.length)+' de '+m(F.length);lista.textContent='';
  f.slice(0,V.tope).forEach(function(x){lista.append(linea(x))});if(!f.length)lista.append(el('li','nadie','Ninguna empresa cumple estos filtros.'));
  if(f.length>V.tope)lista.append(el('li','mas',null,bt('btn','Ver más',function(){V.tope+=40;lineas()})));
  mapa(contar(F.filter(function(x){var k=V.ciudad;V.ciudad='';var r=pasa(x);V.ciudad=k;return r}),V.ciudad),pieBase(b,f),{tocar:function(n){V.ciudad=V.ciudad===n?'':n;V.tope=40;lineas()}})}
 function linea(x){
  var li=el('li',V.abierta===x.empresa_id?'abierta':''),n=bt('nombre','',function(){V.abierta=V.abierta===x.empresa_id?null:x.empresa_id;li.replaceWith(linea(x))}),p=el('span','puntos',x.puntaje);p.title='Puntaje de 0 a 100';p.style.setProperty('--p',x.puntaje/100);n.setAttribute('aria-expanded',V.abierta===x.empresa_id);
  n.append(p,el('span','quien',null,el('b','',x.nombre),el('small','',x.ciudad+(x.temas_txt?' · '+x.temas_txt:''))));li.append(n);if(x.estado_txt!=='Pendiente')n.append(el('em',x.estado_txt.toLowerCase(),x.estado_txt));
  var ac=el('div','acciones');if(x.whatsapp_numero)ac.append(bt('wa','WhatsApp',function(){CASA.enlace('whatsapp_numero',x,b)},'wa'));if(x.correo_principal)ac.append(bt('co','Correo',function(){CASA.enlace('correo_principal',x,b)},'co'));li.append(ac);
  if(V.abierta===x.empresa_id){var d=el('dl');function dato(t,v,nodo){if(v||nodo)d.append(el('dt','',t),el('dd','',v,nodo))}
   dato(x._desc?'En el directorio dice':'En su web dice',x._dice&&mayus(x._dice));dato('Qué ofrecerle',x.servicio_sugerido);dato('Correo',x.correo_principal&&x.correo_principal+(x.verificacion_txt?' ('+x.verificacion_txt.toLowerCase()+')':''));dato('Dirección',x.direccion+', '+x.ciudad);dato('Cuidado',x.senales_cierre);
   if(x.web)dato('Página web',null,bt('enl',x.web.replace('https://',''),function(){CASA.enlace('web',x,b)}));
   var s=el('select');['Pendiente','Aprobada','Descartada','Contactada'].forEach(function(o){s.add(new Option(o,o))});s.value=x.estado_txt;s.setAttribute('aria-label','Estado');s.onchange=function(){x.estado_txt=s.value;var r=b.rev[x.empresa_id]=b.rev[x.empresa_id]||{};r.estado=s.value;D.estado().hecho=true;HOJA.anotar(b,x.empresa_id,'estado_txt',s.value);li.replaceWith(linea(x))};dato('Estado',null,s);li.append(d)}
  return li}
 var paso=null;if(q!=='Lista'){paso=el('div','sigue',null,el('span','',b.av<1?'La búsqueda quedó a medias. Sigue donde iba.':b.wav<1?'Sus páginas web pueden tener más correos y WhatsApp.':'Revise que los correos existan antes de escribir.'),bt('btn',b.av<1?'Continuar':b.wav<1?'Buscar en las webs':'Revisar correos',function(){reunir(b)}))}
 pinta('detalle',[el('div','arriba',null,bt('atras','‹ Mis bases',inicio),b.av?bt('btn excel','Abrir en Excel',function(){CASA.excel(D.exportar(b))},'ex'):null),el('h2','',b.nombre),nums,paso,lado,lista]);lineas()}
window.PROGRAMA={
 iniciar:function(r,casa){R=r;CASA=casa;P=r.querySelector('.panel');MP=r.querySelector('.mapa');var s=MP.querySelector('svg');s.append(sv('polygon',{'class':'pais',points:BORDE.split(' ').map(function(p){p=p.split(',');return X({x:+p[0]}).toFixed(1)+','+Y({y:+p[1]}).toFixed(1)}).join(' ')}),sv('g',{'class':'ondas'}),sv('g',{'class':'luces'}),sv('g',{'class':'rotulos'}));s.addEventListener('click',function(e){var c=e.target.closest('.luz');if(c&&MP.tocar)MP.tocar(c.dataset.n)})},
 empezar:function(){vez++;parar=false;inicio()},
 enfocar:function(){if(V.p==='detalle'){var y=P.scrollTop;dibujar();P.scrollTop=y}}};
})();
