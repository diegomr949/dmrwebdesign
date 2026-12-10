/* Configuración central: modificá aquí los datos del evento y los nombres de los recursos. */
window.EVENT_CONFIG = {
  childName: "León",
  age: 1,
  weekday: "SÁBADO", day: "16", month: "ENERO", year: "2027",
  timeLong: "DE 13:00 A 19:00 HS",
  dateText: "sábado 16 de enero de 2027",
  dateLong: "SÁBADO 16 DE ENERO DE 2027",
  timeText: "13:00 a 19:00 hs",
  venue: "Quincho Vallejos",
  musicFile: "musica.mp3", // opcional: assets/audio/musica.mp3. Si no existe, suena una melodía original generada en el navegador.
  musicVolume: 0.5,
  venueArea: "El Challao, Las Heras, Mendoza",
  mapsUrl: "https://maps.app.goo.gl/p6sQCM96CLpmPBfh7",
  rsvpDeadline: "10 de enero de 2027",
  whatsapp: ["5492622606767", "5492615892555"],
  whatsappMessage: "¡Hola! Confirmo nuestra asistencia al primer cumpleaños de León.\n\nSomos:\n- Adultos: ___\n- Niños: ___\n\nAlergias o consideraciones alimentarias:\n[COMPLETAR SI CORRESPONDE]\n\n¡Muchas gracias por la invitación!",
  rainMessage: "¡Hakuna Matata! La fiesta no se suspende por lluvia.",
  apiEndpoint: "https://leon-cumple-api.netlify.app/.netlify/functions/confirmar",
  images: {
    // Los nombres corresponden exactamente a los archivos incluidos en assets/images/.
    presentation: "presentacion-simba.jpg",
    sunsetSquare: "amanecer.jpg",
    sunsetWide: "amanecer-sabana.jpg",
    mufasaRafiki: "mufasa y rafiki.jpg",
    simbaTimon: "simba y timon.jpg",
    simbaTimonPumbaRound: "simba con timon y pumba.jpg",
    finalTrio: "simba-timon-pumba final.jpg",
    timonPumba: "timon-pumba.jpg",
    familyArt: "timon-pumba-simba.jpg",
    leonPhoto: "leon-foto.webp" // Agregar la foto real cuando esté disponible.
  }
};