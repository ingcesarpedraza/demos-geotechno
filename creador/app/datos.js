/* Datos del Creador de bases de datos: todo es inventado y vive solo en esta página */
(function(){
'use strict';
var CI='Bogotá|Bogotá D.C.|601|-74.08|4.71|30,Soacha|Cundinamarca|601|-74.21|4.58|4,Chía|Cundinamarca|601|-74.05|4.86|4,Zipaquirá|Cundinamarca|601|-74|5.02|2,Medellín|Antioquia|604|-75.57|6.25|15,Envigado|Antioquia|604|-75.59|6.17|4,Rionegro|Antioquia|604|-75.37|6.15|3,Cali|Valle del Cauca|602|-76.53|3.45|11,Palmira|Valle del Cauca|602|-76.3|3.54|2,Barranquilla|Atlántico|605|-74.8|10.96|7,Cartagena|Bolívar|605|-75.51|10.39|5,Santa Marta|Magdalena|605|-74.2|11.24|3,Bucaramanga|Santander|607|-73.12|7.12|6,Cúcuta|Norte de Santander|607|-72.5|7.89|3,Pereira|Risaralda|606|-75.69|4.81|4,Manizales|Caldas|606|-75.52|5.07|4,Armenia|Quindío|606|-75.68|4.53|3,Ibagué|Tolima|608|-75.23|4.44|3,Neiva|Huila|608|-75.28|2.93|2,Villavicencio|Meta|608|-73.63|4.14|3,Tunja|Boyacá|608|-73.36|5.54|2,Pasto|Nariño|602|-77.28|1.21|2,Popayán|Cauca|602|-76.61|2.44|2,Montería|Córdoba|604|-75.88|8.75|2,Yopal|Casanare|608|-72.39|5.34|1'.split(',').map(function(c){c=c.split('|');return{n:c[0],d:c[1],t:c[2],x:+c[3],y:+c[4],k:+c[5]}});
var N1='Vel,Tar,Nor,Mon,Cal,Ber,Sol,Lum,Ori,Zar,Quin,Fer,Dal,Bri,Cor,Gal'.split(','),N2='mora,denza,vía,quira,landa,teca,nova,sierra,monte,briga,cera,lisa,vera,tana'.split(',');
var P1='laura,carlos,ana,miguel,sofia,diego,paula,andres,natalia,julian'.split(','),P2='gomez,ruiz,torres,castro,vargas,mendez,ortega,rincon,suarez,duarte'.split(',');
var PRI={1:'1. Nicho + tema afín',2:'2. Nicho (sin tema detectado)',3:'3. Tema afín (fuera del nicho)',4:'4. Sin relación clara'};
var DEF={
constructoras:{nombre:'Constructoras',n:286,terminos:['constructoras','constructora','construcciones','ingenieria civil','obras civiles','urbanizadora'],raices:['Constructora','Construcciones','Ingeniería','Obras Civiles','Promotora','Urbanizadora'],otros:['Ferretería','Alquileres','Materiales','Arquitectura'],
 temas:{'Vivienda y edificaciones':['proyectos de vivienda','torres de apartamentos','conjuntos residenciales'],'Cimentaciones y excavaciones':['cimentaciones profundas','muros de contención','movimiento de tierras'],'Infraestructura y obra civil':['pavimentación y obras civiles','acueducto y alcantarillado','construcción de puentes'],'Urbanismo y licencias':['obras de urbanismo','licencias de construcción'],'Estructuras':['estructuras metálicas','concreto reforzado'],'Interventoría y gerencia':['gerencia de proyectos','interventoría de obra']},
 servicios:{'Vivienda y edificaciones':'Estudios de suelos para proyectos de vivienda','Cimentaciones y excavaciones':'Diseño de cimentaciones y excavaciones','Infraestructura y obra civil':'Geotecnia para vías y obras civiles','Urbanismo y licencias':'Estudios de suelos para licencias de construcción','Estructuras':'Revisión estructural','Interventoría y gerencia':'Apoyo técnico a la interventoría'},perfil:['Bogotá D.C.','Cundinamarca']},
abogados:{nombre:'Bufetes de abogados',n:232,terminos:['abogados','abogado','bufete','asesoria juridica','derecho inmobiliario'],raices:['Abogados','Bufete','Asesoría Jurídica','Consultores Legales','Firma Legal'],otros:['Gestoría','Avalúos','Trámites'],
 temas:{'Propiedad horizontal':['propiedad horizontal','asambleas de copropietarios'],'Licencias y urbanismo':['licencias de construcción','derecho urbanístico'],'Construcción y obra':['contratos de obra','derecho de la construcción'],'Inmobiliario y títulos':['estudio de títulos','negocios inmobiliarios'],'Contratación estatal':['contratación estatal','licitaciones públicas']},
 servicios:{'Propiedad horizontal':'Conceptos técnicos sobre edificios','Licencias y urbanismo':'Estudios de suelos para licencias','Construcción y obra':'Dictámenes de ingeniería'},perfil:['Bogotá D.C.','Cundinamarca']},
conjuntos:{nombre:'Administradoras de conjuntos',n:178,terminos:['propiedad horizontal','administracion de conjuntos','administracion de edificios'],raices:['Administraciones','Administradora','Gestión PH','Copropiedades'],otros:['Portería','Aseo','Jardines'],
 temas:{'Administra varias copropiedades':['administración integral de conjuntos','administramos edificios'],'Mantenimiento y obras':['mantenimiento de zonas comunes','impermeabilización de cubiertas'],'Estructura y riesgos':['grietas y humedades','reforzamiento de edificios']},
 servicios:{'Mantenimiento y obras':'Diagnóstico previo a obras de mantenimiento','Estructura y riesgos':'Estudio de grietas y humedades'},perfil:['Bogotá D.C.','Cundinamarca']}};
function llano(t){return String(t==null?'':t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function slug(t){return llano(t).replace(/&/g,' y ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function miles(n){return String(n||0).replace(/\B(?=(\d{3})+$)/g,'.')}
function azar(s){return function(){s=s+0x6d2b79f5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function semilla(t){var h=2166136261;for(var i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h|0}
function mayus(t){return t.charAt(0).toUpperCase()+t.slice(1)}
function raiz(p){p=p.trim().toLowerCase();if(p.indexOf(' ')>=0||p.length<=4)return p;if(/[^aeiou]es$/.test(p))return p.slice(0,-2);return p.replace(/s$/,'')}
function variantes(p){p=p.trim().toLowerCase();if(p.indexOf(' ')>=0)return[p];if(p.length>4&&/[^aeiou]es$/.test(p))return[p,p.slice(0,-2)];if(p.length>3&&/s$/.test(p))return[p,p.slice(0,-1)];return[p,p+(/[aeiou]$/.test(p)?'s':'es')]}
function ciudades(l){if(!l.length||l.some(function(c){return slug(c)==='colombia'}))return CI;return l.map(function(c){return CI.filter(function(x){return slug(x.n)===slug(c)})[0]||{n:mayus(c),d:null,t:'601',x:null,y:null,k:3}})}
var sig=1;
function empresas(b){
 var r=azar(semilla(b.slug+b.terminos.join())),de=function(l){return l[r()*l.length|0]},cs=[],usados={},out=[],temas=Object.keys(b.temas);
 ciudades(b.ciudades).forEach(function(c){for(var i=0;i<c.k;i++)cs.push(c)});
 while(out.length<b.n){
  var ni=r()<.8,c=de(cs),rz=ni?de(b.raices):de(b.otros),nm=de(N1)+de(N2),cl=rz+nm;if(usados[cl])continue;usados[cl]=1;
  var dom=slug(nm+' '+rz.split(' ')[0]).replace(/-/g,'')+'.example',web=r()<.52,cel=r()<.76,co=r()<.4,coW=web&&!co&&r()<.72;if(!web&&!cel&&!co)cel=true;
  var u=r(),tipo=u<.46?'General':u<.72?'De un área':u<.86?'De una persona':'General (dominio gratuito)',us=tipo==='De un área'?de(['gerencia','ventas','proyectos','comercial']):tipo==='De una persona'?de(P1)+'.'+de(P2):de(['contacto','info','hola']);
  var correo=/gratuito/.test(tipo)?'info.'+slug(nm).replace(/-/g,'')+'@correo.example':us+'@'+dom,num=String(1000+out.length*7+(sig*37)%6).slice(-4),T=[];
  if(temas.length&&r()<(ni?.74:.3)){var q=1+(r()*3|0);while(q--){var t=de(temas);if(!T.some(function(x){return x.t===t}))T.push({t:t,p:de(b.temas[t]),desc:r()<.36})}}
  var v=r(),se=r();
  out.push({id:sig*1000+out.length,i:out.length,nicho:ni,nombre:rz+' '+nm+de([' S.A.S.',' S.A.S.','',' Ltda.']),ciudad:c.n,dep:c.d,dir:de(['Calle','Carrera','Avenida','Transversal'])+' '+(1+(r()*140|0))+' # '+(1+(r()*99|0))+'-'+(1+(r()*90|0)),
   web:web?'https://www.'+dom:null,cel:cel?'+57300000'+num:null,fijo:r()<.42?'+57'+c.t+'000'+num:null,linea:r()<.05?'018000'+('00'+num).slice(-6):null,co:co,coW:coW,correo:correo,correo2:web&&r()<.18?'administracion@'+dom:null,tipo:tipo,wa0:cel&&r()<.05,waW:cel&&web&&r()<.6,
   temas:T,muerta:web&&se<.03,ver:v<.93||/gratuito/.test(tipo)?'Dominio recibe correo':v<.96?'Dominio sin servidor de correo':v<.985?'Dominio no existe':'No se pudo verificar',redes:web&&r()<.5?'https://redes.example/'+slug(nm):null,
   fu:r()<.09?2:r()<.24&&co?1:0,ter:de(b.terminos),pago:r()<.14,alerta:b.slug==='conjuntos'&&r()<.08?'Centro comercial o empresarial':null,x:c.x==null?null:Math.round((c.x+(r()-.5)*.08)*1e5)/1e5,y:c.y==null?null:Math.round((c.y+(r()-.5)*.08)*1e5)/1e5,fid:8000000+(r()*999999|0)})}
 sig++;return out}
var E;
function nueva(nombre,terminos,ciu,temas,d){
 var s=slug(nombre),b={slug:s,nombre:nombre,terminos:terminos,ciudades:ciu,av:0,wav:0,verif:0,rev:{},creada:new Date()};
 if(d){b.temas=d.temas;b.raices=d.raices;b.otros=d.otros;b.servicios=d.servicios;b.perfil=d.perfil;b.n=d.n}
 else{b.temas={};temas.forEach(function(t){var x=t.toLowerCase().trim();b.temas[t.trim()]=['servicios de '+x,x+' para empresas y hogares']});
  b.raices=terminos.slice(0,4).map(function(t){return mayus(t.trim())}).concat(mayus(nombre.trim()));b.raices=b.raices.filter(function(x,i,l){return l.indexOf(x)===i});b.otros=['Comercializadora','Servicios','Grupo'];b.servicios=null;b.perfil=null;
  b.n=/colombia/.test(ciu.map(slug).join())?150+Math.abs(semilla(s))%110:Math.min(200,28+ciu.length*26+Math.abs(semilla(s))%20)}
 b.clas=Object.keys(b.temas).length>0;b.em=empresas(b);return b}
/* Lo que ya se sabe de una empresa depende de los pasos hechos: descargar, visitar su web y verificar el correo */
function visibles(b){var L=b.n*b.av,W=b.n*b.wav;return b.em.filter(function(c){return c.i<L&&!(c.i<W&&!c.co&&!c.coW&&!c.cel)})}
function fila(b,c){
 var W=c.i<b.n*b.wav&&c.web,T=c.temas.filter(function(t){return t.desc||W}),co=c.co||W&&c.coW?c.correo:null,conf=c.wa0||W&&c.waW,pr=b.clas?c.nicho?T.length?1:2:T.length?3:4:null,ver=co&&b.verif&&(b.verif===2||pr==null||pr<=2)?c.ver:null,
  per=!!(b.perfil&&c.nicho&&b.perfil.indexOf(c.dep)>=0&&(T.length||b.slug==='conjuntos')&&!c.alerta),se=[],ts=T.filter(function(t){return b.servicios&&b.servicios[t.t]})[0],rv=b.rev[c.id]||{},f=function(t){return '…'+(t.desc?'empresa dedicada a ':'nuestra experiencia en ')+t.p+' en '+c.ciudad+' y alrededores…'};
 if(W&&c.muerta)se.push('su web ya no existe');if(ver==='Dominio no existe')se.push('el dominio del correo no existe');if(/sin servidor/.test(ver||''))se.push('el dominio del correo no recibe correo');
 var o={nombre:c.nombre,prioridad:pr,prioridad_txt:PRI[pr]||null,en_perfil:b.perfil?per?'Sí':'No':null,estado_txt:rv.estado||'Pendiente',temas_txt:T.map(function(t){return t.t}).join(', ')||null,alertas_txt:c.alerta,senales_cierre:se.length?mayus(se.join('; ')):null,
  servicio_sugerido:ts?b.servicios[ts.t]:null,motivo:ts?'Tema detectado: '+ts.t+' (en '+(ts.desc?'su nombre o descripción en el directorio':'su página web')+')':null,ciudad:c.ciudad,departamento:c.dep,correo_principal:co,verificacion_txt:ver,tipo_correo_txt:co?c.tipo:null,persona:rv.persona||null,cargo:rv.cargo||null,
  whatsapp_numero:c.cel,whatsapp_estado:c.cel?conf?'Confirmado':'Probable':null,web:c.web,celulares:c.cel,fijos:c.fijo,lineas_nacionales:c.linea,correos_todos:co&&W&&c.correo2?co+' | '+c.correo2:null,redes:W?c.redes:null,direccion:c.dir,observaciones:rv.observaciones||null,no_contactar:null,ultimo_envio:null,
  evidencia:llano(T.slice(0,2).map(f).join(' | '))||null,_dice:T.length?f(T[0]).replace(/…/g,''):null,correo_encontrado_en:co?'Ver página':null,correo_verificado_en:ver?b.fverif:null,fuentes_txt:['Directorio comercial','SECOP II','Directorio comercial, SECOP II'][c.fu],terminos:c.ter,ciudades_buscadas:b.ciudades.join(', '),en_ciudad:'Sí',empresas_con_contacto_compartido:0,
  tipo_anuncio:c.pago?'Pagado':'Gratuito',latitud:c.y,longitud:c.x,url_ficha:'Ver página',primera_vez:b.fdesc,ultima_vez:b.fdesc,fuente_id:c.fid,empresa_id:c.id,_nt:T.length,_desc:!!(T[0]&&T[0].desc)};
 var p=0;if(co)p+={'Dominio recibe correo':30,'Dominio no existe':0,'Dominio sin servidor de correo':0}[ver]!==undefined?{'Dominio recibe correo':30,'Dominio no existe':0,'Dominio sin servidor de correo':0}[ver]:15;if(co&&/persona|área/.test(c.tipo))p+=5;
 p+=c.cel?conf?20:10:0;if(c.web)p+=5;p+={1:20,2:10,3:5}[pr]||0;if(per)p+=15;if(c.fu===2)p+=5;if(se.length)p-=30;o.puntaje=Math.max(0,Math.min(100,p));return o}
function filas(b){return visibles(b).map(function(c){return fila(b,c)}).sort(function(a,z){return(z.en_perfil==='Sí')-(a.en_perfil==='Sí')||z.puntaje-a.puntaje||(a.prioridad||9)-(z.prioridad||9)||z._nt-a._nt||(a.departamento||'~').localeCompare(z.departamento||'~','es')||a.ciudad.localeCompare(z.ciudad,'es')||a.nombre.localeCompare(z.nombre,'es')})}
function sello(d){d=d||new Date();var z=function(n){return('0'+n).slice(-2)};return{f:d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes()),a:''+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'_'+z(d.getHours())+z(d.getMinutes())}}
function busquedas(b){var L=b.n*b.av,F=b.ciudades;return b.terminos.map(function(t){var n=b.em.filter(function(c){return c.ter===t}),h=n.filter(function(c){return c.i<L}).length;return{t:t,total:Math.round(n.length/.36)+7,paginas:Math.max(1,Math.ceil((n.length/.36+7)/100)),empresas:h,donde:F.join(', ')}})}
function tomar(b){E.bases.push(b);return b}
function lista(d,av,wav,verif,dias){var b=nueva(d.nombre,d.terminos,['Colombia'],[],d);b.slug=Object.keys(DEF).filter(function(k){return DEF[k]===d})[0];b.av=av;b.wav=wav;b.verif=verif;b.fdesc=sello(new Date(Date.now()-dias*864e5)).f;b.fverif=verif?b.fdesc:null;return tomar(b)}
function exportar(b,cuando){var n=b.slug+'_'+sello(cuando).a+'.xlsx',a={nombre:n,base:b,filas:filas(b),busquedas:busquedas(b),cambios:{}};E.archivos=E.archivos.filter(function(x){return x.nombre!==n});E.archivos.unshift(a);return a}
window.DATOS={ciudades:CI,miles:miles,slug:slug,variantes:variantes,PRI:PRI,busquedas:busquedas,filas:filas,exportar:exportar,sello:sello,
 vaciar:function(){sig=1;E={bases:[],archivos:[],hecho:false}},
 ejemplo:function(){this.vaciar();var b=lista(DEF.constructoras,1,1,2,6);DEF.abogados&&lista(DEF.abogados,1,1,0,13);lista(DEF.conjuntos,1,0,0,20);exportar(b,new Date(Date.now()-3e5));E.hecho=false},
 estado:function(){return E},
 crear:function(nombre,terminos,ciu,temas){var s=slug(nombre),d=/construct/.test(s)?DEF.constructoras:/abogad/.test(s)?DEF.abogados:null,b;
  if(d&&temas.length){var o=Object.assign({},d,{temas:{},servicios:null,perfil:null});temas.forEach(function(t){var x=t.toLowerCase().trim();o.temas[t.trim()]=['servicios de '+x,x+' para nuestros clientes']});if(slug(ciu.join())!=='colombia')o.n=Math.min(200,28+ciu.length*26);b=nueva(nombre,terminos,ciu,temas,o)}else b=nueva(nombre,terminos,ciu,temas,null);
  for(var k=2,s0=b.slug,n0=b.nombre;E.bases.some(function(x){return x.slug===b.slug});k++){b.slug=s0+'-'+k;b.nombre=n0+' '+k}E.hecho=true;return tomar(b)},
 cobertura:function(b){var f=filas(b),c=function(g){return f.filter(g).length};return{empresas:f.length,wa:c(function(x){return x.whatsapp_numero}),conf:c(function(x){return x.whatsapp_estado==='Confirmado'}),correo:c(function(x){return x.correo_principal}),web:c(function(x){return x.web}),fijo:c(function(x){return x.fijos}),nada:c(function(x){return !x.whatsapp_numero&&!x.correo_principal})}}};
DATOS.vaciar();
})();
