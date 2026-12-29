// ===== TRIVIAL GLOBAL MODE =====

const TRIVIAL_GLOBAL_ROUNDS = 5;
const TRIVIAL_GLOBAL_POINTS_PER = 10;
const TRIVIAL_GLOBAL_CONTINENTS = ["AF", "AS", "EU", "NA", "SA", "OC"];
const TRIVIAL_GLOBAL_TYPES = [
    "countryCapital",
    "flagCountry",
    "countryContinent",
    "neighbors",
    "capitalCountry"
];

const trivialGlobalState = {
    data: [],
    dataMap: new Map(),
    ready: false,
    currentRound: 0,
    score: 0,
    usedIso2: new Set(),
    answered: false,
    lastType: null,
    questionTypeQueue: [] // Cola de tipos de preguntas mezclados
};

function cleanupTrivialGlobal() {
    stopBanderasGame();
    clearTimeout(trivialTimeout);
    trivialGlobalState.currentRound = 0;
    trivialGlobalState.score = 0;
    trivialGlobalState.usedIso2.clear();
    trivialGlobalState.answered = false;
    trivialGlobalState.lastType = null;
    trivialGlobalState.questionTypeQueue = [];
}

function setTrivialHeaderTitle(text) {
    const header = document.querySelector("#screen-trivial .trivial-header h2");
    if (header) {
        header.textContent = text;
    }
}

// El navegador ya sabe los nombres de país en cada idioma
function nombrePais(p) {
    if (currentLanguage === "es") return p.nombre;
    return new Intl.DisplayNames([currentLanguage], { type: "region" }).of(p.iso2.toUpperCase());
}

// Los datos se cargan con el resto de scripts: no hace falta ninguna petición
async function loadTrivialGlobalData() {
    const paises = typeof PAISES_DATA !== "undefined" && Array.isArray(PAISES_DATA) ? PAISES_DATA : [];
    trivialGlobalState.data = paises.map((p) => ({
        name_es: nombrePais(p),
        capital: currentLanguage === "en" ? p.capitalEn : p.capital,
        continent: p.continente,
        dosContinentes: p.dosContinentes === true,
        iso2: p.iso2,
        neighbors: p.vecinos
    }));
    trivialGlobalState.dataMap = new Map(trivialGlobalState.data.map((c) => [c.iso2, c]));
    trivialGlobalState.ready = trivialGlobalState.data.length > 0;
}

function startTrivialGlobalGame() {
    // Limpiar estado del Trivial normal si estaba activo
    if (typeof cleanupTrivia === "function") {
        cleanupTrivia();
    }
    activeTrivialMode = "trivialGlobal";
    cleanupTrivialGlobal();
    resetQuestionBox();
    trivialGlobalState.answered = false;
    trivialGlobalState.lastType = null;
    trivialGlobalState.questionTypeQueue = [];

    const scoreEl = document.getElementById("trivial-score");
    const counterEl = document.getElementById("trivial-counter");
    const progressFill = document.getElementById("trivial-progress-fill");
    const questionEl = document.getElementById("trivial-question");

    if (scoreEl) scoreEl.textContent = "0";
    if (counterEl) counterEl.textContent = `0/${TRIVIAL_GLOBAL_ROUNDS}`;
    if (progressFill) progressFill.style.width = "0%";
    if (questionEl) {
        questionEl.textContent = t("trivialGlobal.loading");
        questionEl.style.textAlign = "";
        questionEl.style.fontSize = "";
        questionEl.style.color = "";
    }

    const submodeSelect = document.getElementById("trivial-submode-select");
    const questionBox = document.getElementById("trivial-question-box");

    if (submodeSelect) submodeSelect.style.display = "none";
    if (questionBox) {
        questionBox.style.display = "block";
        questionBox.classList.add("active");
    }

    loadTrivialGlobalData().then(() => {
        if (!trivialGlobalState.ready) {
            if (questionEl) {
                questionEl.textContent = t("trivialGlobal.errorData");
            }
            return;
        }
        showNextTrivialGlobalQuestion();
    });
}

function showNextTrivialGlobalQuestion() {
    if (trivialGlobalState.currentRound >= TRIVIAL_GLOBAL_ROUNDS) {
        showTrivialGlobalResults();
        return;
    }

    trivialGlobalState.currentRound += 1;
    trivialGlobalState.answered = false;

    const counterEl = document.getElementById("trivial-counter");
    const progressFill = document.getElementById("trivial-progress-fill");

    if (counterEl) {
        counterEl.textContent = `${trivialGlobalState.currentRound}/${TRIVIAL_GLOBAL_ROUNDS}`;
    }
    if (progressFill) {
        const progress = (trivialGlobalState.currentRound / TRIVIAL_GLOBAL_ROUNDS) * 100;
        progressFill.style.width = `${progress}%`;
    }

    let question = null;
    for (let i = 0; i < 12; i++) {
        question = buildTrivialGlobalQuestion();
        if (question) break;
    }

    if (!question) {
        const questionEl = document.getElementById("trivial-question");
        if (questionEl) questionEl.textContent = t("trivialGlobal.errorData");
        return;
    }

    renderTrivialGlobalQuestion(question);
}

function buildTrivialGlobalQuestion() {
    // Si la cola está vacía, crear una nueva mezclando todos los tipos
    if (trivialGlobalState.questionTypeQueue.length === 0) {
        trivialGlobalState.questionTypeQueue = shuffle(TRIVIAL_GLOBAL_TYPES.slice());
    }

    // Tomar el siguiente tipo de la cola
    let type = trivialGlobalState.questionTypeQueue.shift();

    // Evitar repetir el tipo de la pregunta anterior
    if (type === trivialGlobalState.lastType && trivialGlobalState.questionTypeQueue.length > 0) {
        // Poner este tipo al final y tomar el siguiente
        trivialGlobalState.questionTypeQueue.push(type);
        type = trivialGlobalState.questionTypeQueue.shift();
    }

    trivialGlobalState.lastType = type;

    if (type === "countryCapital") {
        const country = pickCountry((c) => c.capital);
        if (!country) return null;

        const options = buildCapitalOptions(country);
        if (!options) return null;

        return {
            text: formatI18n("trivialGlobal.question.countryCapital", { country: country.name_es }),
            options,
            correctIndex: options.indexOf(country.capital),
            flagIso2: country.iso2
        };
    }

    if (type === "flagCountry") {
        const country = pickCountry((c) => c.name_es);
        if (!country) return null;

        const options = buildCountryNameOptions(country, 3);
        if (!options) return null;

        return {
            text: t("trivialGlobal.question.flagCountry"),
            options,
            correctIndex: options.indexOf(country.name_es),
            flagIso2: country.iso2
        };
    }

    if (type === "countryContinent") {
        const country = pickCountry((c) => c.continent && !c.dosContinentes);
        if (!country) return null;

        const options = TRIVIAL_GLOBAL_CONTINENTS.map((c) => t(`continent.${c}`));
        return {
            text: formatI18n("trivialGlobal.question.countryContinent", { country: country.name_es }),
            options,
            correctIndex: TRIVIAL_GLOBAL_CONTINENTS.indexOf(country.continent),
            flagIso2: null
        };
    }

    if (type === "neighbors") {
        const country = pickCountry((c) => Array.isArray(c.neighbors) && c.neighbors.length > 0);
        if (!country) return null;

        const neighborsValid = country.neighbors.filter((n) => trivialGlobalState.dataMap.has(n));
        if (neighborsValid.length === 0) return null;

        const correctNeighborIso2 = neighborsValid[Math.floor(Math.random() * neighborsValid.length)];
        const correctNeighbor = trivialGlobalState.dataMap.get(correctNeighborIso2);
        if (!correctNeighbor) return null;

        const options = buildNeighborOptions(country, correctNeighbor);
        if (!options) return null;

        return {
            text: formatI18n("trivialGlobal.question.neighbors", { country: country.name_es }),
            options,
            correctIndex: options.indexOf(correctNeighbor.name_es),
            flagIso2: null
        };
    }

    if (type === "capitalCountry") {
        const country = pickCountry((c) => c.capital);
        if (!country) return null;

        const options = buildCountryNameOptions(country, 3, country.continent);
        if (!options) return null;

        return {
            text: formatI18n("trivialGlobal.question.capitalCountry", { capital: country.capital }),
            options,
            correctIndex: options.indexOf(country.name_es),
            flagIso2: null
        };
    }

    return null;
}

function pickCountry(filterFn) {
    const data = trivialGlobalState.data;
    if (!data.length) return null;

    const unusedPool = data.filter((c) => filterFn(c) && !trivialGlobalState.usedIso2.has(c.iso2));
    let pool = unusedPool.length ? unusedPool : data.filter(filterFn);

    if (!pool.length) return null;

    const selected = pool[Math.floor(Math.random() * pool.length)];
    trivialGlobalState.usedIso2.add(selected.iso2);
    return selected;
}

function buildCapitalOptions(country) {
    if (!country.capital) return null;

    // Mezclar estrategias: 60% mismo continente, 40% aleatorio global
    const useSameContinentStrategy = Math.random() < 0.6;

    let distractors = [];

    if (useSameContinentStrategy) {
        const sameContinent = trivialGlobalState.data.filter(
            (c) =>
                c.continent === country.continent &&
                c.capital &&
                c.capital !== country.capital &&
                c.iso2 !== country.iso2
        );

        distractors = pickRandomUnique(
            sameContinent.map((c) => c.capital),
            3
        );
    }

    // Si no hay suficientes, completar con pool global
    if (distractors.length < 3) {
        const globalPool = trivialGlobalState.data
            .filter((c) => c.capital && c.capital !== country.capital && c.iso2 !== country.iso2)
            .map((c) => c.capital);
        fillRandomUnique(distractors, globalPool, 3);
    }

    if (distractors.length < 3) return null;

    const options = shuffle([country.capital, ...distractors]);
    return options;
}

function buildCountryNameOptions(country, count, continent = null) {
    // Si se especifica continente, añadir variación: 70% mismo continente, 30% mezclar
    let pool;
    if (continent && Math.random() < 0.7) {
        pool = trivialGlobalState.data
            .filter((c) => c.iso2 !== country.iso2 && c.continent === continent)
            .map((c) => c.name_es);
    } else {
        pool = trivialGlobalState.data
            .filter((c) => c.iso2 !== country.iso2 && (!continent || c.continent === continent))
            .map((c) => c.name_es);
    }

    const distractors = pickRandomUnique(pool, count);
    if (distractors.length < count) {
        const globalPool = trivialGlobalState.data
            .filter((c) => c.iso2 !== country.iso2)
            .map((c) => c.name_es);
        fillRandomUnique(distractors, globalPool, count);
    }

    if (distractors.length < count) return null;

    return shuffle([country.name_es, ...distractors]);
}

function buildNeighborOptions(country, correctNeighbor) {
    // Estrategia mixta: 50% mismo continente, 50% aleatorio
    let pool;
    if (Math.random() < 0.5) {
        pool = trivialGlobalState.data
            .filter((c) =>
                c.continent === country.continent &&
                c.iso2 !== country.iso2 &&
                !country.neighbors.includes(c.iso2)
            )
            .map((c) => c.name_es);
    } else {
        pool = trivialGlobalState.data
            .filter((c) => c.iso2 !== country.iso2 && !country.neighbors.includes(c.iso2))
            .map((c) => c.name_es);
    }

    const distractors = pickRandomUnique(pool, 3);

    if (distractors.length < 3) {
        const globalPool = trivialGlobalState.data
            .filter((c) => c.iso2 !== country.iso2 && !country.neighbors.includes(c.iso2))
            .map((c) => c.name_es);
        fillRandomUnique(distractors, globalPool, 3);
    }

    if (distractors.length < 3) return null;

    return shuffle([correctNeighbor.name_es, ...distractors]);
}

function renderTrivialGlobalQuestion(question) {
    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");
    const scoreEl = document.getElementById("trivial-score");
    const flagWrapper = document.getElementById("trivial-media");
    const flagEl = document.getElementById("trivial-flag");

    if (questionEl) questionEl.textContent = question.text;
    if (scoreEl) scoreEl.textContent = trivialGlobalState.score;

    if (flagWrapper && flagEl) {
        if (question.flagIso2) {
            flagEl.src = getLocalFlagPath(question.flagIso2);
            flagEl.alt = "Bandera"; // sin el código: daría la respuesta
            flagWrapper.style.display = "flex";
        } else {
            flagWrapper.style.display = "none";
            flagEl.removeAttribute("src");
            flagEl.alt = "";
        }
    }

    if (optionsContainer) {
        optionsContainer.innerHTML = "";
        question.options.forEach((option, index) => {
            const btn = document.createElement("button");
            btn.className = "trivia-option-btn";
            btn.textContent = option;
            btn.dataset.index = index;
            btn.dataset.correct = String(index === question.correctIndex);

            btn.addEventListener("click", function () {
                handleTrivialGlobalAnswer(index, index === question.correctIndex, this);
            });

            optionsContainer.appendChild(btn);
        });
    }
}

function handleTrivialGlobalAnswer(answerIndex, isCorrect, buttonElement) {
    if (trivialGlobalState.answered) return;
    trivialGlobalState.answered = true;

    const allButtons = document.querySelectorAll(".trivia-option-btn");
    allButtons.forEach((btn) => {
        btn.disabled = true;
        const isAnswer = parseInt(btn.dataset.index, 10) === answerIndex;
        const isRight = btn.dataset.correct === "true";

        if (isAnswer) {
            if (isCorrect) {
                btn.style.backgroundColor = "#10b981";
                btn.style.borderColor = "#059669";
            } else {
                btn.style.backgroundColor = "#ef4444";
                btn.style.borderColor = "#dc2626";
            }
        }

        if (isRight) {
            btn.style.backgroundColor = "#10b981";
            btn.style.borderColor = "#059669";
            btn.style.opacity = "1";
        } else if (!isAnswer) {
            btn.style.opacity = "0.5";
        }
    });

    if (isCorrect) {
        trivialGlobalState.score += TRIVIAL_GLOBAL_POINTS_PER;
        const scoreEl = document.getElementById("trivial-score");
        if (scoreEl) scoreEl.textContent = trivialGlobalState.score;
    }

    trivialTimeout = setTimeout(showNextTrivialGlobalQuestion, 2000);
}

function showTrivialGlobalResults() {
    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");
    const flagWrapper = document.getElementById("trivial-media");
    const flagEl = document.getElementById("trivial-flag");

    if (flagWrapper && flagEl) {
        flagWrapper.style.display = "none";
        flagEl.removeAttribute("src");
        flagEl.alt = "";
    }

    if (questionEl) {
        questionEl.textContent = t("trivialGlobal.result.title");
        questionEl.style.textAlign = "center";
        questionEl.style.fontSize = "2rem";
        questionEl.style.color = "#10b981";
    }

    if (optionsContainer) {
        const maxScore = TRIVIAL_GLOBAL_ROUNDS * TRIVIAL_GLOBAL_POINTS_PER;
        const percentage = (trivialGlobalState.score / maxScore) * 100;
        let message = t("trivialGlobal.result.low");
        let stars = 0;

        if (percentage >= 80) {
            message = t("trivialGlobal.result.excellent");
            stars = 3;
        } else if (percentage >= 60) {
            message = t("trivialGlobal.result.good");
            stars = 2;
        } else if (percentage >= 40) {
            message = t("trivialGlobal.result.ok");
            stars = 1;
        }

        const starRow = "★".repeat(stars) + "☆".repeat(3 - stars);

        optionsContainer.innerHTML = `
            <div style="text-align: center; padding: 30px; grid-column: 1 / -1;">
                <div class="trivial-stars">${starRow}</div>
                <div style="font-size: 2.6rem; font-weight: bold; color: #b07f22; margin-bottom: 18px;">
                    ${trivialGlobalState.score} / ${maxScore}
                </div>
                <div style="font-size: 1.4rem; color: #111827; margin-bottom: 22px;">
                    ${message}
                </div>
                <div style="font-size: 1.1rem; color: rgba(17, 24, 39, 0.7); margin-bottom: 18px;">
                    ${t("trivialGlobal.result.percentage")}: ${percentage.toFixed(0)}%
                </div>
            </div>
        `;

        const restartBtn = document.createElement("button");
        restartBtn.className = "primary-btn";
        restartBtn.textContent = t("trivialGlobal.result.playAgain");
        restartBtn.style.gridColumn = "1 / -1";
        restartBtn.addEventListener("click", () => {
            startTrivialGlobalGame();
        });
        optionsContainer.appendChild(restartBtn);
    }
}

function shuffle(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function pickRandomUnique(pool, count) {
    const result = [];
    fillRandomUnique(result, pool, count);
    return result;
}

function fillRandomUnique(result, pool, count) {
    const uniquePool = Array.from(new Set(pool));
    while (result.length < count && uniquePool.length > 0) {
        const index = Math.floor(Math.random() * uniquePool.length);
        result.push(uniquePool.splice(index, 1)[0]);
    }
}

// ===== MODO BANDERAS =====

const BANDERAS_ROUNDS = 10;
const BANDERAS_SECONDS = 15;
const banderasState = {
    currentRound: 0,
    score: 0,
    answered: false,
    timer: null,
    nextRoundTimeout: null,
    timeLeft: 0,
    usedIso2: new Set()
};

function stopBanderasGame() {
    clearInterval(banderasState.timer);
    clearTimeout(banderasState.nextRoundTimeout);
    document.getElementById("trivial-flag-img")?.remove();
}

async function startBanderasGame() {
    if (typeof cleanupTrivialGlobal === "function") cleanupTrivialGlobal();
    banderasState.currentRound = 0;
    banderasState.score = 0;
    banderasState.answered = false;
    banderasState.usedIso2 = new Set();
    resetQuestionBox();

    // Ocultar la bandera de Trivial Global y reiniciar la barra de progreso
    const media = document.getElementById("trivial-media");
    if (media) media.style.display = "none";
    const progressFill = document.getElementById("trivial-progress-fill");
    if (progressFill) progressFill.style.width = "0%";

    if (typeof setTrivialHeaderTitle === "function") {
        setTrivialHeaderTitle(t("mode.flags"));
    }

    // Asegurarse de que los datos están cargados
    await loadTrivialGlobalData();

    if (!trivialGlobalState.ready) {
        const questionEl = document.getElementById("trivial-question");
        if (questionEl) questionEl.textContent = t("trivialGlobal.errorData");
        return;
    }

    // Ocultar selector de submodo, mostrar caja de preguntas
    const trivialSelector = document.getElementById("trivial-submode-select");
    const trivialQuestionBox = document.getElementById("trivial-question-box");
    if (trivialSelector) trivialSelector.style.display = "none";
    if (trivialQuestionBox) trivialQuestionBox.style.display = "block";

    nextBanderasRound();
}

function nextBanderasRound() {
    banderasState.currentRound++;
    banderasState.answered = false;

    if (banderasState.currentRound > BANDERAS_ROUNDS) {
        showBanderasResults();
        return;
    }

    const counterEl = document.getElementById("trivial-counter");
    const scoreEl = document.getElementById("trivial-score");
    if (counterEl) counterEl.textContent = `${banderasState.currentRound}/${BANDERAS_ROUNDS}`;
    if (scoreEl) scoreEl.textContent = banderasState.score;
    const progressFill = document.getElementById("trivial-progress-fill");
    if (progressFill) progressFill.style.width = `${(banderasState.currentRound / BANDERAS_ROUNDS) * 100}%`;

    // Generar pregunta de bandera
    const allCountries = trivialGlobalState.data.filter(c =>
        !banderasState.usedIso2.has(c.iso2)
    );
    if (allCountries.length === 0) {
        showBanderasResults();
        return;
    }

    const correct = allCountries[Math.floor(Math.random() * allCountries.length)];
    banderasState.usedIso2.add(correct.iso2);

    // Obtener nombre en español
    const correctName = correct.name_es;

    // Generar 3 distractores
    const distractorPool = trivialGlobalState.data
        .filter(c => c.iso2 !== correct.iso2)
        .map(c => c.name_es)
        .filter(n => n !== correctName);
    const distractors = pickRandomUnique(distractorPool, 3);
    const options = shuffle([correctName, ...distractors]);
    const correctIndex = options.indexOf(correctName);

    // Mostrar en UI
    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");
    const flagImgEl = document.getElementById("trivial-flag-img");

    if (questionEl) questionEl.textContent = t("trivialGlobal.question.flagCountry");

    if (flagImgEl) {
        flagImgEl.src = getLocalFlagPath(correct.iso2);
        flagImgEl.style.display = "block";
    } else {
        // Crear elemento de bandera si no existe
        const qBox = document.getElementById("trivial-question-box");
        if (qBox && questionEl) {
            let img = document.createElement("img");
            img.id = "trivial-flag-img";
            img.style.cssText = "width:180px;height:auto;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.4);margin:12px auto;display:block;border:2px solid rgba(255,255,255,0.2)";
            img.src = getLocalFlagPath(correct.iso2);
            img.alt = "Bandera";
            questionEl.insertAdjacentElement("afterend", img);
        }
    }

    if (optionsContainer) {
        optionsContainer.innerHTML = "";
        options.forEach((option, index) => {
            const btn = document.createElement("button");
            btn.className = "trivia-option-btn";
            btn.textContent = option;
            btn.dataset.index = index;
            btn.dataset.correct = (index === correctIndex);
            btn.addEventListener("click", function () {
                if (!banderasState.answered) {
                    handleBanderasAnswer(index === correctIndex, index, correctIndex);
                }
            });
            optionsContainer.appendChild(btn);
        });
    }

    // Iniciar temporizador
    if (banderasState.timer) clearInterval(banderasState.timer);
    banderasState.timeLeft = BANDERAS_SECONDS;
    const timeEl = document.getElementById("trivial-timer-display") || document.getElementById("trivial-counter");
    updateBanderasTimer(timeEl);
    banderasState.timer = setInterval(() => {
        banderasState.timeLeft--;
        updateBanderasTimer(timeEl);
        if (banderasState.timeLeft <= 0) {
            clearInterval(banderasState.timer);
            if (!banderasState.answered) {
                handleBanderasAnswer(false, -1, correctIndex);
            }
        }
    }, 1000);
}

function updateBanderasTimer(el) {
    if (!el) return;
    // Mostrar el timer en el contador si no hay elemento dedicado
    const counterEl = document.getElementById("trivial-counter");
    if (counterEl) {
        counterEl.textContent = `${banderasState.currentRound}/${BANDERAS_ROUNDS} — ⏱ ${banderasState.timeLeft}s`;
    }
}

function handleBanderasAnswer(isCorrect, selectedIndex, correctIndex) {
    if (banderasState.answered) return;
    banderasState.answered = true;
    if (banderasState.timer) clearInterval(banderasState.timer);

    if (isCorrect) banderasState.score += 10;

    const allButtons = document.querySelectorAll(".trivia-option-btn");
    allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        const btnIdx = parseInt(btn.dataset.index);
        if (btnIdx === selectedIndex) {
            btn.style.backgroundColor = isCorrect ? "#10b981" : "#ef4444";
            btn.style.borderColor = isCorrect ? "#059669" : "#dc2626";
            btn.classList.add(isCorrect ? "answer-correct" : "answer-wrong");
        }
        if (btn.dataset.correct === "true" && btnIdx !== selectedIndex) {
            btn.classList.add("answer-reveal");
            btn.style.backgroundColor = "#10b981";
            btn.style.borderColor = "#059669";
        } else if (btnIdx !== selectedIndex && btnIdx !== correctIndex) {
            btn.style.opacity = "0.4";
        }
    });

    const scoreEl = document.getElementById("trivial-score");
    if (scoreEl) scoreEl.textContent = banderasState.score;

    banderasState.nextRoundTimeout = setTimeout(() => nextBanderasRound(), 1800);
}

function showBanderasResults() {
    if (banderasState.timer) clearInterval(banderasState.timer);

    // Ocultar bandera si existe
    const flagImg = document.getElementById("trivial-flag-img");
    if (flagImg) flagImg.style.display = "none";

    const questionEl = document.getElementById("trivial-question");
    const optionsContainer = document.getElementById("trivial-options");
    const counterEl = document.getElementById("trivial-counter");

    const isNewRecord = typeof savePersonalRecord === "function"
        ? savePersonalRecord("banderas", banderasState.score)
        : false;
    const prevRecord = typeof getPersonalRecord === "function"
        ? getPersonalRecord("banderas") : 0;

    const percentage = Math.round((banderasState.score / (BANDERAS_ROUNDS * 10)) * 100);
    let emoji = percentage >= 80 ? "🏆" : percentage >= 50 ? "🎉" : "📚";

    if (questionEl) {
        questionEl.textContent = t("flags.done");
        questionEl.style.textAlign = "center";
    }
    if (counterEl) counterEl.textContent = `${BANDERAS_ROUNDS}/${BANDERAS_ROUNDS}`;

    if (optionsContainer) {
        optionsContainer.innerHTML = `
            <div style="text-align:center;padding:30px 10px;grid-column:1 / -1">
                <div style="font-size:3.5rem;margin-bottom:14px">${emoji}</div>
                <div style="font-size:2.8rem;font-weight:700;color:#b07f22;margin-bottom:12px">
                    ${banderasState.score} / ${BANDERAS_ROUNDS * 10}
                </div>
                <div style="font-size:1rem;color:#374151;margin-bottom:8px">${percentage}%</div>
                ${isNewRecord
                    ? `<div style="color:#b45309;font-weight:700;margin-bottom:16px">${t("summary.newRecord")}</div>`
                    : `<div style="color:#6b7280;font-size:0.85rem;margin-bottom:16px">${formatI18n("summary.record", { points: prevRecord })}</div>`}
            </div>
        `;
        const restartBtn = document.createElement("button");
        restartBtn.className = "primary-btn";
        restartBtn.textContent = t("trivialGlobal.result.playAgain");
        restartBtn.style.gridColumn = "1 / -1";
        restartBtn.addEventListener("click", startBanderasGame);
        optionsContainer.appendChild(restartBtn);
    }
}

// Las banderas se sirven desde el propio proyecto, sin peticiones a terceros
function getLocalFlagPath(iso2) {
    return `assets/flags/${String(iso2).toLowerCase()}.png`;
}
