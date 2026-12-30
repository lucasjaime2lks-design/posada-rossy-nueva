# Coqueza Salt Lodge: cómo publicar y administrar la página

## Qué hay aquí
- `coqueza/` es la página completa: español, inglés (`en/`), portugués (`pt/`), francés (`fr/`) y agencias (`agencias/`).
- `coqueza/datos.js`: precios, WhatsApp, tipo de cambio y qué se muestra.
- `coqueza/textos.js`: todos los textos en los cuatro idiomas.
- `coqueza/img/`: fotos.
- `tools/build_coqueza.js`: vuelve a generar las páginas cuando cambias textos.
- `sitemap.xml`: ya incluye las direcciones de Coqueza para Google.

## Publicar en rossyuyuni.com/coqueza
1. Entra a github.com y abre el proyecto `posada-rossy-nueva`.
2. La página está en la rama `coquesa-salt-lodge`. Al unirla con `main`, Vercel la publica sola.
3. Abre https://rossyuyuni.com/coqueza/ y prueba un mensaje de WhatsApp.

## Cambiar un precio o el WhatsApp
Abre `coqueza/datos.js`, cambia el número y guarda. No hace falta nada más.
Si todavía no tienes un precio, escribe `null`: saldrá "Consultar tarifa".

## Cambiar un texto
1. Cambia la frase en `coqueza/textos.js`. El orden es español, inglés, portugués, francés.
2. Ejecuta `node tools/build_coqueza.js`.

## Cambiar una foto
Reemplaza el archivo en `coqueza/img/` con el mismo nombre. Si existe la versión que termina en `-800`, cámbiala también (800 px de ancho, para celulares).

## Mostrar los paquetes
Cuando confirmes costos, cupos y operación, pon `publicarPaquetes: true` en `datos.js`.

## Google
- Search Console: agrega rossyuyuni.com y envía `https://www.rossyuyuni.com/sitemap.xml`.
- Analytics: pega tu código `G-...` en `analytics`, dentro de `datos.js`. Antes de activarlo, agrega un aviso de cookies.

## Lo que esta versión todavía no hace
- No sabe qué camas están libres: la disponibilidad se confirma por WhatsApp.
- No tiene panel con contraseña para subir fotos, administrar reservas o ver estadísticas. Eso necesita una base de datos.
