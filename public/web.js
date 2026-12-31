{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=(a,b,v)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)};
const tactil=matchMedia('(pointer:coarse)').matches;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Textos ---------- */
// En /fr/, /zh/... la página ya llega traducida, y el español viene aparte (lo pone vite.config.js)
const ES=window.TXT_ES||{};if(!window.TXT_ES)$$('[data-t]').forEach(e=>ES[e.dataset.t]=e.innerHTML);
const LENG=['es','en','fr','it','pt','zh','ko','ar'];
for(const d of [ES,...Object.values(TXT)]){d.c1=d.cta2;d.c2=d.cta1;[3,4,5,6,7].forEach(n=>d['g'+n]=d[`s${n-3}a`])}
const U={};for(const l of LENG)U[l]={...FORM[l],fam:[...FAMILIAS.map(f=>f[l]||f.en||f.es),FORM[l].otro],av:n=>n>1?FORM[l].avn.replace('{x}',n):FORM[l].av1};

let L='es';const E={rol:'produzco',fam:[],can:-1,obj:-1,t:{}};

/* ---------- Mensaje ---------- */
const chips=(k,a,on,col)=>`<div class="ch" data-k="${k}">${a.map((n,i)=>`<button type="button" data-i="${i}" aria-pressed="${on(i)}"${col?` style="--c:${(FAMILIAS[i]||{}).color||"#465061"}"`:''}>${n}</button>`).join('')}</div>`;
const ob='<span class="ob" aria-hidden="true"> *</span>',er=k=>`<p class="er" id="e-${k}" hidden>${U[L].fa[k]}</p>`;
const campo=(k,l,e)=>`<fieldset><label class="et" for="f-${k}">${l}${ob}</label><input id="f-${k}" placeholder="${e}" autocomplete="off" required aria-describedby="e-${k}">${er(k)}</fieldset>`;
// Lo esencial para poder enviar. El canal es opcional.
const PIDE={compro:['fam','mer','yo'],produzco:['pro','obj','yo']};
const falta=()=>PIDE[E.rol].filter(k=>k=='fam'?!E.fam.length:k=='obj'?E.obj<0:!(E.t['f-'+k]||'').trim());
let avisado=false;
function revisa(){const f=falta();PIDE[E.rol].forEach(k=>{const m=avisado&&f.includes(k);$('#e-'+k).hidden=!m;const i=$('#f-'+k);if(i)i.setAttribute('aria-invalid',m)});
 $('#av').textContent=avisado&&f.length?U[L].av(f.length):'';return f}
function puede(e){avisado=true;const f=revisa();if(!f.length)return true;e.preventDefault();
 const o=$('#f-'+f[0])||$(`[data-k=${f[0]}] button`);o.focus({preventScroll:true});o.closest('fieldset').scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});return false}
function formulario(){const u=U[L];
 $('#fc').innerHTML=E.rol=='compro'
 ?`<fieldset><legend>${u.l1}${ob}</legend>${chips('fam',u.fam,i=>E.fam.includes(i),1)}${er('fam')}</fieldset><fieldset><legend>${u.l2} <span class="op">${u.op}</span></legend>${chips('can',u.can,i=>E.can==i)}</fieldset>${campo('mer',u.l3,u.e3)}${campo('yo',u.l6,u.e6)}`
 :`${campo('pro',u.l4,u.e4)}<fieldset><legend>${u.l5}${ob}</legend>${chips('obj',u.obj,i=>E.obj==i)}${er('obj')}</fieldset>${campo('yo',u.l6,u.e6)}`;
 $$('#fc input').forEach(i=>i.value=E.t[i.id]||'');
 $$('#rol button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==E.rol));mensaje();
}
// En chino, coreano y árabe se añade la versión en inglés, para que Fernando la entienda.
const redacta=l=>{const u=U[l],m=u.m,v=k=>(E.t['f-'+k]||'').trim(),pon=(t,x,y)=>t.replace('{x}',()=>x).replace('{y}',()=>y);
 const min=s=>s.toLowerCase().replace(/españa|spain|espagne|spagna|espanha/,x=>x[0].toUpperCase()+x.slice(1)).replace('gdo','GDO').replace('chr','CHR');
 const fam=E.fam.map(i=>min(u.fam[i])),lista=fam.length>1?fam.slice(0,-1).join(m.c)+m.y+fam.at(-1):fam[0]||m.nada;
 let t=m.hola+(v('yo')?pon(m.soy,v('yo')):'');
 if(E.rol=='compro')t+=pon(m.busco,v('mer')?pon(m.para,lista,v('mer')):lista)+(E.can>=0?pon(m.canal,min(u.can[E.can])):'')+m.fin;
 else t+=(v('pro')?pon(m.hago,v('pro')):'')+(E.obj>=0?pon(m.meta,min(u.obj[E.obj])):m.crecer)+m.fin2;
 return t};
function mensaje(){revisa();const m=redacta(L)+(['zh','ko','ar'].includes(L)?'\n\n'+redacta('en'):'');
 $('#msg').textContent=m;$('#bw').href='https://wa.me/34680210529?text='+encodeURIComponent(m);
 $('#bm').href='mailto:ftobia@fttradesolutions.com?subject='+encodeURIComponent(U[L].m.asunto)+'&body='+encodeURIComponent(m);
}
// Pie de página: WhatsApp y correo se abren con un texto para completar
function pie(){const m=FORM[L].pie+(['zh','ko','ar'].includes(L)?'\n\n'+FORM.en.pie:'');
 $('address a[href*="wa.me"]').href='https://wa.me/34680210529?text='+encodeURIComponent(m);
 $('address a[href^="mailto:"]').href='mailto:ftobia@fttradesolutions.com?subject='+encodeURIComponent(U[L].m.asunto)+'&body='+encodeURIComponent(m)}
const rol=r=>{E.rol=r;avisado=false;formulario()};
$('#rol').onclick=e=>{const b=e.target.closest('button');if(b)rol(b.dataset.v)};
$$('[data-rol]').forEach(a=>a.addEventListener('click',()=>rol(a.dataset.rol)));
$('#fc').onclick=e=>{const b=e.target.closest('.ch button');if(!b)return;const k=b.parentNode.dataset.k,i=+b.dataset.i;
 if(k=='fam')E.fam=E.fam.includes(i)?E.fam.filter(x=>x!=i):[...E.fam,i].sort();else E[k]=E[k]==i?-1:i;
 [...b.parentNode.children].forEach((c,j)=>c.setAttribute('aria-pressed',k=='fam'?E.fam.includes(j):E[k]==j));mensaje()};
$('#fc').oninput=e=>{E.t[e.target.id]=e.target.value;mensaje()};
$('#bw').onclick=$('#bm').onclick=puede;
$('#bc').onclick=async e=>{if(!puede(e))return;try{await navigator.clipboard.writeText($('#msg').textContent);$('#bc').textContent=U[L].ok;setTimeout(()=>$('#bc').textContent=(L=='es'?ES:TXT[L]).c6,1800)}catch{getSelection().selectAllChildren($('#msg'))}};

/* ---------- Idioma ---------- */
function idioma(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';const d=l=='es'?ES:TXT[l];
 $$('[data-t]').forEach(e=>e.innerHTML=d[e.dataset.t]);
 $$('[data-pal]').forEach(e=>e.innerHTML=/ /.test(e.textContent.trim())?e.textContent.split(' ').map(p=>`<i>${p}</i>`).join(' '):[...e.textContent].map(p=>`<i>${p}</i>`).join(''));
 $('#idi').value=l;
 formulario();pie();medir();try{localStorage.setItem('ft-idioma',l)}catch{}}
// Cada idioma tiene su dirección: / en español, /fr/ en francés...
const ruta=l=>l=='es'?'/':'/'+l+'/',barra=l=>{try{history.replaceState(null,'',ruta(l)+location.hash);$('link[rel=canonical]').href='https://www.fttradesolutions.com'+ruta(l)}catch{}};
$('#idi').onchange=e=>{idioma(e.target.value);barra(L)};

/* ---------- Portada: logo -> mundo -> círculo ---------- */
const cv=$('#lienzo'),gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
let pr,pa,ps,FO=[],W=1,H=1,D=1,chico=false,nA=0;
const N=PUNTOS.n;
const COM=`precision highp float;uniform float P,T,D,H1;uniform vec2 R;uniform vec3 G,M,K;uniform float LON,INC;
vec3 gira(vec3 s){float c=cos(LON),n=sin(LON);s=vec3(s.x*c-s.z*n,s.y,s.x*n+s.z*c);float a=INC,e=cos(a),f=sin(a);return vec3(s.x,s.y*e-s.z*f,s.y*f+s.z*e);}
vec4 pan(vec2 q){return vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}`;
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
 // Átomos de color de la portada: esferas de distinto tamaño, con un punto de luz que centellea
 const fragV=`precision mediump float;varying vec4 c;varying vec2 z;void main(){vec2 u=gl_PointCoord-.5;float d=length(u);
  float s=smoothstep(.24,.0,length(u+vec2(.14,.15)));vec3 k=c.rgb*(1.-z.x*.3*smoothstep(.12,.5,d))+z.x*s*(.42+.58*z.y);gl_FragColor=vec4(k,c.a*smoothstep(.5,.36,d));}`;
 const frag=`precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.32,d));}`;
 pr=prog(COM+`attribute vec4 a;attribute vec4 b;attribute vec4 r;varying vec4 c;varying vec2 z;uniform float O;uniform vec2 X;
 void main(){
  float m1=smoothstep(0.,1.,clamp(P*1.7-r.x*.7,0.,1.)),m2=smoothstep(0.,1.,clamp((P-1.)*1.7-r.x*.7,0.,1.));
  // balanceo propio, de lado a lado, con algo de volumen
  vec2 h=vec2(a.x,a.y)-vec2(.5,.31);float hz=.11*(1.-3.2*h.x*h.x)+(b.w>.5?(r.z-.5)*.06+.01:.02),n=sin(T*.62)*.34+X.x*.35,k=sin(T*.43+1.)*.07+X.y*.2;
  float hx=h.x*cos(n)+hz*sin(n),hd=hz*cos(n)-h.x*sin(n);h=vec2(hx+sin(T*.62)*.012,h.y*cos(k)-hd*sin(k)+sin(T*.9)*.006)*(1.+hd*.32);
  vec2 A=G.xy+h*G.z+vec2(sin(T*.9+r.y*6.3),cos(T*.7+r.z*6.3))*.7*D;
  float e=clamp(H1*1.9-a.x*.9,0.,1.);A+=(1.-e)*(1.-e)*vec2(r.z-.5,r.w-.5)*G.z*.5;
  float la=(a.z-.5)*3.14159265,lo=(a.w-.5)*6.2831853;
  vec3 s=gira(vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo)));vec2 B=M.xy+vec2(s.x,-s.y)*M.z;
  float t=r.y*6.2831853+T*(.16+.05*r.w),q=1.+sin(t)*sin(t),g=(r.z+r.w-1.);
  vec2 Z=K.xy+vec2(cos(t)/q,sin(t)*cos(t)/q*1.15)*K.z+g*K.z*.17*vec2(sin(r.x*40.),cos(r.x*40.));
  vec2 p=mix(mix(A,B,m1),Z,m2);
  float v=sin(m1*3.14159)*(1.-m2)+sin(m2*3.14159);
  p+=v*vec2(sin(r.y*20.+T*.3),cos(r.z*20.))*M.z*.28;
  gl_Position=pan(p);
  float w=m1*(1.-m2),fr=smoothstep(-.12,.35,s.z);
  gl_PointSize=D*mix(mix(b.w>.5?1.8+1.15*r.w*r.w:1.7,2.1+.6*fr,m1),2.1,m2)*(R.x/D<861.?.82:1.);
  vec3 cr=vec3(.961,.945,.91),ti=vec3(.059,.09,.133);
  z=vec2(b.w>.5?1.-m1:0.,pow(.5+.5*sin(T*(1.1+r.z*1.7)+r.y*6.3),5.));
  vec3 vi=clamp(b.rgb*(.8+.3*r.x)+(r.yzw-.5)*.13,0.,1.);vi=mix(vi,vec3(1.,.985,.94),z.x*z.y*.34);vec3 co=b.w>.5?mix(vi,vi*1.12+.08,O):mix(ti,cr,O);
  float z5=r.y;vec3 cz=z5<.2?vec3(.2,.286,.353):z5<.4?vec3(.604,.286,.212):z5<.6?vec3(.431,.184,.169):z5<.8?ti:vec3(.337,.345,.22);
  co=mix(mix(co,cr,w*(b.w>.5?.72:0.)),cz,smoothstep(.35,.9,m2));
  c=vec4(co,e*mix(b.w>.5?.96:.92,mix(.07,.95,fr),w));}`,fragV);
 pa=prog(COM+`attribute vec3 s;attribute vec4 i;varying vec4 c;uniform float V;
 void main(){vec3 q=gira(s);gl_Position=pan(M.xy+vec2(q.x,-q.y)*M.z);
  float f=fract(T*.13*(.7+i.y*.5)+i.y*7.),h=i.z>.5?1.-i.x:i.x,d=f*1.35-h,l=smoothstep(.3,0.,d)*step(0.,d);
  float vi=smoothstep(-.05,.25,q.z);
  c=vec4(i.z>.5?vec3(.80,.81,.56):vec3(.93,.56,.44),V*vi*(i.w>.5?1.:.36+.64*l));gl_PointSize=D*(i.w>.5?7.:1.6+2.2*l);}`,frag);
 const f16=Uint8Array.from(atob(PUNTOS.pos),c=>c.charCodeAt(0)),f8=Uint8Array.from(atob(PUNTOS.col),c=>c.charCodeAt(0));
 const rr=new Float32Array(N*4).map(()=>Math.random());
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
 pr.b=[[buf(f16),'a',4,gl.UNSIGNED_SHORT,true],[buf(f8),'b',4,gl.UNSIGNED_BYTE,true],[buf(rr),'r',4,gl.FLOAT,false]];
 // Rutas ilustrativas: unas salen de España y otras llegan
 const v3=([a,o])=>{a*=Math.PI/180;o*=Math.PI/180;return[Math.cos(a)*Math.sin(o),Math.sin(a),Math.cos(a)*Math.cos(o)]};
 const O=v3([42.4,-2.4]),des=[[40.7,-74],[19.4,-99.1],[4.7,-74],[-23.5,-46.6],[25.8,-80.2],[51.5,0],[52.2,21],[59.3,18],[5.3,-4],[25.2,55.3],[19,72.8],[1.3,103.8],[31.2,121.5],[35.7,139.7],[37.5,127],[45.5,-73.6]];
 const sa=[],ia=[];des.forEach((c,k)=>{const Z=v3(c),w=Math.acos(O[0]*Z[0]+O[1]*Z[1]+O[2]*Z[2]);
  for(let j=0;j<=130;j++){const t=j/130,a=Math.sin((1-t)*w)/Math.sin(w),b=Math.sin(t*w)/Math.sin(w),h=1+Math.sin(t*Math.PI)*w*.17;
   sa.push(...[0,1,2].map(n=>(O[n]*a+Z[n]*b)*h));ia.push(t,(k*.618)%1,k%2,0)}
  sa.push(...Z);ia.push(1,0,k%2,1)});
 sa.push(...O);ia.push(0,0,0,1);nA=sa.length/3;
 pa.b=[[buf(new Float32Array(sa)),'s',3,gl.FLOAT,false],[buf(new Float32Array(ia)),'i',4,gl.FLOAT,false]];
 // Servicios: los átomos del infinito siguen viaje y forman cada pictograma
 ps=prog(`precision highp float;uniform float Q,T,D,Z;uniform vec2 R,X;uniform vec3 K,C;attribute vec4 r,a,b,e,h;varying vec4 c;
 vec2 S(vec4 q){float n=sin(T*.5)*.2+X.x*.35,k=cos(T*.27)*.05+X.y*.22;float x=q.x*cos(n)+q.z*sin(n),z=q.z*cos(n)-q.x*sin(n);float y=q.y*cos(k)-z*sin(k);return C.xy+vec2(x,y)*(1.+z*.35)*C.z;}
 void main(){
  float m=smoothstep(0.,1.,clamp(Q*1.7-r.x*.7,0.,1.)),v=sin(m*3.14159);
  float t=r.y*6.2831853+T*(.16+.05*r.w),q=1.+sin(t)*sin(t),g=(r.z+r.w-1.);
  vec2 I=K.xy+vec2(cos(t)/q,sin(t)*cos(t)/q*1.15)*K.z+g*K.z*.17*vec2(sin(r.x*40.),cos(r.x*40.));
  vec2 A=mix(S(a),I,Z),p=mix(A,S(b),m);
  float w=v*(r.z-.35)*1.5;vec2 o=p-C.xy;p=C.xy+vec2(o.x*cos(w)-o.y*sin(w),o.x*sin(w)+o.y*cos(w))*(1.+v*(r.w-.4)*.5);
  p+=vec2(sin(T*.8+r.y*6.3),cos(T*.6+r.z*6.3))*.8*D;
  float pol=step(.93,r.w),en=mix(1.,m,Z);
  vec2 U=vec2(fract(r.x*7.3+T*.004*(r.z+.3)),fract(r.y*5.1-T*.006*(r.x+.3)))*R;p=mix(p,U,pol*en);
  gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);
  vec3 ti=vec3(.059,.09,.133),cz=r.y<.2?vec3(.2,.286,.353):r.y<.4?vec3(.604,.286,.212):r.y<.6?vec3(.431,.184,.169):r.y<.8?ti:vec3(.337,.345,.22);
  vec4 ini=mix(e,vec4(cz,.9),Z),co=mix(ini,h,smoothstep(.0,.8,m));
  float br=.80+.20*sin(p.x/R.x*9.-T*.9+r.x*1.5);
  c=vec4(co.rgb,co.a*mix(br,1.,Z*(1.-m)));c.a*=mix(1.,.16+.3*r.z,pol*en);
  gl_PointSize=D*mix(mix(mix(1.55,2.15,step(co.a,.9)),2.1,Z*(1.-m)),1.2+2.6*r.x*r.x,pol*en)*(R.x/D<861.?.8:1.);}`,frag);
 ps.r=pr.b[2][0];
 {const az=()=>Math.random(),AW=900,AH=610,cx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});cx.canvas.width=AW;cx.canvas.height=AH;
  const muestra=(dib,n)=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,AW,AH);cx.setTransform(1,0,0,1,-680,-10);dib();const d=cx.getImageData(0,0,AW,AH).data,q=[];for(let i=0;i<AW*AH;i++)if(d[i*4+3]>110)q.push(i);
   const o=[];for(let i=0;i<n&&q.length;i++){const z=q[Math.min(q.length-1,Math.floor((i+az())*q.length/n))];o.push([(z%AW+az())/AW-.5,(Math.floor(z/AW)+az()-AH/2)/AW,d[z*4],d[z*4+1],d[z*4+2]])}return o};
  const sube=q=>{q.forEach(o=>o.k=o[0]+az()*.3);q.sort((a,b)=>a.k-b.k);const p=new Float32Array(N*4),c=new Uint8Array(N*4);q.forEach((o,i)=>{p.set([o[0],o[1],o[5],0],i*4);c.set([o[2],o[3],o[4],o[6]],i*4)});return[buf(p),buf(c)]};
  const NT=Math.round(N*.56);
  FO=PICTOS.map(P=>{const tr=muestra(()=>{cx.strokeStyle='#F5F1E8';cx.lineWidth=2;for(const x of P)if(x.l)cx.stroke(new Path2D(x.l))},NT).map(o=>[...o,.05,240]);
   const ma=muestra(()=>{for(const x of P)if(x.f){cx.fillStyle=x.c;cx.save();cx.clip(new Path2D(x.f));if(x.o<.5){for(let i=0;i<AW*AH*x.o*.5;i++)cx.fillRect(680+az()*AW,10+az()*AH,1,1)}else cx.fill(new Path2D(x.f));cx.restore()}},N-tr.length).map(o=>[...o,-.07+az()*.05,214]);
   return sube([...tr,...ma])});
  const u=new Uint16Array(f16.buffer),lg=[];for(let i=0;i<N;i++){const fi=f8[i*4+3]>127,k=c=>fi?Math.min(255,f8[i*4+c]*1.08+34):[245,241,232][c];lg.push([u[i*4]/65535*.92-.46,(u[i*4+1]/65535-.31)*.92,k(0),k(1),k(2),fi?-.06:.05,fi?214:240])}
  FO.splice(1,0,sube(lg));}
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const p of[pr,pa,ps]){p.u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const x=gl.getActiveUniform(p,i).name;p.u[x]=gl.getUniformLocation(p,x)}(p.b||[]).forEach(b=>b[1]=gl.getAttribLocation(p,b[1]))}
}else{cv.style.cssText='background:url(/img/logo.png) right 6% center/44% auto no-repeat'}
let g,m,k3,art,rat=[0,0],rs=[0,0];
addEventListener('pointermove',e=>{if(e.pointerType=='mouse')rat=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5]});
// Con el dedo: la figura se inclina a los lados y arriba y abajo, y el globo rueda. El scroll no se toca.
let toca=0,ult=[0,0],giro=0;
$('#esc').addEventListener('touchstart',e=>{const t=e.touches[0];toca=1;ult=[t.clientX,t.clientY]},{passive:true});
$('#esc').addEventListener('touchmove',e=>{const t=e.touches[0],dx=(t.clientX-ult[0])/innerWidth,dy=(t.clientY-ult[1])/innerHeight;ult=[t.clientX,t.clientY];rat=[lim(rat[0]+dx*2.6,-1.3,1.3),lim(rat[1]+dy*4,-1.4,1.4)];giro+=dx*2.4},{passive:true});
for(const n of['touchend','touchcancel'])$('#esc').addEventListener(n,()=>{toca=0;rat=[0,0]},{passive:true});
function medir(){$('#servicios').style.top=paso()*4.15+80+'px';W=$('#esc').clientWidth;H=$('#esc').clientHeight;chico=H>W&&W<=1100;D=Math.min(devicePixelRatio||1,2);if(cv.width!=Math.floor(W*D)||cv.height!=Math.floor(H*D)){cv.width=W*D;cv.height=H*D}
 if(chico){g=[W/2,H*(H<700?.25:.29),Math.min(W*.9,H*(H<700?.47:.6))];m=[W/2,H*.31,Math.min(W*.46,H*.27)];k3=[W/2,H*.3,Math.min(W*.36,H*.3)]}
 else{g=[W*.735,H*.53,Math.min(W*.46,H*1.15)];m=[W*.74,H*.52,Math.min(W*.27,H*.44)];k3=[W*.745,H*.5,Math.min(W*.19,H*.42)]}
 art=chico?(H<700?[W/2,H*.225,Math.min(W*.96,H*.41)]:[W/2,H*.27,Math.min(W*.96,H*.52)]):[W*.735,H*.47,Math.min(W*.5,H*.98)];
 if(!chico&&document.documentElement.dir=='rtl')for(const a of[g,m,k3,art])a[0]=W-a[0];
 const pon=(e,s)=>{e.style.left=k3[0]+s*k3[2]*.62+'px';e.style.top=k3[1]+k3[2]*.66+'px'};pon($('#la'),-1);pon($('#lb'),1);}
const usar=(p,t,P,o,e,lon)=>{gl.useProgram(p);p.b.forEach(([b,l,n,ty,no])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,ty,no,0,0)});
 const x=p.u,s=v=>v.map(q=>q*D);gl.uniform1f(x.P,P);gl.uniform1f(x.T,t);gl.uniform1f(x.D,D);gl.uniform1f(x.H1,e);gl.uniform1f(x.O,o);gl.uniform1f(x.LON,lon);if(x.X)gl.uniform2f(x.X,rs[0],rs[1]);if(x.INC)gl.uniform1f(x.INC,.42+rs[1]*.55);gl.uniform2f(x.R,cv.width,cv.height);gl.uniform3fv(x.G,s(g));gl.uniform3fv(x.M,s(m));gl.uniform3fv(x.K,s(k3))};
const atrib=(n,b,ty,no)=>{const l=gl.getAttribLocation(ps,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,ty,no,0,0)};
const usarS=(t,k,q)=>{gl.useProgram(ps);const x=ps.u,A=FO[Math.max(0,k-1)],B=FO[k];atrib('r',ps.r,gl.FLOAT,false);atrib('a',A[0],gl.FLOAT,false);atrib('e',A[1],gl.UNSIGNED_BYTE,true);atrib('b',B[0],gl.FLOAT,false);atrib('h',B[1],gl.UNSIGNED_BYTE,true);
 gl.uniform1f(x.Q,q);gl.uniform1f(x.T,t);gl.uniform1f(x.D,D);gl.uniform1f(x.Z,k?0:1);gl.uniform2f(x.R,cv.width,cv.height);gl.uniform2f(x.X,rs[0],rs[1]);gl.uniform3fv(x.K,k3.map(v=>v*D));gl.uniform3fv(x.C,art.map(v=>v*D))};
// Fondos oscuros, uno por paso
const FON=[[15,23,34],[21,24,15],[30,19,16],[31,15,18],[12,20,32],[20,24,14],[14,27,36]],NS=FON.length;
const paso=()=>($('#inicio').offsetHeight-$('#esc').clientHeight)/10.95;
$('#guia').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=[...b.parentNode.children].indexOf(b);if(mTac.matches)ve(n+3);else scrollTo({top:paso()*(3.4+1.05*n+.75),behavior:quieto?'auto':'smooth'})};
const pasos=$$('.paso');let t0=0,sig=-1;
function pinta(t){
 const y=scrollY,vh=innerHeight,s=$('#inicio'),pu=paso(),av=lim(y/pu/3.4);
 let obj=suave(.1,.4,av)+suave(.58,.88,av);for(let k=0;k<NS;k++)obj+=suave(0,.6,y/pu-3.4-k*1.05);sig=sig<0?obj:sig+(obj-sig)*(quieto?1:tactil?.17:.14);const P=sig;
 const os=suave(.25,.7,P)*(1-suave(1.3,1.75,P)),neg=suave(2.05,2.5,P);
 // cabecera
 const c=$('#cab'),fin=y>s.offsetHeight-80;
 const osc=!fin&&os+neg>.5;c.classList.toggle('cl',osc);c.classList.toggle('fo',fin&&!osc);c.style.background=osc&&y>s.offsetHeight-vh+4?`rgb(${FON[NS-1]})`:'';
 if(y<s.offsetHeight){
  const kp=lim(Math.ceil(P)-3,0,NS-1),qp=lim(P-2-kp),de=P>3?FON[kp-1]:[245,241,232],u2=P>3?suave(.2,.8,qp):neg;
  $('#inicio').style.background='rgb('+(P>2?de.map((a,i)=>Math.round(a+(FON[kp][i]-a)*u2)):[[245,15],[241,23],[232,34]].map(([a,b])=>Math.round(a+(b-a)*os)))+')';
  const v=[1-suave(.12,.4,P),suave(.45,.75,P)*(1-suave(1.1,1.35,P)),suave(1.65,1.95,P)*(1-suave(2.06,2.3,P))];for(let k=3;k<3+NS;k++)v[k]=suave(k-.4,k-.1,P)*(k<2+NS?1-suave(k+.08,k+.32,P):1);
  pasos.forEach((e,i)=>{e.style.opacity=v[i];e.style.visibility=v[i]>.01?'visible':'hidden';e.style.color=i==1?'var(--papel)':''});
  $('#la').style.opacity=$('#lb').style.opacity=suave(1.8,2,P)*(1-suave(2.04,2.2,P));
  const gu=$('#guia'),gv=suave(2.6,2.95,P);gu.style.opacity=gv;gu.style.visibility=gv>.02?'visible':'hidden';[...gu.children].forEach((b,j)=>{b.style.setProperty('--p',lim(P-2-j));b.setAttribute('aria-current',Math.round(P)==j+3)});
  if(gl){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   const T=quieto?1:t,e=quieto?1:lim((t-.15)/2.6),lon=-(-10+Math.sin(T*.13-1)*62)*Math.PI/180+giro;
   rs=rs.map((v,i)=>v+(rat[i]-v)*(toca?.16:.05));if(!toca)giro*=.992;
   if(P>2.0005){usarS(T,kp,qp);gl.drawArrays(gl.POINTS,0,N)}else{usar(pr,T,P,os,e,-lon);gl.drawArrays(gl.POINTS,0,N)}
   const V=suave(.85,1,P)*(1-suave(1.02,1.2,P));if(V>.01){usar(pa,T,P,os,e,-lon);gl.uniform1f(pa.u.V,V);gl.drawArrays(gl.POINTS,0,nA)}}}
 // pregunta palabra a palabra
 const mr=$('.mani .q').getBoundingClientRect(),w=$$('.mani i'),n=lim((vh*.82-mr.top)/(vh*.5))*w.length;w.forEach((e,j)=>e.classList.toggle('on',j<n));
 const fr=$('#fases').getBoundingClientRect();$('#fases').style.setProperty('--p',lim((vh*.62-fr.top)/fr.height));
}
// Idioma: el de la dirección (/fr/ o ?lang=fr) o el que eligió antes. El del navegador lo mira vercel.json, que manda
// a /fr/?auto=1; así Google, que no dice idioma, ve la portada en español.
let guarda='';try{guarda=localStorage.getItem('ft-idioma')||''}catch{}
const par=new URLSearchParams(location.search),deRuta=(location.pathname.match(/^\/([a-z]{2})(\/|$)/)||[])[1],auto=par.has('auto');
const pide=[par.get('lang'),auto?guarda:deRuta,deRuta,guarda].find(x=>LENG.includes(x))||'es';
if(par.has('lang')||auto||pide!=(deRuta||'es'))barra(pide);
const inicia=d=>{if(d&&d.E)Object.assign(E,d.E);idioma(d&&d.L||(LENG.includes(pide)?pide:'es'));
 const ciclo=n=>{t0=t0||n;pinta((n-t0)/1000);if(!window.PRUEBA)requestAnimationFrame(ciclo)};requestAnimationFrame(ciclo)};
addEventListener('resize',()=>{medir();recoloca()});window.PINTA=pinta;

/* ---------- Pantallas táctiles: un gesto, una pantalla ----------
   La escena sigue al dedo y, al soltar, pasa a la siguiente o vuelve. Da igual la fuerza: nunca salta más de una.
   Pasada la portada, el scroll es el normal. */
const PARA=[0,1.66,3.2,...FON.map((_,k)=>3.4+k*1.05+.75)],TIEMPO=780,mTac=matchMedia('(pointer:coarse),(orientation:portrait) and (max-width:1100px)');
const fin=()=>$('#inicio').offsetHeight,sitio=i=>i>=PARA.length?fin():Math.round(paso()*PARA[i]);
let ind=0,anim=0,gesto=null,pulsa=0,antes=scrollY,reposo=0,ancho=innerWidth;
const cerca=y=>{let m=0;for(let i=1;i<=PARA.length;i++)if(Math.abs(sitio(i)-y)<Math.abs(sitio(m)-y))m=i;return m};
function ve(i){ind=lim(i,0,PARA.length);cancelAnimationFrame(anim);const a=scrollY,b=sitio(ind),t0=performance.now(),du=quieto?1:TIEMPO*lim(Math.abs(b-a)/(innerHeight*.6),.55,1);
 const f=n=>{const t=lim((n-t0)/du),e=1-(1-t)**3;scrollTo(0,a+(b-a)*e);anim=t<1?requestAnimationFrame(f):0};anim=requestAnimationFrame(f)}
const recoloca=()=>{if(mTac.matches&&innerWidth!=ancho&&scrollY<fin()-4)scrollTo(0,sitio(ind));ancho=innerWidth};
const es=$('#esc');
es.addEventListener('touchstart',e=>{if(!mTac.matches||e.touches.length>1){gesto=null;return}
 const t=e.touches[0];if(!anim)ind=cerca(scrollY);gesto={x:t.clientX,y:t.clientY,u:t.clientY,n:e.timeStamp,v:0,s:scrollY,on:0}},{passive:true});
es.addEventListener('touchmove',e=>{const g=gesto;if(!g||e.touches.length>1)return;const t=e.touches[0],dy=g.y-t.clientY;
 if(!g.on){if(Math.abs(dy)<9||Math.abs(dy)<Math.abs(g.x-t.clientX)*1.1)return;g.on=1;cancelAnimationFrame(anim);anim=0;g.s=scrollY}
 if(e.cancelable)e.preventDefault();
 const dt=Math.max(1,e.timeStamp-g.n);g.v=g.v*.6+(g.u-t.clientY)/dt*.4;g.u=t.clientY;g.n=e.timeStamp;
 const d=sitio(lim(ind+(dy>0?1:-1),0,PARA.length)),k=lim(Math.abs(dy)/(innerHeight*.75));scrollTo(0,g.s+(d-g.s)*k*.8)},{passive:false});
const suelta=()=>{const g=gesto;gesto=null;if(!g||!g.on)return;const dy=g.y-g.u,h=innerHeight;
 ve(ind+((Math.abs(dy)>h*.09||Math.abs(g.v)>.3)&&dy*g.v>=-.02*h?Math.sign(dy):0))};
es.addEventListener('touchend',suelta);es.addEventListener('touchcancel',suelta);
addEventListener('touchstart',()=>pulsa=1,{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,e=>{pulsa=e.touches.length;asienta()},{passive:true});
// Si se llega a la portada desde abajo, o se queda a medias, se coloca en la pantalla más cercana
function asienta(){clearTimeout(reposo);reposo=setTimeout(()=>{if(mTac.matches&&!anim&&!gesto&&!pulsa&&scrollY<fin()-4){const i=cerca(scrollY);if(Math.abs(sitio(i)-scrollY)>3)ve(i)}},150)}
addEventListener('scroll',()=>{const y=scrollY,f=fin();if(mTac.matches&&!anim&&!gesto){if(!pulsa&&antes>=f-4&&y<f-4&&antes-y<innerHeight)ve(PARA.length-1);else asienta()}antes=y},{passive:true});
window.claude?.hot?.snapshot(()=>({E,L}));
window.claude?.hot?.ready?window.claude.hot.ready(inicia):inicia(window.claude?.hot?.data);
}
