// ===== DATA INITIALIZATION =====

// Función para inicializar datos desde las variables globales
function inicializarDatos() {
    try {
        // Los datos vienen de los archivos .js cargados en el HTML
        // Verificamos que existan y que sean arrays válidos (sin reasignar const)

        if (typeof MUNICIPIOS_DATA === 'undefined' || !Array.isArray(MUNICIPIOS_DATA)) {
            console.error('❌ MUNICIPIOS_DATA no está definido o no es un array');
            window.MUNICIPIOS = [];
        } else {
            window.MUNICIPIOS = MUNICIPIOS_DATA;
        }

        // Verificar AIRPORTS_DATA (nombre correcto en datos-aeropuertos.js)
        if (typeof AIRPORTS_DATA !== 'undefined' && Array.isArray(AIRPORTS_DATA)) {
            window.AIRPORTS = AIRPORTS_DATA;
        } else if (typeof AIRPORTS !== 'undefined' && Array.isArray(AIRPORTS)) {
            window.AIRPORTS = AIRPORTS;
        } else {
            console.error('❌ AIRPORTS_DATA/AIRPORTS no está definido');
            window.AIRPORTS = [];
        }

        if (typeof HOSPITALES === 'undefined' || !Array.isArray(HOSPITALES)) {
            window.HOSPITALES = [];
        } else {
        }

        // Verificar que tengamos municipios y aeropuertos
        const municipios = typeof MUNICIPIOS_DATA !== 'undefined' ? MUNICIPIOS_DATA.length : 0;
        const aeropuertos = typeof AIRPORTS_DATA !== 'undefined' ? AIRPORTS_DATA.length :
            (typeof AIRPORTS !== 'undefined' ? AIRPORTS.length : 0);
        const hospitales = typeof HOSPITALES !== 'undefined' ? HOSPITALES.length : 0;

        datosCompletos = municipios > 0 && aeropuertos > 0;

        if (datosCompletos) {
        } else {
            console.error('❌ ERROR: Faltan datos por cargar');
        }

        return datosCompletos;
    } catch (error) {
        console.error('❌ Error al inicializar datos:', error);
        datosCompletos = false;
        return false;
    }
}

// Función para actualizar el estado de los botones según la carga de datos
function actualizarEstadoBotones() {
    const modeButtons = document.querySelectorAll(".mode-btn");

    if (!datosCompletos) {
        modeButtons.forEach(btn => {
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
            btn.title = 'Cargando datos...';
        });

        // Mostrar mensaje de carga
        const modesContent = document.querySelector('.modes-content');
        if (modesContent) {
            let loadingMsg = document.getElementById('loading-message');
            if (!loadingMsg) {
                loadingMsg = document.createElement('div');
                loadingMsg.id = 'loading-message';
                loadingMsg.style.cssText = 'background: #fef3c7; border: 2px solid #f59e0b; padding: 12px; border-radius: 8px; margin-bottom: 16px; font-weight: 600; color: #78350f;';
                modesContent.insertBefore(loadingMsg, modesContent.children[0]);
            }

            if (!datosCompletos) {
                loadingMsg.innerHTML = '❌ <strong>Error: Datos no cargados</strong><br>Municipios: ' + MUNICIPIOS.length + ' | Aeropuertos: ' + AIRPORTS.length + '<br><small>Verifica que los archivos datos-municipios.js y datos-aeropuertos.js existan</small>';
                loadingMsg.style.background = '#fee2e2';
                loadingMsg.style.borderColor = '#ef4444';
                loadingMsg.style.color = '#991b1b';
            } else {
                loadingMsg.innerHTML = '🔄 <strong>Cargando datos...</strong><br>Municipios: ' + MUNICIPIOS.length + ' | Aeropuertos: ' + AIRPORTS.length;
            }
        }
    } else {
        modeButtons.forEach(btn => {
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
            btn.title = '';
        });

        // Mostrar mensaje de éxito
        const loadingMsg = document.getElementById('loading-message');
        if (loadingMsg) {
            loadingMsg.innerHTML = '✅ <strong>Datos cargados correctamente</strong><br>' + MUNICIPIOS.length + ' municipios y ' + AIRPORTS.length + ' aeropuertos listos';
            loadingMsg.style.background = '#dcfce7';
            loadingMsg.style.borderColor = '#10b981';
            loadingMsg.style.color = '#065f46';

            // Ocultar mensaje después de 3 segundos
            setTimeout(() => {
                if (loadingMsg && loadingMsg.parentNode) {
                    loadingMsg.style.transition = 'opacity 0.5s';
                    loadingMsg.style.opacity = '0';
                    setTimeout(() => loadingMsg.remove(), 500);
                }
            }, 3000);
        }
    }
}

// DOMContentLoaded listener para inicialización
document.addEventListener("DOMContentLoaded", () => {
    const initialSettings = typeof loadSettings === "function" ? loadSettings() : { language: "es" };
    applyI18n(initialSettings.language);

    const isGamePage = document.getElementById("screen-modes") !== null;
    if (!isGamePage) {
        return;
    }

    // Inicializar datos desde las variables globales
    inicializarDatos();
});
