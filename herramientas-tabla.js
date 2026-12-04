// Renderiza la tabla fechada de herramientas y el semáforo de datos a partir de herramientas-data.js.
// Uso: <div id="tabla-herramientas" data-modo="completo|compacto" data-ids="copilot-chat,canva"></div>
(function () {
    function esc(t) {
        return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }
    var ICONO = { verde: "🟢", amarillo: "🟡", rojo: "🔴" };
    var CLASE = {
        verde: "border-green-300 bg-green-50",
        amarillo: "border-amber-300 bg-amber-50",
        rojo: "border-red-300 bg-red-50"
    };
    function enlace(url) {
        var primero = String(url || "").split(" ")[0];
        if (!/^https:\/\//.test(primero)) return esc(url);
        return '<a href="' + esc(primero) + '" target="_blank" rel="noopener noreferrer" class="inline-block py-1 text-mep-blue underline">Fuente oficial</a>';
    }
    function render() {
        var datos = window.HERRAMIENTAS_DATA || [];
        document.querySelectorAll("[data-herr-verificado]").forEach(function (el) { el.textContent = window.HERRAMIENTAS_VERIFICADO || ""; });
        document.querySelectorAll("[data-herr-proxima]").forEach(function (el) { el.textContent = window.HERRAMIENTAS_PROXIMA_REVISION || ""; });

        var sem = document.getElementById("semaforo-datos");
        if (sem && window.SEMAFORO_DATOS) {
            sem.innerHTML = window.SEMAFORO_DATOS.map(function (d) {
                return '<div class="rounded-xl border-2 p-4 ' + CLASE[d.color] + '"><p class="font-bold text-gray-900 mb-2">' +
                    ICONO[d.color] + " " + esc(d.titulo) + '</p><p class="text-sm text-gray-700">' + esc(d.ejemplos) + "</p></div>";
            }).join("");
        }

        document.querySelectorAll("#tabla-herramientas, [data-tabla-herramientas]").forEach(function (cont) {
            var modo = cont.getAttribute("data-modo") || "compacto";
            var ids = (cont.getAttribute("data-ids") || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
            var lista = ids.length ? datos.filter(function (h) { return ids.indexOf(h.id) >= 0; }) : datos;
            if (modo === "compacto") {
                cont.innerHTML = '<div class="overflow-x-auto" tabindex="0" role="region" aria-label="Tabla de herramientas"><table class="min-w-full text-sm border border-gray-200 rounded-lg">' +
                    '<caption class="sr-only">Herramientas de IA: tipo de cuenta, protección de datos y uso con estudiantes</caption>' +
                    '<thead class="bg-gray-100"><tr><th scope="col" class="p-2 text-left">Herramienta</th><th scope="col" class="p-2 text-left">Cuenta</th><th scope="col" class="p-2 text-left">Datos</th><th scope="col" class="p-2 text-left">¿Con estudiantes?</th></tr></thead><tbody>' +
                    lista.map(function (h) {
                        return '<tr class="border-t border-gray-200 align-top"><th scope="row" class="p-2 text-left font-semibold">' + ICONO[h.semaforo] + " " + esc(h.nombre) +
                            '</th><td class="p-2">' + esc(h.tipo_cuenta) + '</td><td class="p-2">' + esc(h.datos) + '</td><td class="p-2">' + esc(h.estudiantes) + "</td></tr>";
                    }).join("") +
                    '</tbody></table></div><p class="text-xs text-gray-600 mt-2">Verificado el ' + esc(window.HERRAMIENTAS_VERIFICADO) +
                    '. Detalle y fuentes en el <a href="herramientas-ia.html" class="text-mep-blue underline">Marco de decisión</a>.</p>';
            } else {
                cont.innerHTML = '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' + lista.map(function (h) {
                    return '<article class="rounded-xl border-2 p-5 ' + CLASE[h.semaforo] + '">' +
                        '<h3 class="font-bold text-gray-900 text-lg mb-1">' + ICONO[h.semaforo] + " " + esc(h.nombre) + "</h3>" +
                        '<p class="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">' + esc(h.categoria) + " · " + esc(h.tipo_cuenta) + "</p>" +
                        '<dl class="text-sm text-gray-800 space-y-2">' +
                        "<div><dt class=\"font-semibold inline\">Qué hace: </dt><dd class=\"inline\">" + esc(h.capacidades) + "</dd></div>" +
                        "<div><dt class=\"font-semibold inline\">Datos: </dt><dd class=\"inline\">" + esc(h.datos) + "</dd></div>" +
                        "<div><dt class=\"font-semibold inline\">Estudiantes: </dt><dd class=\"inline\">" + esc(h.estudiantes) + "</dd></div>" +
                        "<div><dt class=\"font-semibold inline\">Costo: </dt><dd class=\"inline\">" + esc(h.costo) + "</dd></div>" +
                        "<div><dt class=\"font-semibold inline\">En este curso: </dt><dd class=\"inline\">" + esc(h.uso_en_curso) + "</dd></div>" +
                        "<div><dt class=\"font-semibold inline\">⚠️ </dt><dd class=\"inline\">" + esc(h.advertencia) + "</dd></div>" +
                        "</dl><p class=\"text-xs mt-3\">" + enlace(h.fuente) + "</p></article>";
                }).join("") + "</div>";
            }
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
