/* El Radar: contar qué hace la empresa, ver cómo aparecen los contratos y saber a cuáles puede presentarse */
(function(){
'use strict';
var D=DATOS,m=D.miles,R,P,MP,CASA,vez=0,V={p:''},NS='http://www.w3.org/2000/svg',RES={si:'Puede presentarse',confirmar:'Falta confirmar',no:'Le falta un requisito'};
var IC={ir:'<path d="M5 12h14M13 6l6 6-6 6"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',no:'<path d="M7 7l10 10M17 7L7 17"/>',du:'<path d="M9 9.500a3 3 0 1 1 4.200 2.700c-.8.4-1.200 1-1.200 1.900M12 17.500v.1"/>',es:'<path d="M12 4l2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>',do:'<path d="M7 3.500h7l4 4v13H7zM14 3.500v4h4M9.500 12h6M9.500 15.500h6"/>',ba:'<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>'};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;for(var i=3;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e}
function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function ic(n){var s=sv('svg',{viewBox:'0 0 24 24','class':'ic','aria-hidden':'true'});s.innerHTML=IC[n];return s}
function bt(c,t,f,i){var b=el('button',c);b.type='button';if(i)b.append(ic(i));if(t)b.append(el('span','',t));b.addEventListener('click',f);return b}
function espera(ms){var v=vez;return new Promise(function(si){setTimeout(function(){if(v===vez)si()},ms)})}
function pinta(cl,h){R.dataset.p=cl;P.className='panel '+cl;P.replaceChildren.apply(P,h.filter(Boolean));P.scrollTop=0}
function falta(c){var d=D.dias(c);return d<1?'Cierra hoy':d<2?'Cierra mañana':'Cierra en '+Math.floor(d)+' días'}
/* ---- radar: cerca del centro cierra antes; el tamaño es el valor */
function radio(d){return d<=0?14:d<=3?18+d/3*30:d<=7?48+(d-3)/4*38:d<=14?86+(d-7)/7*36:Math.min(150,122+(d-14)/8*28)}
function puntos(l,o){
 o=o||{};var g=MP.querySelector('.puntos'),ya={};g.querySelectorAll('.pt').forEach(function(e){ya[e.dataset.id]=e});var vivos={};
 l.slice().sort(function(a,b){return b.c.valor-a.c.valor}).forEach(function(z){var c=z.c,a=(c.ang-90)*Math.PI/180,r=radio(D.dias(c)),e=ya[c.id],t=3.4+Math.sqrt(c.valor/1e6)*.42;vivos[c.id]=1;
  if(!e){e=sv('g',{'class':'pt'});e.dataset.id=c.id;e.append(sv('circle',{r:Math.max(11,t),'class':'toque'}),sv('circle',{r:t,'class':'ve'}),sv('title',{}));if(!o.quieto)e.classList.add('nace')}
  e.setAttribute('transform','translate('+(160+Math.cos(a)*r).toFixed(1)+' '+(160+Math.sin(a)*r).toFixed(1)+')');e.setAttribute('class','pt '+(o.gris?'':z.e.res)+(o.foco&&o.foco!==c.id?' lejos':'')+(o.foco===c.id?' foco':'')+(e.classList.contains('nace')?' nace':''));e.lastChild.textContent=c.objeto+'. '+falta(c);g.append(e)});
 Object.keys(ya).forEach(function(k){if(!vivos[k])ya[k].remove()})}
function pie(h){MP.querySelector('.leyenda').replaceChildren.apply(MP.querySelector('.leyenda'),h)}
function clave(){return[el('span','k si','Puede presentarse'),el('span','k confirmar','Falta confirmar'),el('span','k no','Le falta algo'),el('small','','Más cerca del centro: cierra antes. Más grande: vale más.')]}
/* ---- formulario */
var PRESUP=[2e7,4e7,6e7,9e7,12e7,18e7,25e7,4e8];
function formulario(p){
 V={p:'perfil'};p=p||{que:'',max:6e7,deps:[],exp:true,fin:true,mipyme:true,rup:false};p=Object.assign({},p,{deps:p.deps.slice()});var ya=!!D.estado().p;
 var i=el('input','que');i.type='text';i.maxLength=60;i.placeholder='Por ejemplo, construcción';i.value=p.que;i.setAttribute('aria-label','A qué se dedica su empresa');i.autocomplete='off';
 var ej=el('div','fichas');Object.keys(D.SEC).forEach(function(k){var n=D.SEC[k].n,b=bt('ficha',n,function(){i.value=n;marca()});ej.append(b)});function marca(){ej.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',D.llano(b.textContent)===D.llano(i.value))});er.textContent=''}
 i.addEventListener('input',marca);i.addEventListener('keydown',function(e){if(e.key==='Enter')va.click()});
 var ra=el('input');ra.type='range';ra.min=0;ra.max=PRESUP.length-1;ra.value=Math.max(0,PRESUP.indexOf(p.max));ra.setAttribute('aria-label','Valor máximo del contrato');var rv=el('output','',null);function val(){rv.textContent=D.plata(PRESUP[ra.value]);ra.setAttribute('aria-valuetext',rv.textContent);ra.style.setProperty('--v',ra.value/ra.max*100+'%')}ra.addEventListener('input',val);
 var de=el('div','fichas');D.DEPS.forEach(function(d){var b=bt('ficha',d,function(){var k=p.deps.indexOf(d);k<0?p.deps.push(d):p.deps.splice(k,1);b.setAttribute('aria-pressed',k<0)});b.setAttribute('aria-pressed',p.deps.indexOf(d)>=0);de.append(b)});
 var ti=el('div','tiene');[['exp','Experiencia certificada'],['fin','Estados financieros'],['mipyme','Certificado de mipyme'],['rup','Registro de proponentes (RUP)']].forEach(function(x){var l=el('label'),k=el('input');k.type='checkbox';k.checked=p[x[0]];k.onchange=function(){p[x[0]]=k.checked};l.append(k,el('span','',x[1]));ti.append(l)});
 var er=el('p','error'),va=bt('btn fuerte grande','Buscar contratos',function(){var q=i.value.trim();if(!D.llano(q)){er.textContent='Escriba a qué se dedica su empresa.';i.focus();return}p.que=q.charAt(0).toUpperCase()+q.slice(1);p.max=PRESUP[ra.value];D.configurar(p);D.estado().hecho=true;CASA.cambio();buscar(null)});
 pinta('perfil',[ya?bt('atras','‹ Mis contratos',function(){lista()}):null,el('h2','','¿A qué se dedica su empresa?'),i,ej,el('h3','','¿Hasta qué valor de contrato?'),el('div','valor',null,ra,rv),el('h3','','¿Qué tiene su empresa?'),ti,el('h3','','¿Dónde prefiere trabajar?'),el('p','ayuda','Si no elige, buscamos en todo el país.'),de,er,va]);marca();val();
 puntos([]);pie([el('span','','Aquí aparecerán los contratos abiertos que le sirven.')]);R.classList.remove('barre')}
/* ---- búsqueda */
async function buscar(nov){
 V={p:'avance'};var E=D.estado(),L=D.lista(),nuevos=nov?L.filter(function(z){return z.c.nuevo}):L,B=MP.querySelector('.barrido');R.classList.add('barre');B.style.transition='none';B.style.transform='rotate(0deg)';
 var num=el('strong','','0'),que=el('span','','contratos revisados'),ol=el('ol','etapas'),lis=['Buscar en SECOP I y SECOP II','Leer los documentos','Comparar con su empresa'].map(function(t){var l=el('li','',null,el('i'),el('b','',t),el('span'),el('u','',null,el('s')));ol.append(l);return l}),fe=el('ul','llegan');
 function et(k,p,t){lis.forEach(function(l,i){l.className=i<k||i===k&&p>=1?'ya':i===k?'va':''});lis[k].children[2].textContent=t;lis[k].querySelector('s').style.width=p*100+'%'}
 function llega(t,s,i){fe.prepend(el('li','',null,ic(i),el('b','',t),el('span','',s)));while(fe.children.length>5)fe.lastChild.remove()}
 pinta('avance',[el('h2','',nov?'Lunes, 5:17 a. m.':E.p.que),el('div','cuenta',null,num,que),ol,fe]);pie([el('span','','Buscando contratos abiertos…')]);var quietos=nov?L.filter(function(z){return!z.c.nuevo}):[];puntos(quietos,{quieto:true});
 await espera(60);B.style.transition='';var vis=[];
 for(var k=1;k<=24;k++){B.style.transform='rotate('+k*15+'deg)';var g=nuevos.filter(function(z){return z.c.ang>=(k-1)*15&&z.c.ang<k*15});vis=vis.concat(g);puntos(quietos.concat(vis),{gris:!nov});num.textContent=m(E.revisados*k/24);et(0,k/24,vis.length+' para su actividad');g.slice(0,1).forEach(function(z){llega(z.c.objeto,D.plata(z.c.valor),'ok')});await espera(170)}
 var pg=nuevos.reduce(function(s,z){return s+z.c.pag*2},0);for(k=1;k<=10;k++){B.style.transform='rotate('+(360+k*15)+'deg)';et(1,k/10,m(pg*k/10)+' páginas');var z=nuevos[(k*7)%Math.max(1,nuevos.length)];if(z&&k%2)llega(z.c.req.length?D.REQ[z.c.req[0]].t:'Sin requisitos especiales',z.c.num,'do');await espera(210)}
 var si=L.filter(function(z){return z.e.res==='si'}).length;for(k=1;k<=6;k++){et(2,k/6,Math.round(si*k/6)+' le sirven');await espera(170)}
 puntos(L);R.classList.remove('barre');CASA.correo(nov);await espera(650);lista(nov)}
/* ---- lista */
function lista(nov){
 var E=D.estado();V={p:'lista',f:V.p==='detalle'?V.f:nov?'nuevos':'si',y:V.p==='detalle'?V.y:0,nov:nov||V.nov};var L=D.lista(),prox=D.lunes(),ul=el('ul','contratos'),seg=el('div','numeros');
 var G=[['si','le sirven'],['confirmar','por confirmar'],['no','le falta algo'],E.ronda>1?['nuevos','nuevos o con cambios']:['guardados','guardados']];
 function pasa(z,f){return f==='nuevos'?z.c.nuevo||!!z.c.cambio:f==='guardados'?!!E.guardados[z.c.id]:z.e.res===f}
 G.forEach(function(g){var b=bt('','',function(){V.f=g[0];lineas()});b.dataset.f=g[0];b.append(el('b','',L.filter(function(z){return pasa(z,g[0])}).length),el('span','',g[1]));seg.append(b)});
 function lineas(){seg.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===V.f);b.firstChild.textContent=L.filter(function(z){return pasa(z,b.dataset.f)}).length});var l=L.filter(function(z){return pasa(z,V.f)});ul.textContent='';l.forEach(function(z){ul.append(linea(z))});if(!l.length)ul.append(el('li','nadie',V.f==='guardados'?'Toque la estrella de un contrato para guardarlo.':V.f==='si'?'Ninguno por ahora. Revise los que faltan por confirmar o suba el valor.':'No hay contratos aquí.'))}
 function linea(z){var c=z.c,a=bt('abre','',function(){V.y=P.scrollTop;detalle(c.id)}),p=el('span','puntos-c',z.e.p),s=estrella(c,function(){lineas()});p.style.setProperty('--p',z.e.p/100);p.title='Puntaje de 0 a 100';
  a.append(p,el('span','txt',null,el('b','',c.objeto),el('small','',c.entidad+', '+c.dep),c.cambio?el('em','cambio','Cambió la fecha'):c.nuevo?el('em','nuevo','Nuevo'):null),el('span','der',null,el('b','',D.plata(c.valor)),el('small',D.dias(c)<4?'pronto':'',falta(c))));return el('li','',null,a,s)}
 pinta('lista',[el('div','arriba',null,el('div','',null,el('h2','',E.p.que),el('p','ayuda','Hasta '+D.plata(E.p.max)+(E.p.deps.length?' · primero '+E.p.deps.slice(0,2).join(' y ')+(E.p.deps.length>2?' y otros':''):' · todo el país'))),bt('btn','Cambiar',function(){formulario(E.p)})),seg,
  el('div','semana',null,el('span','',null,el('b','','Busca solo cada lunes.'),el('span','',' La próxima: '+D.dm(prox.f)+'.')),bt('btn','Ver qué pasa el lunes',function(){var n=D.adelantar();buscar(n)})),ul,bt('bajar','Descargar la lista',function(){descargar(L)},'ba')]);lineas();P.scrollTop=V.y||0;puntos(L);pie(clave())}
function estrella(c,f){var g=D.estado().guardados,b=bt('estrella','',function(){if(g[c.id])delete g[c.id];else g[c.id]=1;D.estado().hecho=true;b.setAttribute('aria-pressed',!!g[c.id]);CASA.cambio();if(f)f()},'es');b.setAttribute('aria-label','Guardar '+c.objeto);b.setAttribute('aria-pressed',!!g[c.id]);return b}
function descargar(L){var q=function(x){return'"'+String(x).replace(/"/g,'""')+'"'},t='\ufeff'+[['Puntaje','Resultado','Objeto','Entidad','Departamento','Valor','Cierre','Modalidad','Proceso','Requisitos']].concat(L.map(function(z){var c=z.c;return[z.e.p,RES[z.e.res],c.objeto,c.entidad,c.dep,c.valor,D.fecha(c.cierre)+', '+D.hora(c.cierre),c.mod,c.num,c.req.map(function(k){return D.REQ[k].t}).join(' / ')]})).map(function(f){return f.map(q).join(';')}).join('\r\n'),u=URL.createObjectURL(new Blob([t],{type:'text/csv;charset=utf-8'})),a=el('a');a.href=u;a.download='radar_contratos_demo.csv';document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
/* ---- un contrato */
function detalle(id){
 var L=D.lista(),z=L.filter(function(x){return x.c.id===id})[0];if(!z){lista();return}var c=z.c,e=z.e,E=D.estado();V={p:'detalle',id:id,f:V.f||'si',y:V.y||0,nov:V.nov};CASA.abierto();
 var pq=[];if(e.res!=='no')pq.push(c.req.length?'Pide '+c.req.length+(c.req.length>1?' requisitos y su empresa los tiene.':' requisito y su empresa lo tiene.'):'No encontramos requisitos especiales para presentarse.');if(e.pref&&E.p.deps.length)pq.push('Queda en '+c.dep+', donde usted prefiere trabajar.');pq.push(D.dias(c)>=5?'Tiene '+Math.floor(D.dias(c))+' días para preparar la oferta.':'Quedan pocos días: prepare la oferta ya.');if(c.mod==='Mínima cuantía')pq.push('Es de mínima cuantía, un proceso corto y sin RUP.');
 var rq=el('ul','requisitos');function pide(cl,t,s,k){rq.append(el('li',cl,null,ic(cl==='si'?'ok':cl==='no'?'no':'du'),el('span','',null,el('b','',t),el('small','',s)),bt('enl','Ver en el documento',function(){documento(z,k)})))}
 c.req.forEach(function(k){var t=!!E.p[k];pide(t?'si':'no',D.REQ[k].t,t?'Su empresa lo tiene.':'Su empresa no lo tiene todavía.',k)});if(c.borroso)pide('confirmar','Página '+c.borroso+' sin leer','Está borrosa. Revísela antes de ofertar.','borroso');if(!rq.children.length)pide('si','Sin requisitos especiales','Solo piden los documentos básicos.','basicos');
 var cr=el('ul','criterios');D.CRI.forEach(function(x,i){var b=el('i');b.style.setProperty('--p',e.v[i]/x[1]);cr.append(el('li','',null,el('span','',x[0]),b,el('b','',e.v[i]+' de '+x[1])))});
 var st=estrella(c);
 pinta('detalle',[el('div','arriba',null,bt('atras','‹ Mis contratos',function(){lista()}),st),el('span','sello '+e.res,RES[e.res]),el('h2','',c.objeto),el('p','ayuda',c.entidad+', '+c.dep),c.cambio?el('p','aviso',c.cambio):null,
  el('dl','datos',null,el('div','',null,el('dt','','Valor'),el('dd','',D.plata(c.valor))),el('div','',null,el('dt','',falta(c)),el('dd','',D.corta(c.cierre)+', '+D.hora(c.cierre))),el('div','',null,el('dt','','Duración'),el('dd','',c.meses+(c.meses>1?' meses':' mes')))),
  el('h3','',e.res==='no'?'Lo que debe saber':'Por qué le sirve'),(function(){var u=el('ul','porque');if(e.res==='no')u.append(el('li','','Le falta: '+e.falta.map(function(k){return D.REQ[k].t}).join(' y ')+'.'));pq.slice(0,3).forEach(function(t){u.append(el('li','',t))});return u})(),
  el('h3','','Lo que piden'),rq,el('h3','','Puntaje: '+e.p+' de 100'),cr,el('p','fuente','Proceso '+c.num+' · '+c.mod+' · '+c.fuente)]);
 puntos(L,{foco:id});pie(clave())}
/* ---- el documento, con la frase resaltada */
function documento(z,k){
 var c=z.c,pg=k==='borroso'?c.borroso:Math.min(c.pag,c.borroso===3?4:3),h=el('div','hojita'),ya=document.activeElement;
 function cl(n,t,x,q){h.append(el('h4','',n+'. '+t));[].concat(x).forEach(function(y){var p=el('p','');if(y.k&&y.k===k)p.append(el('mark','',y.t));else p.textContent=y.t||y;h.append(p)})}
 h.append(el('div','memb',null,el('b','',c.entidad),el('span','','Invitación pública '+c.num)));
 cl(4,'Requisitos para participar',c.req.length?c.req.map(function(q){return{k:q,t:D.REQ[q].q(c)}}):[{k:'basicos',t:'Podrán participar las personas naturales o jurídicas cuya actividad corresponda al objeto. Bastará con presentar la carta de la oferta, el RUT y el documento de identidad.'}]);
 cl(5,'Valor y plazo',['El presupuesto oficial es de $'+m(c.valor)+', incluidos los impuestos. El plazo de ejecución es de '+c.meses+(c.meses>1?' meses.':' mes.')]);cl(6,'Cierre',['Las ofertas se recibirán hasta el '+D.fecha(c.cierre)+' a las '+D.hora(c.cierre)]);
 if(k==='borroso')h.classList.add('borrosa');
 var ce=bt('btn','Cerrar',function(){o.remove();if(ya&&ya.focus)ya.focus({preventScroll:true})}),o=el('div','visor',null,el('div','marco',null,el('div','barra-v',null,el('span','','Página '+pg+' de '+c.pag),ce),h,k==='borroso'?el('p','nota-v','Esta página es una foto borrosa. El programa no adivina: le pide revisarla.'):null));o.setAttribute('role','dialog');o.setAttribute('aria-label','Documento del contrato');o.addEventListener('click',function(e){if(e.target===o)ce.click()});o.addEventListener('keydown',function(e){if(e.key==='Escape')ce.click()});R.append(o);ce.focus({preventScroll:true})}
window.PROGRAMA={
 iniciar:function(r,casa){R=r;CASA=casa;P=r.querySelector('.panel');MP=r.querySelector('.mapa');var s=MP.querySelector('svg');[[48,'3 días'],[86,'1 semana'],[122,'2 semanas'],[154,'']].forEach(function(a){s.append(sv('circle',{cx:160,cy:160,r:a[0],'class':'aro'}))});s.append(sv('path',{d:'M160 6v308M6 160h308','class':'aro'}),sv('circle',{cx:160,cy:160,r:3.5,'class':'centro'}),sv('g',{'class':'puntos'}));[[48,'3 días'],[86,'1 semana'],[122,'2 semanas']].forEach(function(a){var t=sv('text',{x:160,y:160-a[0]-3,'class':'rot'});t.textContent=a[1];s.append(t)});
  s.addEventListener('click',function(e){var p=e.target.closest('.pt');if(p&&V.p!=='avance'&&V.p!=='perfil'){if(V.p==='lista')V.y=P.scrollTop;detalle(p.dataset.id)}})},
 empezar:function(){vez++;V={p:''};var v=R.querySelector('.visor');if(v)v.remove();if(D.estado().p)lista();else formulario()},
 abrir:function(id){var v=R.querySelector('.visor');if(v)v.remove();if(V.p!=='avance'&&D.estado().p)detalle(id)},falta:falta};
})();
