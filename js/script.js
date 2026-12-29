// ===== SCRIPT FOR INDEX.HTML =====
// Script simple para la página de inicio
// Solo maneja la inicialización básica de i18n

// Función simple de traducción para index.html
function applyI18nToIndex() {
    // Definición de traducciones simplificadas para la página de inicio
    const translations = {
        es: {
            'menu.welcome': 'Bienvenido',
            'game.subtitle': 'Explora España desde el cielo y demuestra tus conocimientos geográficos del mundo.',
            'game.description': 'España vista desde el satélite. Adivina dónde estás.',
            'menu.play': 'Jugar'
        },
        ca: {
            'menu.welcome': 'Benvingut',
            'game.subtitle': 'Explora Espanya des del cel i demostra els teus coneixements geogràfics del món.',
            'game.description': 'Espanya vista des del satèl·lit. Endevina on ets.',
            'menu.play': 'Jugar'
        },
        en: {
            'menu.welcome': 'Welcome',
            'game.subtitle': 'Explore Spain from the sky and test your geographic knowledge of the world.',
            'game.description': 'Spain seen from satellite. Guess where you are.',
            'menu.play': 'Play'
        }
    };

    // Detectar idioma (usar configuración guardada o idioma del navegador)
    let language = 'es';
    try {
        const savedSettings = localStorage.getItem('gameSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            language = settings.language || 'es';
        } else {
            const browserLang = navigator.language.substring(0, 2);
            if (['es', 'ca', 'en'].includes(browserLang)) {
                language = browserLang;
            }
        }
    } catch (error) {
        console.warn('No se pudo cargar idioma desde localStorage');
    }

    // Aplicar traducciones
    const lang = translations[language] || translations.es;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (lang[key]) {
            element.textContent = lang[key];
        }
    });
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyI18nToIndex);
} else {
    applyI18nToIndex();
}
