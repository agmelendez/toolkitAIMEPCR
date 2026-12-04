// Menú lateral en celulares y tabletas (< 1024 px; en tableta vertical el menú se abre con el botón).
// - Cuando el menú está cerrado queda fuera de la pantalla: se marca como «inert»
//   para que el teclado y los lectores de pantalla no recorran enlaces invisibles.
// - Informa el estado al botón (aria-expanded), cierra con Escape y devuelve el foco.
// Funciona con los dos mecanismos que usan las páginas: toggleSidebar() y el
// cambio directo de la clase -translate-x-full.
(function () {
    'use strict';
    var sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    var overlay = document.getElementById('sidebarOverlay');
    var movil = window.matchMedia('(max-width: 1023.98px)');
    var botones = Array.prototype.filter.call(document.querySelectorAll('button[onclick]'), function (b) {
        var oc = b.getAttribute('onclick') || '';
        return oc.indexOf('toggleSidebar') !== -1 || oc.indexOf("getElementById('sidebar')") !== -1;
    });
    var ultimoBoton = null;

    sidebar.setAttribute('aria-label', sidebar.getAttribute('aria-label') || 'Menú principal');
    botones.forEach(function (b) {
        b.setAttribute('aria-controls', 'sidebar');
        b.addEventListener('click', function () { ultimoBoton = b; });
    });

    function abierto() { return !sidebar.classList.contains('-translate-x-full'); }

    function sincronizar() {
        var oculto = movil.matches && !abierto();
        if (oculto) {
            sidebar.setAttribute('inert', '');
            sidebar.setAttribute('aria-hidden', 'true');
        } else {
            sidebar.removeAttribute('inert');
            sidebar.removeAttribute('aria-hidden');
        }
        botones.forEach(function (b) { b.setAttribute('aria-expanded', movil.matches && abierto() ? 'true' : 'false'); });
        if (!movil.matches) {
            // Al pasar a escritorio no debe quedar el fondo oscuro ni el bloqueo de desplazamiento.
            if (overlay) overlay.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }
    }

    function cerrar() {
        if (typeof window.toggleSidebar === 'function') { window.toggleSidebar(); return; }
        sidebar.classList.add('-translate-x-full');
        sidebar.classList.remove('translate-x-0');
        if (overlay) overlay.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    new MutationObserver(function () {
        var antes = sidebar.hasAttribute('inert');
        sincronizar();
        if (movil.matches && abierto() && antes) {
            var primero = sidebar.querySelector('a, button');
            if (primero) primero.focus();
        }
    }).observe(sidebar, { attributes: true, attributeFilter: ['class'] });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && movil.matches && abierto()) {
            cerrar();
            if (ultimoBoton) ultimoBoton.focus();
        }
    });

    // Al pasar a escritorio, el menú vuelve a ser visible y operable.
    if (movil.addEventListener) movil.addEventListener('change', sincronizar);
    else if (movil.addListener) movil.addListener(sincronizar);
    sincronizar();
})();
