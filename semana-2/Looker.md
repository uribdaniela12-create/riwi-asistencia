# Semana 2 · Asistencia y permanencia

## Tablero disponible

Extrae la carpeta completa y abre **index.html** junto a **datos.js**. No requiere instalación. Usa las mismas 360 filas que la base inicial. Combina Asistencias con Coders por CoderID en el navegador. Los cambios posteriores en Sheets requieren actualizar la copia local. El tablero HTML y el informe nativo de Looker Studio son archivos distintos.

## Presentación para coordinación

Del 23 de noviembre al 18 de diciembre se simularon 12 sesiones. De 360 registros, 314 corresponden a asistentes. Turing tuvo la menor asistencia (82,5 %), frente a Lovelace (89,17 %) y Hopper (90 %). Los viernes Turing alcanzó 77,5 %, equivalente a 31 de 40 registros.

En la semana del 14 al 18 de diciembre hubo 19 tardanzas de 16 personas. Turing aportó ocho personas y ocho tardanzas, Lovelace cinco personas y ocho tardanzas, y Hopper tres personas y tres tardanzas. Se distingue entre personas únicas y eventos repetidos.

**Recomendación.** Revisar con el líder de Turing las barreras de los viernes y probar un recordatorio antes de las próximas cuatro sesiones de viernes. Comparar la asistencia con el 77,5 % inicial. En seguimiento aparecen C010 y C019 con cuatro ausencias y C028 con tres. Verificar excusas y ofrecer acompañamiento individual. Los resultados no demuestran una causa ni justifican sanciones.

## Configuración de la versión de Looker Studio

1. Con la cuenta propietaria, crea un informe con el conector de Google Sheets y elige la pestaña Asistencias. Usa la primera fila como encabezado. Comprueba Fecha como fecha, MinutosTarde como número y los ID como texto.
2. Añade la pestaña Coders como segunda fuente. Combina mediante unión externa izquierda por CoderID. Conserva RegistroID en el lado de las asistencias y una sola fila por coder en Coders. Comprueba que el recuento siga en 360.
3. Crea estos campos. Usa formato de porcentaje para las dos tasas. Los campos EsAsistencia y Puntual ya están en Sheets.

Campo | Fórmula
---|---
Asistio | `CASE WHEN Estado IN ("Presente","Tarde") THEN 1 ELSE 0 END`
Puntual | `CASE WHEN Estado = "Presente" THEN 1 ELSE 0 END`
Ausente | `CASE WHEN Estado = "Ausente" THEN 1 ELSE 0 END`
Asistencia | `SUM(Asistio)/COUNT(RegistroID)`
Puntualidad | `SUM(Puntual)/COUNT(RegistroID)`
Retraso medio | `AVG(MinutosTarde)`
Ausencias | `SUM(Ausente)`

4. En Resumen coloca las cuatro tarjetas en la primera fila. Activa comparación con periodo anterior. Usa la última semana para contrastar con la anterior. Sin registros previos se indica falta de comparación.
5. Debajo coloca una serie por semana ISO y dos gráficos de barras por Clan y DiaSemana. Ordena las barras por asistencia ascendente. Activa filtro cruzado y controles de fecha, clan, jornada y ruta.
6. Añade una tabla con CoderID, nombre ficticio, clan, jornada, ruta, SUM(Ausente) y SUM(MinutosTarde). Usa mapa de calor con valores visibles. Duplica la tabla en **Coders en seguimiento** y filtra la métrica agregada de ausencias desde 3.
7. Verifica los cuatro valores iniciales contra la hoja KPIs. Guarda el informe y concede acceso de lectura al TL cuando conozcas su cuenta y tengas autorización.

La conexión nativa necesita la sesión de Google del propietario. El enlace de creación suministrado por separado precarga la fuente, no crea los gráficos por sí solo.
