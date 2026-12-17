# Captura y control de calidad

La base usa configuración regional Colombia. La hoja Asistencias tiene un registro por sesión y coder. Las listas de sesión, coder y estado se validan contra sus catálogos. HoraLlegada admite horas válidas o una celda vacía. Catalogos tiene protección de edición en Sheets.

## Vincular Google Forms

1. En la hoja de Google Sheets del proyecto, abre **Extensiones → Apps Script**. Usa un proyecto vinculado a esa hoja.
2. Copia el contenido de [Registro.gs](Registro.gs), guarda y ejecuta **crearRegistro** con tu cuenta. Revisa los permisos de creación de formularios y acceso al libro.
3. Abre el enlace de edición del registro de ejecución. Confirma los cinco campos y cinco respuestas en la nueva pestaña vinculada. Si se interrumpe la ejecución, revisa el formulario creado antes de volver a intentarlo.
4. Las cinco filas de Pruebas reproducen ejemplos de S01. Se mantienen separadas de Asistencias para que el total siga en 360. Para incorporar capturas nuevas, comprueba que la combinación CoderID y SesionID no exista. Actualiza primero los catálogos y el rango de la tabla dinámica si agregas sesiones.

El script está preparado para ejecutarse con autorización del propietario. Las cinco filas de Pruebas son datos de entrada, no comprobantes de envío.

## Indicadores y trazabilidad

- El estado Presente suma una asistencia puntual. Tarde suma una asistencia y aporta minutos al promedio. Excusa y Ausente permanecen en el denominador.
- En Sheets, BUSCARX incorpora los atributos de Coders. TEXTO obtiene el día. QUERY agrupa las ausencias por coder. La hoja Dinamica promedia EsAsistencia por clan y día.
- La copia Excel usa fórmulas equivalentes y una matriz de promedios. Las ausencias desde tres aparecen resaltadas.
- Para repetir la simulación manualmente se puede usar ALEATORIO.ENTRE(1;100) para sortear el estado y ALEATORIO.ENTRE(1;30) para la demora. Pega los resultados como valores antes de comparar periodos.
