// ===== UI & SCREENS MANAGEMENT =====

// Referencias globales a pantallas
let screenWelcome = null;
let screenModes = null;
let screenTutorial = null;
let screenGame = null;
let screenTrivial = null;

// Inicializar referencias a pantallas
function initializeScreenReferences() {
    screenWelcome = document.getElementById("screen-welcome");
    screenModes = document.getElementById("screen-modes");
    screenTutorial = document.getElementById("screen-tutorial");
    screenGame = document.getElementById("screen-game");
    screenTrivial = document.getElementById("screen-trivial");
}

function showScreen(targetScreen) {
    [screenWelcome, screenModes, screenTutorial, screenGame, screenTrivial].filter(s => s !== null).forEach(s => s.classList.remove("active"));
    if (targetScreen) {
        targetScreen.classList.add("active");
    }
    if (targetScreen === screenGame) {
        initMaps().then(() => {
            // Los mapas ya están listos
        });
    } else if (targetScreen === screenTutorial && typeof initTutorialPreviewMap === "function") {
        initTutorialPreviewMap();
    }
}

function updateTutorialForMode(mode) {
    const tutorialModeLabel = document.getElementById("tutorial-mode-label");
    const tutorialSubtitle = document.getElementById("tutorial-subtitle");
    const tutorialStepsContainer = document.getElementById("tutorial-steps-container");
    const tutorialStatsContainer = document.getElementById("tutorial-stats-container");
    const tutorialVisualText = document.getElementById("tutorial-visual-text");
    const tutorialTimerSettings = document.getElementById("tutorial-timer-settings");
    const tutorialTimerSlider = document.getElementById("tutorial-timer-seconds");
    const tutorialTimerValue = document.getElementById("tutorial-timer-value");

    const settings = window.gameSettings || (typeof loadSettings === "function" ? loadSettings() : null) || {};
    const timerEnabled = settings.timerEnabled !== false;
    const timerSeconds = Number.isFinite(settings.timerSeconds) ? settings.timerSeconds : 30;

    const modeKeyMap = {
        clasico: "classic",
        diario: "daily",
        rapido: "fast",
        aeropuertos: "airports",
        hospitales: "hospitals",
        trivial: "trivia",
        trivialGlobal: "trivialGlobal",
        maraton: "marathon",
        banderas: "flags"
    };

    const modeKey = modeKeyMap[mode] || "classic";
    let modeLabel = t(`tutorial.modeLabel.${modeKey}`);
    let subtitle = t(`${modeKey}.subtitle`);
    let visualText = t(`${modeKey}.visual`);

    let steps = [
        { title: t(`${modeKey}.step1`), desc: t(`${modeKey}.step1.desc`) },
        { title: t(`${modeKey}.step2`), desc: t(`${modeKey}.step2.desc`) },
        { title: t(`${modeKey}.step3`), desc: t(`${modeKey}.step3.desc`) }
    ];

    let stats = [];
    if (modeKey === "daily") {
        stats = [
            { value: "5", label: t("classic.rounds") },
            { value: "24 h", label: t("daily.once") },
            { value: `${leerReto()?.racha ?? 0}`, label: t("daily.streakLabel") }
        ];
    } else if (modeKey === "classic") {
        stats = [
            { value: "5", label: t("classic.rounds") },
            { value: "∞", label: t("classic.unlimited") },
            { value: "📍", label: t("classic.locations") }
        ];
    } else if (modeKey === "fast") {
        stats = [
            { value: timerEnabled ? `${timerSeconds}s` : "∞", label: t("fast.timePerRound") },
            { value: "5", label: t("fast.totalRounds") },
            { value: "⚡", label: t("fast.challenge") }
        ];
    } else if (modeKey === "airports") {
        stats = [
            { value: "5", label: t("classic.rounds") },
            { value: `${AIRPORTS.length}`, label: t("airports.total") },
            { value: "✈️", label: t("airports.specialized") }
        ];
    } else if (modeKey === "hospitals") {
        stats = [
            { value: "5", label: t("classic.rounds") },
            { value: `${HOSPITALES.length}`, label: t("hospitals.total") },
            { value: "🏥", label: t("hospitals.specialized") }
        ];
    } else if (modeKey === "trivia") {
        stats = [
            { value: "10", label: t("trivia.totalQuestions") },
            { value: "10 pts", label: t("trivia.points") },
            { value: "🧠", label: t("trivia.knowledge") }
        ];
    } else if (modeKey === "trivialGlobal") {
        stats = [
            { value: "5", label: t("trivialGlobal.totalRounds") },
            { value: "10 pts", label: t("trivialGlobal.points") },
            { value: "🌍", label: t("trivialGlobal.knowledge") }
        ];
    } else if (modeKey === "marathon") {
        stats = [
            { value: "3 ❤️", label: t("marathon.totalLives") },
            { value: "∞", label: t("marathon.noLimit") },
            { value: "🏃", label: t("marathon.hold") }
        ];
    } else if (modeKey === "flags") {
        stats = [
            { value: "10", label: t("flags.questions") },
            { value: "10 pts", label: t("flags.perHit") },
            { value: "🏳️", label: t("flags.world") }
        ];
    }

    tutorialModeLabel.textContent = modeLabel;
    tutorialSubtitle.textContent = subtitle;
    tutorialVisualText.textContent = visualText;

    // Generar pasos
    tutorialStepsContainer.innerHTML = steps.map((step, index) => `
        <div class="tutorial-step">
            <div class="step-number">${index + 1}</div>
            <div class="step-text">
                <h4>${step.title}</h4>
                <p>${step.desc}</p>
            </div>
        </div>
    `).join("");

    // Generar estadísticas
    tutorialStatsContainer.innerHTML = stats.map(stat => `
        <div class="stat-item">
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join("");

    if (tutorialTimerSettings && tutorialTimerSlider && tutorialTimerValue) {
        if (modeKey === "fast") {
            tutorialTimerSettings.classList.add("active");
            tutorialTimerSlider.value = timerSeconds;
            tutorialTimerValue.textContent = `${timerSeconds}s`;

            const statValueEl = tutorialStatsContainer.querySelector(".stat-item .stat-value");
            if (statValueEl) {
                statValueEl.textContent = timerEnabled ? `${timerSeconds}s` : "∞";
            }

            tutorialTimerSlider.oninput = (event) => {
                const nextSeconds = parseInt(event.target.value, 10);
                tutorialTimerValue.textContent = `${nextSeconds}s`;

                if (statValueEl) {
                    statValueEl.textContent = `${nextSeconds}s`;
                }

                const updated = { ...settings, timerSeconds: nextSeconds };
                window.gameSettings = updated;
                if (typeof saveSettings === "function") {
                    saveSettings(updated);
                }
            };
        } else {
            tutorialTimerSettings.classList.remove("active");
        }
    }

    if (typeof initTutorialPreviewMap === "function") {
        initTutorialPreviewMap();
    }
}

function updateCurrentModeLabel(mode) {
    const claves = {
        diario: "mode.daily", clasico: "mode.classic", rapido: "mode.fast", aeropuertos: "mode.airports",
        hospitales: "mode.hospitals", trivial: "mode.trivia", trivialGlobal: "mode.trivialGlobal",
        maraton: "mode.marathon", banderas: "mode.flags"
    };
    document.getElementById("current-mode-label").textContent = t(claves[mode]);
}
