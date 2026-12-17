// Opcional: en el Apps Script vinculado a Sheets, ejecuta exportarTablero.
// Crea una copia privada de datos.js en Drive para sustituir la del tablero local.
function exportarTablero() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  function leer(hoja, ancho) {
    const datos = libro.getSheetByName(hoja);
    return datos.getRange(2, 1, datos.getLastRow()-1, ancho).getValues()
      .filter(fila => fila[0] !== "");
  }
  const personas = leer("Coders",7);
  const filas = leer("Asistencias",14);
  if (personas.concat(filas).some(r=>r.some(v=>typeof v==="string" && /[<>&]/.test(v)))) throw Error("Revisa caracteres especiales antes de exportar.");
  const ids = new Set(personas.map(p=>p[0]));
  if(ids.size !== personas.length) throw Error("Hay códigos duplicados.");
  for (const r of filas) {
    if (!ids.has(r[3])) throw Error("Revisa el código de la fila "+r[0]);
    r[1] = Utilities.formatDate(r[1],libro.getSpreadsheetTimeZone(),"yyyy-MM-dd");
    r[5] = "";
    r[7] = "";
  }
  filas.sort((a,b)=>a[1].localeCompare(b[1]));
  const contenido = "const personas="+JSON.stringify(personas)+";\nconst filas="+JSON.stringify(filas)+";";
  console.log(DriveApp.createFile("datos.js",contenido,MimeType.PLAIN_TEXT).getUrl());
}

