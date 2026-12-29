# Seguridad

El juego es una web estática: no tiene servidor, base de datos, cuentas ni contraseñas. Eso deja muy poco que atacar, pero ninguna web es imposible de hackear.

## Protecciones

- **Política de contenido (CSP):** solo se ejecuta código del propio proyecto. Se bloquean los scripts incrustados, los marcos, los formularios y cualquier envío de datos.
- **Sin librerías externas en tiempo de ejecución:** Leaflet se sirve desde el proyecto, así que un ataque a un CDN no afecta.
- **Sin inyección de HTML:** los nombres se escapan antes de mostrarse.
- **Datos guardados en el navegador:** ajustes y récords se validan al leerlos y se descartan si no son válidos.

## Límites conocidos

- **Se puede hacer trampa en la propia partida.** Todo se ejecuta en el navegador del jugador, así que puede ver la respuesta o cambiar su récord. Solo le afecta a él. Un ranking público necesitaría un servidor que calcule los puntos.
- **`style-src 'unsafe-inline'`** sigue permitido porque parte de la interfaz usa estilos en línea.
- **GitHub Pages no permite cabeceras propias**, por lo que no se puede impedir que otra web incruste la página.
- Los servidores de mapas (IGN, OpenStreetMap y Esri) reciben la dirección IP de quien juega.
