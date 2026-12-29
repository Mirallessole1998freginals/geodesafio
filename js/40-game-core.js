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
    currentTarget = getRandomLocation();
    lastZoomLevel = null;
    map.setView([currentTarget.lat, currentTarget.lng], ROUND_START_ZOOM, { animate: false });
    lastZoomLevel = ROUND_START_ZOOM;
    roundFinished = false;
    resetGuessMapSize();
}

function puntosPorDistancia(distanceKm) {
    const base = Math.max(0, MAX_POINTS_PER_ROUND - currentZoomPenalty);
    return Math.round(base * Math.exp(-distanceKm / (MAX_DISTANCE_KM_FOR_POINTS / 5)));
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

    limpiarMarcadores();
    summaryLinesGroup = null;
    summaryMarkersGroup = null;

    // Ocultar panel de resumen
    const summaryPanel = document.getElementById("rounds-summary-panel");
    if (summaryPanel) summaryPanel.style.display = 'none';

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
    clearGameData();
    restaurarBotonesJuego();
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
        `${t("game.timeUp")} Era ${etiquetaLugar(currentTarget)}.`;
    avanzarPartida();
}

// Siguiente ronda o final de partida, común a Clásico, Rápido, Aeropuertos y Hospitales
function avanzarPartida() {
    if (currentRound < MAX_ROUNDS) {
        programarTarea(currentMode === "rapido" ? nextQuickRound : nextClassicRound, 3000);
        return;
    }
    partidaTerminada = true;
    programarTarea(() => {
        document.getElementById("btn-confirm-guess").style.display = "none";
        document.getElementById("btn-center-map").style.display = "none";
        document.getElementById("btn-restart-game").style.display = "block";
        document.getElementById("time").textContent = "--";
        document.getElementById("round-message").textContent = formatI18n("game.roundEnd", {
            score: totalScore,
            max: MAX_ROUNDS * MAX_POINTS_PER_ROUND
        });
        showGameSummary();
    }, 3000);
}

function confirmGuess() {
    if (currentMode === "maraton") {
        confirmMaratonGuess();
        return;
    }
    const roundMessage = document.getElementById("round-message");

    if (roundFinished) return;
    if (!currentTarget || !guessMarker) {
        roundMessage.textContent = "Primero marca tu respuesta en el mini mapa.";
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
        .bindPopup(`<strong style="color: #3b82f6;">📍 Tu Respuesta</strong><br>Distancia: ${distanceKm.toFixed(1)} km`);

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
        .bindPopup(`<strong style="color: #ef4444;">📍 Ubicación Correcta</strong><br><strong>${escapeHtml(etiquetaLugar(currentTarget))}</strong><br>Puntos: ${points}`);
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

    roundMessage.textContent = `Era ${etiquetaLugar(currentTarget)}. Distancia: ${distanceKm.toFixed(1)} km. Puntos: ${points}.`;

    avanzarPartida();
}

function showGameSummary() {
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
            guessMarkerIcon.bindPopup(`<strong style="color: #3b82f6;">📍 Ronda ${round.round} - Tu Respuesta</strong><br>Distancia: ${round.distance.toFixed(1)} km`);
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
        correctMarkerIcon.bindPopup(`<strong style="color: #10b981;">✓ Ronda ${round.round} - Ubicación Correcta</strong><br><strong>${escapeHtml(round.target)}</strong><br>Puntos: ${round.points}`);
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

    // Generar panel de resumen con información de todas las rondas
    const summaryPanel = document.getElementById("rounds-summary-panel");
    const summaryContent = document.getElementById("rounds-summary-content");

    if (summaryPanel && summaryContent) {
        summaryContent.innerHTML = '';

        roundsHistory.forEach((round) => {
            const roundDiv = document.createElement('div');
            roundDiv.style.marginBottom = '12px';
            roundDiv.style.padding = '12px';
            roundDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            roundDiv.style.borderRadius = '8px';
            roundDiv.style.fontSize = '0.9rem';
            roundDiv.style.borderLeft = `4px solid ${colorDistancia(round.distance)}`;
            roundDiv.innerHTML = `
                <div style="font-weight: bold; color: #fff; margin-bottom: 6px; font-size: 1rem;">🎮 Ronda ${round.round}</div>
                <div style="color: #d1d5db; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
                    <span style="color: #10b981; font-size: 1.2rem;">✓</span>
                    <strong>Ubicación correcta:</strong> ${escapeHtml(round.target)}
                </div>
                <div style="color: #d1d5db; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
                    <span style="color: #3b82f6; font-size: 1.2rem;">📍</span>
                    <strong>Tu respuesta:</strong> ${round.guessLat === null ? "sin respuesta" : formatCoordinates(round.guessLat, round.guessLng)}
                </div>
                <div style="color: ${colorDistancia(round.distance)}; font-weight: bold; margin-top: 6px; display: flex; justify-content: space-between;">
                    <span>📏 Distancia: ${textoDistancia(round.distance)}</span>
                    <span>🏆 Puntos: ${round.points}</span>
                </div>
            `;
            summaryContent.appendChild(roundDiv);
        });

        summaryPanel.style.display = 'block';
    }

    // Mostrar modal elaborado en el centro de la pantalla
    createGameSummaryModal();
}

function textoDistancia(km) {
    return km === null ? "—" : `${km.toFixed(1)} km`;
}

function colorDistancia(km) {
    if (km === null) return "#94a3b8";
    return km <= 50 ? "#10b981" : km <= 200 ? "#f59e0b" : "#ef4444";
}

// Cada dificultad guarda su récord; "normal" conserva la clave de siempre
function claveRecord(mode) {
    const { difficulty } = window.gameSettings || loadSettings();
    const conDificultad = ["clasico", "rapido", "maraton"].includes(mode) && difficulty !== "normal";
    return `geodesafio_record_${mode}${conDificultad ? `_${difficulty}` : ""}`;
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

function getRankInfo(percentage) {
    if (percentage >= 90) return { label: "Diamante", emoji: "💎", color: "#60a5fa" };
    if (percentage >= 70) return { label: "Oro", emoji: "🥇", color: "#f59e0b" };
    if (percentage >= 45) return { label: "Plata", emoji: "🥈", color: "#94a3b8" };
    return { label: "Bronce", emoji: "🥉", color: "#d97706" };
}

function createGameSummaryModal() {
    // Calcular estadísticas
    const totalPoints = roundsHistory.reduce((sum, r) => sum + r.points, 0);
    const maxPoints = MAX_POINTS_PER_ROUND * roundsHistory.length;
    const percentage = Math.round((totalPoints / maxPoints) * 100);

    // Guardar récord y calcular ranking
    const isNewRecord = savePersonalRecord(currentMode, totalPoints);
    const prevRecord = getPersonalRecord(currentMode);
    const rank = getRankInfo(percentage);

    // Las rondas sin respuesta no tienen distancia
    const respondidas = roundsHistory.filter((r) => r.distance !== null).sort((a, b) => a.distance - b.distance);
    const bestRound = respondidas[0] || { distance: null, round: "-" };
    const worstRound = respondidas[respondidas.length - 1] || bestRound;
    const avgDistance = respondidas.length
        ? respondidas.reduce((sum, r) => sum + r.distance, 0) / respondidas.length
        : null;

    // Crear la estructura del modal
    const modalHTML = `
        <div id="summary-overlay" style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.85);
            z-index: 9998;
            animation: fadeIn 0.3s ease-out;
            display: flex;
            align-items: center;
            justify-content: center;
        ">
            <div id="summary-modal" style="
                background: linear-gradient(135deg, #173750 0%, #173750 100%);
                border: 2px solid rgba(217, 164, 65, 0.4);
                border-radius: 8px;
                padding: 32px;
                max-width: 700px;
                max-height: 85vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1);
                animation: slideUp 0.4s ease-out;
            ">
                <!-- Header -->
                <div style="text-align: center; margin-bottom: 30px;">
                    <div style="font-size: 2.5rem; margin-bottom: 8px;">${rank.emoji}</div>
                    <h2 style="color: #fff; font-size: 2rem; margin: 0 0 6px 0; font-weight: 700;">¡Partida Finalizada!</h2>
                    <div style="display:inline-block; background: ${rank.color}22; color: ${rank.color}; border: 1px solid ${rank.color}66; border-radius: 20px; padding: 4px 16px; font-size: 0.9rem; font-weight: 700; margin-bottom: 6px;">
                        ${rank.emoji} Rango ${rank.label}
                    </div>
                    ${isNewRecord ? `<div style="color: #fbbf24; font-size: 0.85rem; font-weight: 700; margin-top: 4px;">🎉 ¡Nuevo récord personal!</div>` : `<div style="color: #64748b; font-size: 0.8rem; margin-top: 4px;">Récord: ${prevRecord} pts</div>`}
                </div>

                <!-- Círculo de porcentaje -->
                <div style="
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    margin-bottom: 30px;
                ">
                    <div style="
                        width: 160px;
                        height: 160px;
                        border-radius: 50%;
                        background: conic-gradient(#d9a441 ${percentage}%, rgba(217, 164, 65, 0.2) 0%);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 0 30px rgba(217, 164, 65, 0.3);
                        position: relative;
                    ">
                        <div style="
                            width: 145px;
                            height: 145px;
                            border-radius: 50%;
                            background: #173750;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                        ">
                            <div style="font-size: 3rem; font-weight: 700; color: #d9a441;">${percentage}%</div>
                            <div style="font-size: 0.9rem; color: #94a3b8; margin-top: 4px;">${totalPoints}/${maxPoints}</div>
                        </div>
                    </div>
                </div>

                <!-- Estadísticas principales -->
                <div style="
                    display: grid;
                    grid-template-columns: 1fr 1fr 1fr;
                    gap: 15px;
                    margin-bottom: 30px;
                ">
                    <div style="
                        background: rgba(16, 185, 129, 0.1);
                        border: 1px solid rgba(16, 185, 129, 0.3);
                        border-radius: 12px;
                        padding: 15px;
                        text-align: center;
                    ">
                        <div style="font-size: 1.2rem; margin-bottom: 8px;">🎯</div>
                        <div style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 8px;">Mejor</div>
                        <div style="font-size: 1.1rem; color: #10b981; font-weight: 700;">${textoDistancia(bestRound.distance)}</div>
                        <div style="font-size: 0.8rem; color: #64748b; margin-top: 4px;">Ronda ${bestRound.round}</div>
                    </div>

                    <div style="
                        background: rgba(245, 158, 11, 0.1);
                        border: 1px solid rgba(245, 158, 11, 0.3);
                        border-radius: 12px;
                        padding: 15px;
                        text-align: center;
                    ">
                        <div style="font-size: 1.2rem; margin-bottom: 8px;">📊</div>
                        <div style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 8px;">Promedio</div>
                        <div style="font-size: 1.1rem; color: #f59e0b; font-weight: 700;">${textoDistancia(avgDistance)}</div>
                        <div style="font-size: 0.8rem; color: #64748b; margin-top: 4px;">${respondidas.length} respondidas</div>
                    </div>

                    <div style="
                        background: rgba(239, 68, 68, 0.1);
                        border: 1px solid rgba(239, 68, 68, 0.3);
                        border-radius: 12px;
                        padding: 15px;
                        text-align: center;
                    ">
                        <div style="font-size: 1.2rem; margin-bottom: 8px;">⚠️</div>
                        <div style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 8px;">Peor</div>
                        <div style="font-size: 1.1rem; color: #ef4444; font-weight: 700;">${textoDistancia(worstRound.distance)}</div>
                        <div style="font-size: 0.8rem; color: #64748b; margin-top: 4px;">Ronda ${worstRound.round}</div>
                    </div>
                </div>

                <!-- Separador -->
                <div style="height: 1px; background: linear-gradient(90deg, transparent, rgba(217, 164, 65, 0.3), transparent); margin-bottom: 25px;"></div>

                <!-- Detalle de rondas -->
                <div style="margin-bottom: 25px;">
                    <h3 style="color: #fff; font-size: 1.1rem; margin: 0 0 15px 0; font-weight: 600;">Detalle de Rondas</h3>
                    <div style="display: flex; flex-direction: column; gap: 12px; max-height: 300px; overflow-y: auto; padding-right: 10px;">
                        ${roundsHistory.map(round => {
        const badgeColor = colorDistancia(round.distance);
        const badgeText = round.distance === null ? '⏱ Sin tiempo' : round.distance <= 50 ? '⭐ Excelente' : round.distance <= 200 ? '✨ Bueno' : '👎 Difícil';
        return `
                                <div style="
                                    background: rgba(255, 255, 255, 0.05);
                                    border-left: 4px solid ${badgeColor};
                                    border-radius: 8px;
                                    padding: 12px;
                                    display: flex;
                                    align-items: center;
                                    justify-content: space-between;
                                ">
                                    <div style="flex: 1;">
                                        <div style="color: #fff; font-weight: 600; margin-bottom: 4px;">Ronda ${round.round} - ${escapeHtml(round.target)}</div>
                                        <div style="color: #94a3b8; font-size: 0.85rem;">
                                            📏 ${textoDistancia(round.distance)}
                                        </div>
                                    </div>
                                    <div style="display: flex; gap: 8px; align-items: center;">
                                        <div style="
                                            background: ${badgeColor}33;
                                            color: ${badgeColor};
                                            padding: 4px 10px;
                                            border-radius: 20px;
                                            font-size: 0.8rem;
                                            font-weight: 600;
                                        ">${badgeText}</div>
                                        <div style="color: #d9a441; font-weight: 700; font-size: 1.1rem; min-width: 50px; text-align: right;">
                                            ${round.points}
                                        </div>
                                    </div>
                                </div>
                            `;
    }).join('')}
                    </div>
                </div>

                <!-- Botones de acción -->
                <div style="
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                    margin-top: 25px;
                ">
                    <button id="btnRestartGame" style="
                        background: #d9a441;
                        color: #10283a;
                        border: none;
                        padding: 12px 20px;
                        border-radius: 10px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        box-shadow: 0 4px 15px rgba(217, 164, 65, 0.3);
                    ">
                        🔄 Reiniciar
                    </button>
                    <button id="btnBackToModes" style="
                        background: rgba(255, 255, 255, 0.1);
                        color: #d9a441;
                        border: 1px solid rgba(217, 164, 65, 0.4);
                        padding: 12px 20px;
                        border-radius: 10px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    ">
                        ← Volver
                    </button>
                </div>
            </div>
        </div>
    `;

    // Inyectar el modal en el DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Inyectar estilos de animación si no existen
    if (!document.getElementById('summary-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'summary-modal-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            #summary-modal::-webkit-scrollbar {
                width: 8px;
            }

            #summary-modal::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.05);
                border-radius: 10px;
            }

            #summary-modal::-webkit-scrollbar-thumb {
                background: rgba(217, 164, 65, 0.4);
                border-radius: 10px;
            }

            #summary-modal::-webkit-scrollbar-thumb:hover {
                background: rgba(217, 164, 65, 0.6);
            }

            #btnRestartGame:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(217, 164, 65, 0.4);
            }

            #btnBackToModes:hover {
                background: rgba(255, 255, 255, 0.15);
                border-color: rgba(217, 164, 65, 0.6);
            }
        `;
        document.head.appendChild(style);
    }

    // Agregar event listeners con pequeño delay
    setTimeout(() => {
        const overlay = document.getElementById('summary-overlay');
        const btnRestart = document.getElementById('btnRestartGame');
        const btnBack = document.getElementById('btnBackToModes');

        if (btnRestart) {
            btnRestart.addEventListener('click', () => {
                overlay.remove();
                restartGame();
            });
        }

        if (btnBack) {
            btnBack.addEventListener('click', () => {
                overlay.remove();
                showScreen(screenModes);
            });
        }

        // Cerrar al hacer click en el overlay (opcional)
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.remove();
                    showScreen(screenModes);
                }
            });
        }
    }, 100);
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
        roundMessage.textContent = "Mapa centrado en la ubicación objetivo.";
    }
}

function formatCoordinates(lat, lng) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'O';
    return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir}`;
}

// Al acabar se ocultan estos botones: sin esto, la siguiente partida empezaba sin "Confirmar"
function restaurarBotonesJuego() {
    document.getElementById("btn-restart-game").style.display = "none";
    document.getElementById("btn-confirm-guess").style.display = "block";
    document.getElementById("btn-center-map").style.display = "block";
}

function restartGame() {
    document.getElementById("summary-overlay")?.remove();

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
const MARATON_MAX_DISTANCE_FAIL = 400; // km para perder una vida
const MARATON_LIVES_TOTAL = 3;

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

    roundMessage.textContent = `Ronda ${currentRound} | Vidas: ${maratonLives}/${MARATON_LIVES_TOTAL} — Localiza el municipio`;
    updateLivesDisplay();
}

function confirmMaratonGuess() {
    const roundMessage = document.getElementById("round-message");
    if (roundFinished) return;
    if (!currentTarget || !guessMarker) {
        roundMessage.textContent = "Primero marca tu respuesta en el mini mapa.";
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
    if (distanceKm > MARATON_MAX_DISTANCE_FAIL) {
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
        .bindPopup(`<strong style="color:#3b82f6">📍 Tu respuesta</strong><br>Distancia: ${distanceKm.toFixed(1)} km`);

    const correctMarkerIcon = L.divIcon({
        html: `<div style="width:32px;height:32px;background:#ef4444;border:3px solid #b91c1c;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(239,68,68,0.6)"></div>`,
        className: 'custom-marker', iconSize: [32, 32], iconAnchor: [16, 32]
    });
    L.marker([currentTarget.lat, currentTarget.lng], { icon: correctMarkerIcon })
        .addTo(map)
        .bindPopup(`<strong style="color:#ef4444">📍 ${escapeHtml(etiquetaLugar(currentTarget))}</strong><br>Puntos: ${points}`)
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

    const lifeMsg = distanceKm > MARATON_MAX_DISTANCE_FAIL ? ` ❤️ −1 vida (${maratonLives} restantes)` : "";
    roundMessage.textContent = `Era ${etiquetaLugar(currentTarget)}. Distancia: ${distanceKm.toFixed(1)} km. +${points} pts.${lifeMsg}`;

    if (maratonLives <= 0) {
        partidaTerminada = true;
        programarTarea(endMaratonGame, 2500);
    } else {
        programarTarea(nextMaratonRound, 3000);
    }
}

function endMaratonGame() {
    const btnConfirmGuess = document.getElementById("btn-confirm-guess");
    const btnCenterMap = document.getElementById("btn-center-map");
    const btnRestartGame = document.getElementById("btn-restart-game");
    const roundMessage = document.getElementById("round-message");

    if (btnConfirmGuess) btnConfirmGuess.style.display = "none";
    if (btnCenterMap) btnCenterMap.style.display = "none";
    if (btnRestartGame) btnRestartGame.style.display = "block";
    roundMessage.textContent = `¡Se acabaron las vidas! Rondas completadas: ${currentRound}. Puntuación: ${totalScore}.`;

    // Guardar récord de maratón
    const isNewRecord = savePersonalRecord("maraton", totalScore);

    // Mostrar modal simple de fin de maratón
    const prevRecord = getPersonalRecord("maraton");
    const modalHTML = `
        <div id="summary-overlay" style="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.85);z-index:9998;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.3s ease-out">
            <div style="background:linear-gradient(135deg,#173750,#173750);border:2px solid rgba(239,68,68,0.4);border-radius:20px;padding:40px;max-width:480px;width:90%;text-align:center;animation:slideUp 0.4s ease-out">
                <div style="font-size:3rem;margin-bottom:12px">💀</div>
                <h2 style="color:#fff;font-size:1.8rem;margin:0 0 8px 0;font-weight:700">¡Sin vidas!</h2>
                <div style="color:#94a3b8;font-size:1rem;margin-bottom:24px">Modo Maratón finalizado</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px">
                    <div style="background:rgba(30,144,255,0.1);border:1px solid rgba(30,144,255,0.3);border-radius:12px;padding:16px">
                        <div style="color:#94a3b8;font-size:0.8rem;margin-bottom:6px">Rondas</div>
                        <div style="color:#d9a441;font-size:2rem;font-weight:700">${currentRound}</div>
                    </div>
                    <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:12px;padding:16px">
                        <div style="color:#94a3b8;font-size:0.8rem;margin-bottom:6px">Puntuación</div>
                        <div style="color:#10b981;font-size:2rem;font-weight:700">${totalScore}</div>
                    </div>
                </div>
                ${isNewRecord ? `<div style="color:#fbbf24;font-weight:700;margin-bottom:16px">🎉 ¡Nuevo récord personal!</div>` : `<div style="color:#64748b;font-size:0.85rem;margin-bottom:16px">Récord anterior: ${prevRecord} pts</div>`}
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                    <button id="btnMaratonRestart" style="background:linear-gradient(135deg,#d9a441,#c08f33);color:#fff;border:none;padding:12px;border-radius:10px;font-size:1rem;font-weight:600;cursor:pointer">🔄 Reiniciar</button>
                    <button id="btnMaratonBack" style="background:rgba(255,255,255,0.1);color:#d9a441;border:1px solid rgba(30,144,255,0.4);padding:12px;border-radius:10px;font-size:1rem;font-weight:600;cursor:pointer">← Volver</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    setTimeout(() => {
        const overlay = document.getElementById("summary-overlay");
        const btnR = document.getElementById("btnMaratonRestart");
        const btnB = document.getElementById("btnMaratonBack");
        if (btnR) btnR.addEventListener("click", () => { overlay.remove(); restartGame(); });
        if (btnB) btnB.addEventListener("click", () => { overlay.remove(); showScreen(screenModes); });
    }, 100);
}
