// ===== GAME CORE LOGIC =====

// Variables de estado del juego
let currentMode = null;
let currentDataset = MUNICIPIOS;
let currentTargetKey = "target.municipality";
let currentRound = 0;
let totalScore = 0;
let currentTarget = null;
let roundFinished = false;
let currentZoomPenalty = 0;
let lastZoomLevel = null;
let roundTimer = null;
let roundTimeLeft = 0;
let usedLocations = [];
let roundsHistory = [];
let currentArrow = null;
let partidaTerminada = false;
let siguientePaso = null; // qué hace el botón principal cuando la ronda ya está resuelta
let fechaRetoEnCurso = null;

// Quita marcadores y líneas de los dos mapas, sin tocar las capas base
function limpiarMarcadores() {
    [map, guessMap].forEach((m) => {
        if (!m) return;
        m.eachLayer((layer) => {
            if (layer instanceof L.Marker || layer instanceof L.Path) m.removeLayer(layer);
        });
    });
    correctMarkerMap = correctMarkerGuessMap = distanceLine = null;
    currentArrow = null;
    guessMarker = null;
}

// Deja todo listo para una ronda nueva, común a todos los modos de mapa
function prepararRonda() {
    cancelarTareas();
    clearInterval(roundTimer);
    removeRoundResultPanel();
    limpiarMarcadores();
    currentRound++;
    currentZoomPenalty = 0;
    currentTarget = currentMode === "diario" ? currentDataset[currentRound - 1] : getRandomLocation();
    lastZoomLevel = null;
    map.setView([currentTarget.lat, currentTarget.lng], ROUND_START_ZOOM, { animate: false });
    lastZoomLevel = ROUND_START_ZOOM;
    roundFinished = false;
    resetGuessMapSize();
    prepararSiguiente(null);
    reiniciarPistasRonda();
}

// Tras cada ronda, "Confirmar" pasa a ser "Siguiente": cada uno mira el mapa lo que quiera
function prepararSiguiente(paso, clave = "button.next") {
    siguientePaso = paso;
    const btn = document.getElementById("btn-confirm-guess");
    btn.textContent = t(paso ? clave : "button.confirm");
}

function ejecutarSiguiente() {
    if (!siguientePaso) return;
    const paso = siguientePaso;
    siguientePaso = null;
    cancelarTareas();
    paso();
}

function puntosPorDistancia(distanceKm) {
    const base = Math.max(0, MAX_POINTS_PER_ROUND - currentZoomPenalty - penalizacionPistas);
    return Math.round(base * Math.exp(-distanceKm / escalaPuntos()));
}

function getRandomLocation() {
    // Set para no recorrer usedLocations por cada uno de los 8.000 municipios
    const usedKeys = new Set(usedLocations.map(used => used.nombre + "|" + used.lat));
    const available = currentDataset.filter(loc => !usedKeys.has(loc.nombre + "|" + loc.lat));

    if (available.length === 0) {
        usedLocations = [];
        const location = currentDataset[Math.floor(Math.random() * currentDataset.length)];
        usedLocations.push(location);
        return location;
    }

    const location = available[Math.floor(Math.random() * available.length)];
    usedLocations.push(location);

    return location;
}

function updateScoreboard() {
    const scoreSpan = document.getElementById("score");
    const roundSpan = document.getElementById("round");
    scoreSpan.textContent = totalScore;
    roundSpan.textContent = `${currentRound} / ${MAX_ROUNDS}`;
    updateRoundDots(MAX_ROUNDS);
}

function updateRoundDots(total) {
    const container = document.getElementById("round-dots");
    if (!container) return;
    if (container.children.length !== total) {
        container.innerHTML = "";
        for (let i = 0; i < total; i++) {
            const dot = document.createElement("span");
            dot.className = "round-dot";
            container.appendChild(dot);
        }
    }
    Array.from(container.children).forEach((dot, index) => {
        const i = index + 1;
        dot.classList.toggle("completed", i < currentRound);
        dot.classList.toggle("active", i === currentRound);
    });
}

function clearGameData() {
    // Función para limpiar todos los datos del juego
    cancelarTareas();
    clearInterval(roundTimer);
    partidaTerminada = false;
    removeRoundResultPanel();
    totalScore = 0;
    currentRound = 0;
    currentTarget = null;
    roundFinished = false;
    currentZoomPenalty = 0;
    lastZoomLevel = null;
    usedLocations = [];
    roundsHistory = [];
    pistasPartida = 0;
    siguientePaso = null;

    limpiarMarcadores();
    summaryLinesGroup = null;
    summaryMarkersGroup = null;

    // Limpiar dots y timer warning
    const roundDots = document.getElementById("round-dots");
    if (roundDots) roundDots.innerHTML = "";
    const timeSpanReset = document.getElementById("time");
    if (timeSpanReset) timeSpanReset.classList.remove("timer-warning");

    // Ocultar vidas si no es maratón
    if (currentMode !== "maraton") {
        const livesDisplay = document.getElementById("lives-display");
        if (livesDisplay) livesDisplay.style.display = "none";
    }
}

function startClassicGame() {
    fechaRetoEnCurso = currentMode === "diario" ? fechaReto() : null;
    clearGameData();
    restaurarBotonesJuego();
    encuadrarMinimapa();
    updateScoreboard();
    nextClassicRound();
}

function nextClassicRound() {
    prepararRonda();
    updateScoreboard();
    document.getElementById("round-message").textContent = formatI18n("game.roundMessage.classic", {
        round: currentRound,
        total: MAX_ROUNDS,
        target: t(currentTargetKey)
    });
}

function startQuickGame() {
    clearGameData();
    restaurarBotonesJuego();
    encuadrarMinimapa();
    updateScoreboard();
    nextQuickRound();
}

function nextQuickRound() {
    const timeSpan = document.getElementById("time");
    const { timerEnabled, timerSeconds } = window.gameSettings || loadSettings();

    prepararRonda();
    roundTimeLeft = timerSeconds;
    updateScoreboard();
    document.getElementById("round-message").textContent = formatI18n("game.roundMessage.fast", {
        round: currentRound,
        total: MAX_ROUNDS
    });

    timeSpan.classList.remove("timer-warning");
    if (!timerEnabled) {
        timeSpan.textContent = "--";
        return;
    }

    timeSpan.textContent = roundTimeLeft;
    roundTimer = setInterval(() => {
        roundTimeLeft--;
        timeSpan.textContent = roundTimeLeft;
        timeSpan.classList.toggle("timer-warning", roundTimeLeft <= 10 && roundTimeLeft > 0);
        if (roundTimeLeft > 0) return;
        clearInterval(roundTimer);
        // Si había una marca puesta, cuenta aunque no se confirmara
        if (guessMarker) {
            confirmGuess();
        } else {
            rondaSinRespuesta();
        }
    }, 1000);
}

// Se acabó el tiempo sin marcar nada: 0 puntos, pero se enseña dónde era
function rondaSinRespuesta() {
    roundFinished = true;
    correctMarkerMap = L.marker([currentTarget.lat, currentTarget.lng]).addTo(map)
        .bindPopup(`<strong>${escapeHtml(etiquetaLugar(currentTarget))}</strong>`)
        .openPopup();
    roundsHistory.push({
        round: currentRound,
        guessLat: null,
        guessLng: null,
        targetLat: currentTarget.lat,
        targetLng: currentTarget.lng,
        target: etiquetaLugar(currentTarget),
        distance: null,
        points: 0
    });
    document.getElementById("round-message").textContent =
        `${t("game.timeUp")} ${formatI18n("game.was", { place: etiquetaLugar(currentTarget) })}`;
    avanzarPartida();
}

// Siguiente ronda o final de partida, común a los modos de 5 rondas
function avanzarPartida() {
    actualizarBotonPista();
    if (currentRound < MAX_ROUNDS) {
        prepararSiguiente(currentMode === "rapido" ? nextQuickRound : nextClassicRound);
        // En Rápido no hay pausa infinita: sigue sola si no se pulsa
        if (currentMode === "rapido") programarTarea(ejecutarSiguiente, 5000);
        return;
    }
    partidaTerminada = true;
    prepararSiguiente(finalizarPartida, "button.results");
    programarTarea(ejecutarSiguiente, 5000);
}

function finalizarPartida() {
    document.getElementById("btn-confirm-guess").style.display = "none";
    document.getElementById("btn-center-map").style.display = "none";
    document.getElementById("btn-restart-game").style.display = currentMode === "diario" ? "none" : "block";
    document.getElementById("time").textContent = "--";
    document.getElementById("round-message").textContent = formatI18n("game.roundEnd", {
        score: totalScore,
        max: MAX_ROUNDS * MAX_POINTS_PER_ROUND
    });
    removeRoundResultPanel();
    dibujarRondas();
    mostrarResumenPartida();
}

function confirmGuess() {
    if (roundFinished) {
        ejecutarSiguiente();
        return;
    }
    if (currentMode === "maraton") {
        confirmMaratonGuess();
        return;
    }
    const roundMessage = document.getElementById("round-message");

    if (!currentTarget || !guessMarker) {
        roundMessage.textContent = t("game.markFirst");
        return;
    }

    const guessLatLng = guessMarker.getLatLng();
    const distanceKm = distanceInKm(guessLatLng.lat, guessLatLng.lng, currentTarget.lat, currentTarget.lng);

    if (currentMode === "rapido" && roundTimer) {
        clearInterval(roundTimer);
    }

    const points = puntosPorDistancia(distanceKm);

    totalScore += points;
    roundFinished = true;
    updateScoreboard();

    // Marcador de tu respuesta (AZUL) en el mapa principal
    const guessMarkerMainIcon = L.divIcon({
        html: `<div style="
            width: 32px;
            height: 32px;
            background: #3b82f6;
            border: 3px solid #1e40af;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 3px 10px rgba(59, 130, 246, 0.6);
        "></div>`,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32]
    });
    const guessMarkerMain = L.marker([guessLatLng.lat, guessLatLng.lng], { icon: guessMarkerMainIcon })
        .addTo(map)
        .bindPopup(`<strong style="color: #3b82f6;">📍 ${t("map.yourGuess")}</strong><br>${textoDistancia(distanceKm)}`);

    // Marcador de ubicación correcta (ROJO) en el mapa principal
    const correctMarkerIcon = L.divIcon({
        html: `<div style="
            width: 36px;
            height: 36px;
            background: #ef4444;
            border: 3px solid #b91c1c;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 3px 10px rgba(239, 68, 68, 0.6);
        "></div>`,
        className: 'custom-marker',
        iconSize: [36, 36],
        iconAnchor: [18, 36]
    });
    correctMarkerMap = L.marker([currentTarget.lat, currentTarget.lng], { icon: correctMarkerIcon })
        .addTo(map)
        .bindPopup(`<strong style="color: #ef4444;">📍 ${t("map.correct")}</strong><br><strong>${escapeHtml(etiquetaLugar(currentTarget))}</strong><br>${t("result.points")}: ${points}`);
    correctMarkerMap.openPopup();

    // Marcadores en el minimapa
    correctMarkerGuessMap = L.circleMarker([currentTarget.lat, currentTarget.lng], {
        radius: 8,
        fillColor: '#10b981',
        color: '#059669',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(guessMap);

    const guessMarkerMini = L.circleMarker([guessLatLng.lat, guessLatLng.lng], {
        radius: 7,
        fillColor: '#3b82f6',
        color: '#1e40af',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(guessMap);

    // Línea de conexión con estilo de flecha (de TU RESPUESTA → UBICACIÓN CORRECTA)
    distanceLine = L.polyline([
        [guessLatLng.lat, guessLatLng.lng],
        [currentTarget.lat, currentTarget.lng]
    ], {
        color: '#d9a441',
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 10',
        lineCap: 'round'
    }).addTo(map);

    // Agregar flecha decorativa apuntando a la ubicación correcta
    addArrowToLine(distanceLine, currentTarget.lat, currentTarget.lng);

    // Encuadrar mapa para mostrar ambos puntos y mostrar panel de resultado
    map.fitBounds(
        L.latLngBounds([guessLatLng.lat, guessLatLng.lng], [currentTarget.lat, currentTarget.lng]),
        { padding: [80, 100], maxZoom: 12 }
    );
    showRoundResultPanel(distanceKm, points, etiquetaLugar(currentTarget));

    // Guardar datos de la ronda en el historial
    roundsHistory.push({
        round: currentRound,
        guessLat: guessLatLng.lat,
        guessLng: guessLatLng.lng,
        targetLat: currentTarget.lat,
        targetLng: currentTarget.lng,
        target: etiquetaLugar(currentTarget),
        distance: distanceKm,
        points: points
    });

    roundMessage.textContent = formatI18n("game.roundResult", { place: etiquetaLugar(currentTarget), km: textoDistancia(distanceKm), points });

    avanzarPartida();
}

// Enseña en el mapa todas las rondas de la partida
function dibujarRondas() {
    limpiarMarcadores();

    // Crear nuevos grupos para las líneas de distancia y marcadores
    summaryLinesGroup = L.featureGroup();
    summaryMarkersGroup = L.featureGroup();

    // Dibujar todas las rondas del historial
    roundsHistory.forEach((round, index) => {
        if (round.guessLat !== null) {
            // Línea de distancia con estilo decorativo
            const line = L.polyline([
                [round.guessLat, round.guessLng],
                [round.targetLat, round.targetLng]
            ], {
                color: '#d9a441',
                weight: 3,
                opacity: 0.6,
                dashArray: '8, 8',
                lineCap: 'round'
            });
            summaryLinesGroup.addLayer(line);
            addArrowToLine(line, round.targetLat, round.targetLng, summaryLinesGroup);

            // Marcador de tu respuesta (AZUL) con forma de pin
            const guessIcon = L.divIcon({
                html: `<div style="
                    width: 24px;
                    height: 24px;
                    background: #3b82f6;
                    border: 2px solid #1e40af;
                    border-radius: 50% 50% 50% 0;
                    transform: rotate(-45deg);
                    box-shadow: 0 2px 6px rgba(59, 130, 246, 0.5);
                "></div>`,
                className: 'custom-marker-small',
                iconSize: [24, 24],
                iconAnchor: [12, 24]
            });
            const guessMarkerIcon = L.marker([round.guessLat, round.guessLng], { icon: guessIcon });
            guessMarkerIcon.bindPopup(`<strong style="color: #3b82f6;">📍 ${t("game.roundLabel")} ${round.round}: ${t("map.yourGuess")}</strong><br>${textoDistancia(round.distance)}`);
            summaryMarkersGroup.addLayer(guessMarkerIcon);
        }

        // Marcador correcto (VERDE) con forma de pin más grande
        const correctIcon = L.divIcon({
            html: `<div style="
                width: 28px;
                height: 28px;
                background: #10b981;
                border: 2px solid #059669;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                box-shadow: 0 2px 6px rgba(16, 185, 129, 0.5);
            "></div>`,
            className: 'custom-marker-small',
            iconSize: [28, 28],
            iconAnchor: [14, 28]
        });
        const correctMarkerIcon = L.marker([round.targetLat, round.targetLng], { icon: correctIcon });
        correctMarkerIcon.bindPopup(`<strong style="color: #10b981;">✓ ${t("game.roundLabel")} ${round.round}</strong><br><strong>${escapeHtml(round.target)}</strong><br>${t("result.points")}: ${round.points}`);
        summaryMarkersGroup.addLayer(correctMarkerIcon);
    });

    // Agregar los grupos al mapa
    summaryLinesGroup.addTo(map);
    summaryMarkersGroup.addTo(map);

    // Ajustar vista para mostrar todos los marcadores
    const bounds = summaryMarkersGroup.getBounds();
    if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    } else {
        map.setView(centroEspaña, 6);
    }

}

function textoDistancia(km) {
    if (km === null) return "—";
    const decimales = km < 10 ? 1 : 0;
    return `${km.toLocaleString(currentLanguage, { maximumFractionDigits: decimales, minimumFractionDigits: decimales })} km`;
}

// Cada dificultad guarda su récord; "normal" conserva la clave de siempre
function claveRecord(mode) {
    const { difficulty } = window.gameSettings || loadSettings();
    const conDificultad = ["clasico", "rapido", "maraton"].includes(mode) && difficulty !== "normal";
    const zona = MODOS_CON_ZONA.includes(mode) && zonaActual ? `_${zonaActual}` : "";
    return `geodesafio_record_${mode}${conDificultad ? `_${difficulty}` : ""}${zona}`;
}

function getPersonalRecord(mode) {
    try {
        const valor = parseInt(localStorage.getItem(claveRecord(mode)), 10);
        return Number.isFinite(valor) && valor > 0 ? valor : 0;
    } catch (e) {
        return 0; // almacenamiento bloqueado por el navegador
    }
}

function savePersonalRecord(mode, score) {
    if (score <= getPersonalRecord(mode)) return false;
    try {
        localStorage.setItem(claveRecord(mode), String(score));
    } catch (e) {
        return false;
    }
    return true;
}

// Ventana de final de partida. Se monta con nodos y textContent, sin HTML en cadenas.
// botones: [{ clave, principal, accion(boton) }]
function mostrarResumen({ titulo, total, maximo, notas, rondas, botones }) {
    cerrarResumen();
    const nodo = (tag, clase, texto) => {
        const el = document.createElement(tag);
        if (clase) el.className = clase;
        if (texto !== undefined) el.textContent = texto;
        return el;
    };
    const num = (n) => n.toLocaleString(currentLanguage);

    const fondo = nodo("div", "resumen-fondo");
    fondo.id = "summary-overlay";
    const caja = nodo("div", "resumen");
    caja.setAttribute("role", "dialog");
    caja.setAttribute("aria-modal", "true");
    caja.setAttribute("aria-label", titulo);
    caja.append(nodo("h2", "", titulo));

    const marcador = nodo("p", "resumen-total", num(total));
    if (maximo) marcador.append(" ", nodo("small", "", `/ ${num(maximo)}`));
    caja.append(marcador);
    notas.forEach(({ texto, record }) => caja.append(nodo("p", `resumen-nota${record ? " record" : ""}`, texto)));

    if (rondas.length) {
        const lista = nodo("ol", "resumen-rondas");
        rondas.forEach((r) => {
            const li = nodo("li");
            const barra = nodo("progress", "resumen-barra");
            barra.max = MAX_POINTS_PER_ROUND;
            barra.value = r.points;
            li.append(
                nodo("span", "resumen-lugar", r.target),
                nodo("span", "resumen-km", r.distance === undefined ? "" : textoDistancia(r.distance)),
                nodo("span", "resumen-puntos", num(r.points)),
                barra
            );
            lista.append(li);
        });
        caja.append(lista);
    }

    const pie = nodo("div", "resumen-botones");
    botones.forEach(({ clave, principal, accion }) => {
        const btn = nodo("button", principal ? "primary-btn" : "secondary-btn", t(clave));
        btn.addEventListener("click", () => accion(btn));
        pie.append(btn);
    });
    caja.append(pie);
    fondo.append(caja);
    document.body.append(fondo);
    pie.firstElementChild.focus();
}

function cerrarResumen() {
    document.getElementById("summary-overlay")?.remove();
}

function volverAModos() {
    cerrarResumen();
    clearGameData();
    showScreen(screenModes);
}

const BOTON_VOLVER = { clave: "button.backModes", accion: volverAModos };
const BOTON_MAPA = { clave: "button.viewMap", accion: cerrarResumen };

function notaRecord(mode, puntos) {
    const nuevo = savePersonalRecord(mode, puntos);
    return nuevo
        ? { texto: t("summary.newRecord"), record: true }
        : { texto: formatI18n("summary.record", { points: getPersonalRecord(mode).toLocaleString(currentLanguage) }) };
}

function mostrarResumenPartida() {
    if (currentMode === "diario") {
        mostrarResumenReto(guardarReto(fechaRetoEnCurso, roundsHistory.map((r) => r.points)), roundsHistory);
        return;
    }
    const respondidas = roundsHistory.filter((r) => r.distance !== null);
    const notas = [notaRecord(currentMode, totalScore)];
    if (respondidas.length) {
        const media = respondidas.reduce((s, r) => s + r.distance, 0) / respondidas.length;
        notas.push({ texto: formatI18n("summary.average", { km: textoDistancia(media) }) });
    }
    mostrarResumen({
        titulo: t("summary.title"),
        total: totalScore,
        maximo: MAX_ROUNDS * MAX_POINTS_PER_ROUND,
        notas,
        rondas: roundsHistory,
        botones: [{ clave: "trivialGlobal.result.playAgain", principal: true, accion: restartGame }, BOTON_MAPA, BOTON_VOLVER]
    });
}

// "rondas" solo se conoce recién jugado; si se vuelve a abrir, los lugares salen de la fecha
function mostrarResumenReto(reto, rondas = null) {
    const lugares = lugaresDelReto(reto.fecha);
    const botones = [{ clave: "daily.share", principal: true, accion: (btn) => compartirReto(reto, btn) }];
    if (rondas) botones.push(BOTON_MAPA);
    botones.push(BOTON_VOLVER);
    mostrarResumen({
        titulo: t("daily.done"),
        total: reto.puntos.reduce((a, b) => a + b, 0),
        maximo: MAX_ROUNDS * MAX_POINTS_PER_ROUND,
        notas: [{ texto: formatI18n(reto.racha === 1 ? "daily.streakOne" : "daily.streak", { days: reto.racha }) }, { texto: t("daily.tomorrow") }],
        rondas: rondas || reto.puntos.map((points, i) => ({ target: etiquetaLugar(lugares[i]), points })),
        botones
    });
}

function addArrowToLine(line, targetLat, targetLng, container = null) {
    // Crear una flecha más visible que apunte hacia la ubicación correcta
    const arrowSvg = `
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.4"/>
                </filter>
            </defs>
            <circle cx="20" cy="20" r="18" fill="#f59e0b" opacity="0.9" filter="url(#shadow)"/>
            <polygon points="20,8 28,20 20,25 20,8" fill="white" opacity="0.95"/>
            <polygon points="20,25 28,20 20,32 20,25" fill="white" opacity="0.7"/>
        </svg>
    `;

    const arrowIcon = L.divIcon({
        html: arrowSvg,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        className: 'arrow-marker-direction'
    });

    const arrowMarker = L.marker([targetLat, targetLng], { icon: arrowIcon });

    if (container) {
        container.addLayer(arrowMarker);
    } else {
        arrowMarker.addTo(map);
        currentArrow = arrowMarker; // Guardar referencia para limpiar después
    }
}

function centerMapOnTarget() {
    if (currentTarget && !roundFinished) {
        map.setView([currentTarget.lat, currentTarget.lng], ROUND_START_ZOOM);
        const roundMessage = document.getElementById("round-message");
        roundMessage.textContent = t("game.centered");
    }
}

// Al acabar se ocultan estos botones: sin esto, la siguiente partida empezaba sin "Confirmar"
function restaurarBotonesJuego() {
    document.getElementById("btn-restart-game").style.display = "none";
    document.getElementById("btn-confirm-guess").style.display = "block";
    document.getElementById("btn-center-map").style.display = "block";
}

function restartGame() {
    cerrarResumen();

    if (currentMode === "clasico" || currentMode === "aeropuertos" || currentMode === "hospitales") {
        startClassicGame();
    } else if (currentMode === "rapido") {
        startQuickGame();
    } else if (currentMode === "maraton") {
        startMaratonGame();
    }
}


// ===== MODO MARATÓN =====

let maratonLives = 3;
const MARATON_LIVES_TOTAL = 3;

// Km para perder una vida: 400 en toda España, menos si se juega en una zona
function limiteMaraton() {
    return escalaPuntos() * 4;
}

function updateLivesDisplay() {
    const display = document.getElementById("lives-display");
    const hearts = document.getElementById("lives-hearts");
    if (!display || !hearts) return;
    display.style.display = "flex";
    hearts.innerHTML = "";
    for (let i = 0; i < MARATON_LIVES_TOTAL; i++) {
        const span = document.createElement("span");
        span.className = "life-heart" + (i >= maratonLives ? " lost" : "");
        span.textContent = "❤️";
        hearts.appendChild(span);
    }
}

function startMaratonGame() {
    clearGameData();
    restaurarBotonesJuego();
    encuadrarMinimapa();
    maratonLives = MARATON_LIVES_TOTAL;
    // En maratón no hay límite de rondas fijo, usamos un contador de rondas extendido
    updateLivesDisplay();
    const roundSpan = document.getElementById("round");
    if (roundSpan) roundSpan.textContent = "0";
    const roundDots = document.getElementById("round-dots");
    if (roundDots) roundDots.innerHTML = "";
    nextMaratonRound();
}

function nextMaratonRound() {
    const roundMessage = document.getElementById("round-message");
    const btnConfirmGuess = document.getElementById("btn-confirm-guess");
    const btnCenterMap = document.getElementById("btn-center-map");

    prepararRonda();
    document.getElementById("score").textContent = totalScore;
    document.getElementById("round").textContent = currentRound;

    if (btnConfirmGuess) btnConfirmGuess.style.display = "block";
    if (btnCenterMap) btnCenterMap.style.display = "block";

    roundMessage.textContent = formatI18n("marathon.round", { round: currentRound, lives: maratonLives, km: limiteMaraton() });
    updateLivesDisplay();
}

function confirmMaratonGuess() {
    const roundMessage = document.getElementById("round-message");
    if (!currentTarget || !guessMarker) {
        roundMessage.textContent = t("game.markFirst");
        return;
    }

    const guessLatLng = guessMarker.getLatLng();
    const distanceKm = distanceInKm(guessLatLng.lat, guessLatLng.lng, currentTarget.lat, currentTarget.lng);

    const points = puntosPorDistancia(distanceKm);

    totalScore += points;
    roundFinished = true;

    const scoreSpan = document.getElementById("score");
    if (scoreSpan) scoreSpan.textContent = totalScore;

    // Perder vida si el error es grande
    if (distanceKm > limiteMaraton()) {
        maratonLives--;
        updateLivesDisplay();
    }

    // Marcadores visuales
    const guessMarkerMainIcon = L.divIcon({
        html: `<div style="width:28px;height:28px;background:#3b82f6;border:3px solid #1e40af;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(59,130,246,0.6)"></div>`,
        className: 'custom-marker', iconSize: [28, 28], iconAnchor: [14, 28]
    });
    L.marker([guessLatLng.lat, guessLatLng.lng], { icon: guessMarkerMainIcon })
        .addTo(map)
        .bindPopup(`<strong style="color:#3b82f6">📍 ${t("map.yourGuess")}</strong><br>${textoDistancia(distanceKm)}`);

    const correctMarkerIcon = L.divIcon({
        html: `<div style="width:32px;height:32px;background:#ef4444;border:3px solid #b91c1c;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(239,68,68,0.6)"></div>`,
        className: 'custom-marker', iconSize: [32, 32], iconAnchor: [16, 32]
    });
    L.marker([currentTarget.lat, currentTarget.lng], { icon: correctMarkerIcon })
        .addTo(map)
        .bindPopup(`<strong style="color:#ef4444">📍 ${escapeHtml(etiquetaLugar(currentTarget))}</strong><br>${t("result.points")}: ${points}`)
        .openPopup();

    const maratonDistanceLine = L.polyline([
        [guessLatLng.lat, guessLatLng.lng],
        [currentTarget.lat, currentTarget.lng]
    ], { color: '#d9a441', weight: 4, opacity: 0.8, dashArray: '10, 10', lineCap: 'round' }).addTo(map);

    addArrowToLine(maratonDistanceLine, currentTarget.lat, currentTarget.lng);

    // Encuadrar mapa para mostrar ambos puntos y mostrar panel de resultado
    map.fitBounds(
        L.latLngBounds([guessLatLng.lat, guessLatLng.lng], [currentTarget.lat, currentTarget.lng]),
        { padding: [80, 100], maxZoom: 12 }
    );
    showRoundResultPanel(distanceKm, points, etiquetaLugar(currentTarget));

    roundsHistory.push({
        round: currentRound,
        guessLat: guessLatLng.lat,
        guessLng: guessLatLng.lng,
        targetLat: currentTarget.lat,
        targetLng: currentTarget.lng,
        target: etiquetaLugar(currentTarget),
        distance: distanceKm,
        points
    });
    const vidaMenos = distanceKm > limiteMaraton() ? ` ${formatI18n("marathon.lifeLost", { lives: maratonLives })}` : "";
    roundMessage.textContent = formatI18n("game.roundResult", { place: etiquetaLugar(currentTarget), km: textoDistancia(distanceKm), points }) + vidaMenos;
    actualizarBotonPista();

    if (maratonLives <= 0) {
        partidaTerminada = true;
        prepararSiguiente(endMaratonGame, "button.results");
        programarTarea(ejecutarSiguiente, 5000);
    } else {
        prepararSiguiente(nextMaratonRound);
    }
}

function endMaratonGame() {
    document.getElementById("btn-confirm-guess").style.display = "none";
    document.getElementById("btn-center-map").style.display = "none";
    document.getElementById("btn-restart-game").style.display = "block";
    document.getElementById("round-message").textContent = t("marathon.over");
    removeRoundResultPanel();
    dibujarRondas();
    mostrarResumen({
        titulo: t("marathon.over"),
        total: totalScore,
        maximo: 0,
        notas: [notaRecord("maraton", totalScore), { texto: formatI18n("marathon.rounds", { rounds: currentRound }) }],
        rondas: roundsHistory.slice(-10),
        botones: [{ clave: "trivialGlobal.result.playAgain", principal: true, accion: restartGame }, BOTON_MAPA, BOTON_VOLVER]
    });
}
