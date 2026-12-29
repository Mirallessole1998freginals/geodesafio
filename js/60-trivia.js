// ===== TRIVIA MODE =====

// Variable global para trackear el modo de trivial activo
let activeTrivialMode = null;
// Preguntas barajadas de la partida: así no se repite ninguna
let triviaDeck = [];

function cleanupTrivia() {
    clearTimeout(trivialTimeout);
    triviaDeck = [];
    trivialCurrent = 0;
    trivialScore = 0;
    trivialAnswered = false;
    currentTriviaSubmode = null;
}

// Deja la caja de preguntas como nueva: la pantalla de resultados le cambia el estilo
function resetQuestionBox() {
    const questionEl = document.getElementById("trivial-question");
    const media = document.getElementById("trivial-media");
    const progressFill = document.getElementById("trivial-progress-fill");
    if (questionEl) questionEl.removeAttribute("style");
    if (media) media.style.display = "none";
    if (progressFill) progressFill.style.width = "0%";
}

function getTriviaPool(submode) {
    if (submode !== "aleatorio" && typeof TRIVIA_MODES !== "undefined" && Object.hasOwn(TRIVIA_MODES, submode)) {
        return TRIVIA_MODES[submode];
    }
    return typeof TRIVIA_ALEATORIO_50 !== "undefined" ? TRIVIA_ALEATORIO_50 : [];
}

function initTriviaModeSelection() {
    const trivialSelector = document.getElementById("trivial-submode-select");
    const trivialQuestionBox = document.getElementById("trivial-question-box");

    document.getElementById("trivia-aviso-idioma").hidden = currentLanguage === "es";
    if (trivialSelector) {
        trivialSelector.style.display = "flex";
    }
    if (trivialQuestionBox) {
        trivialQuestionBox.style.display = "none";
    }
}

function startTriviaWithSubmode(submode) {
    // Limpiar estado del Trivial Global si estaba activo
    if (typeof cleanupTrivialGlobal === "function") {
        cleanupTrivialGlobal();
    }
    clearTimeout(trivialTimeout);
    resetQuestionBox();
    activeTrivialMode = "trivia";
    triviaDeck = shuffle(getTriviaPool(submode)).slice(0, trivialRounds);
    currentTriviaSubmode = submode;
    trivialCurrent = 0;
    trivialScore = 0;
    trivialAnswered = false;

    // Ocultar selector y mostrar caja de preguntas
    const trivialSelector = document.getElementById("trivial-submode-select");
    const trivialQuestionBox = document.getElementById("trivial-question-box");

    if (trivialSelector) {
        trivialSelector.style.display = "none";
    }
    if (trivialQuestionBox) {
        trivialQuestionBox.style.display = "block";
    }

    // Cargar primera pregunta
    loadAndShowNextTriviaQuestion();
}

function loadAndShowNextTriviaQuestion() {
    trivialCurrent++;

    if (triviaDeck.length === 0) {
        console.error("No hay preguntas para el submodo:", currentTriviaSubmode);
        return;
    }
    if (trivialCurrent > triviaDeck.length) {
        showTriviaResults();
        return;
    }

    // Resetear estado
    trivialAnswered = false;

    const currentQuestion = triviaDeck[trivialCurrent - 1];

    // Actualizar UI
    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");
    const scoreEl = document.getElementById("trivial-score");
    const counterEl = document.getElementById("trivial-counter");

    if (questionEl) {
        questionEl.textContent = currentQuestion.question;
    }

    if (scoreEl) {
        scoreEl.textContent = trivialScore;
    }

    if (counterEl) {
        counterEl.textContent = `${trivialCurrent}/${triviaDeck.length}`;
    }
    const progressFill = document.getElementById("trivial-progress-fill");
    if (progressFill) progressFill.style.width = `${(trivialCurrent / triviaDeck.length) * 100}%`;

    // Generar botones de opciones
    if (optionsContainer) {
        optionsContainer.innerHTML = "";
        // Orden aleatorio: la posición no debe dar pistas
        shuffle(currentQuestion.options.map((option, index) => ({ option, index }))).forEach(({ option, index }) => {
            const btn = document.createElement("button");
            btn.className = "trivia-option-btn";
            btn.textContent = option;
            btn.dataset.index = index;
            btn.dataset.correct = (index === currentQuestion.correctIndex);

            btn.addEventListener("click", function () {
                if (!trivialAnswered) {
                    handleTriviaAnswer(index, index === currentQuestion.correctIndex, this);
                }
            });

            optionsContainer.appendChild(btn);
        });
    }

}

function handleTriviaAnswer(answerIndex, isCorrect, buttonElement) {
    if (trivialAnswered) return;

    trivialAnswered = true;

    // Marcar visualmente la respuesta seleccionada
    const allButtons = document.querySelectorAll(".trivia-option-btn");
    allButtons.forEach((btn) => {
        btn.disabled = true;
        const btnIndex = parseInt(btn.dataset.index);
        if (btnIndex === answerIndex) {
            if (isCorrect) {
                btn.style.backgroundColor = "#10b981";
                btn.style.borderColor = "#059669";
                btn.classList.add("answer-correct");
            } else {
                btn.style.backgroundColor = "#ef4444";
                btn.style.borderColor = "#dc2626";
                btn.classList.add("answer-wrong");
            }
        }
        // Mostrar la respuesta correcta
        if (btn.dataset.correct === "true" && btnIndex !== answerIndex) {
            btn.classList.add("answer-reveal");
            btn.style.backgroundColor = "#10b981";
            btn.style.borderColor = "#059669";
        } else if (btnIndex !== answerIndex) {
            btn.style.opacity = "0.4";
        }
    });

    if (isCorrect) {
        trivialScore += 10;
        const scoreEl = document.getElementById("trivial-score");
        if (scoreEl) {
            scoreEl.textContent = trivialScore;
        }
    }


    // Pasar a la siguiente pregunta después de un delay
    trivialTimeout = setTimeout(loadAndShowNextTriviaQuestion, 2000);
}

function showTriviaResults() {

    const trivialQuestionBox = document.getElementById("trivial-question-box");
    if (trivialQuestionBox) {
        trivialQuestionBox.style.display = "none";
    }

    // Crear o actualizar pantalla de resultados
    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");

    if (trivialQuestionBox) {
        trivialQuestionBox.style.display = "block";
    }

    if (questionEl) {
        questionEl.textContent = t("trivia.done");
        questionEl.style.textAlign = "center";
        questionEl.style.fontSize = "2rem";
        questionEl.style.color = "#10b981";
    }

    if (optionsContainer) {
        const percentage = (trivialScore / (triviaDeck.length * 10)) * 100;
        let message = "";
        let emoji = "";

        if (percentage >= 80) {
            message = t("trivia.result.excellent");
            emoji = "🏆";
        } else if (percentage >= 60) {
            message = t("trivia.result.good");
            emoji = "🎉";
        } else if (percentage >= 40) {
            message = t("trivia.result.ok");
            emoji = "👍";
        } else {
            message = t("trivia.result.low");
            emoji = "📚";
        }

        optionsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; grid-column: 1 / -1;">
                <div style="font-size: 4rem; margin-bottom: 20px;">${emoji}</div>
                <div style="font-size: 3rem; font-weight: bold; color: #b07f22; margin-bottom: 20px;">
                    ${trivialScore} / ${triviaDeck.length * 10}
                </div>
                <div style="font-size: 1.4rem; color: #10283a; margin-bottom: 30px;">
                    ${message}
                </div>
                <div style="font-size: 1.1rem; color: #4a6475;">
                    ${t("trivialGlobal.result.percentage")}: ${percentage.toFixed(0)}%
                </div>
            </div>
        `;
        const submode = currentTriviaSubmode;
        const restartBtn = document.createElement("button");
        restartBtn.className = "primary-btn";
        restartBtn.textContent = t("trivialGlobal.result.playAgain");
        restartBtn.style.gridColumn = "1 / -1";
        restartBtn.addEventListener("click", () => startTriviaWithSubmode(submode));
        optionsContainer.appendChild(restartBtn);
    }
}

// Trivia mode functions are defined above and event listeners are in 99-main.js
