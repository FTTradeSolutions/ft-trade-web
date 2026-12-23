{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=(a,b,v)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Textos ---------- */
const EN={n1:'What I offer',n2:'How I work',n3:'Contact',
h1p:'Commercial strategy and international trade. I help companies grow, and customers around the world find what their market is asking for.',cta1:'I want to grow my sales',cta2:'I’m looking for products',
h2:'Which market would you like to be in a year from now?',h2p:'Some products are looking for a market, and some markets are looking for a product. My work runs in both directions.',
h3:'What if producer and buyer both spoke to the same person?',h3p:'The buyer finds what their market is asking for. The company grows and meets its goals. And it starts again.',la:'Who makes it',lb:'Who buys it',
p1a:'For importers, distributors and retail chains',p1b:'What are your customers asking for that you can’t find today?',p1c:'Spanish products sourced for your market',p1d:'Samples, technical sheets and prices coordinated for you',p1e:'One point of contact from start to finish',p1f:'Tell me what you need',
p2a:'For companies that want to grow',p2b:'How far do you want to go?',p2c:'Commercial strategy with measurable goals',p2d:'Representation with key accounts',p2e:'Opening international markets',p2f:'Tell me your goal',

g1:'For companies',g2:'For buyers',
s0a:"Commercial strategy",s0b:"What goal would you like to reach this year?",s0c:"We set priorities together: product, price, channel and market, with goals you can measure.",g3:"Commercial strategy",
s1a:"Growth",s1b:"What makes a customer order again?",s1c:"Every account followed up, new opportunities, and results measured against the goal.",g4:"Growth",
s2a:"International markets",s2b:"Which country do you have in mind?",s2c:"Market selection, a search for importers and distributors, and presence at trade fairs.",g5:"International markets",
s3a:"Product sourcing",s3b:"What does your market need that it doesn’t have yet?",s3c:"For buyers: I look for the Spanish product that suits you and coordinate samples, technical sheets and prices.",g6:"Product sourcing",
s4a:"Key accounts",s4b:"Which shelf would you like to be on?",s4c:"I prepare the proposal, reach the person who decides and stay with you through the negotiation.",g7:"Key accounts",
c7:'Fields marked * are needed to send your message.',
m1:'Most people ask what is going wrong. I prefer a different question.',m2:'Where is your greatest potential?',
t0:'Where shall we start?',t0p:'I work by asking. Each stage opens with a question and closes with a decision of yours.',
t1:'Where are you today, and what would you like to change?',t1p:'<b>Commercial diagnosis.</b> Product, price, capacity, current customers and goals.',
t2:'Which customers are right for you, and which aren’t?',t2p:'<b>Strategy.</b> Markets, channels and accounts in order of priority, with goals you can measure.',
t3:'What does that person need to see to decide?',t3p:'<b>Connection.</b> Direct contact, trade fairs, samples, technical sheets and prices, until both sides are at the table.',
t4:'What do we repeat, and what do we change?',t4p:'<b>Growth.</b> Results tracked against the goal, and an agreed next step.',
c0:'What would you like to achieve?',c1:'I’m looking for products',c2:'I want to grow my sales',c3:'Your message, ready to send',c4:'Open WhatsApp',c5:'Open email',c6:'Copy'};
const ES={};$$('[data-t]').forEach(e=>ES[e.dataset.t]=e.innerHTML);
const U={es:{fam:[...FAMILIAS.map(f=>f.es),'Otro producto'],can:['Importación','Distribución','Gran distribución / Retail','Horeca','Tienda especializada'],obj:['Grandes cuentas en España','Exportar por primera vez','Más mercados internacionales','Ordenar mi estrategia comercial','Un poco de todo'],
 l1:'¿Qué familias te interesan?',l2:'¿Cuál es tu canal?',l3:'¿Para qué mercado?',e3:'País o zona',l4:'¿Qué produces?',e4:'Tu producto',l5:'¿Cuál es tu objetivo?',l6:'¿Quién eres?',e6:'Nombre y empresa',ok:'Copiado',op:'(opcional)',av:n=>n>1?`Faltan ${n} datos para poder enviarlo.`:'Falta un dato para poder enviarlo.',fa:{fam:'¿Qué familia te interesa? Marca al menos una.',mer:'¿Para qué mercado lo buscas?',yo:'¿Con quién hablo? Tu nombre y tu empresa.',pro:'¿Qué producto haces?',obj:'¿Qué te gustaría conseguir? Marca una opción.'}},
en:{fam:[...FAMILIAS.map(f=>f.en),'Another product'],can:['Import','Distribution','Retail chains','Horeca','Specialist shop'],obj:['Key accounts in Spain','Exporting for the first time','More international markets','Shaping my commercial strategy','A bit of everything'],
 l1:'Which families interest you?',l2:'What is your channel?',l3:'For which market?',e3:'Country or region',l4:'What do you make?',e4:'Your product',l5:'What is your goal?',l6:'Who are you?',e6:'Name and company',ok:'Copied',op:'(optional)',av:n=>n>1?`${n} details are missing before you can send it.`:'One detail is missing before you can send it.',fa:{fam:'Which family interests you? Choose at least one.',mer:'Which market is it for?',yo:'Who am I speaking with? Your name and company.',pro:'What product do you make?',obj:'What would you like to achieve? Choose one.'}}};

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
function mensaje(){revisa();const u=U[L],v=k=>(E.t['f-'+k]||'').trim(),es=L=='es',min=s=>s.toLowerCase();
 const fam=E.fam.map(i=>min(u.fam[i])),lista=fam.length>1?fam.slice(0,-1).join(', ')+(es?' y ':' and ')+fam.at(-1):fam[0];
 let m=es?'Hola, Fernando. ':'Hello Fernando. ';
 if(v('yo'))m+=es?`Soy ${v('yo')}. `:`I’m ${v('yo')}. `;
 if(E.rol=='compro'){
  m+=es?`Busco ${lista||'productos españoles'}${v('mer')?' para '+v('mer'):''}. `:`I’m looking for ${lista||'Spanish products'}${v('mer')?' for '+v('mer'):''}. `;
  if(E.can>=0)m+=es?`Mi canal: ${min(u.can[E.can])}. `:`My channel: ${min(u.can[E.can])}. `;
  m+=es?'¿Por dónde me recomiendas empezar?':'Where would you suggest I start?';
 }else{
  if(v('pro'))m+=es?`Producimos ${v('pro')}. `:`We make ${v('pro')}. `;
  m+=E.obj>=0?(es?`Mi objetivo: ${min(u.obj[E.obj]).replace('españa','España')}. `:`My goal: ${min(u.obj[E.obj]).replace('spain','Spain')}. `):(es?'Quiero crecer en ventas. ':'I want to grow my sales. ');
  m+=es?'¿Cuándo podemos hablar?':'When could we talk?';
 }
 $('#msg').textContent=m;$('#bw').href='https://wa.me/34680210529?text='+encodeURIComponent(m);
 $('#bm').href='mailto:ftobia@fttradesolutions.com?subject='+encodeURIComponent(es?'Consulta desde la web':'Enquiry from the website')+'&body='+encodeURIComponent(m);
}
const rol=r=>{E.rol=r;avisado=false;formulario()};
$('#rol').onclick=e=>{const b=e.target.closest('button');if(b)rol(b.dataset.v)};
$$('[data-rol]').forEach(a=>a.addEventListener('click',()=>rol(a.dataset.rol)));
$('#fc').onclick=e=>{const b=e.target.closest('.ch button');if(!b)return;const k=b.parentNode.dataset.k,i=+b.dataset.i;
 if(k=='fam')E.fam=E.fam.includes(i)?E.fam.filter(x=>x!=i):[...E.fam,i].sort();else E[k]=E[k]==i?-1:i;
 [...b.parentNode.children].forEach((c,j)=>c.setAttribute('aria-pressed',k=='fam'?E.fam.includes(j):E[k]==j));mensaje()};
$('#fc').oninput=e=>{E.t[e.target.id]=e.target.value;mensaje()};
$('#bw').onclick=$('#bm').onclick=puede;
$('#bc').onclick=async e=>{if(!puede(e))return;try{await navigator.clipboard.writeText($('#msg').textContent);$('#bc').textContent=U[L].ok;setTimeout(()=>$('#bc').textContent=(L=='es'?ES:EN).c6,1800)}catch{getSelection().selectAllChildren($('#msg'))}};

/* ---------- Idioma ---------- */
function idioma(l){L=l;document.documentElement.lang=l;const d=l=='es'?ES:EN;
 $$('[data-t]').forEach(e=>e.innerHTML=d[e.dataset.t]);
 $$('[data-pal]').forEach(e=>e.innerHTML=e.textContent.split(' ').map(p=>`<i>${p}</i>`).join(' '));
 $$('.idi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));
 formulario();medir();try{localStorage.setItem('ft-idioma',l)}catch{}}
$('.idi').onclick=e=>{const b=e.target.closest('button');if(b)idioma(b.dataset.l)};

/* ---------- Portada: logo -> mundo -> círculo ---------- */
const cv=$('#lienzo'),gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
let pr,pa,ps,FO=[],W=1,H=1,D=1,chico=false,nA=0;
const N=PUNTOS.n;
const COM=`precision highp float;uniform float P,T,D,H1;uniform vec2 R;uniform vec3 G,M,K;uniform float LON;
vec3 gira(vec3 s){float c=cos(LON),n=sin(LON);s=vec3(s.x*c-s.z*n,s.y,s.x*n+s.z*c);float a=.42,e=cos(a),f=sin(a);return vec3(s.x,s.y*e-s.z*f,s.y*f+s.z*e);}
vec4 pan(vec2 q){return vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}`;
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
 const frag=`precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.32,d));}`;
 pr=prog(COM+`attribute vec4 a;attribute vec4 b;attribute vec4 r;varying vec4 c;uniform float O;
 void main(){
  float m1=smoothstep(0.,1.,clamp(P*1.7-r.x*.7,0.,1.)),m2=smoothstep(0.,1.,clamp((P-1.)*1.7-r.x*.7,0.,1.));
  vec2 A=G.xy+(vec2(a.x,a.y)-vec2(.5,.31))*G.z+vec2(sin(T*.9+r.y*6.3),cos(T*.7+r.z*6.3))*.7*D;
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
  gl_PointSize=D*mix(mix(b.w>.5?2.7:2.1,2.7+.8*fr,m1),2.7,m2)*(R.x/D<861.?.82:1.);
  vec3 cr=vec3(.961,.945,.91),ti=vec3(.059,.09,.133);
  vec3 co=b.w>.5?mix(b.rgb,b.rgb*1.25+.12,O):mix(ti,cr,O);
  float z5=r.y;vec3 cz=z5<.2?vec3(.2,.286,.353):z5<.4?vec3(.604,.286,.212):z5<.6?vec3(.431,.184,.169):z5<.8?ti:vec3(.337,.345,.22);
  co=mix(co,cz,smoothstep(.35,.9,m2));
  c=vec4(co,e*mix(b.w>.5?.8:.92,mix(.07,.95,fr),w));}`,frag);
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
 vec2 S(vec4 q){float n=sin(T*.35)*.13+X.x*.35,k=cos(T*.27)*.05+X.y*.22;float x=q.x*cos(n)+q.z*sin(n),z=q.z*cos(n)-q.x*sin(n);float y=q.y*cos(k)-z*sin(k);return C.xy+vec2(x,y)*(1.+z*.35)*C.z;}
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
  gl_PointSize=D*mix(mix(mix(1.8,2.7,step(co.a,.9)),2.7,Z*(1.-m)),1.2+2.6*r.x*r.x,pol*en)*(R.x/D<861.?.8:1.);}`,frag);
 ps.r=pr.b[2][0];
 {const az=()=>Math.random(),AW=900,AH=610,cx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});cx.canvas.width=AW;cx.canvas.height=AH;
  const muestra=(dib,n)=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,AW,AH);cx.setTransform(1,0,0,1,-680,-10);dib();const d=cx.getImageData(0,0,AW,AH).data,q=[];for(let i=0;i<AW*AH;i++)if(d[i*4+3]>110)q.push(i);
   const o=[];for(let i=0;i<n&&q.length;i++){const z=q[Math.min(q.length-1,Math.floor((i+az())*q.length/n))];o.push([(z%AW+az())/AW-.5,(Math.floor(z/AW)+az()-AH/2)/AW,d[z*4],d[z*4+1],d[z*4+2]])}return o};
  const sube=q=>{q.forEach(o=>o.k=o[0]+az()*.3);q.sort((a,b)=>a.k-b.k);const p=new Float32Array(N*4),c=new Uint8Array(N*4);q.forEach((o,i)=>{p.set([o[0],o[1],o[5],0],i*4);c.set([o[2],o[3],o[4],o[6]],i*4)});return[buf(p),buf(c)]};
  const NT=Math.round(N*.56);
  FO=PICTOS.map(P=>{const tr=muestra(()=>{cx.strokeStyle='#F5F1E8';cx.lineWidth=2;for(const x of P)if(x.l)cx.stroke(new Path2D(x.l))},NT).map(o=>[...o,.05,240]);
   const ma=muestra(()=>{for(const x of P)if(x.f){cx.fillStyle=x.c;cx.save();cx.clip(new Path2D(x.f));if(x.o<.5){for(let i=0;i<AW*AH*x.o*.5;i++)cx.fillRect(680+az()*AW,10+az()*AH,1,1)}else cx.fill(new Path2D(x.f));cx.restore()}},N-tr.length).map(o=>[...o,-.07+az()*.05,214]);
   return sube([...tr,...ma])});
  const u=new Uint16Array(f16.buffer),lg=[];for(let i=0;i<N;i++){const fi=f8[i*4+3]>127,k=c=>fi?Math.min(255,f8[i*4+c]*1.3+72):[245,241,232][c];lg.push([u[i*4]/65535*.92-.46,(u[i*4+1]/65535-.31)*.92,k(0),k(1),k(2),fi?-.06:.05,fi?214:240])}
  FO.splice(1,0,sube(lg));}
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const p of[pr,pa,ps]){p.u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const x=gl.getActiveUniform(p,i).name;p.u[x]=gl.getUniformLocation(p,x)}(p.b||[]).forEach(b=>b[1]=gl.getAttribLocation(p,b[1]))}
}else{cv.style.cssText='background:url(/img/logo.png) right 6% center/44% auto no-repeat'}
let g,m,k3,art,rat=[0,0],rs=[0,0];
addEventListener('pointermove',e=>{if(e.pointerType=='mouse')rat=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5]});
function medir(){W=$('#esc').clientWidth;H=$('#esc').clientHeight;chico=H>W&&W<=1100;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;
 if(chico){g=[W/2,H*(H<700?.25:.29),Math.min(W*.9,H*(H<700?.47:.6))];m=[W/2,H*.31,Math.min(W*.46,H*.27)];k3=[W/2,H*.3,Math.min(W*.36,H*.3)]}
 else{g=[W*.735,H*.53,Math.min(W*.46,H*1.15)];m=[W*.74,H*.52,Math.min(W*.27,H*.44)];k3=[W*.745,H*.5,Math.min(W*.19,H*.42)]}
 const pon=(e,s)=>{e.style.left=k3[0]+s*k3[2]*.62+'px';e.style.top=k3[1]+k3[2]*.66+'px'};pon($('#la'),-1);pon($('#lb'),1);
 art=chico?(H<700?[W/2,H*.225,Math.min(W*.96,H*.41)]:[W/2,H*.27,Math.min(W*.96,H*.52)]):[W*.735,H*.47,Math.min(W*.5,H*.98)]}
const usar=(p,t,P,o,e,lon)=>{gl.useProgram(p);p.b.forEach(([b,l,n,ty,no])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,ty,no,0,0)});
 const x=p.u,s=v=>v.map(q=>q*D);gl.uniform1f(x.P,P);gl.uniform1f(x.T,t);gl.uniform1f(x.D,D);gl.uniform1f(x.H1,e);gl.uniform1f(x.O,o);gl.uniform1f(x.LON,lon);gl.uniform2f(x.R,cv.width,cv.height);gl.uniform3fv(x.G,s(g));gl.uniform3fv(x.M,s(m));gl.uniform3fv(x.K,s(k3))};
const atrib=(n,b,ty,no)=>{const l=gl.getAttribLocation(ps,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,ty,no,0,0)};
const usarS=(t,k,q)=>{gl.useProgram(ps);const x=ps.u,A=FO[Math.max(0,k-1)],B=FO[k];atrib('r',ps.r,gl.FLOAT,false);atrib('a',A[0],gl.FLOAT,false);atrib('e',A[1],gl.UNSIGNED_BYTE,true);atrib('b',B[0],gl.FLOAT,false);atrib('h',B[1],gl.UNSIGNED_BYTE,true);
 gl.uniform1f(x.Q,q);gl.uniform1f(x.T,t);gl.uniform1f(x.D,D);gl.uniform1f(x.Z,k?0:1);gl.uniform2f(x.R,cv.width,cv.height);gl.uniform2f(x.X,rs[0],rs[1]);gl.uniform3fv(x.K,k3.map(v=>v*D));gl.uniform3fv(x.C,art.map(v=>v*D))};
// Fondos oscuros, uno por paso
const FON=[[15,23,34],[21,24,15],[30,19,16],[31,15,18],[12,20,32],[20,24,14],[14,27,36]],NS=FON.length;
const paso=()=>($('#inicio').offsetHeight-innerHeight)/10.95;
$('#guia').onclick=e=>{const b=e.target.closest('button');if(b)scrollTo({top:paso()*(3.4+1.05*[...b.parentNode.children].indexOf(b)+.75),behavior:quieto?'auto':'smooth'})};
const pasos=$$('.paso');let t0=0,sig=-1;
function pinta(t){
 const y=scrollY,vh=innerHeight,s=$('#inicio'),pu=paso(),av=lim(y/pu/3.4);
 let obj=suave(.1,.4,av)+suave(.58,.88,av);for(let k=0;k<NS;k++)obj+=suave(0,.6,y/pu-3.4-k*1.05);sig=sig<0?obj:sig+(obj-sig)*(quieto?1:.14);const P=sig;
 const os=suave(.25,.7,P)*(1-suave(1.3,1.75,P)),neg=suave(2.05,2.5,P);
 // cabecera
 const c=$('#cab'),fin=y>s.offsetHeight-80;
 const osc=!fin&&os+neg>.5;c.classList.toggle('cl',osc);c.classList.toggle('fo',fin&&!osc);c.style.background=osc&&y>s.offsetHeight-vh+4?`rgb(${FON[NS-1]})`:'';
 if(y<s.offsetHeight){
  const kp=lim(Math.ceil(P)-3,0,NS-1),qp=lim(P-2-kp),de=P>3?FON[kp-1]:[245,241,232],u2=P>3?suave(.2,.8,qp):neg;
  $('#esc').style.background='rgb('+(P>2?de.map((a,i)=>Math.round(a+(FON[kp][i]-a)*u2)):[[245,15],[241,23],[232,34]].map(([a,b])=>Math.round(a+(b-a)*os)))+')';
  const v=[1-suave(.12,.4,P),suave(.45,.75,P)*(1-suave(1.1,1.35,P)),suave(1.65,1.95,P)*(1-suave(2.06,2.3,P))];for(let k=3;k<3+NS;k++)v[k]=suave(k-.4,k-.1,P)*(k<2+NS?1-suave(k+.08,k+.32,P):1);
  pasos.forEach((e,i)=>{e.style.opacity=v[i];e.style.visibility=v[i]>.01?'visible':'hidden';e.style.color=i==1?'var(--papel)':''});
  $('#la').style.opacity=$('#lb').style.opacity=suave(1.8,2,P)*(1-suave(2.04,2.2,P));
  const gu=$('#guia'),gv=suave(2.6,2.95,P);gu.style.opacity=gv;gu.style.visibility=gv>.02?'visible':'hidden';[...gu.children].forEach((b,j)=>{b.style.setProperty('--p',lim(P-2-j));b.setAttribute('aria-current',Math.round(P)==j+3)});
  if(gl){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   const T=quieto?1:t,e=quieto?1:lim((t-.15)/2.6),lon=-(-10+Math.sin(T*.13-1)*62)*Math.PI/180;
   rs=rs.map((v,i)=>v+(rat[i]-v)*.05);
   if(P>2.0005){usarS(T,kp,qp);gl.drawArrays(gl.POINTS,0,N)}else{usar(pr,T,P,os,e,-lon);gl.drawArrays(gl.POINTS,0,N)}
   const V=suave(.85,1,P)*(1-suave(1.02,1.2,P));if(V>.01){usar(pa,T,P,os,e,-lon);gl.uniform1f(pa.u.V,V);gl.drawArrays(gl.POINTS,0,nA)}}}
 // pregunta palabra a palabra
 const mr=$('.mani .q').getBoundingClientRect(),w=$$('.mani i'),n=lim((vh*.82-mr.top)/(vh*.5))*w.length;w.forEach((e,j)=>e.classList.toggle('on',j<n));
 const fr=$('#fases').getBoundingClientRect();$('#fases').style.setProperty('--p',lim((vh*.62-fr.top)/fr.height));
}
let guarda='es';try{guarda=localStorage.getItem('ft-idioma')||'es'}catch{}
const inicia=d=>{if(d&&d.E)Object.assign(E,d.E);idioma(d&&d.L||(guarda=='en'?'en':'es'));
 const ciclo=n=>{t0=t0||n;pinta((n-t0)/1000);if(!window.PRUEBA)requestAnimationFrame(ciclo)};requestAnimationFrame(ciclo)};
addEventListener('resize',medir);window.PINTA=pinta;
window.claude?.hot?.snapshot(()=>({E,L}));
window.claude?.hot?.ready?window.claude.hot.ready(inicia):inicia(window.claude?.hot?.data);
}
