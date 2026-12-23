(function(){
'use strict';
var casa=null;for(var w=window;w!==w.parent;){w=w.parent;try{if(w.CASA){casa=w.CASA;break}}catch(e){break}}
var enPanel=window.parent!==window&&!(function(){try{return window.parent.CASA}catch(e){}})(),real=window.fetch;
window.fetch=function(u,o){u=String(u);o=o||{};
if(!/^\/(api|v)\//.test(u))return real.apply(window,arguments);
var c=o.body;if(typeof c==='string')try{c=JSON.parse(c)}catch(e){c={}}
return new Promise(function(si){setTimeout(function(){
var r=/publico\.html/.test(location.pathname)&&u==='/api/sesion'&&!enPanel?{codigo:401,cuerpo:{}}:SERVIDOR.atender((o.method||'GET').toUpperCase(),u,c);
si(new Response(r.cuerpo&&r.cuerpo.texto||JSON.stringify(r.cuerpo),{status:r.codigo,headers:{'Content-Type':'application/json'}}))},60+Math.random()*90)})};
function Hls(){this.f={};this.latency=2.8}
Hls.isSupported=function(){return true};Hls.version='demo';
Hls.Events={ERROR:'e',MANIFEST_PARSED:'m'};Hls.ErrorTypes={MEDIA_ERROR:'media'};Hls.ErrorDetails={BUFFER_STALLED_ERROR:'parado'};
Hls.prototype={on:function(e,f){this.f[e]=f},loadSource:function(u){this.u=u},recoverMediaError:function(){},
attachMedia:function(v){var y=this,r=SERVIDOR.atender('GET',y.u);if(!r.cuerpo.video)return y.fin();
v.loop=true;v.src='video/'+r.cuerpo.video+'.mp4';
v.addEventListener('loadedmetadata',function(){if(!y.x&&v.duration)v.currentTime=Date.now()/1000%v.duration},{once:true});
setTimeout(function(){if(!y.x)y.f.m()},0);
y.t=setInterval(function(){if(SERVIDOR.atender('GET',y.u).codigo!==200)y.fin()},700)},
fin:function(){var y=this;clearInterval(y.t);setTimeout(function(){if(!y.x)y.f.e('e',{fatal:true,type:'red',details:'sin señal'})},900)},
destroy:function(){this.x=1;clearInterval(this.t)}};
window.Hls=Hls;
window.ABRIR=function(u){var p=new URL(u,location.href).searchParams;if(casa){p.get('o')?casa.publico(p.get('o')):casa.observador(p.get('c'))}else window.open(u,'_blank','noopener')};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
if(/(publico|control)\.html\?/.test(h)){e.preventDefault();ABRIR(a.href)}
else if(/tramos\.txt$/.test(h)){e.preventDefault();var b=document.createElement('a');b.href=URL.createObjectURL(new Blob(['Lista de tramos de muestra\r\nAquí aparecen las horas de corte y de regreso de cada vuelo del piloto.\r\n'],{type:'text/plain;charset=utf-8'}));b.download='tramos.txt';b.click()}},true);
})();
