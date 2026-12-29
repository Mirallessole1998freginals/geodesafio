// ===== MAIN INITIALIZATION & EVENT LISTENERS =====

// Inicializar referencias a pantallas cuando el documento está listo
document.addEventListener("DOMContentLoaded", () => {
    // Inicializar referencias a pantallas
    initializeScreenReferences();

    // Inicializar controles del mini mapa
    initGuessMapControls();

    // Mostrar pantalla inicial (bienvenida)
    showScreen(screenWelcome);
    actualizarEstadoBotones();

    // Referencias a botones
    const btnStartFromWelcome = document.getElementById("btn-start-from-welcome");
    const btnBackToHome = document.getElementById("btn-back-to-home");
    const btnBackToModes = document.getElementById("btn-back-to-modes");
    const btnStartGame = document.getElementById("btn-start-game");
    const btnCenterMap = document.getElementById("btn-center-map");
    const btnConfirmGuess = document.getElementById("btn-confirm-guess");
    const btnRestartGame = document.getElementById("btn-restart-game");
    const btnBackToModesFromGame = document.getElementById("btn-back-to-modes-from-game");
    const modeButtons = document.querySelectorAll(".mode-btn");

    // Back to home
    if (btnBackToHome) {
        btnBackToHome.addEventListener("click", () => window.location.href = "index.html");
    }

    // Botón de continuar desde pantalla de bienvenida
    if (btnStartFromWelcome) {
        btnStartFromWelcome.addEventListener("click", () => showScreen(screenModes));
    }

    // Mode selection
    modeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Ignorar el botón de ajustes que también tiene la clase mode-btn
            if (btn.id === 'btn-open-settings') {
                return;
            }


            // Verificar que los datos estén cargados
            if (!datosCompletos) {
                alert('⚠️ Error: Los datos del juego no se han cargado correctamente.\n\nMunicipios: ' + MUNICIPIOS.length + '\nAeropuertos: ' + AIRPORTS.length + '\n\nPor favor, recarga la página.');
                return;
            }

            currentMode = btn.dataset.mode;
            const retoHecho = currentMode === "diario" ? leerReto() : null;
            if (retoHecho && retoHecho.fecha === fechaReto()) {
                mostrarResumenReto(retoHecho);
                return;
            }
            syncDatasetForMode(currentMode);
            updateTutorialForMode(currentMode);
            mostrarSelectorZona(currentMode);
            showScreen(screenTutorial);
        });
    });

    // Back to modes from tutorial
    if (btnBackToModes) {
        btnBackToModes.addEventListener("click", () => showScreen(screenModes));
    }

    // Start game
    if (btnStartGame) {
        btnStartGame.addEventListener("click", async () => {

            // Verificación estricta de datos antes de iniciar
            if (!datosCompletos) {
                alert('⚠️ Error crítico: Los datos no están completamente cargados.\n\nNo se puede iniciar el juego. Por favor, recarga la página.');
                console.error('Intento de iniciar juego sin datos completos');
                return;
            }


            // La dificultad puede haber cambiado desde que se eligió el modo
            syncDatasetForMode(currentMode);
            updateCurrentModeLabel(currentMode);

            if (currentMode === "trivial") {
                showScreen(screenTrivial);
                if (typeof setTrivialHeaderTitle === "function") {
                    setTrivialHeaderTitle(t("trivia.title"));
                }
                // Dar tiempo a que la pantalla se renderice
                setTimeout(() => {
                    initTriviaModeSelection();
                }, 100);
                return;
            }

            if (currentMode === "banderas") {
                showScreen(screenTrivial);
                setTimeout(() => {
                    if (typeof startBanderasGame === "function") {
                        startBanderasGame();
                    }
                }, 100);
                return;
            }

            if (currentMode === "trivialGlobal") {
                showScreen(screenTrivial);
                if (typeof setTrivialHeaderTitle === "function") {
                    setTrivialHeaderTitle(t("trivialGlobal.title"));
                }
                setTimeout(() => {
                    if (typeof startTrivialGlobalGame === "function") {
                        startTrivialGlobalGame();
                    }
                }, 100);
                return;
            }


            if (!currentDataset || currentDataset.length === 0) {
                console.error(`❌ No hay datos para el modo ${currentMode}`);
                const roundMessage = document.getElementById("round-message");
                roundMessage.textContent = t("game.noData");
                return;
            }

            // Evita dos partidas a la vez con un doble clic
            btnStartGame.disabled = true;
            showScreen(screenGame);
            await initMaps();
            btnStartGame.disabled = false;
            aplicarSensibilidadZoom();

            // Iniciar el juego según el modo seleccionado
            if (currentMode === "clasico" || currentMode === "diario" || currentMode === "aeropuertos" || currentMode === "hospitales") {
                startClassicGame();
            } else if (currentMode === "rapido") {
                startQuickGame();
            } else if (currentMode === "maraton") {
                startMaratonGame();
            }
        });
    } else {
        console.error("❌ No se encontró el botón btnStartGame");
    }

    // Back to modes from game
    if (btnBackToModesFromGame) {
        btnBackToModesFromGame.addEventListener("click", () => {
            const settings = window.gameSettings || loadSettings();
            const enCurso = currentRound > 0 && !partidaTerminada;
            if (settings.confirmExit && enCurso && !confirm(t("game.confirmExit"))) {
                return;
            }
            clearGameData();
            restaurarBotonesJuego();
            showScreen(screenModes);
        });
    }

    document.getElementById("zona-select").addEventListener("change", (e) => {
        zonaActual = e.target.value;
    });
    document.getElementById("btn-pista").addEventListener("click", pedirPista);

    // Intro confirma o pasa a la siguiente ronda; si hay un botón enfocado, manda el botón
    document.addEventListener("keydown", (e) => {
        const enJuego = screenGame.classList.contains("active") && !document.getElementById("summary-overlay");
        if (e.key === "Enter" && !e.repeat && enJuego && !e.target.closest("button, a, select, input")) confirmGuess();
    });

    // Restart game
    if (btnRestartGame) {
        btnRestartGame.addEventListener("click", restartGame);
    }

    // Center map
    if (btnCenterMap) {
        btnCenterMap.addEventListener("click", centerMapOnTarget);
    }

    // Confirm guess
    if (btnConfirmGuess) {
        btnConfirmGuess.addEventListener("click", confirmGuess);
    }

    // ===== TRIVIAL SUBMODE SELECTION LISTENERS =====
    document.querySelectorAll('.trivial-submode-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const submode = this.dataset.submode;
            startTriviaWithSubmode(submode);
        });
    });

    // Back button en selector de submodo - usando event delegation
    document.addEventListener('click', function (e) {
        const target = e.target.closest('#btn-trivial-submode-back');
        if (target) {
            showScreen(screenModes);
        }
    });

    // Back button en pregunta de trivial - usando event delegation
    document.addEventListener('click', function (e) {
        const target = e.target.closest('#btn-trivial-back-question');
        if (target) {
            clearTimeout(trivialTimeout);
            // Banderas y Trivial Global no tienen selector de submodo
            if (currentMode === "banderas" || currentMode === "trivialGlobal") {
                cleanupTrivialGlobal();
                showScreen(screenModes);
                return;
            }
            initTriviaModeSelection();
        }
    });

    // ===== CREDITS MODAL =====
    const creditsModal = document.getElementById('credits-modal');
    const btnOpenCreditsModal = document.getElementById('btn-open-credits-modal');
    const btnCreditsModalClose = document.getElementById('credits-modal-close');

    if (btnOpenCreditsModal) {
        btnOpenCreditsModal.addEventListener('click', () => {
            creditsModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (btnCreditsModalClose) {
        btnCreditsModalClose.addEventListener('click', () => {
            creditsModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Cerrar modal al hacer clic fuera
    if (creditsModal) {
        creditsModal.addEventListener('click', (e) => {
            if (e.target === creditsModal) {
                creditsModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Cerrar con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && creditsModal.classList.contains('active')) {
                creditsModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

});
