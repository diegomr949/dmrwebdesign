/**
 * Apps Script backend para la invitación de León.
 * Ejecutar setupSpreadsheet() manualmente una sola vez para crear las pestañas.
 * Configurar Script Properties: SPREADSHEET_ID y API_SHARED_SECRET.
 */
const SHEET_NAMES = {
  RSVP: "CONFIRMACIONES",
  DASH: "DASHBOARD",
  TASKS: "COMPRAS Y PREPARATIVOS",
  CONFIG: "CONFIGURACIÓN"
};

function setupSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  let ss;
  const existingId = props.getProperty("SPREADSHEET_ID");
  if (existingId) {
    try { ss = SpreadsheetApp.openById(existingId); } catch (e) {}
  }
  if (!ss) {
    ss = SpreadsheetApp.create("Cumpleaños de León - Organización");
    props.setProperty("SPREADSHEET_ID", ss.getId());
  }

  const rsvp = getOrCreateSheet_(ss, SHEET_NAMES.RSVP);
  const rsvpHeaders = ["ID","Fecha y hora","Nombre y apellido","Teléfono","Adultos","Niños","Total de personas","Medio de confirmación","Alergias o consideraciones alimentarias","Comentarios","Estado"];
  ensureHeaders_(rsvp, rsvpHeaders);
  rsvp.setFrozenRows(1);
  rsvp.getRange("A:A").setNumberFormat("@");
  rsvp.getRange("B:B").setNumberFormat("dd/mm/yyyy hh:mm");
  rsvp.getRange("K2:K1000").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(["Confirmado","Pendiente","Cancelado"], true).build());

  const dash = getOrCreateSheet_(ss, SHEET_NAMES.DASH);
  dash.clear();
  dash.getRange("A1:B1").merge().setValue("DASHBOARD · PRIMER CUMPLEAÑOS DE LEÓN");
  dash.getRange("A1").setFontSize(16).setFontWeight("bold");
  dash.getRange("A3:B9").setValues([
    ["Indicador","Valor"],
    ["Familias confirmadas","=COUNTIFS(CONFIRMACIONES!K2:K,\"Confirmado\")"],
    ["Adultos","=SUMIFS(CONFIRMACIONES!E2:E,CONFIRMACIONES!K2:K,\"Confirmado\")"],
    ["Niños","=SUMIFS(CONFIRMACIONES!F2:F,CONFIRMACIONES!K2:K,\"Confirmado\")"],
    ["Total de invitados","=B5+B6"],
    ["Confirmaciones por formulario","=COUNTIFS(CONFIRMACIONES!H2:H,\"Formulario\",CONFIRMACIONES!K2:K,\"Confirmado\")"],
    ["Confirmaciones por WhatsApp","=COUNTIFS(CONFIRMACIONES!H2:H,\"WhatsApp\",CONFIRMACIONES!K2:K,\"Confirmado\")"]
  ]);
  dash.getRange("A11:B12").setValues([
    ["Pendientes","=COUNTIF(CONFIRMACIONES!K2:K,\"Pendiente\")"],
    ["Cancelados","=COUNTIF(CONFIRMACIONES!K2:K,\"Cancelado\")"]
  ]);
  dash.getRange("A3:A12").setFontWeight("bold");
  dash.autoResizeColumns(1,2);

  const tasks = getOrCreateSheet_(ss, SHEET_NAMES.TASKS);
  ensureHeaders_(tasks, ["Categoría","Elemento o tarea","Cantidad","Responsable","Prioridad","Costo estimado","Costo real","Comprado / realizado","Fecha","Observaciones"]);
  if (tasks.getLastRow() < 2) {
    const initial = [
      ["Comida","Torta","","","Alta","","",false,"",""],
      ["Comida","Velitas","","","Media","","",false,"",""],
      ["Comida","Comida principal","","","Alta","","",false,"",""],
      ["Comida","Snacks","","","Media","","",false,"",""],
      ["Bebidas","Bebidas sin alcohol","","","Alta","","",false,"",""],
      ["Bebidas","Agua potable","","","Alta","","",false,"",""],
      ["Bebidas","Hielo","","","Media","","",false,"",""],
      ["Pileta","Toallones adicionales","","","Media","","",false,"",""],
      ["Pileta","Protector solar","","","Alta","","",false,"",""],
      ["Pileta","Elementos de primeros auxilios","","","Alta","","",false,"",""],
      ["Pileta","Bolsas para ropa mojada","","","Baja","","",false,"",""],
      ["Pileta","Bolsas para residuos","","","Media","","",false,"",""],
      ["Pileta","Elementos de sombra, si fueran necesarios","","","Media","","",false,"",""],
      ["Decoración","Decoración temática","","","Media","","",false,"",""],
      ["Decoración","Globos","","","Baja","","",false,"",""],
      ["Decoración","Manteles","","","Media","","",false,"",""],
      ["Vajilla y descartables","Vajilla y descartables","","","Alta","","",false,"",""],
      ["Cotillón","Cotillón","","","Baja","","",false,"",""],
      ["Cotillón","Souvenirs","","","Baja","","",false,"",""],
      ["Juegos y entretenimiento","Juegos infantiles","","","Media","","",false,"",""],
      ["Limpieza","Organizar limpieza","","","Media","","",false,"",""],
      ["Protección solar y seguridad","Revisar condiciones de seguridad de la pileta","","","Alta","","",false,"",""],
      ["Organización","Revisar confirmaciones","","","Alta","","",false,"",""],
      ["Organización","Organizar comida según cantidad de invitados","","","Alta","","",false,"",""],
      ["Organización","Verificar disponibilidad de baños","","","Media","","",false,"",""]
    ];
    tasks.getRange(2,1,initial.length,10).setValues(initial);
  }
  tasks.getRange("H2:H1000").insertCheckboxes();
  tasks.setFrozenRows(1);
  tasks.getRange("L1:M5").setValues([
    ["RESUMEN","VALOR"],
    ["Total estimado","=SUM(F2:F)"],
    ["Total gastado","=SUM(G2:G)"],
    ["Pendientes",'=COUNTIF(H2:H,FALSE)'],
    ["Completados",'=COUNTIF(H2:H,TRUE)']
  ]);
  tasks.getRange("L6:M6").setValues([["Porcentaje de avance","=IFERROR(M5/(M4+M5),0)"]]);
  tasks.getRange("M6").setNumberFormat("0%");

  const config = getOrCreateSheet_(ss, SHEET_NAMES.CONFIG);
  config.clear();
  config.getRange("A1:B12").setValues([
    ["Configuración","Valor"],
    ["Cumpleañero","León"],
    ["Edad","1 año"],
    ["Fecha","16/01/2027"],
    ["Horario","13:00 a 19:00"],
    ["Lugar","Quincho Vallejos"],
    ["Google Maps","https://maps.app.goo.gl/p6sQCM96CLpmPBfh7"],
    ["Fecha límite RSVP","10/01/2027"],
    ["WhatsApp 1","+5492622606767"],
    ["WhatsApp 2","+5492615892555"],
    ["Mensaje lluvia","La fiesta no se suspende por lluvia"],
    ["Dirección escrita","No mostrar"]
  ]);
  config.autoResizeColumns(1,2);
  [rsvp,dash,tasks,config].forEach(sh => sh.getDataRange().setVerticalAlignment("middle"));
  Logger.log("Planilla creada/configurada: " + ss.getUrl());
  return ss.getUrl();
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expected = PropertiesService.getScriptProperties().getProperty("API_SHARED_SECRET");
    if (!expected || !body.secret || !constantTimeEquals_(String(body.secret), String(expected))) {
      return json_({success:false, message:"No autorizado."});
    }
    const name = safeText_(body.name, 120);
    const adults = Number(body.adults);
    const children = Number(body.children);
    if (!name || !Number.isInteger(adults) || adults < 0 || !Number.isInteger(children) || children < 0 || adults + children < 1) {
      return json_({success:false, message:"Datos de confirmación inválidos."});
    }
    if (body.website) return json_({success:true, message:"Recibido."});

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ssId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
      if (!ssId) throw new Error("La planilla no está configurada.");
      const sheet = SpreadsheetApp.openById(ssId).getSheetByName(SHEET_NAMES.RSVP);
      if (!sheet) throw new Error("No se encontró la pestaña de confirmaciones.");
      const id = "LEON-" + Utilities.getUuid().slice(0,8).toUpperCase();
      const row = [
        id, new Date(), name, safeText_(body.phone,40), adults, children, adults + children,
        "Formulario", safeText_(body.dietary,1000), safeText_(body.comments,1500), "Confirmado"
      ];
      sheet.appendRow(row);
      const last = sheet.getLastRow();
      sheet.getRange(last,3).setNumberFormat("@");
      sheet.getRange(last,4).setNumberFormat("@");
      sheet.getRange(last,9,1,2).setNumberFormat("@");
      return json_({success:true, id:id});
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({success:false, message:err.message || "Error interno."});
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function getOrCreateSheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}
function ensureHeaders_(sheet, headers) {
  if (sheet.getLastRow() === 0 || sheet.getRange(1,1,1,headers.length).getValues()[0].join("") === "") {
    sheet.getRange(1,1,1,headers.length).setValues([headers]).setFontWeight("bold").setBackground("#e8d8b6");
  }
}
function safeText_(value, max) {
  let s = String(value == null ? "" : value).replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0,max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function constantTimeEquals_(a,b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i=0;i<a.length;i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
