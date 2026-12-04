/**
 * Funcionalidades de Accesibilidad Universal (Ley N.° 7600 / WCAG 2.2 AA)
 * Caja de Herramientas de IA para Colegios — Proyecto ED-3698 (CIOdD-UCR)
 *
 * Funciones:
 *  - Enlace «Saltar al contenido principal» visible con teclado (WCAG 2.4.1)
 *  - Control de tamaño de texto (85 % a 145 %)
 *  - Modo Alto Contraste, Escala de grises, Lectura facilitada (dislexia),
 *    Espaciado de texto ampliado (WCAG 1.4.12), Subrayado de enlaces,
 *    Guía visual de lectura y Reducción de animaciones
 *  - Lector de voz integrado (Web Speech API en español) con pausa y velocidad
 *  - Persistencia local en localStorage bajo «caja_accesibilidad_prefs»
 *  - Atajo de teclado Alt+A para abrir/cerrar el panel; Escape para cerrar
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'caja_accesibilidad_prefs';
    var FONT_STEPS = [85, 100, 115, 130, 145];
    var DEFAULTS = {
        fontSize: 100,
        highContrast: false,
        grayscale: false,
        dyslexia: false,
        spacing: false,
        underlineLinks: false,
        reduceMotion: false,
        readingGuide: false,
        ttsRate: 1.0
    };

    var prefs = loadPrefs();
    var lastTrigger = null;
    var guideEl = null;
    var liveEl = null;
    var ttsSpeaking = false;
    var ttsPaused = false;

    function loadPrefs() {
        var merged = Object.assign({}, DEFAULTS);
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    Object.keys(DEFAULTS).forEach(function (k) {
                        if (typeof parsed[k] === typeof DEFAULTS[k]) merged[k] = parsed[k];
                    });
                }
            }
        } catch (e) {}
        if (FONT_STEPS.indexOf(merged.fontSize) === -1) merged.fontSize = 100;
        return merged;
    }

    function savePrefs() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        } catch (e) {}
    }

    function applyPrefs() {
        var root = document.documentElement;
        root.style.fontSize = prefs.fontSize + '%';
        root.classList.toggle('a11y-high-contrast', !!prefs.highContrast);
        root.classList.toggle('a11y-grayscale', !!prefs.grayscale);
        root.classList.toggle('a11y-dyslexia', !!prefs.dyslexia);
        root.classList.toggle('a11y-spacing', !!prefs.spacing);
        root.classList.toggle('a11y-underline-links', !!prefs.underlineLinks);
        root.classList.toggle('a11y-reduce-motion', !!prefs.reduceMotion);
        root.classList.toggle('a11y-reading-guide', !!prefs.readingGuide);
    }

    function announce(msg) {
        if (!liveEl) return;
        liveEl.textContent = '';
        setTimeout(function () {
            if (liveEl) liveEl.textContent = msg;
        }, 40);
    }

    // Aplicar inmediatamente antes del DOMContentLoaded para minimizar parpadeo
    applyPrefs();

    function ensureSkipLink() {
        if (document.getElementById('a11y-skip-link')) return;
        var main = document.querySelector('main');
        if (main) {
            if (!main.id) main.id = 'contenido-principal';
            if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        }
        var targetId = main ? main.id : 'contenido-principal';
        var skip = document.createElement('a');
        skip.id = 'a11y-skip-link';
        skip.href = '#' + targetId;
        skip.className = 'a11y-skip-link';
        skip.textContent = 'Saltar al contenido principal';
        skip.addEventListener('click', function () {
            if (main) main.focus();
        });
        document.body.insertBefore(skip, document.body.firstChild);
    }

    function stopSpeech() {
        if (!('speechSynthesis' in window)) return;
        try { window.speechSynthesis.cancel(); } catch (e) {}
        ttsSpeaking = false;
        ttsPaused = false;
        updateTtsButtons();
    }

    function getReadableText() {
        var main = document.querySelector('main');
        if (!main) return document.body.innerText || '';
        var clone = main.cloneNode(true);
        clone.querySelectorAll('script, style, svg, iframe, nav, button').forEach(function (n) { n.remove(); });
        return (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function startSpeech() {
        if (!('speechSynthesis' in window)) {
            announce('Este navegador no admite lectura en voz alta.');
            return;
        }
        if (ttsSpeaking && ttsPaused) {
            window.speechSynthesis.resume();
            ttsPaused = false;
            updateTtsButtons();
            announce('Lectura en voz alta reanudada.');
            return;
        }
        stopSpeech();
        var text = getReadableText();
        if (!text) return;
        var utter = new SpeechSynthesisUtterance(text.slice(0, 12000));
        utter.lang = 'es-CR';
        utter.rate = prefs.ttsRate || 1.0;
        var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        var esVoice = voices.find(function (v) { return /^es[-_](CR|419|MX|ES)/i.test(v.lang); }) ||
                      voices.find(function (v) { return /^es/i.test(v.lang); });
        if (esVoice) utter.voice = esVoice;
        utter.onend = function () { ttsSpeaking = false; ttsPaused = false; updateTtsButtons(); };
        utter.onerror = function () { ttsSpeaking = false; ttsPaused = false; updateTtsButtons(); };
        ttsSpeaking = true;
        ttsPaused = false;
        window.speechSynthesis.speak(utter);
        updateTtsButtons();
        announce('Iniciando lectura en voz alta del contenido principal.');
    }

    function pauseSpeech() {
        if (!('speechSynthesis' in window) || !ttsSpeaking) return;
        if (ttsPaused) {
            window.speechSynthesis.resume();
            ttsPaused = false;
            announce('Lectura reanudada.');
        } else {
            window.speechSynthesis.pause();
            ttsPaused = true;
            announce('Lectura en pausa.');
        }
        updateTtsButtons();
    }

    function updateTtsButtons() {
        var playBtn = document.getElementById('a11y-tts-play');
        var pauseBtn = document.getElementById('a11y-tts-pause');
        var stopBtn = document.getElementById('a11y-tts-stop');
        if (!playBtn) return;
        playBtn.textContent = (ttsSpeaking && ttsPaused) ? '▶ Reanudar' : '🔊 Leer página';
        if (pauseBtn) {
            pauseBtn.disabled = !ttsSpeaking;
            pauseBtn.textContent = ttsPaused ? '▶ Seguir' : '⏸ Pausar';
        }
        if (stopBtn) stopBtn.disabled = !ttsSpeaking;
    }

    function syncPanelUI() {
        var val = document.getElementById('a11y-font-value');
        if (val) val.textContent = prefs.fontSize + ' %';

        var map = {
            highContrast: 'a11y-opt-contrast',
            grayscale: 'a11y-opt-grayscale',
            dyslexia: 'a11y-opt-dyslexia',
            spacing: 'a11y-opt-spacing',
            underlineLinks: 'a11y-opt-links',
            reduceMotion: 'a11y-opt-motion',
            readingGuide: 'a11y-opt-guide'
        };
        Object.keys(map).forEach(function (k) {
            var btn = document.getElementById(map[k]);
            if (!btn) return;
            var active = !!prefs[k];
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            var st = btn.querySelector('.a11y-state');
            if (st) st.textContent = active ? 'Activado' : 'Desactivado';
        });

        var rateSel = document.getElementById('a11y-tts-rate');
        if (rateSel) rateSel.value = String(prefs.ttsRate || 1.0);
    }

    function openPanel(trigger) {
        var panel = document.getElementById('a11y-panel');
        var backdrop = document.getElementById('a11y-backdrop');
        var fab = document.getElementById('a11y-fab');
        if (!panel || !backdrop) return;
        lastTrigger = trigger || document.activeElement;
        syncPanelUI();
        panel.classList.add('is-open');
        backdrop.classList.add('is-open');
        if (fab) fab.setAttribute('aria-expanded', 'true');
        var closeBtn = document.getElementById('a11y-close');
        if (closeBtn) closeBtn.focus();
    }

    function closePanel() {
        var panel = document.getElementById('a11y-panel');
        var backdrop = document.getElementById('a11y-backdrop');
        var fab = document.getElementById('a11y-fab');
        if (!panel || !backdrop) return;
        panel.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        if (fab) fab.setAttribute('aria-expanded', 'false');
        if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    function toggleOption(key, label) {
        prefs[key] = !prefs[key];
        if (key === 'highContrast' && prefs.highContrast) prefs.grayscale = false;
        if (key === 'grayscale' && prefs.grayscale) prefs.highContrast = false;
        savePrefs();
        applyPrefs();
        syncPanelUI();
        announce(label + (prefs[key] ? ' activado.' : ' desactivado.'));
    }

    function stepFont(delta) {
        var idx = FONT_STEPS.indexOf(prefs.fontSize);
        if (idx === -1) idx = 1;
        var next = Math.max(0, Math.min(FONT_STEPS.length - 1, idx + delta));
        prefs.fontSize = FONT_STEPS[next];
        savePrefs();
        applyPrefs();
        syncPanelUI();
        announce('Tamaño de texto ajustado al ' + prefs.fontSize + ' por ciento.');
    }

    function resetAll() {
        stopSpeech();
        prefs = Object.assign({}, DEFAULTS);
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        applyPrefs();
        syncPanelUI();
        announce('Preferencias de accesibilidad restablecidas.');
    }

    function buildUI() {
        if (document.getElementById('a11y-panel')) return;

        // Región viva para lectores de pantalla
        liveEl = document.createElement('div');
        liveEl.id = 'a11y-live';
        liveEl.className = 'a11y-live';
        liveEl.setAttribute('role', 'status');
        liveEl.setAttribute('aria-live', 'polite');
        document.body.appendChild(liveEl);

        // Guía visual de lectura
        guideEl = document.createElement('div');
        guideEl.id = 'a11y-reading-guide';
        guideEl.setAttribute('aria-hidden', 'true');
        document.body.appendChild(guideEl);
        document.addEventListener('mousemove', function (e) {
            if (prefs.readingGuide && guideEl) {
                guideEl.style.top = Math.max(0, e.clientY - 22) + 'px';
            }
        }, { passive: true });

        // Botón flotante inferior izquierdo (no colisiona con el botón de guía derecho)
        var fab = document.createElement('button');
        fab.id = 'a11y-fab';
        fab.type = 'button';
        fab.className = 'a11y-fab';
        fab.setAttribute('aria-haspopup', 'dialog');
        fab.setAttribute('aria-controls', 'a11y-panel');
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-label', 'Abrir panel de accesibilidad universal (Ley 7600, atajo Alt+A)');
        fab.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M5 9.5h14"/><path d="M12 9.5v5.5"/><path d="M9 21l3-6 3 6"/></svg><span class="a11y-fab-label">Accesibilidad</span>';
        fab.addEventListener('click', function () { openPanel(fab); });
        document.body.appendChild(fab);

        // Fondo oscuro
        var backdrop = document.createElement('div');
        backdrop.id = 'a11y-backdrop';
        backdrop.className = 'a11y-backdrop';
        backdrop.addEventListener('click', closePanel);
        document.body.appendChild(backdrop);

        // Panel lateral de accesibilidad
        var panel = document.createElement('aside');
        panel.id = 'a11y-panel';
        panel.className = 'a11y-panel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'true');
        panel.setAttribute('aria-labelledby', 'a11y-panel-title');

        var hasSpeech = ('speechSynthesis' in window);
        panel.innerHTML =
            '<div class="a11y-panel-header">' +
                '<div>' +
                    '<h2 id="a11y-panel-title" class="a11y-panel-title">Accesibilidad Universal</h2>' +
                    '<p class="a11y-panel-subtitle">Ley N.° 7600 · WCAG 2.2 AA (atajo Alt+A)</p>' +
                '</div>' +
                '<button id="a11y-close" type="button" class="a11y-close-btn" aria-label="Cerrar panel de accesibilidad">✕</button>' +
            '</div>' +
            '<div class="a11y-panel-body">' +
                '<div class="a11y-group">' +
                    '<p class="a11y-group-title">Tamaño de texto</p>' +
                    '<div class="a11y-font-row">' +
                        '<button id="a11y-font-dec" type="button" class="a11y-btn" aria-label="Disminuir tamaño de texto">A−</button>' +
                        '<span id="a11y-font-value" style="font-weight:800;font-size:0.9375rem;">100 %</span>' +
                        '<button id="a11y-font-inc" type="button" class="a11y-btn" aria-label="Aumentar tamaño de texto">A+</button>' +
                        '<button id="a11y-font-reset" type="button" class="a11y-btn" aria-label="Restablecer tamaño de texto al 100 por ciento">100 %</button>' +
                    '</div>' +
                '</div>' +
                '<div class="a11y-group">' +
                    '<p class="a11y-group-title">Ajustes visuales y de lectura</p>' +
                    '<div class="a11y-toggle-grid">' +
                        '<button id="a11y-opt-contrast" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>◐ Alto contraste</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-grayscale" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>◑ Escala de grises</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-dyslexia" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>Aa Lectura facilitada</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-spacing" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>↕ Espaciado amplio</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-links" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>🔗 Subrayar enlaces</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-guide" type="button" class="a11y-btn a11y-toggle-btn" aria-pressed="false"><span>▬ Guía de lectura</span><span class="a11y-state">Desactivado</span></button>' +
                        '<button id="a11y-opt-motion" type="button" class="a11y-btn a11y-toggle-btn" style="grid-column:1 / -1;" aria-pressed="false"><span>⏸ Reducir animaciones y movimiento</span><span class="a11y-state">Desactivado</span></button>' +
                    '</div>' +
                '</div>' +
                '<div class="a11y-group">' +
                    '<p class="a11y-group-title">Lector de voz en español</p>' +
                    (hasSpeech
                        ? '<div class="a11y-tts-row">' +
                              '<button id="a11y-tts-play" type="button" class="a11y-btn">🔊 Leer página</button>' +
                              '<button id="a11y-tts-pause" type="button" class="a11y-btn" disabled>⏸ Pausar</button>' +
                              '<button id="a11y-tts-stop" type="button" class="a11y-btn" disabled>⏹ Detener</button>' +
                              '<label for="a11y-tts-rate" class="a11y-live">Velocidad de lectura</label>' +
                              '<select id="a11y-tts-rate" class="a11y-select" aria-label="Velocidad de lectura">' +
                                  '<option value="0.8">0.8×</option>' +
                                  '<option value="1">1.0×</option>' +
                                  '<option value="1.25">1.25×</option>' +
                              '</select>' +
                          '</div>'
                        : '<p style="margin:0;font-size:0.8125rem;color:#475569;">Su navegador no dispone de síntesis de voz integrada. Puede usar un lector de pantalla externo (NVDA, VoiceOver o TalkBack).</p>') +
                '</div>' +
            '</div>' +
            '<div class="a11y-panel-footer">' +
                '<button id="a11y-reset-all" type="button" class="a11y-btn a11y-reset-btn">↺ Restablecer todo</button>' +
                '<a href="marco-normativo.html#ley7600" class="a11y-legal-link">Declaración Ley 7600 →</a>' +
            '</div>';

        document.body.appendChild(panel);

        // Eventos del panel
        document.getElementById('a11y-close').addEventListener('click', closePanel);
        document.getElementById('a11y-font-dec').addEventListener('click', function () { stepFont(-1); });
        document.getElementById('a11y-font-inc').addEventListener('click', function () { stepFont(1); });
        document.getElementById('a11y-font-reset').addEventListener('click', function () {
            prefs.fontSize = 100; savePrefs(); applyPrefs(); syncPanelUI();
            announce('Tamaño de texto restablecido al 100 por ciento.');
        });
        document.getElementById('a11y-opt-contrast').addEventListener('click', function () { toggleOption('highContrast', 'Alto contraste'); });
        document.getElementById('a11y-opt-grayscale').addEventListener('click', function () { toggleOption('grayscale', 'Escala de grises'); });
        document.getElementById('a11y-opt-dyslexia').addEventListener('click', function () { toggleOption('dyslexia', 'Tipografía de lectura facilitada'); });
        document.getElementById('a11y-opt-spacing').addEventListener('click', function () { toggleOption('spacing', 'Espaciado amplio'); });
        document.getElementById('a11y-opt-links').addEventListener('click', function () { toggleOption('underlineLinks', 'Subrayado de enlaces'); });
        document.getElementById('a11y-opt-guide').addEventListener('click', function () { toggleOption('readingGuide', 'Guía visual de lectura'); });
        document.getElementById('a11y-opt-motion').addEventListener('click', function () { toggleOption('reduceMotion', 'Reducción de animaciones'); });
        document.getElementById('a11y-reset-all').addEventListener('click', resetAll);

        if (hasSpeech) {
            document.getElementById('a11y-tts-play').addEventListener('click', startSpeech);
            document.getElementById('a11y-tts-pause').addEventListener('click', pauseSpeech);
            document.getElementById('a11y-tts-stop').addEventListener('click', function () { stopSpeech(); announce('Lectura detenida.'); });
            document.getElementById('a11y-tts-rate').addEventListener('change', function (e) {
                prefs.ttsRate = parseFloat(e.target.value) || 1.0;
                savePrefs();
            });
            window.addEventListener('beforeunload', stopSpeech);
        }

        // Atajos de teclado globales: Escape cierra; Alt+A abre/cierra
        document.addEventListener('keydown', function (e) {
            var isOpen = panel.classList.contains('is-open');
            if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                closePanel();
            } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
                e.preventDefault();
                if (isOpen) closePanel(); else openPanel(fab);
            }
        });

        syncPanelUI();
    }

    // API pública para abrir el panel desde otras páginas (p. ej. marco-normativo.html o configuracion.html)
    window.abrirPanelAccesibilidad = function () { openPanel(document.activeElement); };

    document.addEventListener('DOMContentLoaded', function () {
        ensureSkipLink();
        buildUI();
        applyPrefs();
    });
})();
