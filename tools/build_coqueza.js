/* Genera las páginas de Coqueza Salt Lodge en los cuatro idiomas.
   Uso, desde la carpeta del sitio:  node tools/build_coqueza.js
   Textos: coqueza/textos.js   Precios y WhatsApp: coqueza/datos.js (este no necesita volver a generar) */
const fs=require("fs"),path=require("path"),vm=require("vm");
const D=path.join(__dirname,"..","coqueza"),URL_="https://www.rossyuyuni.com/coqueza/",HOY=new Date().toISOString().slice(0,10);
const ctx={window:{}};vm.createContext(ctx);["textos.js","datos.js"].forEach(f=>vm.runInContext(fs.readFileSync(path.join(D,f),"utf8"),ctx));
const {TX,DATOS}=ctx.window,LG=["es","en","pt","fr"];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const wide=new Set(fs.readdirSync(D+"/img").filter(f=>/-800\.webp$/.test(f)).map(f=>f.replace("-800.webp","")));
const DIM={amanecer:[1170,776],atardecer:[1600,1066],mediodia:[1000,668],noche:[1170,791],portada:[1600,1068],posada:[896,1195],pueblo:[930,760],tours:[1200,900]};

function pagina(L,vista){
  const n=LG.indexOf(L),sub=(L==="es"?"":L+"/")+(vista==="agencias"?"agencias/":""),B=sub?"../".repeat(sub.split("/").length-1):"";
  const tx=k=>{if(!TX[k])throw Error("Falta texto "+k);return TX[k][n]};
  const t=(k,tag="span",at="")=>`<${tag}${at?" "+at:""} data-t="${k}">${esc(tx(k))}</${tag}>`;
  const im=(f,k,sz="100vw",at='loading="lazy"')=>{const[w,h]=DIM[f]||(/^(recep|mesa|corr|habitacion-|plaza|calle)/.test(f)?[1100,619]:[1672,941]);
    return `<img src="${B}img/${f}.webp"${wide.has(f)?` srcset="${B}img/${f}-800.webp 800w, ${B}img/${f}.webp ${w}w" sizes="${sz}"`:""} width="${w}" height="${h}" alt="${k?esc(tx(k)):""}"${k?` data-a="${k}"`:""} decoding="async" ${at}>`};
  const AV='<p class="aviso">Solo se ve en esta vista previa. Falta confirmar costos, cupos y operación.</p>';
  const ico={v1:"M10 4v6M16 3v7M22 4v6M6 15h20M8 15l2 13h12l2-13",v2:"M6 8v18M11 8v18M16 8v18M21 8v18M26 8v18M4 12h24M4 22h24",v3:"M4 13a17 17 0 0 1 24 0M8 18a11 11 0 0 1 16 0M12 22.500a5.500 5.500 0 0 1 8 0M16 27h.01",v4:"M12 26h8M13 29h6M11 22c0-3-4-5-4-10a9 9 0 0 1 18 0c0 5-4 7-4 10z",v5:"M4 17h24v3a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7zM8 17V7a3 3 0 0 1 6 0M11 10h6",v6:"M9 4v24M6 4v7a3 3 0 0 0 6 0V4M23 28V4c-4 2-5 7-5 12h5"};
  const EXP=[["x1","mediodia"],["x2","portada"],["x3","tarde"],["x4","noche"],["x5","calle"],["x6","arcos"]];
  const PAR=[["p1","3.650 m",430,654],["p2","",520,540],["p3","30 Bs",690,440],["p4","2 h",520,372],["p5","4.800 m",690,262],["p6","+5.300 m",590,150]];
  const GAL=[["sala","i_sala","g1"],["portada","i_portada","g4"],["habitacion","i_habitacion","g2"],["plaza","i_plaza","g3"],["tarde","i_tarde","g5"],["comedor","i_comedor","g1"],["camino","i_camino","g4"],["habitacion-2","i_habitacion2","g2"],["noche","i_noche","g5"],["pueblo","i_pueblo","g4"],["arcos","i_arcos","g3"],["mediodia","i_mediodia","g5"],["habitacion-3","i_habitacion3","g2"],["calle","i_calle","g3"],["amanecer","i_amanecer","g5"],["monumento","i_monumento","g3"],["atardecer","i_atardecer","g5"],["corredor","i_corredor","g1"]];
  const PAX=["","fr","us","br"],nom=vista==="agencias"?"ag_t":"seo_t",des=vista==="agencias"?"o2":"seo_d";
  const alt=LG.map(l=>`<link rel="alternate" hreflang="${l}" href="${URL_}${l==="es"?"":l+"/"}${vista==="agencias"?"agencias/":""}">`).join("\n")+`\n<link rel="alternate" hreflang="x-default" href="${URL_}${vista==="agencias"?"agencias/":""}">`;
  const FAQ=[1,2,3,4,5,6,7,8,9,10];
  const ld=[{"@context":"https://schema.org","@type":"Hotel",name:"Coqueza Salt Lodge",alternateName:"Coquesa Salt Lodge",slogan:tx("lema"),description:tx("seo_d"),url:URL_+sub,image:[URL_+"img/og.jpg",URL_+"img/sala.webp",URL_+"img/habitacion.webp"],telephone:"+"+DATOS.whatsapp,numberOfRooms:DATOS.habitaciones,priceRange:`${DATOS.precioCama} Bs`,currenciesAccepted:"BOB",address:{"@type":"PostalAddress",streetAddress:"Plaza principal",addressLocality:"Coqueza",addressRegion:"Potosí",addressCountry:"BO"},geo:{"@type":"GeoCoordinates",latitude:-19.901436,longitude:-67.626162},hasMap:DATOS.mapa,amenityFeature:["v1","v2","v3"].map(k=>({"@type":"LocationFeatureSpecification",name:tx(k),value:true}))}];
  if(vista!=="agencias")ld.push({"@context":"https://schema.org","@type":"FAQPage",mainEntity:FAQ.map(i=>({"@type":"Question",name:tx("q"+i),acceptedAnswer:{"@type":"Answer",text:tx("a"+i)}}))});
  const paso=(id,k)=>`<div><span class="lb" id="l-${id}" data-t="${k}">${esc(tx(k))}</span><div class="paso" role="group" aria-labelledby="l-${id}"><button type="button" data-s="${id}" data-d="-1" aria-label="−1">−</button><output id="o-${id}">0</output><button type="button" data-s="${id}" data-d="1" aria-label="+1">+</button></div></div>`;

  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${sub||vista?esc(tx(nom)):esc(tx(nom))}</title>
<meta name="claude:search" content="Sitio web de un hospedaje de sal en Coqueza, junto al Salar de Uyuni y el volcán Tunupa. Permite elegir fechas, camas y comidas, calcular el total y reservar por WhatsApp en español, inglés, portugués y francés. Incluye experiencias, galería, paquetes, preguntas y una página para agencias.">
<meta name="description" content="${esc(tx(des))}">
<link rel="canonical" href="${URL_+sub}">
${alt}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23102d3d'/%3E%3Cpath d='M5 15 13 6l4 4 3-2 7 7z' fill='%23f8f7f2'/%3E%3Cpath d='M5 18h22l-7 6-3-2-4 4z' fill='%23c79a54'/%3E%3C/svg%3E">
<meta property="og:type" content="website"><meta property="og:site_name" content="Coqueza Salt Lodge">
<meta property="og:title" content="${esc(tx(nom))}"><meta property="og:description" content="${esc(tx("lema"))}">
<meta property="og:url" content="${URL_+sub}"><meta property="og:image" content="${URL_}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${{es:"es_BO",en:"en_US",pt:"pt_BR",fr:"fr_FR"}[L]}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#102d3d">
<link rel="preload" as="image" href="${B}img/portada.webp" imagesrcset="${B}img/portada-800.webp 800w, ${B}img/portada.webp 1600w" imagesizes="100vw" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gilda+Display&text=0123456789&display=swap">
<link rel="stylesheet" href="${B}estilo.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>
</head>
<body data-base="${B}" data-vista="${vista}"${vista==="agencias"?' class="ag"':""}>
<header class="nav" id="nav">
  <a class="marca" href="${vista==="agencias"?"../":""}#inicio"><svg viewBox="0 0 34 26" aria-hidden="true"><path d="M1 12 11 1l5 5 4-3 13 9z" fill="#f8f7f2"/><path d="M1 15h32l-13 7-4-2-5 5z" fill="#c79a54"/></svg><span>Coqueza Salt Lodge</span></a>
  <button class="ham" id="ham" aria-expanded="false" aria-controls="menu"><span class="sr" data-t="menu">${tx("menu")}</span><i></i><i></i></button>
  <nav id="menu">${[["n1","alojamiento"],["n2","habitaciones"],["n3","experiencias"],["n4","galeria"],["n5","llegar"]].map(([k,h])=>`<a href="#${h}" data-t="${k}">${esc(tx(k))}</a>`).join("")}<a href="#agencias" data-ag data-t="n6">${esc(tx("n6"))}</a></nav>
  <div class="idi" role="group" aria-label="Idioma / Language">${LG.map(l=>`<a href="${B}${l==="es"?"":l+"/"}${vista==="agencias"?"agencias/":""}" hreflang="${l}" lang="${l}" data-l="${l}"${l===L?' aria-current="true"':""} aria-label="${{es:"ES, español",en:"EN, English",pt:"PT, português",fr:"FR, français"}[l]}">${l.toUpperCase()}</a>`).join("")}</div>
  <a class="btn" href="#reservar" data-t="reservar">${esc(tx("reservar"))}</a>
</header>

<main id="inicio" class="casa">
<section class="hero" id="hero">
  ${im("portada","i_portada","100vw",'id="foto" fetchpriority="high"')}
  <canvas id="agua" aria-hidden="true"></canvas>
  <div class="ht"><h1>${t("h1a")} ${t("h1b")}</h1>${t("h2","p")}<a class="mas" href="#alojamiento" data-t="h3">${esc(tx("h3"))}</a></div>
  <div class="hb">${t("abre","p",'class="abre"')}<form class="barra" id="barra">
    <label>${t("llegada")}<input type="date" id="h-ll"></label><label>${t("salida")}<input type="date" id="h-sa"></label>
    <label>${t("huesp")}<select id="h-hu">${Array.from({length:30},(_,i)=>`<option>${i+1}</option>`).join("")}</select></label>
    <button class="btn" data-t="consultar">${esc(tx("consultar"))}</button>
  </form></div>
</section>

<section class="hist" id="alojamiento">
  <figure class="f1 par">${im("sala","i_sala","(max-width:900px) 100vw, 66vw")}</figure>
  <div class="tx sube">${t("s1","h2")}${t("s2","p")}${t("s3","p")}</div>
  <figure class="f2">${im("recepcion","i_recepcion","(max-width:900px) 70vw, 34vw")}</figure>
  <dl class="cif"><div><dt>10</dt>${t("c1","dd")}</div><div><dt>30</dt>${t("c2","dd")}</div><div><dt>3</dt>${t("c3","dd")}</div><div><dt data-p="precioCama">${DATOS.precioCama} Bs</dt>${t("c4","dd")}</div></dl>
</section>
<section class="cita osc">${t("s4","p",'class="c"')}</section>

<section id="habitaciones">
  <div class="b cab c2 sube">${t("r1","h2")}${t("r2","p")}</div>
  <div class="pieza"><div class="pf">${im("habitacion","i_habitacion")}
    <button class="cama" style="left:11%;top:62%"></button><button class="cama" style="left:62%;top:55%"></button><button class="cama" style="left:88%;top:80%"></button></div>
    <div class="cta" aria-live="polite"><b id="ctitulo"></b> <a href="#reservar" data-t="r4">${esc(tx("r4"))}</a></div></div>
  <div class="b"><div class="c tipos">
    <div class="tt"><div class="cabt">${t("r5","h3")}<div class="mon" role="group" aria-label="Bs / US$"><button data-mo="Bs" aria-pressed="true">Bs</button><button data-mo="US$" aria-pressed="false">US$</button></div></div>${t("r6","p")}
      <ul class="serv">${Object.keys(ico).map(k=>`<li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${ico[k]}"/></svg>${t(k)}</li>`).join("")}</ul></div>
    <div class="op">
      <article><div>${t("t1","h3")}${t("t1p","p")}</div><div class="pr"><b data-p="precioCama"></b>${t("r3")}<button class="btn l" data-ha="cama" data-t="reservar">${esc(tx("reservar"))}</button></div></article>
      <article><div>${t("t2","h3")}${t("t2p","p")}</div><div class="pr"><b data-p="precioHabitacion"></b>${t("r3")}<button class="btn l" data-ha="pieza" data-t="reservar">${esc(tx("reservar"))}</button></div></article>
      <div class="otras">${im("habitacion-2","i_habitacion2","(max-width:900px) 50vw, 30vw")}${im("habitacion-3","i_habitacion3","(max-width:900px) 50vw, 30vw")}</div>
    </div></div></div>
</section>

<section class="mesa">${im("comedor","i_comedor","(max-width:900px) 100vw, 60vw")}
  <div class="tx">${t("f1","h2")}${t("f2","p")}
    ${[["desayuno","m1"],["almuerzo","m2"],["cena","m3"]].map(([d,k])=>`<label class="com"><input type="checkbox" data-c="${d}"><span>${t(k,"strong")}${t(k+"p","small")}</span><b data-p="${d}"></b></label>`).join("")}${t("porper","small",'class="pp"')}</div>
</section>

<section id="experiencias"><div class="b cab c2 sube">${t("e0","h2")}${t("e00","p")}</div>
<div class="esc osc" id="esc">${EXP.map(([k,f],i)=>im(f,"","100vw",`${i?'loading="lazy"':'class="on" loading="lazy"'}`)).join("")}
  <div class="tabs scroll" role="tablist">${EXP.map(([k],i)=>`<button role="tab" id="t-${k}" aria-controls="d-${k}" aria-selected="${!i}" tabindex="${i?-1:0}" data-t="${k}">${esc(tx(k))}</button>`).join("")}</div>
  <div class="mom">${EXP.map(([k],i)=>`<div role="tabpanel" id="d-${k}" aria-labelledby="t-${k}"${i?"":' class="on"'}>${t(k+"p","p",'class="gr"')}${t(k+"i","p")}<a class="btn wa-e" data-e="${k}" target="_blank" rel="noopener" data-t="coord">${esc(tx("coord"))}</a></div>`).join("")}</div></div>
</section>

<section class="tun" id="tunupa">
  <svg id="monte" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#287e83"/><stop offset=".5" stop-color="#e3c69c"/><stop offset=".75" stop-color="#f3e3c8"/></linearGradient><linearGradient id="c2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a85f40"/><stop offset="1" stop-color="#6b3b30"/></linearGradient><linearGradient id="c3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e6ebe6"/></linearGradient></defs>
    <rect width="1200" height="760" fill="url(#c1)"/><circle cx="905" cy="150" r="46" fill="#fbf3e2"/>
    <path d="M0 470Q140 400 260 430T520 410 900 420t300 20v200H0z" fill="#c99d78"/>
    <path d="M-20 610Q160 520 290 410 390 320 450 236q26-34 52-30 20 4 34-22 18-34 46-38 24-2 40 26 16 24 40 22 30 0 52 40 70 118 180 210 130 100 330 166v80H-20z" fill="url(#c2)"/>
    <path d="M622 172q16 24 40 22 30 0 52 40 70 118 180 210 130 100 330 166H760q-30-120-84-190-60-80-54-248z" fill="#432a2a"/>
    <path d="M502 206q20 4 34-22 18-34 46-38 24-2 40 26 16 24 40 22-12 62-36 104-26 44-70 46-46-20-54-138z" fill="#d9a85f"/>
    <path d="M508 246q36 24 70 8t72 6q-10 26-24 48-52-20-110-10-6-24-8-52z" fill="#b9573a"/><path d="M520 306q52-10 102 6-28 34-66 32-24-8-36-38z" fill="#f3e3c8"/>
    <path d="M500 206q22 4 36-22 18-34 46-38 24-2 40 26 16 24 40 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>
    <path d="M250 520q120-44 230-22t250-10 210 34v70H200z" fill="#7d7340"/><path d="M236 548q130-36 250-20t250-8 230 30" fill="none" stroke="#c79a54" stroke-width="10"/><path d="M220 574q140-28 270-14t260-6 250 22" fill="none" stroke="#a85f40" stroke-width="9"/>
    <path d="M0 596q300-28 600-16t600-8v188H0z" fill="url(#c3)"/>
    <g fill="none" stroke="#c0cbc6" stroke-width="2.500"><path d="M0 650l90-22 100 20 110-24 120 24 110-22 130 22 120-24 120 24 110-22 190 24M90 628l-30-26M190 648l-30 58M300 624l-20-26M420 648l-14 66M530 626l-6-28M660 648l10 68M780 624l18-28M900 648l34 62M1010 626l30-28M-20 720l180-14 116 22 130-14 134 18 130-16 140 18 124-22 266 20"/></g>
    <path d="M452 556h34v-20l-17-13-17 13zM500 562h42v-24l-21-14-21 14zM556 558h32v-20l-16-12-16 12z" fill="#f8f7f2"/><path d="M448 537l21-16 21 16zM495 539l26-17 26 17zM552 539l20-14 20 14z" fill="#a85f40"/><path d="M465 556v-10h8v10zM517 562v-12h9v12zM568 558v-10h8v10z" fill="#432a2a"/>
    <g fill="none" stroke="#d2716f" stroke-width="4" stroke-linecap="round"><path d="M690 672v-26M700 672v-26M760 690v-26M770 690v-26M640 694v-24M648 694v-24"/></g><path d="M676 640q12-14 32-4 4 12-14 14-14 0-18-10zM746 658q12-14 32-4 4 12-14 14-14 0-18-10zM628 664q12-12 28-4 4 11-12 13-12 0-16-9z" fill="#e59a94"/><path d="M680 640q-10-14 2-20t-6-14M750 658q-10-14 2-20t-6-14M632 664q-9-12 2-18t-6-12" fill="none" stroke="#e59a94" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M430 654C420 600 470 590 520 540S700 500 690 440 520 430 520 372 640 350 690 262 640 190 590 150" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    ${PAR.map(p=>`<g class="pt" transform="translate(${p[2]} ${p[3]})"><circle r="34" fill="transparent"/><circle class="o" r="23"/><circle class="p" r="10"/></g>`).join("")}
  </svg>
  <div class="lado osc">${t("u1","h2")}${t("u2","p")}<div>${PAR.map(p=>`<div class="pasos"><button aria-expanded="false">${t(p[0])}<i>${p[1]}</i></button><div>${t(p[0]+"p","p")}</div></div>`).join("")}</div></div>
</section>

<section class="paq b pend" id="paquetes"><div class="c"><div class="cab">${t("k0","h2")}${t("k00","p")}</div>${AV}
  <ol>${[1,2,3,4,5].map(i=>`<li>${t("k"+i,"h3")}${t(`k${i}d`,"span",'class="du"')}${t(`k${i}p`,"p")}<button class="btn l" data-k="k${i}" data-t="tarifa">${esc(tx("tarifa"))}</button></li>`).join("")}</ol></div></section>

<section class="gal b" id="galeria"><div class="c">${t("g0","h2")}
  <div class="fil scroll" role="group">${["ga","g1","g2","g3","g4","g5"].map((g,i)=>`<button data-g="${g}" aria-pressed="${!i}" data-t="${g}">${esc(tx(g))}</button>`).join("")}</div>
  <div class="mur" id="mur">${GAL.map(([f,k,g])=>`<button data-g="${g}" data-f="${f}">${im(f,k,"(max-width:700px) 50vw, 33vw")}</button>`).join("")}</div>${t("gnota","p",'class="ch"')}</div></section>

<section class="b res" id="reservar"><div class="c"><div class="cab">${t("b1","h2")}${t("b2","p")}</div>
  <form id="form">
    <div class="cam">
      <label>${t("llegada")}<input type="date" id="f-ll"></label><label>${t("salida")}<input type="date" id="f-sa"></label>
      ${paso("ad","adultos")}${paso("ni","ninos")}
      <label class="t" id="c-ed" hidden>${t("edades")}<input type="text" id="f-ed" placeholder="4, 9"></label>
      <fieldset class="t"><legend data-t="b3">${esc(tx("b3"))}</legend><div class="chk"><label><input type="radio" name="ha" value="cama">${t("t1")}</label><label><input type="radio" name="ha" value="pieza">${t("t2")}</label></div></fieldset>
      <fieldset class="t"><legend data-t="b4">${esc(tx("b4"))}</legend><div class="chk">${[["desayuno","m1"],["almuerzo","m2"],["cena","m3"]].map(([d,k])=>`<label><input type="checkbox" data-c="${d}">${t(k)}</label>`).join("")}</div></fieldset>
      <label class="t">${t("b5")}<select id="f-ex"><option value="" data-t="b6">${esc(tx("b6"))}</option>${[["g4"],["x2"],["x4"],["x6"]].map(([k])=>`<option value="${k}" data-t="${k}">${esc(tx(k))}</option>`).join("")}</select></label>
      <label>${t("b7")}<input type="text" id="f-no" autocomplete="name"></label><label>${t("b8")}<input type="text" id="f-na" autocomplete="country-name"></label>
    </div>
    <div class="tot osc"><div class="cabt">${t("b9","h3")}<div class="mon" role="group" aria-label="Bs / US$"><button type="button" data-mo="Bs" aria-pressed="true">Bs</button><button type="button" data-mo="US$" aria-pressed="false">US$</button></div></div>
      <dl id="lin"></dl><b id="total" aria-live="polite"></b><a class="btn" id="enviar" target="_blank" rel="noopener" data-t="b10">${esc(tx("b10"))}</a>${t("b11","p")}</div>
  </form></div></section>

<section class="conf osc b"><div class="c">${t("z1","h2")}<div class="tres">${[2,3,4].map(i=>`<div>${t("z"+i,"h3")}${t(`z${i}p`,"p")}</div>`).join("")}</div></div></section>

<section class="lleg" id="llegar"><figure class="par">${im("camino","i_camino","(max-width:900px) 100vw, 50vw")}</figure>
  <div>${t("l1","h2")}<dl>${[2,3,4].map(i=>`<div>${t("l"+i,"dt")}${t(`l${i}p`,"dd")}</div>`).join("")}</dl>
    <div class="acc"><a class="btn" href="${DATOS.mapa}" target="_blank" rel="noopener" data-t="l6">${esc(tx("l6"))}</a><a class="btn l" id="wa-t" target="_blank" rel="noopener" data-t="l7">${esc(tx("l7"))}</a></div><p class="ch">${t("l5")} · ${DATOS.coordenadas.replace(",",", ")}</p></div></section>
<div id="mapa"></div>

<section class="b casas"><div class="c">${t("w1","h2")}<div class="tres">
  <a href="#habitaciones">${im("habitacion","i_habitacion","(max-width:800px) 100vw, 33vw")}<h3>Coqueza Salt Lodge</h3>${t("w2","p")}</a>
  <a href="https://rossyuyuni.com" target="_blank" rel="noopener">${im("posada","i_posada","(max-width:800px) 100vw, 33vw")}<h3>Posada Rossy</h3>${t("w3","p")}</a>
  <a href="https://rossyuyuni.com/tours" target="_blank" rel="noopener">${im("tours","i_tours","(max-width:800px) 100vw, 33vw")}<h3>Rossy Uyuni Tours</h3>${t("w4","p")}</a></div>${t("w5","p",'class="ch"')}</div></section>

<section class="b faq"><div class="c">${t("q0","h2")}<div>${FAQ.map(i=>`<details${i===1?" open":""}>${t("q"+i,"summary")}${t("a"+i,"p")}</details>`).join("")}${[11,12,13,14].map(i=>`<details class="pend">${t("q"+i,"summary")}${t("apend","p")}<p class="aviso">Pendiente: Jaime debe confirmar esta respuesta.</p></details>`).join("")}</div></div></section>

<section class="fin osc">${im("tarde","i_tarde")}<div class="b"><div class="c">${t("y1","h2")}${t("y2","p")}<a class="btn" href="#reservar" data-t="y3">${esc(tx("y3"))}</a></div></div></section>
</main>

<main class="agen" id="agencias">
  <section class="agh osc">${im("camino","i_camino")}<div class="b"><div class="c">${t("o1",vista==="agencias"?"h1":"h2")}${t("o2","p")}</div></div></section>
  <section class="b"><div class="c agc"><div><dl class="fi">${[3,4,5,6].map(i=>`<div>${t("o"+i,"dt")}${t(`o${i}p`,"dd")}</div>`).join("")}</dl><div class="otras">${im("sala","i_sala","40vw")}${im("habitacion","i_habitacion","40vw")}</div></div>
    <form id="fag">${t("o7","h2")}
      <label>${t("o8")}<input type="text" id="g-ag" autocomplete="organization"></label><label>${t("o9")}<input type="text" id="g-no" autocomplete="name"></label>
      <label>${t("o10")}<input type="text" id="g-pa" autocomplete="country-name"></label><label>${t("o11")}<input type="email" id="g-co" autocomplete="email"></label>
      <label class="t">${t("o12")}<select id="g-qu">${[13,14,15].map(i=>`<option value="o${i}" data-t="o${i}">${esc(tx("o"+i))}</option>`).join("")}</select></label>
      <label class="t">${t("o16")}<textarea id="g-me" rows="4"></textarea></label>
      <a class="btn t" id="g-en" target="_blank" rel="noopener" data-t="o17">${esc(tx("o17"))}</a>${t("o18","p",'class="ch t"')}</form></div>
    <p class="c vol"><a href="${vista==="agencias"?"../":"#inicio"}" data-t="o19">${esc(tx("o19"))}</a></p></section>
</main>

<footer class="osc"><div class="b"><div class="c"><div><strong>Coqueza Salt Lodge</strong>${t("lema","p")}</div><p>Coqueza, Potosí, Bolivia<br><span id="tel"></span></p><p><a href="#agencias" data-ag data-t="n6">${esc(tx("n6"))}</a><br><a href="#llegar" data-t="n5">${esc(tx("n5"))}</a></p><p><a href="https://rossyuyuni.com" target="_blank" rel="noopener">Posada Rossy</a><br><a href="https://rossyuyuni.com/tours" target="_blank" rel="noopener">Rossy Uyuni Tours</a></p></div></div></footer>

<a class="wa wa-l" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 27l1.700-5.400A11.500 11.500 0 1 1 11 25.600z"/><path d="M12 11.500c-1 3.500 5 9.500 8.500 8.500l1-2.200-3-1.600-1.300 1.200c-1.300-.6-2.200-1.500-2.800-2.800l1.200-1.300-1.600-3z" fill="currentColor" stroke-width="1"/></svg></a>
<div class="abajo osc"><div><b data-p="precioCama"></b> ${t("r3","small")}</div><a class="wa-l" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="#reservar" data-t="reservar">${esc(tx("reservar"))}</a></div>

<dialog id="luz"><button class="x" id="lx" aria-label="${esc(tx("cerrar"))}">×</button><div class="lt" id="lt"></div><p id="lp"></p><div class="ln"><button id="la" aria-label="${esc(tx("ante"))}">←</button><button id="ls" aria-label="${esc(tx("sigu"))}">→</button></div></dialog>
<script src="${B}datos.js"></script><script src="${B}textos.js"></script><script src="${B}app.js"></script>
</body>
</html>
`}

for(const l of LG)for(const v of ["","agencias"]){const d=path.join(D,l==="es"?"":l,v);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,"index.html"),pagina(l,v))}
/* Mapa del sitio: agrega o reemplaza las direcciones de Coqueza */
const sm=path.join(__dirname,"..","sitemap.xml");
if(fs.existsSync(sm)){let x=fs.readFileSync(sm,"utf8").replace(/\s*<!-- coqueza -->[\s\S]*<!-- \/coqueza -->/,"");
  const u=["","agencias/"].flatMap(v=>LG.map(l=>`  <url>\n    <loc>${URL_}${l==="es"?"":l+"/"}${v}</loc>\n    <lastmod>${HOY}</lastmod>\n  </url>`)).join("\n");
  fs.writeFileSync(sm,x.replace(/\s*<\/urlset>/,`\n  <!-- coqueza -->\n${u}\n  <!-- /coqueza -->\n</urlset>`))}
console.log("Listo: 8 páginas en 4 idiomas y mapa del sitio.");
