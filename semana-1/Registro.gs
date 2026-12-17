// Ejecutar una sola vez desde Extensiones > Apps Script de la hoja de cálculo.
function crearRegistro() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const propiedades = PropertiesService.getDocumentProperties();
  if (propiedades.getProperty("formulario")) throw Error("Ya existe un formulario para este proyecto.");
  function lista(hoja, n) {
    return libro.getSheetByName(hoja).getRange(2,1,n,1).getDisplayValues().flat();
  }
  const coders = lista("Coders",30);
  const sesiones = lista("Sesiones",12);
  const estados = lista("Catalogos",4);
  const pruebas = libro.getSheetByName("Pruebas").getRange("A2:E6").getDisplayValues();
  const form = FormApp.create("Registro de asistencia");
  propiedades.setProperty("formulario",form.getId());
  form.setCollectEmail(false);
  form.setDescription("Ejercicio de simulación. Usa códigos ficticios y evita datos personales.");
  function selector(nombre, opciones) {
    return form.addListItem().setTitle(nombre).setChoiceValues(opciones).setRequired(true);
  }
  const coder = selector("CoderID",coders);
  const sesion = selector("Sesión",sesiones);
  const estado = selector("Estado",estados);
  const hora = form.addTimeItem().setTitle("Hora de llegada");
  const motivo = form.addTextItem().setTitle("Justificación");
  form.setDestination(FormApp.DestinationType.SPREADSHEET,libro.getId());
  console.log(form.getEditUrl());
  for (const [id,s,e,h,j] of pruebas) {
    const fila = form.createResponse().withItemResponse(coder.createResponse(id))
      .withItemResponse(sesion.createResponse(s)).withItemResponse(estado.createResponse(e));
    if(h){
      const [hh,mm] = h.split(":").map(Number);
      fila.withItemResponse(hora.createResponse(hh,mm));
    }
    if(j) fila.withItemResponse(motivo.createResponse(j));
    fila.submit();
  }
  console.log("Respuestas registradas: "+form.getResponses().length);
}
