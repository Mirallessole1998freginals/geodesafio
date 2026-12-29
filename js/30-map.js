// ===== MAP MANAGEMENT =====

// Vista principal: ortofoto PNOA del IGN. Si el servicio falla, entra Esri.
const PNOA_TILE_URL = "https://www.ign.es/wmts/pnoa-ma?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
    "&LAYER=OI.OrthoimageCoverage&STYLE=default&FORMAT=image/jpeg&TILEMATRIXSET=GoogleMapsCompatible" +
    "&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}";
const PNOA_ATTRIBUTION = 'PNOA CC BY 4.0 <a href="https://www.scne.es" target="_blank" rel="noopener noreferrer">scne.es</a>';
const ESRI_TILE_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const ESRI_ATTRIBUTION = "Tiles &copy; Esri";
const MAX_FALLOS_PNOA = 4;

// Minimapa: OpenStreetMap, con nombres y carreteras
const OSM_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>';

const centroEspaña = [40.0, -3.7];

const MAX_ROUNDS = 5;
const MAX_POINTS_PER_ROUND = 5000;
const MAX_DISTANCE_KM_FOR_POINTS = 500;
const ROUND_START_ZOOM = 18;
const ZOOM_PENALTY_PER_LEVEL = 250;

// Referencias globales de mapa
let map = null;
let guessMap = null;
let guessMarker = null;
let correctMarkerMap = null;
let correctMarkerGuessMap = null;
let distanceLine = null;
let summaryLinesGroup = null;
let summaryMarkersGroup = null;
let tutorialPreviewMap = null;

function addCapaAerea(targetMap) {
    const pnoa = L.tileLayer(PNOA_TILE_URL, { maxZoom: 19, attribution: PNOA_ATTRIBUTION, updateWhenZooming: false });
    let fallosSeguidos = 0;
    pnoa.on("tileload", () => { fallosSeguidos = 0; });
    pnoa.on("tileerror", () => {
        fallosSeguidos++;
        if (fallosSeguidos < MAX_FALLOS_PNOA || !targetMap.hasLayer(pnoa)) return;
        targetMap.removeLayer(pnoa);
        L.tileLayer(ESRI_TILE_URL, { maxZoom: 19, attribution: ESRI_ATTRIBUTION, updateWhenZooming: false }).addTo(targetMap);
    });
    pnoa.addTo(targetMap);
}

function addCapaOSM(targetMap) {
    L.tileLayer(OSM_TILE_URL, { maxZoom: 19, attribution: OSM_ATTRIBUTION }).addTo(targetMap);
}

// Ajuste "Sensibilidad de zoom": menos píxeles de rueda por nivel = más sensible
function aplicarSensibilidadZoom() {
    const settings = window.gameSettings || loadSettings();
    const pixeles = 60 / settings.zoomSensitivity;
    if (map) map.options.wheelPxPerZoomLevel = pixeles;
    if (guessMap) guessMap.options.wheelPxPerZoomLevel = pixeles;
}
let tutorialPreviewGuessMarker = null;
let tutorialPreviewTargetMarker = null;
let tutorialPreviewDistanceLine = null;

function initMaps() {
    return new Promise((resolve) => {
        if (!map) {
            map = L.map("map", { zoomControl: true });
            map.setView(centroEspaña, 6);
            addCapaAerea(map);

            // Penaliza solo al bajar del zoom mínimo ya alcanzado en la ronda:
            // acercarse y volver a alejarse no se cobra dos veces
            map.on("zoomend", () => {
                if (roundFinished || lastZoomLevel === null) return;
                const z = map.getZoom();
                if (z >= lastZoomLevel) return;
                currentZoomPenalty = Math.min(
                    MAX_POINTS_PER_ROUND,
                    currentZoomPenalty + (lastZoomLevel - z) * ZOOM_PENALTY_PER_LEVEL
                );
                lastZoomLevel = z;
                document.getElementById("round-message").textContent =
                    formatI18n("game.zoomPenalty", { points: currentZoomPenalty });
            });
        }

        if (!guessMap) {
            guessMap = L.map("guess-map", { zoomControl: false, attributionControl: false });
            guessMap.setView(centroEspaña, 5);

            addCapaOSM(guessMap);

            guessMap.on("click", (e) => {
                if (roundFinished) return;
                const { lat, lng } = e.latlng;
                if (guessMarker) {
                    guessMarker.setLatLng([lat, lng]);
                } else {
                    guessMarker = L.marker([lat, lng]).addTo(guessMap);
                }
                const roundMessage = document.getElementById("round-message");
                roundMessage.textContent = t("game.answerMarked");
            });
        }

        setTimeout(() => {
            if (map) map.invalidateSize();
            if (guessMap) guessMap.invalidateSize();
            resolve();
        }, 300);
    });
}

function initTutorialPreviewMap() {
    const tutorialMapContainer = document.getElementById("tutorial-map-preview");
    if (!tutorialMapContainer || typeof L === "undefined") {
        return;
    }

    if (!tutorialPreviewMap) {
        tutorialPreviewMap = L.map("tutorial-map-preview", {
            zoomControl: false,
            dragging: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            boxZoom: false,
            keyboard: false,
            touchZoom: false
        });

        tutorialPreviewMap.setView(centroEspaña, 5);

        addCapaOSM(tutorialPreviewMap);
    }

    const sampleGuess = [40.405, -3.703];
    const sampleTarget = [41.387, 2.168];

    if (tutorialPreviewGuessMarker) tutorialPreviewMap.removeLayer(tutorialPreviewGuessMarker);
    if (tutorialPreviewTargetMarker) tutorialPreviewMap.removeLayer(tutorialPreviewTargetMarker);
    if (tutorialPreviewDistanceLine) tutorialPreviewMap.removeLayer(tutorialPreviewDistanceLine);

    tutorialPreviewDistanceLine = L.polyline([
        sampleGuess,
        sampleTarget
    ], {
        color: '#d9a441',
        weight: 3,
        opacity: 0.85,
        dashArray: '8, 8',
        lineCap: 'round'
    }).addTo(tutorialPreviewMap);

    tutorialPreviewGuessMarker = L.circleMarker(sampleGuess, {
        radius: 7,
        fillColor: '#3b82f6',
        color: '#1e40af',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(tutorialPreviewMap);

    tutorialPreviewTargetMarker = L.circleMarker(sampleTarget, {
        radius: 8,
        fillColor: '#10b981',
        color: '#059669',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(tutorialPreviewMap);

    tutorialPreviewMap.fitBounds([sampleGuess, sampleTarget], {
        padding: [18, 18],
        maxZoom: 6
    });

    setTimeout(() => {
        if (tutorialPreviewMap) {
            tutorialPreviewMap.invalidateSize();
        }
    }, 200);
}

// Fácil: ciudades. Normal: los 8.132 municipios. Difícil: solo pueblos pequeños.
function municipiosPorDificultad() {
    const { difficulty } = window.gameSettings || loadSettings();
    const deZona = municipiosDeZona(MUNICIPIOS);
    const filtrados = difficulty === "easy" ? deZona.filter((m) => m.hab >= 20000)
        : difficulty === "hard" ? deZona.filter((m) => m.hab < 1000)
        : deZona;
    // Hay provincias sin 5 ciudades grandes: entonces se juega con todos sus municipios
    return filtrados.length >= MAX_ROUNDS ? filtrados : deZona;
}

// Hay nombres repetidos (Mieres, Cieza...): la provincia los distingue
function etiquetaLugar(lugar) {
    return lugar.prov ? `${lugar.nombre} (${lugar.prov})` : lugar.nombre;
}

function syncDatasetForMode(mode) {
    usedLocations = []; // Limpiar ubicaciones al cambiar de modo
    if (mode === "aeropuertos") {
        currentDataset = AIRPORTS;
        currentTargetKey = "target.airport";
    } else if (mode === "diario") {
        currentDataset = lugaresDelReto();
        currentTargetKey = "target.municipality";
    } else if (mode === "hospitales") {
        // Convertir estructura de HOSPITALES para compatibilidad
        currentDataset = HOSPITALES.map(h => ({
            nombre: `${h.name} (${h.municipio}, ${h.provincia})`,
            lat: h.lat,
            lng: h.lon,
            originalData: h
        }));
        currentTargetKey = "target.hospital";
    } else {
        currentDataset = municipiosPorDificultad();
        currentTargetKey = "target.municipality";
    }
}

// Controles del mini mapa
const guessMapSizes = [
    { w: 200, h: 140 },
    { w: 260, h: 200 },
    { w: 340, h: 240 },
    { w: 480, h: 320 },
    { w: 600, h: 400 },
    { w: 750, h: 500 },
    { w: 900, h: 600 }
];

let guessMapSizeIndex = 1;

function resizeGuessMap() {
    const s = guessMapSizes[guessMapSizeIndex];
    const guessMapWrapper = document.getElementById("guess-map-wrapper");
    const guessMapDiv = document.getElementById("guess-map");


    if (!guessMapWrapper || !guessMapDiv) {
        console.error("❌ No se encontraron los elementos del minimapa");
        return;
    }

    guessMapWrapper.style.width = s.w + "px";
    guessMapWrapper.style.height = s.h + "px";
    guessMapDiv.style.width = s.w + "px";
    guessMapDiv.style.height = s.h + "px";


    setTimeout(() => {
        if (guessMap) {
            guessMap.invalidateSize();
        } else {
            console.warn("⚠️ guessMap no está inicializado");
        }
    }, 150);
}

function resetGuessMapSize() {
    document.getElementById("guess-map-wrapper").classList.remove("ampliado");
    guessMapSizeIndex = 1;
    resizeGuessMap();
}

function initGuessMapControls() {
    const btnGuessZoomIn = document.getElementById("guess-zoom-in");
    const btnGuessZoomOut = document.getElementById("guess-zoom-out");
    const btnGuessResetSize = document.getElementById("guess-reset-size");


    if (!btnGuessZoomIn || !btnGuessZoomOut || !btnGuessResetSize) {
        console.warn("⚠️ Algunos botones del minimapa no se encontraron en el DOM");
        return;
    }

    const esMovil = () => window.matchMedia("(max-width: 768px)").matches;
    const ampliarEnMovil = (ampliado) => {
        document.getElementById("guess-map-wrapper").classList.toggle("ampliado", ampliado);
        setTimeout(() => { if (guessMap) guessMap.invalidateSize(); }, 150);
    };

    // Sin esto, pulsar un botón del minimapa también colocaría la marca
    L.DomEvent.disableClickPropagation(document.getElementById("guess-controls"));

    btnGuessZoomIn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (esMovil()) return ampliarEnMovil(true);
        if (guessMapSizeIndex < guessMapSizes.length - 1) {
            guessMapSizeIndex++;
            resizeGuessMap();
        }
    });

    btnGuessZoomOut.addEventListener("click", (e) => {
        e.stopPropagation();
        if (esMovil()) return ampliarEnMovil(false);
        if (guessMapSizeIndex > 0) {
            guessMapSizeIndex--;
            resizeGuessMap();
        }
    });

    btnGuessResetSize.addEventListener("click", (e) => {
        e.stopPropagation();
        resetGuessMapSize();
    });

}

function distanceInKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// ===== PANEL DE RESULTADO POR RONDA =====

let roundResultPanel = null;

function showRoundResultPanel(distanceKm, points, targetName) {
    removeRoundResultPanel();

    // La valoración usa la misma escala que los puntos (100 = toda España)
    const relativa = distanceKm * 100 / escalaPuntos();
    const quality = relativa <= 10  ? { label: t('quality.perfect'), color: '#10b981' }
                  : relativa <= 50  ? { label: t('quality.great'),   color: '#34d399' }
                  : relativa <= 150 ? { label: t('quality.good'),       color: '#f59e0b' }
                  : relativa <= 300 ? { label: t('quality.fair'),    color: '#f97316' }
                  :                     { label: t('quality.far'),      color: '#ef4444' };

    const panel = document.createElement('div');
    panel.id = 'round-result-panel';
    panel.style.cssText = `
        position: absolute;
        bottom: 28px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1000;
        background: rgba(16, 40, 58, 0.96);
        border: 1px solid #2d5674;
        border-radius: 8px;
        padding: 12px 22px;
        display: flex;
        align-items: center;
        gap: 18px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.55);
        pointer-events: none;
        white-space: nowrap;
        font-family: inherit;
    `;

    const sep = `<div style="width:1px;height:34px;background:rgba(157,179,192,0.25);flex-shrink:0;"></div>`;

    panel.innerHTML = `
        <div style="text-align:center;">
            <div style="color:#9db3c0;font-size:0.8rem;margin-bottom:3px;">${t("result.place")}</div>
            <div style="color:#e8eef0;font-size:0.95rem;font-weight:600;max-width:200px;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(targetName)}</div>
        </div>
        ${sep}
        <div style="text-align:center;">
            <div style="color:#9db3c0;font-size:0.8rem;margin-bottom:3px;">${t("result.distance")}</div>
            <div style="color:#e8eef0;font-family:'Barlow Condensed',sans-serif;font-size:1.4rem;font-weight:700;">${distanceKm.toFixed(1)} km</div>
        </div>
        ${sep}
        <div style="text-align:center;">
            <div style="color:#9db3c0;font-size:0.8rem;margin-bottom:3px;">${t("result.points")}</div>
            <div style="color:${quality.color};font-family:'Barlow Condensed',sans-serif;font-size:1.4rem;font-weight:700;">+${points}</div>
        </div>
        ${sep}
        <div style="text-align:center;">
            <div style="color:#9db3c0;font-size:0.8rem;margin-bottom:3px;">${t("result.result")}</div>
            <div style="color:${quality.color};font-size:0.95rem;font-weight:700;">${quality.label}</div>
        </div>
    `;

    const mapContainer = map.getContainer();
    mapContainer.style.position = 'relative';
    mapContainer.appendChild(panel);
    roundResultPanel = panel;
}

function removeRoundResultPanel() {
    if (roundResultPanel) {
        roundResultPanel.remove();
        roundResultPanel = null;
    }
    // Fallback por si la referencia se perdió
    const existing = document.getElementById('round-result-panel');
    if (existing) existing.remove();
}
