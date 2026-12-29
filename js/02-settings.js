// ===== SETTINGS SYSTEM =====

// Español, catalán o inglés según el navegador; español si no es ninguno
function idiomaDelNavegador() {
    const idioma = (navigator.language || '').slice(0, 2);
    return ['es', 'ca', 'en'].includes(idioma) ? idioma : 'es';
}

// Default settings configuration
function getDefaultSettings() {
    return {
        // General
        theme: 'dark',
        language: idiomaDelNavegador(),
        animations: true,

        // Gameplay
        timerEnabled: true,
        timerSeconds: 30,
        difficulty: 'normal',
        hintsEnabled: true,
        hintsMax: 3,
        confirmExit: true,

        // Controls
        zoomSensitivity: 1.0,

        // Audio
        volumeMaster: 70,
        musicEnabled: true,
        sfxEnabled: true,

        // Accessibility
        fontSize: 'medium',
        highContrast: false,
        reduceMotion: false
    };
}

// Descartar valores guardados con tipo o rango no válido
function sanitizeSettings(saved) {
    const clean = getDefaultSettings();
    if (!saved || typeof saved !== 'object') return clean;

    const options = {
        theme: ['auto', 'light', 'dark'],
        language: ['es', 'ca', 'en'],
        difficulty: ['easy', 'normal', 'hard'],
        fontSize: ['small', 'medium', 'large', 'xlarge']
    };
    const ranges = {
        timerSeconds: [10, 120],
        hintsMax: [1, 10],
        zoomSensitivity: [0.5, 2],
        volumeMaster: [0, 100]
    };

    for (const key of Object.keys(clean)) {
        const value = saved[key];
        if (options[key]) {
            if (options[key].includes(value)) clean[key] = value;
        } else if (ranges[key]) {
            const [min, max] = ranges[key];
            if (Number.isFinite(value) && value >= min && value <= max) clean[key] = value;
        } else if (typeof value === typeof clean[key]) {
            clean[key] = value;
        }
    }
    return clean;
}

// Load settings from localStorage
function loadSettings() {
    try {
        const saved = localStorage.getItem('gameSettings');
        if (saved) {
            const parsed = JSON.parse(saved);
            return sanitizeSettings(parsed);
        }
    } catch (e) {
        console.error('Error loading settings:', e);
    }
    return getDefaultSettings();
}

// Save settings to localStorage
function saveSettings(settings) {
    try {
        localStorage.setItem('gameSettings', JSON.stringify(settings));
        return true;
    } catch (e) {
        console.error('Error saving settings:', e);
        return false;
    }
}

// Apply settings to the game
function applySettings(settings) {
    // Theme
    document.body.classList.remove('theme-light', 'theme-dark');
    if (settings.theme === 'light') {
        document.body.classList.add('theme-light');
    } else if (settings.theme === 'dark') {
        document.body.classList.add('theme-dark');
    } else if (settings.theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.classList.add(prefersDark ? 'theme-dark' : 'theme-light');
    }

    // Language (i18n)
    applyI18n(settings.language);

    // Animations
    if (!settings.animations) {
        document.body.classList.add('reduce-motion');
    } else {
        document.body.classList.remove('reduce-motion');
    }

    // Font size
    document.body.classList.remove('font-size-small', 'font-size-medium', 'font-size-large', 'font-size-xlarge');
    document.body.classList.add('font-size-' + settings.fontSize);

    // High contrast
    if (settings.highContrast) {
        document.body.classList.add('high-contrast');
    } else {
        document.body.classList.remove('high-contrast');
    }

    // Reduce motion
    if (settings.reduceMotion) {
        document.body.classList.add('reduce-motion');
    } else if (settings.animations) {
        document.body.classList.remove('reduce-motion');
    }

    // Store settings globally for game logic to access
    window.gameSettings = settings;
}

// Reset settings to default
function resetSettingsToDefault() {
    const defaults = getDefaultSettings();
    saveSettings(defaults);
    return defaults;
}

// Initialize settings modal
function initSettingsModal() {
    const modal = document.getElementById('settings-modal');
    const openBtn = document.getElementById('btn-open-settings');
    const closeBtn = document.getElementById('settings-close-btn');
    const saveBtn = document.getElementById('settings-save-btn');
    const resetBtn = document.getElementById('settings-reset-btn');

    if (!modal || !openBtn) return;

    // Load current settings
    let currentSettings = loadSettings();
    applySettings(currentSettings);

    // Populate form with current settings
    function populateForm(settings) {
        // General
        document.getElementById('setting-theme').value = settings.theme;
        document.getElementById('setting-language').value = settings.language;
        document.getElementById('setting-animations').checked = settings.animations;

        // Gameplay
        document.getElementById('setting-timer-enabled').checked = settings.timerEnabled;
        document.getElementById('setting-timer-seconds').value = settings.timerSeconds;
        document.getElementById('timer-seconds-value').textContent = settings.timerSeconds;
        document.getElementById('setting-difficulty').value = settings.difficulty;
        document.getElementById('setting-hints-enabled').checked = settings.hintsEnabled;
        document.getElementById('setting-hints-max').value = settings.hintsMax;
        document.getElementById('hints-max-value').textContent = settings.hintsMax;
        document.getElementById('setting-confirm-exit').checked = settings.confirmExit;

        // Toggle visibility based on checkboxes
        document.getElementById('timer-seconds-group').style.opacity = settings.timerEnabled ? '1' : '0.5';
        document.getElementById('hints-max-group').style.opacity = settings.hintsEnabled ? '1' : '0.5';

        // Controls
        document.getElementById('setting-zoom-sensitivity').value = settings.zoomSensitivity;
        document.getElementById('zoom-sensitivity-value').textContent = settings.zoomSensitivity.toFixed(1) + 'x';

        // Audio
        document.getElementById('setting-volume-master').value = settings.volumeMaster;
        document.getElementById('volume-master-value').textContent = settings.volumeMaster + '%';
        document.getElementById('setting-music-enabled').checked = settings.musicEnabled;
        document.getElementById('setting-sfx-enabled').checked = settings.sfxEnabled;

        // Accessibility
        document.getElementById('setting-font-size').value = settings.fontSize;
        document.getElementById('setting-high-contrast').checked = settings.highContrast;
        document.getElementById('setting-reduce-motion').checked = settings.reduceMotion;
    }

    // Read current form values
    function readFormValues() {
        return {
            // General
            theme: document.getElementById('setting-theme').value,
            language: document.getElementById('setting-language').value,
            animations: document.getElementById('setting-animations').checked,

            // Gameplay
            timerEnabled: document.getElementById('setting-timer-enabled').checked,
            timerSeconds: parseInt(document.getElementById('setting-timer-seconds').value),
            difficulty: document.getElementById('setting-difficulty').value,
            hintsEnabled: document.getElementById('setting-hints-enabled').checked,
            hintsMax: parseInt(document.getElementById('setting-hints-max').value),
            confirmExit: document.getElementById('setting-confirm-exit').checked,

            // Controls
            zoomSensitivity: parseFloat(document.getElementById('setting-zoom-sensitivity').value),

            // Audio
            volumeMaster: parseInt(document.getElementById('setting-volume-master').value),
            musicEnabled: document.getElementById('setting-music-enabled').checked,
            sfxEnabled: document.getElementById('setting-sfx-enabled').checked,

            // Accessibility
            fontSize: document.getElementById('setting-font-size').value,
            highContrast: document.getElementById('setting-high-contrast').checked,
            reduceMotion: document.getElementById('setting-reduce-motion').checked
        };
    }

    // Open modal
    openBtn.addEventListener('click', () => {
        // El tutorial puede haber cambiado los segundos por ronda
        currentSettings = loadSettings();
        populateForm(currentSettings);
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    // Close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Prevent closing when clicking inside modal
    modal.querySelector('.settings-modal-content').addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Save settings
    saveBtn.addEventListener('click', () => {
        const newSettings = sanitizeSettings(readFormValues());
        if (saveSettings(newSettings)) {
            currentSettings = newSettings;
            applySettings(currentSettings);

            // Visual feedback
            saveBtn.textContent = t('settings.saved');
            saveBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            setTimeout(() => {
                saveBtn.textContent = t('settings.button.save');
                saveBtn.style.background = '';
                closeModal();
            }, 1000);
        }
    });

    // Reset to defaults
    resetBtn.addEventListener('click', () => {
        if (confirm(t('settings.confirmReset'))) {
            currentSettings = resetSettingsToDefault();
            populateForm(currentSettings);
            applySettings(currentSettings);

            // Visual feedback
            resetBtn.textContent = t('settings.restored');
            setTimeout(() => {
                resetBtn.textContent = t('settings.button.reset');
            }, 2000);
        }
    });

    // Tabs navigation
    const tabs = document.querySelectorAll('.settings-tab');
    const panels = document.querySelectorAll('.settings-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanel = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            document.querySelector('[data-panel="' + targetPanel + '"]').classList.add('active');
        });
    });

    // Live updates for sliders
    document.getElementById('setting-timer-seconds').addEventListener('input', (e) => {
        document.getElementById('timer-seconds-value').textContent = e.target.value;
    });

    document.getElementById('setting-hints-max').addEventListener('input', (e) => {
        document.getElementById('hints-max-value').textContent = e.target.value;
    });

    document.getElementById('setting-zoom-sensitivity').addEventListener('input', (e) => {
        document.getElementById('zoom-sensitivity-value').textContent = parseFloat(e.target.value).toFixed(1) + 'x';
    });

    document.getElementById('setting-volume-master').addEventListener('input', (e) => {
        document.getElementById('volume-master-value').textContent = e.target.value + '%';
    });

    // Toggle group visibility
    document.getElementById('setting-timer-enabled').addEventListener('change', (e) => {
        document.getElementById('timer-seconds-group').style.opacity = e.target.checked ? '1' : '0.5';
    });

    document.getElementById('setting-hints-enabled').addEventListener('change', (e) => {
        document.getElementById('hints-max-group').style.opacity = e.target.checked ? '1' : '0.5';
    });
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSettingsModal);
} else {
    initSettingsModal();
}
