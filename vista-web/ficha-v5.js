/* Ficha de empresa · v5: carrusel del equipo. Las flechas solo salen si no caben todas las personas */
(function(){'use strict';var l=document.querySelector('.eq'),f=document.querySelector('.eq-fl');if(!l||!f)return;var b=f.querySelectorAll('button');
function p(){var m=l.scrollWidth-l.clientWidth;f.hidden=m<4;b[0].disabled=l.scrollLeft<4;b[1].disabled=l.scrollLeft>m-4}
[].forEach.call(b,function(x){x.onclick=function(){var w=l.children[0].offsetWidth+14,n=Math.max(1,Math.floor((l.clientWidth-60)/w)-1);l.scrollBy({left:x.dataset.eq*n*w,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}});
l.addEventListener('scroll',p,{passive:true});addEventListener('resize',p);p()})();
