/* Une las pantallas reales con el servidor simulado */
(function(){
'use strict';
var real=window.fetch;
window.fetch=function(u,o){var r=typeof u==='string'?u:'';if(r.indexOf('/api/v1/')!==0)return real.apply(window,arguments);
 o=o||{};var c=null;try{c=o.body?JSON.parse(o.body):null}catch(e){}
 return new Promise(function(si){setTimeout(function(){var x=ATLAS.atender((o.method||'GET').toUpperCase(),r,c);si(new Response(JSON.stringify(x.cuerpo),{status:x.codigo,headers:{'Content-Type':'application/json'}}))},90+Math.random()*120)})};
if(/[?&]piloto/.test(location.search)){var e=document.createElement('style');e.textContent='html{scrollbar-width:none}::-webkit-scrollbar{display:none}';document.head.appendChild(e)}
})();
