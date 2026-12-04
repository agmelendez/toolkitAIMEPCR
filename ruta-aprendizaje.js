// Asistente de Ruta Pedagógica y Guía Visual Interactiva (Versión Colegios UCR/MEP 2026)
(function () {
    const ROUTES_CONFIG = {
        planificacion: {
            key: 'planificacion',
            label: 'Planificación Curricular',
            shortLabel: 'Planificación',
            icon: '🗓️',
            color: 'blue',
            badgeBg: 'bg-blue-100 text-mep-blue border-blue-200',
            desc: 'Diseño de lecciones, codiseño curricular DUA y plantillas adaptativas.',
            steps: [
                { step: 1, mod: 1, shortTitle: 'M1: Fundamentos de IA', title: 'Módulo 1: Fundamentos de la IA en la Educación', time: '45 min' },
                { step: 2, mod: 3, shortTitle: 'M3: Prompts Efectivos', title: 'Módulo 3: Creación de Prompts Efectivos', time: '40 min' },
                { step: 3, mod: 5, shortTitle: 'M5: Planificación DUA', title: 'Módulo 5: Planificación Didáctica Asistida por IA', time: '35 min' }
            ]
        },
        evaluacion: {
            key: 'evaluacion',
            label: 'Evaluación Formativa',
            shortLabel: 'Evaluación',
            icon: '🎯',
            color: 'green',
            badgeBg: 'bg-green-100 text-mep-green border-green-200',
            desc: 'Instrumentos, rúbricas analíticas MEP (REAC), diagnósticos y retroalimentación.',
            steps: [
                { step: 1, mod: 1, shortTitle: 'M1: Fundamentos de IA', title: 'Módulo 1: Fundamentos de la IA en la Educación', time: '45 min' },
                { step: 2, mod: 4, shortTitle: 'M4: Herramientas IA', title: 'Módulo 4: Herramientas Prácticas para Docentes', time: '35 min' },
                { step: 3, mod: 6, shortTitle: 'M6: Evaluación y REAC', title: 'Módulo 6: Evaluación, Retroalimentación y REAC', time: '35 min' }
            ]
        },
        contenido: {
            key: 'contenido',
            label: 'Creación de Contenidos e Inclusión',
            shortLabel: 'Contenidos y DUA',
            icon: '🎨',
            color: 'orange',
            badgeBg: 'bg-orange-100 text-mep-orange border-orange-200',
            desc: 'Redacción de guías, apoyos visuales, lectura fácil (DUA) y materiales técnicos.',
            steps: [
                { step: 1, mod: 1, shortTitle: 'M1: Fundamentos de IA', title: 'Módulo 1: Fundamentos de la IA en la Educación', time: '45 min' },
                { step: 2, mod: 7, shortTitle: 'M7: Herramientas y DUA', title: 'Módulo 7: Selección de Herramientas, DUA y Accesibilidad', time: '35 min' },
                { step: 3, mod: 8, shortTitle: 'M8: Material Técnico/Aula', title: 'Módulo 8: IA en Colegios Técnicos Profesionales', time: '35 min' }
            ]
        },
        gestion: {
            key: 'gestion',
            label: 'Gestión y Consulta Rápida',
            shortLabel: 'Gestión Docente',
            icon: '💼',
            color: 'purple',
            badgeBg: 'bg-purple-100 text-purple-700 border-purple-200',
            desc: 'Optimización administrativa, ética de datos (Ley 8968), modalidades nocturnas y micro-prompts.',
            steps: [
                { step: 1, mod: 2, shortTitle: 'M2: Ética y Privacidad', title: 'Módulo 2: Ética, Privacidad y Verificación en el Aula', time: '40 min' },
                { step: 2, mod: 9, shortTitle: 'M9: Jóvenes y Adultos', title: 'Módulo 9: Jóvenes y Adultos (IPEC/CINDEA)', time: '40 min' },
                { step: 3, mod: 10, shortTitle: 'M10: Micro-Prompts', title: 'Módulo 10: Micro-Prompts de Consulta Rápida', time: '50 min' }
            ]
        }
    };

    window.CAJA_ROUTES = ROUTES_CONFIG;

    function getUserProfile() {
        try {
            const raw = localStorage.getItem('caja_docente_perfil');
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function isModCompleted(modId) {
        try {
            const raw = localStorage.getItem('caja_modulo_' + modId + '_quiz');
            return raw !== null && JSON.parse(raw).passed === true;
        } catch (e) {
            return localStorage.getItem('caja_modulo_' + modId + '_quiz') !== null;
        }
    }

    window.setActiveInterestRoute = function (interestKey) {
        if (!ROUTES_CONFIG[interestKey]) return;
        const current = getUserProfile() || { experience: 'basica', level: 'secundaria', computedLevel: 'beginner' };
        current.interest = interestKey;
        localStorage.setItem('caja_docente_perfil', JSON.stringify(current));
        window.dispatchEvent(new CustomEvent('cajaRouteChanged', { detail: { interest: interestKey } }));
        renderModuleRouteTracker();
    };

    // 1. Inyectar Barra de Seguimiento de Ruta en páginas de Módulos (modulo-1.html a modulo-10.html)
    function renderModuleRouteTracker() {
        const match = window.location.pathname.match(/modulo-(\d+)\.html/);
        if (!match) return;
        const currentModId = parseInt(match[1], 10);
        const mainEl = document.querySelector('main');
        if (!mainEl) return;

        const profile = getUserProfile();
        const activeInterest = (profile && ROUTES_CONFIG[profile.interest]) ? profile.interest : 'planificacion';
        const routeObj = ROUTES_CONFIG[activeInterest];

        // Verificar si el módulo actual pertenece a la ruta activa o a otra
        let stepInActiveRoute = routeObj.steps.find(s => s.mod === currentModId);
        let displayedRoute = routeObj;
        let isOutsideActiveRoute = false;

        if (!stepInActiveRoute) {
            isOutsideActiveRoute = true;
        }

        let trackerEl = document.getElementById('caja-route-tracker-banner');
        if (!trackerEl) {
            trackerEl = document.createElement('div');
            trackerEl.id = 'caja-route-tracker-banner';
            mainEl.insertBefore(trackerEl, mainEl.firstChild);
        }

        const stepsHtml = displayedRoute.steps.map((s, idx) => {
            const done = isModCompleted(s.mod);
            const isCurrent = s.mod === currentModId;
            const connector = idx < displayedRoute.steps.length - 1
                ? `<div class="hidden sm:block w-6 md:w-10 h-0.5 ${done ? 'bg-mep-green' : 'bg-gray-300'} mx-1"></div>`
                : '';

            return `
                <div class="flex items-center">
                    <a href="modulo-${s.mod}.html" class="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        isCurrent
                            ? 'bg-mep-blue text-white border-mep-blue shadow-sm ring-2 ring-mep-blue/20'
                            : done
                            ? 'bg-green-50 text-green-800 border-green-200 hover:bg-green-100'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-mep-blue hover:text-mep-blue'
                    }">
                        <span class="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs font-black ${
                            isCurrent
                                ? 'bg-white text-mep-blue'
                                : done
                                ? 'bg-mep-green text-white'
                                : 'bg-gray-100 text-gray-600'
                        }"><span class="sr-only">Paso </span>${done ? '✓' : s.step}</span>
                        <span>${s.shortTitle}</span>
                    </a>
                    ${connector}
                </div>
            `;
        }).join('');

        // Determinar siguiente módulo en la ruta
        let nextActionHtml = '';
        if (stepInActiveRoute) {
            const nextStep = displayedRoute.steps.find(s => s.step === stepInActiveRoute.step + 1);
            if (nextStep) {
                nextActionHtml = `
                    <a href="modulo-${nextStep.mod}.html" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-mep-blue/10 hover:bg-mep-blue hover:text-white text-mep-blue rounded-lg text-xs font-bold transition-colors shrink-0">
                        <span>Siguiente paso: ${nextStep.shortTitle}</span>
                        <span>→</span>
                    </a>
                `;
            } else {
                nextActionHtml = `
                    <a href="modulos.html" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-green-100 hover:bg-mep-green hover:text-white text-green-800 rounded-lg text-xs font-bold transition-colors shrink-0">
                        <span>🏁 Último paso de esta ruta • Ver mapa completo</span>
                    </a>
                `;
            }
        } else {
            const nextRecommended = displayedRoute.steps.find(s => !isModCompleted(s.mod)) || displayedRoute.steps[0];
            nextActionHtml = `
                <a href="modulo-${nextRecommended.mod}.html" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-100 hover:bg-amber-600 hover:text-white text-amber-900 rounded-lg text-xs font-bold transition-colors shrink-0">
                    <span>📍 Volver a su ruta (${nextRecommended.shortTitle}) →</span>
                </a>
            `;
        }

        trackerEl.className = 'bg-white border-2 border-blue-100 rounded-2xl p-4 sm:p-5 mb-6 shadow-sm';
        trackerEl.innerHTML = `
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="flex items-start sm:items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-blue-50 text-mep-blue flex items-center justify-center text-xl shrink-0 border border-blue-100">
                        ${displayedRoute.icon}
                    </div>
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-mep-blue">📍 Seguimiento de su Ruta de Aprendizaje</span>
                            <select aria-label="Cambiar ruta de interés" onchange="window.setActiveInterestRoute(this.value)" class="text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg px-2 py-2 min-h-[36px] border border-gray-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-mep-blue">
                                ${Object.values(ROUTES_CONFIG).map(r => `<option value="${r.key}" ${r.key === activeInterest ? 'selected' : ''}>Ruta: ${r.label}</option>`).join('')}
                            </select>
                        </div>
                        <p class="text-xs text-gray-600 mt-0.5">
                            ${stepInActiveRoute
                                ? `Se encuentra en el <strong>Paso ${stepInActiveRoute.step} de 3</strong> de su ruta seleccionada. Puede avanzar paso a paso sin perder su secuencia.`
                                : `Está explorando el <strong>Módulo ${currentModId}</strong> de forma libre (complementario a su ruta de <em>${displayedRoute.shortLabel}</em>).`
                            }
                        </p>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    ${stepsHtml}
                </div>
                <div class="flex items-center justify-between lg:justify-end gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                    ${nextActionHtml}
                </div>
            </div>
        `;
    }

    // 2. Asistente Flotante "¿Te perdiste? Guía Paso a Paso" para usuarios con poca experiencia digital
    function injectFloatingGuideAssistant() {
        if (document.getElementById('caja-floating-help-btn')) return;

        // Agregar enlace rápido a Tutoriales/Ayuda en el header si no existe
        const headerRight = document.querySelector('header > div:last-child');
        if (headerRight && !headerRight.querySelector('a[href="ayuda.html"]')) {
            const helpLink = document.createElement('a');
            helpLink.href = 'ayuda.html';
            helpLink.className = 'flex items-center gap-1.5 px-3 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors text-amber-900 font-semibold text-xs sm:text-sm';
            helpLink.innerHTML = `<span>🧭</span><span class="sr-only lg:not-sr-only lg:inline">Tutorial Paso a Paso</span>`;
            headerRight.insertBefore(helpLink, headerRight.firstChild);
        }

        // Botón flotante inferior derecho
        const btn = document.createElement('button');
        btn.id = 'caja-floating-help-btn';
        btn.type = 'button';
        btn.setAttribute('aria-label', '¿Necesita guía? Paso a paso: abrir guía rápida');
        btn.className = 'fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2.5 p-3 sm:px-4 bg-mep-blue hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-full shadow-xl shadow-blue-600/30 border-2 border-white transition-all hover:scale-105 active:scale-95';
        btn.innerHTML = `
            <span class="text-lg" aria-hidden="true">🧭</span>
            <span class="hidden sm:inline">¿Necesita guía? Paso a paso</span>
        `;
        btn.onclick = function () {
            openQuickGuideModal();
        };
        document.body.appendChild(btn);

        // Modal de Guía Rápida Visual
        const modal = document.createElement('div');
        modal.id = 'caja-quick-guide-modal';
        modal.className = 'fixed inset-0 z-[90] bg-gray-900/60 backdrop-blur-sm hidden items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 p-6 sm:p-8 relative">
                <button type="button" onclick="window.closeQuickGuideModal()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold" aria-label="Cerrar guía">✕</button>
                
                <div class="flex items-center gap-3 mb-2">
                    <span class="w-10 h-10 rounded-xl bg-blue-100 text-mep-blue flex items-center justify-center text-xl">🧭</span>
                    <div>
                        <span class="text-[11px] font-black uppercase tracking-wider text-mep-blue">Asistente de Orientación</span>
                        <h3 class="text-xl sm:text-2xl font-extrabold text-gray-900">Guía Visual Paso a Paso</h3>
                    </div>
                </div>
                <p class="text-sm text-gray-600 mb-6">Si tiene poca experiencia digital o siente que hay mucha información, siga estos <strong>4 pasos sencillos</strong> para avanzar con tranquilidad:</p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div class="p-4 rounded-xl border-2 border-blue-100 bg-blue-50/40 flex gap-3.5 items-start">
                        <div class="w-8 h-8 rounded-full bg-mep-blue text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">1</div>
                        <div>
                            <h4 class="font-bold text-gray-900 text-sm mb-1">Elija su interés en el Inicio</h4>
                            <p class="text-xs text-gray-600 leading-relaxed">No tiene que realizar los 10 módulos de golpe. Según su interés (<strong>Planificación, Evaluación, Contenidos o Gestión</strong>), el sistema organiza una ruta corta de <strong>solo 3 módulos</strong>.</p>
                        </div>
                    </div>
                    <div class="p-4 rounded-xl border-2 border-green-100 bg-green-50/40 flex gap-3.5 items-start">
                        <div class="w-8 h-8 rounded-full bg-mep-green text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">2</div>
                        <div>
                            <h4 class="font-bold text-gray-900 text-sm mb-1">Siga los números (Paso 1 → 2 → 3)</h4>
                            <p class="text-xs text-gray-600 leading-relaxed">Arriba de cada módulo verá la barra <strong>«Seguimiento de su Ruta»</strong>. Le indica exactamente en qué paso se encuentra y cuál es el siguiente módulo para no perder la secuencia.</p>
                        </div>
                    </div>
                    <div class="p-4 rounded-xl border-2 border-orange-100 bg-orange-50/40 flex gap-3.5 items-start">
                        <div class="w-8 h-8 rounded-full bg-mep-orange text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">3</div>
                        <div>
                            <h4 class="font-bold text-gray-900 text-sm mb-1">Apóyese en el Glosario y el Marco Conceptual</h4>
                            <p class="text-xs text-gray-600 leading-relaxed">Si encuentra un término técnico, consulte el <a href="glosario.html" class="text-mep-blue underline font-semibold">Glosario</a> o active la lectura <strong>🌱 Principiante</strong> en <a href="ia-educacion.html" class="text-mep-blue underline font-semibold">IA en Educación</a>.</p>
                        </div>
                    </div>
                    <div class="p-4 rounded-xl border-2 border-purple-100 bg-purple-50/40 flex gap-3.5 items-start">
                        <div class="w-8 h-8 rounded-full bg-purple-600 text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5">4</div>
                        <div>
                            <h4 class="font-bold text-gray-900 text-sm mb-1">Copie Prompts y Guarde su Avance</h4>
                            <p class="text-xs text-gray-600 leading-relaxed">Al final de cada módulo responda la autoevaluación (4/5 para aprobar) y marque el módulo con <strong>✓ Completado</strong>. Todo se guarda localmente en su navegador.</p>
                        </div>
                    </div>
                </div>

                <!-- Estado actual del usuario en el modal -->
                <div id="modal-user-route-summary" class="p-4 rounded-xl bg-gray-50 border border-gray-200 mb-6"></div>

                <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
                    <a href="ayuda.html" class="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-2">
                        <span>📖</span> Ver Tutorial Visual Completo
                    </a>
                    <div class="flex items-center gap-2">
                        <a href="modulos.html" class="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-colors">
                            🗺️ Ir al Mapa de Ruta
                        </a>
                        <button type="button" onclick="window.closeQuickGuideModal()" class="px-5 py-2.5 bg-mep-blue hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors">
                            ¡Entendido, continuar!
                        </button>
                    </div>
                </div>
            </div>
        `;
        modal.addEventListener('click', function (e) {
            if (e.target === modal) window.closeQuickGuideModal();
        });
        document.body.appendChild(modal);
    }

    window.openQuickGuideModal = function () {
        const modal = document.getElementById('caja-quick-guide-modal');
        if (!modal) return;
        const summaryEl = document.getElementById('modal-user-route-summary');
        if (summaryEl) {
            const profile = getUserProfile();
            const interest = (profile && ROUTES_CONFIG[profile.interest]) ? profile.interest : 'planificacion';
            const r = ROUTES_CONFIG[interest];
            const nextStep = r.steps.find(s => !isModCompleted(s.mod)) || r.steps[0];
            summaryEl.innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div class="text-xs font-bold text-gray-500 uppercase">Su ruta activa actual:</div>
                        <div class="text-sm font-extrabold text-gray-900 flex items-center gap-1.5 mt-0.5">
                            <span>${r.icon}</span> <span>${r.label}</span>
                            <span class="text-xs font-normal text-gray-500">(${r.steps.map(s => 'M' + s.mod).join(' → ')})</span>
                        </div>
                    </div>
                    <a href="modulo-${nextStep.mod}.html" class="px-4 py-2 bg-mep-green hover:bg-green-700 text-white rounded-lg text-xs font-bold text-center shrink-0 shadow-sm">
                        Continuar en Paso ${nextStep.step}: ${nextStep.shortTitle} →
                    </a>
                </div>
            `;
        }
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.closeQuickGuideModal = function () {
        const modal = document.getElementById('caja-quick-guide-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    // 3. Inyectar botones «Copiar prompt» en bloques de ejemplo de prompts dentro de módulos y páginas de apoyo
    function injectPromptCopyButtons() {
        const blocks = document.querySelectorAll('main div.font-mono, main pre');
        blocks.forEach((el) => {
            if (el.id === 'logOutput' || el.dataset.copyBound) return;
            const text = (el.innerText || '').trim();
            if (text.length < 40) return;
            el.dataset.copyBound = '1';
            el.classList.add('relative', 'pt-10');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'absolute px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/95 hover:bg-white text-gray-800 border border-gray-300 shadow-sm transition-colors cursor-pointer';
            btn.style.top = '0.5rem';
            btn.style.right = '0.5rem';
            btn.setAttribute('aria-label', 'Copiar texto del prompt al portapapeles');
            btn.textContent = '📋 Copiar';
            btn.addEventListener('click', function () {
                const clone = el.cloneNode(true);
                const innerBtn = clone.querySelector('button');
                if (innerBtn) innerBtn.remove();
                const copyText = (clone.innerText || '').trim();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(copyText).then(function () {
                        btn.textContent = '✓ Copiado';
                        setTimeout(function () { btn.textContent = '📋 Copiar'; }, 2000);
                    }).catch(function () {});
                }
            });
            el.appendChild(btn);
        });
    }

    window.renderModuleRouteTracker = renderModuleRouteTracker;

    document.addEventListener('DOMContentLoaded', function () {
        renderModuleRouteTracker();
        injectFloatingGuideAssistant();
        injectPromptCopyButtons();
    });
})();
