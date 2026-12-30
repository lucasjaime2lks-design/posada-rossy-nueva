/* ================================================================
   DATOS DE COQUEZA SALT LODGE
   Cambia aquí precios, WhatsApp y servicios. No toques las comas ni las comillas.
   Escribe null donde todavía no haya precio: la página mostrará "Consultar tarifa".
   ================================================================ */
window.DATOS = {
  whatsapp: "59174256578",        // con código de país, sin + ni espacios (hoy: el de Posada Rossy)
  dolar: 10,                      // cuántos Bs vale 1 US$
  apertura: "2027-01-01",         // primer día en que se puede llegar
  habitaciones: 10,
  camasPorHabitacion: 3,

  precioCama: 80,                 // Bs por cama y por noche
  precioHabitacion: 240,          // Bs por la habitación completa y por noche
  desayuno: 80,                   // Bs por persona
  almuerzo: 80,
  cena: 80,

  mapa: "https://maps.app.goo.gl/BN9eZq9zYUNmyUjU9",
  coordenadas: "-19.901436,-67.626162",

  // Ponlo en true cuando tengas confirmados costos, cupos y operación:
  publicarPaquetes: false,
  // Preguntas sin confirmar (estacionamiento, pagos, cancelación): true para mostrarlas
  publicarPendientes: false,

  // Google Analytics: pega aquí tu código G-XXXXXXX. Vacío = sin estadísticas.
  analytics: ""
};
