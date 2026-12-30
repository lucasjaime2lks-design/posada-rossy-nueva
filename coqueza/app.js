/* Coqueza Salt Lodge: reservas, idiomas, galería y movimiento. Precios y WhatsApp están en datos.js */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cu=document.body,base=cu.dataset.base;
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}},guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const vista=!/(^|\.)rossyuyuni\.com$/.test(location.hostname),calma=matchMedia("(prefers-reduced-motion:reduce)").matches;
const D={...DATOS,...(vista?lee("cq-datos"):{})},LG=["es","en","pt","fr"],KC=["desayuno","almuerzo","cena"],NC=["m1","m2","m3"];
if(vista)cu.classList.add("vista");if(D.publicarPaquetes)cu.classList.add("paquetes");if(D.publicarPendientes)cu.classList.add("pendientes");
let L=document.documentElement.lang;if(vista&&lee("cq-l").l)L=lee("cq-l").l;
const E={ll:"",sa:"",ad:2,ni:0,ed:"",ha:"cama",ex:"",no:"",na:"",mo:"Bs",desayuno:false,almuerzo:false,cena:false,...lee("cq-reserva")};
const tx=k=>TX[k][LG.indexOf(L)],u=(k,n)=>n+" "+tx("u_"+k).split("|")[n===1?0:1];
const loc=()=>({es:"es-BO",en:"en-GB",pt:"pt-BR",fr:"fr-FR"})[L],num=v=>v.toLocaleString(L==="en"?"en-US":L==="fr"?"fr-FR":"de-DE");
const din=(bs,m=E.mo)=>bs==null?tx("tarifa"):m==="Bs"?num(bs)+" Bs":"US$ "+num(Math.round(bs/D.dolar));
const tel=()=>String(D.whatsapp).replace(/\D/g,""),link=t=>`https://wa.me/${tel()}?text=${encodeURIComponent(t)}`;
const dia=s=>new Date(s+"T12:00"),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,mas=(s,n)=>{const d=dia(s);d.setDate(d.getDate()+n);return iso(d)};
const fecha=s=>s?dia(s).toLocaleDateString(loc(),{weekday:"short",day:"numeric",month:"long",year:"numeric"}):"–";
const hoy=iso(new Date()),MIN=hoy>D.apertura?hoy:D.apertura,MAX=D.habitaciones*D.camasPorHabitacion;
if(E.ll&&E.ll<MIN){E.ll="";E.sa=""}
let sel=[0,1,2].map(i=>i<E.ad+E.ni);

function pinta(){
  const per=E.ad+E.ni,habs=Math.ceil(per/D.camasPorHabitacion),n=E.ll&&E.sa?Math.round((dia(E.sa)-dia(E.ll))/864e5):0,nn=n||1;
  $$("[data-p]").forEach(e=>e.textContent=din(D[e.dataset.p]));
  $$("[data-mo]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mo===E.mo));
  $$(".cama").forEach((b,i)=>{b.setAttribute("aria-pressed",sel[i]);b.setAttribute("aria-label",tx("u_cama").split("|")[0]+" "+(i+1))});
  const cs=sel.filter(Boolean).length;$("#ctitulo").textContent=`${u("cama",cs)}: ${din(D.precioCama==null?null:cs*D.precioCama)}`;
  for(const p of ["h","f"]){const a=$(`#${p}-ll`),b=$(`#${p}-sa`);a.min=MIN;a.value=E.ll;b.min=mas(E.ll||MIN,1);b.value=E.sa}
  $("#h-hu").value=per;$("#o-ad").textContent=E.ad;$("#o-ni").textContent=E.ni;$("#c-ed").hidden=!E.ni;
  $$("[data-c]").forEach(c=>c.checked=E[c.dataset.c]);$$("[name=ha]").forEach(r=>r.checked=r.value===E.ha);
  const q=per*nn,cama=E.ha==="cama"?[`${u("cama",per)} × ${u("noche",nn)}`,D.precioCama,q]:[`${u("hab",habs)} × ${u("noche",nn)}`,D.precioHabitacion,habs*nn];
  const li=[cama,...KC.map((k,i)=>E[k]&&[`${tx(NC[i])} × ${q}`,D[k],q]).filter(Boolean)],falta=li.some(l=>l[1]==null),tot=li.reduce((a,l)=>a+(l[1]||0)*l[2],0);
  $("#lin").innerHTML=li.map(l=>`<div><dt>${l[0]}</dt><dd>${l[1]==null?tx("tarifa"):din(l[1]*l[2])}</dd></div>`).join("");
  $("#total").textContent=falta?tx("tarifa"):din(tot);
  const com=KC.map((k,i)=>E[k]&&tx(NC[i])).filter(Boolean).join(", ")||tx("ninguna");
  $("#enviar").href=link([tx("wh"),"",`📅 ${tx("llegada")}: ${fecha(E.ll)}`,`📅 ${tx("salida")}: ${fecha(E.sa)}`,`🌙 ${tx("noches")}: ${n||"–"}`,`👥 ${tx("huesp")}: ${u("adu",E.ad)}${E.ni?`, ${u("nin",E.ni)}${E.ed?` (${E.ed})`:""}`:""}`,`🛏️ ${tx("hab")}: ${tx(E.ha==="cama"?"t1":"t2")} (${u("hab",habs)})`,`🍽️ ${tx("comidas")}: ${com}`,`🏔️ ${tx("exper")}: ${tx(E.ex||"b6")}`,`💰 ${tx("total")}: ${n&&!falta?din(tot):"–"}`,E.no&&`👤 ${tx("nombre")}: ${E.no}`,E.na&&`🌍 ${tx("b8")}: ${E.na}`,"",tx("wf")].filter(x=>x!==false&&x!==""||x==="").filter((x,i,a)=>x||i===1||i===a.length-2).join("\n"));
  $$(".wa-l").forEach(a=>a.href=link(tx("wi")));$("#wa-t").href=link(`${tx("wt")} ${E.ll?fecha(E.ll):""}`);
  $$(".wa-e").forEach(a=>a.href=link(`${tx("we")} ${tx(a.dataset.e)}.${E.ll?` ${tx("llegada")}: ${fecha(E.ll)}.`:""}`));
  $("#tel").textContent="+"+tel().replace(/^591/,"591 ");agencia();guarda("cq-reserva",E);
}
function agencia(){const v=i=>$("#g-"+i).value.trim();$("#g-en").href=link([tx("wa"),"",v("ag")&&`${tx("o8")}: ${v("ag")}`,v("no")&&`${tx("o9")}: ${v("no")}`,v("pa")&&`${tx("o10")}: ${v("pa")}`,v("co")&&`${tx("o11")}: ${v("co")}`,`${tx("o12")}: ${tx(v("qu")||"o13")}`,v("me")&&`${tx("o16")}: ${v("me")}`].filter((x,i)=>x||i===1).join("\n"))}

/* Idiomas: en el sitio publicado cada idioma es su propia dirección; en la vista previa cambia aquí mismo */
function idioma(l){L=l;document.documentElement.lang=l;$$("[data-t]").forEach(e=>e.textContent=tx(e.dataset.t));$$("[data-a]").forEach(e=>e.alt=tx(e.dataset.a));
  $$("[data-l]").forEach(a=>a.dataset.l===l?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"));document.title=tx(cu.classList.contains("ag")?"ag_t":"seo_t");
  [["#lx","cerrar"],["#la","ante"],["#ls","sigu"]].forEach(([s,k])=>$(s).setAttribute("aria-label",tx(k)));guarda("cq-l",{l});pinta()}
if(vista)$$("[data-l]").forEach(a=>a.onclick=e=>{e.preventDefault();idioma(a.dataset.l)});

/* Agencias: dirección propia en el sitio publicado, vista interna en la previa */
const ruta=()=>{const h=location.hash;if(cu.dataset.vista!=="agencias"){const a=h==="#agencias",antes=cu.classList.contains("ag");cu.classList.toggle("ag",a);document.title=tx(a?"ag_t":"seo_t");if(a)scrollTo({top:0,behavior:"instant"});else if(antes&&h.length>1)$(h)?.scrollIntoView({behavior:"instant"})}};
if(cu.dataset.vista==="agencias")$$('a[href^="#"]').forEach(a=>{a.href=a.hasAttribute("data-ag")?"#inicio":"../"+a.getAttribute("href")});
else if(!vista)$$("[data-ag]").forEach(a=>a.href="agencias/");
addEventListener("hashchange",ruta);
$("#ham").onclick=()=>{const a=$("#nav").classList.toggle("ab");$("#ham").setAttribute("aria-expanded",a)};
$$("#menu a,.marca").forEach(a=>a.addEventListener("click",()=>{$("#nav").classList.remove("ab");$("#ham").setAttribute("aria-expanded",false)}));

/* Reserva */
const pone=(c)=>{Object.assign(E,c);if(E.ll&&E.ll<MIN)E.ll=MIN;if(E.ll&&(!E.sa||E.sa<=E.ll))E.sa=mas(E.ll,1);if(!E.ll&&E.sa)E.ll=E.sa>MIN?mas(E.sa,-1):"";pinta()};
for(const p of ["h","f"]){$(`#${p}-ll`).onchange=e=>pone({ll:e.target.value});$(`#${p}-sa`).onchange=e=>pone({sa:e.target.value})}
const gente=(ad,ni)=>{E.ad=Math.max(1,Math.min(MAX,ad));E.ni=Math.max(0,Math.min(MAX-E.ad,ni));sel=[0,1,2].map(i=>i<E.ad+E.ni);pinta()};
$("#h-hu").onchange=e=>gente(+e.target.value,0);
$$("[data-s]").forEach(b=>b.onclick=()=>b.dataset.s==="ad"?gente(E.ad+ +b.dataset.d,E.ni):gente(E.ad,E.ni+ +b.dataset.d));
$$("[data-c]").forEach(c=>c.onchange=()=>{E[c.dataset.c]=c.checked;pinta()});$$("[name=ha]").forEach(r=>r.onchange=()=>{E.ha=r.value;pinta()});
$$("[data-mo]").forEach(b=>b.onclick=()=>{E.mo=b.dataset.mo;pinta()});
const ir=()=>$("#reservar").scrollIntoView({behavior:calma?"auto":"smooth"});
$("#barra").onsubmit=e=>{e.preventDefault();ir()};$("#form").onsubmit=$("#fag").onsubmit=e=>e.preventDefault();
$$("[data-ha]").forEach(b=>b.onclick=()=>{E.ha=b.dataset.ha;pinta();ir()});
$$(".cama").forEach((b,i)=>b.onclick=()=>{sel[i]=!sel[i];if(!sel.some(Boolean))sel[i]=true;E.ad=sel.filter(Boolean).length;E.ni=0;E.ha="cama";pinta()});
const ex=$("#f-ex");if(vista||D.publicarPaquetes)[1,2,3,4,5].forEach(i=>{const o=new Option(tx("k"+i),"k"+i);o.dataset.t="k"+i;ex.add(o)});
if([...ex.options].some(o=>o.value===E.ex))ex.value=E.ex;else E.ex="";ex.onchange=()=>{E.ex=ex.value;pinta()};
$$("[data-k]").forEach(b=>b.onclick=()=>{ex.value=E.ex=b.dataset.k;pinta();ir()});
[["ed","ed"],["no","no"],["na","na"]].forEach(([i,k])=>{const e=$("#f-"+i);e.value=E[k];e.oninput=()=>{E[k]=e.value.slice(0,80);pinta()}});$("#fag").oninput=agencia;

/* Experiencias */
const tb=$$(".tabs button"),pn=$$(".mom>div"),fo=$$("#esc>img"),ve=i=>{tb.forEach((b,j)=>{b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1});pn.forEach((p,j)=>p.classList.toggle("on",i===j));fo.forEach((p,j)=>p.classList.toggle("on",i===j));const t=tb[i].parentElement;t.scrollTo({left:tb[i].offsetLeft-t.clientWidth/3,behavior:calma?"auto":"smooth"})};
tb.forEach((b,i)=>{b.onclick=()=>ve(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const j=(i+d+tb.length)%tb.length;ve(j);tb[j].focus({preventScroll:true})}}});
const pa=$$(".pasos"),pt=$$(".pt"),irA=i=>{pa.forEach((e,j)=>{e.classList.toggle("on",i===j);e.firstElementChild.setAttribute("aria-expanded",i===j)});pt.forEach((e,j)=>e.classList.toggle("on",i===j))};
pa.forEach((e,i)=>e.firstElementChild.onclick=()=>irA(i));pt.forEach((e,i)=>e.onclick=()=>irA(i));irA(2);

/* Galería */
const mu=$("#mur"),fb=$$(".fil button"),luz=$("#luz"),lt=$("#lt");let fs=[],pos=0;
fb.forEach(b=>b.onclick=()=>{const g=b.dataset.g;fb.forEach(x=>x.setAttribute("aria-pressed",x===b));mu.classList.toggle("fi",g!=="ga");[...mu.children].forEach(x=>x.hidden=g!=="ga"&&x.dataset.g!==g)});
const pie=()=>{$("#lp").textContent=fs[pos].querySelector("img").alt},va=(i,s)=>{lt.classList.remove("z");pos=(i+fs.length)%fs.length;lt.scrollTo({left:pos*lt.clientWidth,behavior:s&&!calma?"smooth":"instant"});pie()};
[...mu.children].forEach(b=>b.onclick=()=>{fs=[...mu.children].filter(x=>!x.hidden);lt.innerHTML=fs.map(x=>`<img src="${base}img/${x.dataset.f}.webp" alt="" loading="lazy">`).join("");[...lt.children].forEach((m,i)=>{m.alt=fs[i].querySelector("img").alt;m.onclick=()=>{const z=lt.classList.toggle("z");m.classList.toggle("g",z);if(z)lt.scrollTo({left:(m.offsetWidth-lt.clientWidth)/2,top:(m.offsetHeight-lt.clientHeight)/2,behavior:"instant"});else va(i)}});luz.showModal();va(fs.indexOf(b))});
lt.addEventListener("scroll",()=>{if(!lt.classList.contains("z")){const p=Math.round(lt.scrollLeft/lt.clientWidth);if(p!==pos&&fs[p]){pos=p;pie()}}},{passive:true});
$("#la").onclick=()=>va(pos-1,1);$("#ls").onclick=()=>va(pos+1,1);$("#lx").onclick=()=>luz.close();luz.onkeydown=e=>{if(e.key==="ArrowRight")va(pos+1,1);if(e.key==="ArrowLeft")va(pos-1,1)};

/* Mapa y estadísticas: solo en el sitio publicado */
if(!vista){const m=$("#mapa"),om=new IntersectionObserver(e=>{if(e[0].isIntersecting){om.disconnect();m.innerHTML=`<iframe title="Google Maps: Coqueza" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${D.coordenadas}&z=11&output=embed"></iframe>`}},{rootMargin:"400px"});om.observe(m);
  if(D.analytics){const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+D.analytics;document.head.append(s);window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",D.analytics);$("#enviar").addEventListener("click",()=>gtag("event","generate_lead"))}}

/* Movimiento */
const os=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");os.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});$$(".sube").forEach(e=>os.observe(e));
const pr=calma?[]:$$(".par img");let tic=0;const baja=()=>{tic=0;$("#nav").classList.toggle("s",scrollY>50);pr.forEach(m=>{const r=m.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(innerHeight-r.top)/(innerHeight+r.height);m.style.transform=`translateY(${-(m.offsetHeight-r.height)*Math.min(1,Math.max(0,p))}px)`}})};
addEventListener("scroll",()=>{tic||=requestAnimationFrame(baja)},{passive:true});baja();

/* Agua de la portada: ondas suaves en el reflejo que siguen al dedo */
async function ondas(){
  if(calma||navigator.connection?.saveData)return;const cv=$("#agua"),HOR=.605;
  try{const bmp=await createImageBitmap(await (await fetch($("#foto").currentSrc)).blob()),gl=cv.getContext("webgl",{alpha:false,antialias:false});if(!gl)return;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},P=gl.createProgram();
    gl.attachShader(P,sh(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D im;uniform vec2 r,s;uniform float t,h;uniform vec3 g[8];
void main(){vec2 k=r.x/r.y>s.x/s.y?vec2(1.,(s.x/s.y)/(r.x/r.y)):vec2((r.x/r.y)/(s.x/s.y),1.);vec2 u=(v-.5)*k+.5;float d=clamp((u.y-h)/(1.-h),0.,1.),br=0.;vec2 o=vec2(0.);
if(d>0.){float w=smoothstep(.06,.5,d);float f=mix(260.,60.,d);o.y+=w*.0032*sin(u.y*f-t*1.3+3.*sin(u.x*9.+t*.35));o.x+=w*.0022*sin(u.y*f*.7+t*1.1+u.x*14.);
for(int i=0;i<8;i++){float a=t-g[i].z;if(a>0.&&a<4.){vec2 q=(v-g[i].xy)*vec2(r.x/r.y,2.6);float l=length(q);float c=a*.26;float e=exp(-pow((l-c)*13.,2.))*exp(-a*.9)*smoothstep(0.,.25,a);float z=sin((l-c)*70.)*e;o+=normalize(q+1e-4)*z*.016;br+=z*.10;}}}
gl_FragColor=vec4(texture2D(im,clamp(u+o,0.,1.)).rgb+br,1.);}`));
    gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw 0;gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,bmp);
    const U={};["r","s","t","h","g"].forEach(x=>U[x]=gl.getUniformLocation(P,x));const go=new Float32Array(24).fill(-99),t0=performance.now(),seg=()=>(performance.now()-t0)/1000;let gi=0,ult=0,vis=true,raf=0;
    const tam=()=>{const e=Math.min(devicePixelRatio||1,1.5);cv.width=cv.clientWidth*e;cv.height=cv.clientHeight*e;gl.viewport(0,0,cv.width,cv.height)};const ro=new ResizeObserver(tam);ro.observe(cv);tam();
    const gota=(x,y)=>{go.set([x,y,seg()],gi*3);gi=(gi+1)%8},toca=e=>{const b=cv.getBoundingClientRect();gota((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)};
    $("#hero").addEventListener("pointermove",e=>{if(performance.now()-ult>170){ult=performance.now();toca(e)}});$("#hero").addEventListener("pointerdown",toca);
    const cu_=()=>{raf=0;if(!vis)return;if(performance.now()-ult>2600){ult=performance.now();gota(.15+Math.random()*.7,.72+Math.random()*.22)}gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.s,bmp.width,bmp.height);gl.uniform1f(U.t,seg());gl.uniform1f(U.h,HOR);gl.uniform3fv(U.g,go);gl.drawArrays(gl.TRIANGLES,0,3);raf=requestAnimationFrame(cu_)};
    const ov=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(cu_)});ov.observe(cv);cu_();cv.classList.add("on");
  }catch(e){console.info("Portada sin ondas")}}

/* Panel: solo en la vista previa */
if(vista){
  const C=[["whatsapp","WhatsApp"],["precioCama","Cama, Bs"],["precioHabitacion","Habitación, Bs"],["desayuno","Desayuno, Bs"],["almuerzo","Almuerzo, Bs"],["cena","Cena, Bs"],["dolar","1 US$ en Bs"]];
  cu.insertAdjacentHTML("beforeend",`<button id="abrir">Personalizar</button><aside id="panel" hidden aria-label="Personalizar"><h3>Personalizar</h3><p>Los cambios se ven al momento, solo en tu pantalla. Deja un precio vacío para mostrar «Consultar tarifa».</p><div class="dos">${C.map(([k,n],i)=>`<label${i?"":' style="grid-column:1/-1"'}>${n}<input id="p-${k}" inputmode="numeric"></label>`).join("")}</div><div class="fila"><button class="btn" id="p-co">Copiar cambios</button><button class="btn l" id="p-ce">Cerrar</button></div><button id="p-re" style="min-height:44px;margin-top:6px;text-decoration:underline">Volver a los datos originales</button></aside>`);
  const P=$("#panel"),pon=()=>C.forEach(([k])=>$("#p-"+k).value=D[k]??""),ab=v=>{P.hidden=!v;$("#abrir").hidden=v};
  C.forEach(([k])=>$("#p-"+k).oninput=e=>{const v=e.target.value.trim();D[k]=k==="whatsapp"?v:k==="dolar"?(+v||DATOS.dolar):v===""||isNaN(v)?null:Math.max(0,+v);guarda("cq-datos",Object.fromEntries(C.map(([c])=>[c,D[c]])));pinta()});
  $("#abrir").onclick=()=>{pon();ab(true);$("#p-whatsapp").focus()};$("#p-ce").onclick=()=>ab(false);$("#p-re").onclick=()=>{Object.assign(D,DATOS);guarda("cq-datos",{});pon();pinta()};
  $("#p-co").onclick=async e=>{const b=e.currentTarget;let ok=true;try{await navigator.clipboard.writeText("Cambios para Coqueza Salt Lodge:\n"+C.map(([k,n])=>`${n}: ${D[k]??"consultar"}`).join("\n"))}catch{ok=false}b.textContent=ok?"Copiado":"No se pudo";setTimeout(()=>b.textContent="Copiar cambios",1800)};
}
if(L!==document.documentElement.lang)idioma(L);else pinta();
if(vista||location.hash)ruta();
/* En celular las ondas empiezan al primer toque, para cuidar la batería y la velocidad */
const im0=$("#foto"),arr=()=>("requestIdleCallback" in window?requestIdleCallback:setTimeout)(ondas);
if(innerWidth<800)$("#hero").addEventListener("pointerdown",arr,{once:true});else im0.complete?arr():im0.onload=arr;
}
