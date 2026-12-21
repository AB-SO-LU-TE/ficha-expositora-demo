/* cinta v5 · cinta de luz en 3D (WebGL, sin librerías). Solo se dibuja lo que se ve; se queda quieta si la persona pide menos movimiento. */
(function(){'use strict';
// Cinta de luz en 3D (WebGL). o: {t, y, a, w, k, tw, ph, z, fade, vel}. Devuelve una función para dibujar en el instante t.
function cinta(c,o){const g=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!g)return null;
const V=`attribute vec2 p;uniform float t,asp,Y,A,W,K,TW,PH,DR;varying vec2 q;varying vec3 n,e;
vec3 f(float u,float v){float s=u*K+PH;vec3 c=vec3((u-.5)*3.1*asp,Y+DR*(u-.5)+A*sin(s+t*.25)+A*.35*sin(s*2.3-t*.18),.55*cos(s*.9+t*.2));
float a=TW*sin(s*.8+t*.15+.6)+.5;float w=(v-.5)*W*(.75+.35*sin(s*1.3+1.));return c+vec3(.25*w*sin(s),w*cos(a),w*sin(a))+vec3(0,0,.5*w*w);}
void main(){vec3 P=f(p.x,p.y),a=f(p.x+.002,p.y)-P,b=f(p.x,p.y+.02)-P;n=cross(a,b);e=P;q=p;float d=3.2-P.z;gl_Position=vec4(P.x*2.6/asp,P.y*2.6,(P.z*-.3)*d*.5,d);}`;
const F=`precision highp float;varying vec2 q;varying vec3 n,e;uniform float FA,AM,GL;void main(){vec3 N=normalize(n),E=normalize(vec3(0,0,3.2)-e);if(dot(N,E)<0.)N=-N;
vec3 L=normalize(vec3(.35,.8,.75));float d=max(dot(N,L),0.),s=pow(max(dot(N,normalize(L+E)),0.),38.),r=pow(1.-max(dot(N,E),0.),2.5);
float u=clamp(q.x+.16*(q.y-.5),0.,1.);vec3 a=vec3(.36,.07,.36),b=vec3(.86,.03,.24),k=vec3(.97,.46,.16);
vec3 C=mix(mix(a,b,smoothstep(0.,.45,u)),k,smoothstep(.5,1.,u));
float h=.86+.14*smoothstep(.25,.5,abs(fract(q.y*26.)-.5));
vec3 o=C*(AM+.85*d*d)*h+vec3(1.,.72,.66)*s*GL+mix(b,k,u)*r*.5;
float m=smoothstep(0.,.02,q.y)*smoothstep(1.,.98,q.y)*smoothstep(0.,FA,q.x)*smoothstep(1.,1.-FA,q.x);gl_FragColor=vec4(o*m,m);}`;
const P=g.createProgram();[[V,35633],[F,35632]].forEach(([s,y])=>{const h=g.createShader(y);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,35713))console.log(g.getShaderInfoLog(h));g.attachShader(P,h)});g.linkProgram(P);g.useProgram(P);
const N=420,M=36,v=[];for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i/N,b=(i+1)/N,x=j/M,y=(j+1)/M;v.push(a,x,b,x,a,y,b,x,b,y,a,y)}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array(v),35044);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,5126,false,0,0);
const U=(k,x)=>g.uniform1f(g.getUniformLocation(P,k),x);U('Y',o.y||0);U('A',o.a||.3);U('W',o.w||.6);U('K',o.k||5);U('TW',o.tw||1.2);U('PH',o.ph||0);U('DR',o.dr||0);U('FA',o.fade||.04);U('AM',o.am||.5);U('GL',o.gl||.5);
g.enable(2929);g.enable(3042);g.blendFunc(1,771);
const d=t=>{U('asp',c.width/c.height);g.viewport(0,0,c.width,c.height);g.uniform1f(g.getUniformLocation(P,'t'),t);g.clearColor(0,0,0,0);g.clear(16640);g.drawArrays(4,0,v.length/2)};d(o.t||0);return d}

var OP={hero:{am:.8,y:-.02,a:.21,w:.66,k:5.4,tw:1.9,ph:3.1,dr:.3,gl:.2,t0:2},rc:{am:.6,y:0,a:.26,w:.62,k:5.5,tw:1.6,ph:1,gl:.3,t0:5},fin:{am:.6,y:0,a:.2,w:.6,k:5,tw:1.4,ph:2.6,gl:.3,t0:9},
int:{am:.8,y:-.02,a:.28,w:1.3,k:3.1,tw:2.4,ph:4.4,dr:.8,gl:.65,fade:.1,t0:1}};
var mq=matchMedia('(prefers-reduced-motion: reduce)'),parado=mq.matches,L=[];
[].forEach.call(document.querySelectorAll('canvas[data-cinta]'),function(c){var o=OP[c.dataset.cinta],d=null;
function mide(){var k=Math.min(devicePixelRatio||1,1.5),w=Math.round(c.clientWidth*k),h=Math.round(c.clientHeight*k);if(w&&h&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;return true}}
mide();o.t=o.t0;try{d=cinta(c,o)}catch(e){}if(!d){c.style.display='none';return}
var x={c:c,d:d,o:o,ve:true,mide:mide};L.push(x);
if('IntersectionObserver'in window)new IntersectionObserver(function(e){x.ve=e[e.length-1].isIntersecting;if(x.ve)d(T(x))}).observe(c)});
var ac=0,ult=0,pr=0;function T(x){return x.o.t0+2.5*(1-Math.cos(ac*2*Math.PI/15))}
function cuadro(t){if(!parado){if(ult)ac+=Math.min(.1,(t-ult)/1000);ult=t;if(!document.hidden&&t-pr>30){pr=t;L.forEach(function(x){if(x.ve)x.d(T(x))})}requestAnimationFrame(cuadro)}else ult=0}
addEventListener('resize',function(){L.forEach(function(x){if(x.mide())x.d(T(x))})});
var b=document.createElement('button');b.type='button';b.className='mov5';
function pon(){b.setAttribute('aria-label',parado?'Activar el movimiento':'Parar el movimiento');b.title=b.getAttribute('aria-label');b.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">'+(parado?'<path d="M4 2l12 7-12 7z"/>':'<path d="M3 2h4v14H3zM11 2h4v14h-4z"/>')+'</svg>';document.documentElement.classList.toggle('quieto5',parado);[].forEach.call(document.querySelectorAll('video'),function(v){parado?v.pause():v.play().catch(function(){})});if(!parado)requestAnimationFrame(cuadro)}
b.onclick=function(){parado=!parado;pon()};(document.querySelector('.h5-btns')||document.body).appendChild(b);addEventListener('load',pon);
L.forEach(function(x){x.d(T(x))});
})();