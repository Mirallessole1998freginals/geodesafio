// ===== BOOTSTRAP INITIALIZATION =====
// Verificar y inicializar variables globales de datos
if (typeof MUNICIPIOS === 'undefined') { window.MUNICIPIOS = []; }
if (typeof AIRPORTS === 'undefined') { window.AIRPORTS = []; }
if (typeof HOSPITALES === 'undefined') { window.HOSPITALES = []; }
let datosCompletos = false;

// ===== TRIVIA VARIABLES =====
let currentTriviaSubmode = null;
let trivialCurrent = 0;
let trivialScore = 0;
let trivialRounds = 10;
let trivialAnswered = false;
let trivialTimeout = null; // paso pendiente a la siguiente pregunta

// ===== TEMPORIZADORES DE PARTIDA =====
// Todo lo que se programa durante una partida pasa por aquí para poder
// cancelarlo al salir: antes, la partida seguía corriendo desde el menú.
const tareasPendientes = new Set();

function programarTarea(fn, ms) {
    const id = setTimeout(() => {
        tareasPendientes.delete(id);
        fn();
    }, ms);
    tareasPendientes.add(id);
}

function cancelarTareas() {
    tareasPendientes.forEach(clearTimeout);
    tareasPendientes.clear();
}

// ===== SEGURIDAD =====
// Escapar texto antes de insertarlo en innerHTML o en popups de Leaflet
function escapeHtml(value) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, (c) => entities[c]);
}
