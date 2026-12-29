# GeoDesafío · España desde el cielo

Juego web de geografía: apareces sobre un punto de España visto desde el aire y tienes que marcar en el mapa dónde estás.

**Modos:** Reto diario, Clásico, Rápido, Maratón, Aeropuertos, Hospitales, Trivial, Trivial Global y Banderas.

**Jugar:** <https://mirallessole1998freginals.github.io/geodesafio/>

## Probarlo en tu PC

```
python -m http.server 8000
```

Abre <http://localhost:8000>. No hay que instalar ni compilar nada.

## Fuentes

- Ortofoto: PNOA, CC BY 4.0 scne.es. Reserva: Esri World Imagery
- Minimapa: © OpenStreetMap contributors
- Municipios: relación del INE a 1-1-2026, con los cambios de nombre registrados hasta el 29-12-2026; población a 1-1-2025. Elaboración propia con datos de www.ine.es
- Coordenadas y altitud: IGN, CC BY 4.0. Hospitales añadidos: Catálogo Nacional de Hospitales, situados con CartoCiudad (IGN)
- Hospitales: Catálogo Nacional de Hospitales; posiciones contrastadas con Wikidata (CC0) y el IGN
- Recopilaciones: codeforspain/ds-organizacion-administrativa y cristianemek/datos-referencia (CC BY 4.0)

Leaflet 1.9.4 (BSD-2) y fuentes Barlow (OFL) incluidas en el proyecto.

Comprobar los datos: `node tests/validar-datos.js`

Ver también [CHANGELOG.md](CHANGELOG.md) y [SEGURIDAD.md](SEGURIDAD.md).
