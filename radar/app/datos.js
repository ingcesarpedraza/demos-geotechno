/* Contratos inventados para la demostración del Radar. Nada viene de una fuente real. */
(function(){
'use strict';
var S='el colegio San Aurelio|el centro de salud La Esperanza|la casa de la cultura|la biblioteca municipal|la plaza de mercado|la estación de bomberos|el hogar del adulto mayor|la sede de la alcaldía|el jardín infantil Los Cedros|el polideportivo municipal|el archivo municipal|la comisaría de familia|el salón comunal El Progreso|la terminal de transportes'.split('|');
var VE='El Mirador|Las Brisas|San Isidro|La Palma|Buenavista|El Guayabo|Los Alisos|Piedra Alta|La Laguna|Santa Inés|El Roble|Aguas Claras|La Esmeralda|Los Pinos'.split('|');
var MU='Los Cerezos,Bogotá D.C.|Altos del Virrey,Bogotá D.C.|Villa Serena,Cundinamarca|Tres Lagunas,Cundinamarca|Puerto Lindero,Antioquia|Cerro Dorado,Antioquia|San Aurelio,Valle del Cauca|Monteclaro,Santander|Río Manso,Boyacá|Valle Hondo,Tolima|Las Acacias,Meta|Santa Lucerna,Atlántico|Loma Verde,Caldas|Bahía Nueva,Bolívar'.split('|').map(function(x){return x.split(',')});
var SEC={
construccion:{n:'Construcción y mantenimiento',r:/constru|obra|mantenim|remodel|civil|pintur|electric/,o:['Mantenimiento de la cubierta de {s}','Adecuación de los baños de {s}','Construcción de placa huella en la vereda {v}','Reparación de andenes en el barrio {v}','Pintura y arreglo de la fachada de {s}','Muro de contención en la vereda {v}','Mejoramiento de la cancha del barrio {v}','Cambio de las redes eléctricas de {s}','Rampas de acceso para {s}']},
suelos:{n:'Estudios de suelos',r:/suelo|geotec|ciment|laborator/,o:['Estudio de suelos para ampliar {s}','Estudio del talud de la vereda {v}','Ensayos de suelos para la vía a {v}','Diseño de la cimentación de {s}','Revisión de grietas y hundimientos en {s}','Estudio de suelos para el acueducto de {v}']},
topografia:{n:'Topografía y drones',r:/topogr|dron|cartogr|mapa/,o:['Levantamiento topográfico de la vía a {v}','Vuelo con dron sobre la vereda {v}','Mapa actualizado del barrio {v}','Medición de los predios de la vereda {v}','Topografía para ampliar {s}','Seguimiento con dron a las obras de {s}']},
software:{n:'Software y tecnología',r:/softw|tecnol|sistem|program|web|app|inform|automat/,o:['Sistema de turnos para {s}','Página web nueva para {s}','Aplicación para reportar daños en el barrio {v}','Soporte técnico de los computadores de {s}','Copia de seguridad de los archivos de {s}','Digitalización del archivo de {s}','Red de internet para {s}']},
aseo:{n:'Aseo y cafetería',r:/aseo|limpi|cafeter/,o:['Servicio de aseo y cafetería para {s}','Limpieza de tanques de agua de {s}','Lavado de fachadas y vidrios de {s}','Insumos de aseo para {s}','Limpieza de zonas verdes del barrio {v}','Recolección de escombros en la vereda {v}']},
suministros:{n:'Papelería y suministros',r:/papel|suminis|oficin|dotac|muebl/,o:['Papelería y útiles de oficina para {s}','Sillas y escritorios para {s}','Computadores e impresoras para {s}','Kits escolares para la vereda {v}','Dotación de uniformes para {s}','Material deportivo para {s}']}};
var CRI=[['Requisitos',30],['Facilidad para hacerlo',20],['Cercanía',15],['Valor',15],['Tiempo para prepararse',10],['Forma de pago',10]];
var REQ={
exp:{t:'Experiencia certificada',q:function(c){return'El proponente deberá acreditar '+c.nexp+' contratos terminados de objeto similar, que sumen al menos el '+c.pexp+' % del valor de este proceso.'}},
fin:{t:'Estados financieros',q:function(){return'El proponente deberá presentar sus estados financieros del último año, con un índice de liquidez igual o superior a 1,2.'}},
mipyme:{t:'Ser mipyme',q:function(){return'La convocatoria se limita a mipymes. El proponente deberá demostrar esta condición con el certificado correspondiente.'}},
rup:{t:'Registro de proponentes (RUP)',q:function(){return'El proponente deberá estar inscrito en el Registro Único de Proponentes, con la inscripción vigente y en firme.'}}};
var DIA=864e5,E;
function llano(t){return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
function miles(n){return String(Math.round(n||0)).replace(/\B(?=(\d{3})+$)/g,'.')}
function azar(s){return function(){s=s+0x6d2b79f5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function semilla(t){var h=2166136261;for(var i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h|0}
function sector(a){var x=llano(a),k=Object.keys(SEC).filter(function(k){return llano(SEC[k].n)===x})[0]||Object.keys(SEC).filter(function(k){return SEC[k].r.test(x)})[0];if(k)return SEC[k].o;var b=a.trim().toLowerCase();return['Servicio de '+b+' para {s}','Contratación de '+b+' para el barrio {v}','Apoyo en '+b+' para la vereda {v}','Servicio anual de '+b+' para {s}','Contrato de '+b+' para {s}']}
function hoy(){return new Date(Date.now()+E.salto*DIA)}
function habil(d,h){d=new Date(d);while(d.getDay()%6===0||/^(1-0|1-4|20-6|7-7|8-11|25-11)$/.test(d.getDate()+'-'+d.getMonth()))d.setDate(d.getDate()+1);d.setHours(h,0,0,0);return d}
function generar(p,n,ronda){
 var r=azar(semilla(llano(p.que)+ronda)),de=function(l){return l[r()*l.length|0]},obj=sector(p.que),ya={},out=[],base=hoy(),i=0;
 E.cs.forEach(function(c){ya[c.objeto]=1});
 while(out.length<n&&i++<900){
  var o=de(obj).replace('{s}',de(S)).replace('{v}',de(VE)).replace(/ de el /,' del '),m=de(MU),val=Math.round(Math.exp(Math.log(9)+r()*Math.log(48))*10)*1e5,mod=r()<.62?'Mínima cuantía':r()<.7?'Régimen especial':'Contratación directa con ofertas',u=r(),ent=/colegio San Aurelio/.test(o)&&u<.6?'Institución Educativa San Aurelio':/centro de salud/.test(o)&&u<.7?'Hospital de '+m[0]+' E.S.E.':/acueducto/.test(o)?'Servicios Públicos de '+m[0]+' E.S.P.':m[1]==='Bogotá D.C.'?'Fondo Local '+m[0]:'Alcaldía de '+m[0];
  if(ya[o])continue;ya[o]=1;
  var q=[];if(r()<.44)q.push('exp');if(r()<.2)q.push('fin');if(r()<.26)q.push('mipyme');if(mod==='Régimen especial'&&r()<.45)q.push('rup');
  out.push({id:'P'+ronda+'-'+out.length,num:(mod==='Mínima cuantía'?'MC':mod==='Régimen especial'?'RE':'CD')+'-'+('00'+(11+out.length*3+(r()*3|0))).slice(-3)+'-DEMO',objeto:o,entidad:ent,muni:m[0],dep:m[1],valor:val,mod:mod,cierre:habil(+base+DIA*(1.5+Math.pow(r(),1.3)*19),de([9,10,14,15,17])).getTime(),req:q,nexp:2+(r()*2|0),pexp:de([50,60,80,100]),borroso:r()<.2?2+(r()*4|0):0,pag:6+(r()*9|0),enc:12+(r()*9|0),pago:4+(r()*7|0),ang:r()*360,fuente:r()<.8?'SECOP II':'SECOP I',nuevo:ronda>1,meses:1+(r()*5|0)})}
 /* repartidos alrededor del radar para que se puedan tocar */
 out.forEach(function(c,k){var a=(k*137.508+r()*14+ronda*50)%360;c.ang=a<17?a+17:a>343?a-17:a});return out}
function dias(c){return(c.cierre-hoy())/DIA}
function evaluar(c){var p=E.p,f=c.req.filter(function(k){return!p[k]}),res=f.length?'no':c.borroso?'confirmar':'si',pref=!p.deps.length||p.deps.indexOf(c.dep)>=0,h=dias(c)*24;
 var v=[f.length?0:c.borroso?15:30,c.enc,pref?p.deps.length?15:10:4,c.valor>2e7?15:c.valor>1e7?10:6,h>=120?10:h>=72?8:h>=48?6:h>=24?4:2,c.pago];return{res:res,falta:f,pref:pref,v:v,p:v.reduce(function(a,b){return a+b},0)}}
function lista(){return E.cs.filter(function(c){return c.valor<=E.p.max&&dias(c)>0}).map(function(c){return{c:c,e:evaluar(c)}}).sort(function(a,b){return b.e.p-a.e.p||a.c.cierre-b.c.cierre})}
var F=function(o){return function(d){return new Date(d).toLocaleDateString('es-CO',o)}},FL=F({weekday:'long',day:'numeric',month:'long'}),FC=F({day:'numeric',month:'short'});
window.DATOS={SEC:SEC,CRI:CRI,REQ:REQ,DEPS:MU.map(function(m){return m[1]}).filter(function(x,i,l){return l.indexOf(x)===i}),miles:miles,llano:llano,hoy:hoy,dias:dias,evaluar:evaluar,lista:lista,fecha:FL,corta:FC,dm:F({day:'numeric',month:'long'}),
 hora:function(d){var h=new Date(d).getHours();return(h%12||12)+':00 '+(h<12?'a. m.':'p. m.')},
 plata:function(v){return'$'+(v>=1e6?String(Math.round(v/1e5)/10).replace('.',',').replace(/,0$/,'')+(v===1e6?' millón':' millones'):miles(v))},
 estado:function(){return E},
 vaciar:function(){E={p:null,cs:[],salto:0,hecho:false,guardados:{},ronda:0,revisados:0,correos:[]}},
 configurar:function(p){E.p=p;E.cs=[];E.ronda=1;E.salto=0;E.guardados={};E.correos=[];E.cs=generar(p,58,1);E.revisados=1100+Math.abs(semilla(llano(p.que)))%800},
 lunes:function(){var d=hoy(),n=(8-d.getDay())%7||7;d=new Date(+d+n*DIA);return{n:n,f:d}},
 /* Pasa al lunes siguiente: salen los vencidos, entran nuevos y a uno le cambian el cierre */
 adelantar:function(){var ant=E.cs.filter(function(c){return c.valor<=E.p.max&&dias(c)>0}).length;E.salto+=this.lunes().n;E.cs.forEach(function(c){c.nuevo=false;c.cambio=null});E.cs=E.cs.filter(function(c){return dias(c)>0});E.ronda++;var quedan=E.cs.filter(function(c){return c.valor<=E.p.max&&dias(c)>0});
  var x=lista().filter(function(z){return z.e.res==='si'})[1]||lista()[0];if(x){var a=x.c.cierre;x.c.cierre=habil(a+3*DIA,new Date(a).getHours()).getTime();x.c.cambio='El cierre pasó del '+FL(a)+' al '+FL(x.c.cierre)+'.'}
  var nu=generar(E.p,17,E.ronda);E.cs=E.cs.concat(nu);E.revisados=900+Math.abs(semilla(llano(E.p.que)+E.ronda))%600;E.hecho=true;return{vencidos:ant-quedan.length,nuevos:nu.filter(function(c){return c.valor<=E.p.max}).length,cambio:x&&x.c}},
 ejemplo:function(){this.vaciar();this.configurar({que:SEC.construccion.n,max:12e7,deps:['Bogotá D.C.','Cundinamarca'],exp:true,fin:false,mipyme:true,rup:false})}};
DATOS.vaciar();
})();
