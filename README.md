# RIWI Asistencia · Trayecto 2

## Informe y captura verificados

[Abrir el informe de Data Studio](https://datastudio.google.com/reporting/26c5c9ad-9d98-410e-b575-dc5c5ea9b999/page/tEnnC) con una cuenta autorizada. El informe usa credenciales de lector y requiere acceso a los datos de origen.

- **Semana 1.** Google Forms registró cinco respuestas de prueba en la pestaña «Respuestas de formulario 1». La base de indicadores conserva sus 360 registros.
- **Semana 2.** En «Resumen» se pueden filtrar los resultados por periodo, clan, jornada y ruta. Del 14 al 20 de diciembre de 2026 se verificaron 88,89 % de asistencia, 67,78 % de puntualidad, 14,79 minutos de retraso medio y 8 ausencias. Restablece los filtros para consultar el periodo completo.
- **Seguimiento.** La segunda página muestra tres coders con al menos tres ausencias en el periodo completo. C010 y C019 acumulan cuatro cada uno y C028 acumula tres.

Proyecto de análisis de datos con 30 coders ficticios de tres clanes y 12 sesiones conjuntas al mediodía. El periodo va del 23 de noviembre al 18 de diciembre de 2026. Los datos son simulados, incluso para fechas futuras. No representan el desempeño de personas reales.

## Semana 1 · Base de datos

En [semana-1](semana-1) están las tablas CSV en UTF-8 con encabezados. Importa cada archivo en una pestaña del mismo nombre. Las fechas están en formato AAAA-MM-DD y las horas en formato de 24 horas. Los identificadores se conservan como texto.

- **Coders** enlaza CoderID con nombre ficticio, clan, cohorte, jornada, ruta y estado. La jornada identifica el grupo habitual.
- **Clanes** identifica al líder ficticio y la jornada. **Sesiones** define fecha y hora de las actividades compartidas.
- **Asistencias** registra una única fila por pareja de sesión y coder. Fecha y sesión coinciden. Clan, jornada y ruta permiten analizar los resultados sin duplicar registros.
- **Catalogos** contiene los valores admitidos. **Pruebas** contiene cinco ejemplos separados de la base para no contar dos veces una sesión.

Los estados y los retrasos se simularon con una semilla fija (47) y se guardaron como valores. Las ausencias son más probables en cuatro perfiles y la tardanza es más probable en Turing los lunes. Estas diferencias son parte del ejercicio.

## Resultados

Indicador | Valor | Cálculo
---|---:|---
Asistencia | 87,22 % | 314 presentes o tardíos / 360
Puntualidad | 69,17 % | 249 presentes / 360
Retraso medio | 16,92 min | 1100 minutos / 65 tardanzas
Ausencias | 33 | Solo estado Ausente
Excusas | 13 | Incluidas en el denominador

La hoja de cálculo privada conserva las fórmulas, validaciones y tabla dinámica. Los CSV son copias de los valores para trabajar sin acceso a esa cuenta.


Consulta la [guía de captura](semana-1/Guia.md) para conectar Google Forms. La copia Excel incluye fórmulas y validaciones.

## Semana 2 · Tablero

Descarga el repositorio, extrae el ZIP y abre **semana-2/index.html**. Conserva datos.js en la misma carpeta. La página Resumen permite filtrar y comparar periodos. Coders en seguimiento muestra los casos con tres ausencias o más.

La [guía del informe](semana-2/Looker.md) detalla el análisis y la configuración de Looker Studio. Para renovar la copia local, agrega Actualizar.gs al proyecto de Apps Script vinculado a Sheets, ejecuta exportarTablero y descarga el archivo indicado en el registro. Sustituye el archivo datos.js y recarga el tablero. Usa únicamente datos ficticios.
