# Cambios

## 1.2.0 (29-12-2026)

### Nuevo
- Reto diario: los mismos 5 lugares para todos, un intento al día, racha y resultado para compartir.
- Pistas a cambio de puntos: habitantes y altitud, comunidad y provincia. Se activan y limitan en Ajustes.
- Zona de juego: toda España, una comunidad o una provincia. La puntuación se adapta al tamaño.
- Botón "Siguiente ronda" en vez de una espera fija, y tecla Intro para confirmar y avanzar.
- Resumen final rediseñado, con opción de ver todas las rondas en el mapa.
- Catalán e inglés completos en la interfaz. Las preguntas del Trivial siguen en castellano.

### Datos
- Recuperados los hospitales de León y Mieres, y 8 más del catálogo oficial. Son 848.
- Aeropuertos: recolocado Villanueva de Gállego (estaba a 599 km) y retirada la Helisuperficie Castor, en el mar. Son 379.
- 15 municipios con el nombre cambiado en 2026 según el INE.

### Pendiente
- 6 hospitales del catálogo sin dirección localizable: Mas Amigó, Acompanya'm Lleida, Clínica San Felipe, Hospital del Guadalentín, Llarga Estada Gipss y EV Medical-Rusadir.
- 6 aeródromos sin segunda fuente: La Resinera, Luis Mingorance, Bailo, Burgohondo, Navalcaballo y Peñalba.

## 1.1.0 (29-12-2026)

### Datos
- Municipios: de 8.112 a los 8.132 oficiales. Entran 30 que faltaban y salen 10 repetidos o fusionados.
- Coordenadas de los municipios tomadas del IGN. Había 133 a más de 3 km de su sitio, 26 de ellos a más de 20 km.
- Aeropuertos: 35 recolocados, 15 añadidos y 6 retirados (2 fuera de España y 4 repetidos). Quedan 380.
- Hospitales: retirados temporalmente el de León y el de Mieres, que estaban mal situados. Quedan 838.
- Países: capitales completas y en español, vecinos y continentes corregidos.
- Trivial: corregidas las preguntas con respuesta errónea, anticuada o ambigua.

### Mapas
- Vista principal con la ortofoto PNOA del IGN; si falla, entra Esri.
- Minimapa con OpenStreetMap.

### Errores corregidos
- Rápido se quedaba bloqueado si se agotaba el tiempo en la última ronda.
- Al agotarse el tiempo se ignoraba la marca puesta. Ahora cuenta, y si no hay marca se enseña dónde era.
- La partida seguía en segundo plano al volver al menú.
- Tras acabar una partida y volver a modos, la siguiente empezaba sin el botón Confirmar.
- La penalización por zoom se cobraba dos veces al acercarse y volver a alejarse.
- El Trivial repetía preguntas y no dejaba volver a jugar.
- En el móvil no se podía ampliar el minimapa.
- Los ajustes de dificultad, confirmar salida y sensibilidad de zoom no hacían nada. Ahora funcionan; se quitan "invertir zoom" y "resetear cámara".
