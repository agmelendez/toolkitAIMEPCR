// Tabla fechada de herramientas de IA (fuente única de verdad) — Caja de Herramientas ED-3698, v1.3.0
// Principio: los módulos describen CAPACIDADES; los nombres de producto, planes, edades y condiciones
// de datos viven SOLO aquí, con fecha de verificación. Re-verificar en cada ciclo trimestral.
// Corte de verificación técnica de esta versión: 2026-12-03 (revisión final prevista: 2027-01-05).
window.HERRAMIENTAS_VERIFICADO = "3 de diciembre de 2026";
window.HERRAMIENTAS_PROXIMA_REVISION = "5 de enero de 2027";

// semaforo: "verde" = institucional MEP con protección de datos contractual;
//           "amarillo" = gratuita/educativa o de uso personal con condiciones verificables;
//           "rojo" = no recomendada para contenido escolar (datos fuera de control institucional o términos incompatibles).
window.HERRAMIENTAS_DATA = [
    {
        id: "copilot-chat",
        nombre: "Microsoft Copilot Chat (cuenta @mep.go.cr)",
        categoria: "Asistente conversacional general",
        tipo_cuenta: "Institucional MEP (Microsoft 365)",
        semaforo: "verde",
        capacidades: "Conversación, redacción, resumen y análisis de archivos que usted adjunta; respuestas con búsqueda web y citas; generación de imágenes; agentes educativos (Teach para docentes; Study and Learn para estudiantes, según habilitación del MEP).",
        datos: "Con sesión iniciada en la cuenta institucional aplica la protección de datos empresariales: las instrucciones y respuestas no se usan para entrenar los modelos fundacionales. La búsqueda web (Bing) opera con prácticas de datos distintas: no incluya datos personales en consultas que requieran búsqueda.",
        estudiantes: "Disponible para estudiantes de 13 años o más solo si el MEP lo habilita en sus cuentas. Verifique con la dirección del centro antes de usarlo con grupos.",
        costo: "Incluido en la licencia Microsoft 365 Education del MEP.",
        uso_en_curso: "Herramienta por defecto en los módulos 1, 3, 4, 5, 6 y 10.",
        advertencia: "Verifique que el ícono o mensaje de «protección de datos» esté visible: si entra con una cuenta personal, la protección no aplica.",
        fuente: "https://learn.microsoft.com/copilot/microsoft-365/enterprise-data-protection"
    },
    {
        id: "canva",
        nombre: "Canva (Canva Education con cuenta institucional)",
        categoria: "Diseño visual y presentaciones con IA",
        tipo_cuenta: "Institucional MEP / Canva Education",
        semaforo: "verde",
        capacidades: "Infografías, presentaciones, fichas y materiales accesibles; funciones de IA (Magic Studio: texto, diseño, traducción, imagen) con acceso limitado o restringido para estudiantes según la configuración del centro.",
        datos: "Se rige por los términos de Canva Education y sus Términos de Productos de IA. No suba fotografías de estudiantes ni documentos con datos personales.",
        estudiantes: "Los estudiantes acceden por invitación docente; algunas funciones de IA están limitadas o desactivadas para cuentas estudiantiles.",
        costo: "Gratuito para docentes verificados y sus estudiantes.",
        uso_en_curso: "Herramienta institucional para materiales visuales y adaptación DUA (módulos 4, 5 y 7).",
        advertencia: "Revise y edite siempre los textos e imágenes generados: pueden contener errores, estereotipos o datos inventados.",
        fuente: "https://www.canva.com/education/"
    },
    {
        id: "gemini",
        nombre: "Google Gemini",
        categoria: "Asistente conversacional general",
        tipo_cuenta: "Uso personal (cuenta Google) — no institucional MEP",
        semaforo: "amarillo",
        capacidades: "Conversación, búsqueda con citas, análisis de archivos, generación de imágenes, investigación profunda, modo de aprendizaje guiado.",
        datos: "Con cuenta personal, las conversaciones pueden ser revisadas o usadas para mejorar el servicio según la configuración de actividad. Desactive la actividad de las apps de Gemini si no desea que se conserven.",
        estudiantes: "Las condiciones de edad varían por tipo de cuenta y país; no promueva su uso por estudiantes menores de edad con cuentas personales.",
        costo: "Gratuito con límites; planes de pago.",
        uso_en_curso: "Alternativa personal; nunca con datos de estudiantes.",
        advertencia: "Sin contrato institucional del MEP: aplique el semáforo de datos (solo datos verdes).",
        fuente: "https://support.google.com/gemini/answer/13594961"
    },
    {
        id: "notebooklm",
        nombre: "Google NotebookLM",
        categoria: "Asistente fundamentado en sus propias fuentes",
        tipo_cuenta: "Uso personal (cuenta Google) — no institucional MEP",
        semaforo: "amarillo",
        capacidades: "Responde y resume solo a partir de los documentos que usted carga (p. ej., programas MEP, REAC); genera guías, mapas mentales, resúmenes en audio y video.",
        datos: "Úselo con documentos públicos u oficiales. No cargue listas de clase, expedientes ni informes con datos personales.",
        estudiantes: "Disponible para mayores de 13 años en cuentas de consumo; sin uso institucional MEP verificado.",
        costo: "Gratuito con límites; planes de pago.",
        uso_en_curso: "Análisis de documentos oficiales (módulos 3 y 7).",
        advertencia: "Fundamentar en fuentes reduce, pero no elimina, los errores: verifique cada cita contra el documento original.",
        fuente: "https://support.google.com/notebooklm"
    },
    {
        id: "chatgpt",
        nombre: "ChatGPT (OpenAI)",
        categoria: "Asistente conversacional general",
        tipo_cuenta: "Uso personal — no institucional MEP",
        semaforo: "amarillo",
        capacidades: "Conversación, búsqueda web con citas, análisis de datos y archivos, imágenes, voz, modo de estudio, agentes.",
        datos: "En cuentas personales, el uso de conversaciones para mejorar los modelos depende de la configuración de controles de datos. La versión «ChatGPT for Teachers» solo está disponible para docentes de EE. UU.",
        estudiantes: "Exige edad mínima y consentimiento parental para menores según los términos vigentes; no promueva cuentas personales de estudiantes menores de edad.",
        costo: "Gratuito con límites; planes de pago.",
        uso_en_curso: "Alternativa personal; nunca con datos de estudiantes.",
        advertencia: "Revise los controles de datos de su cuenta antes de usarla para trabajo docente.",
        fuente: "https://openai.com/policies/"
    },
    {
        id: "claude",
        nombre: "Claude (Anthropic)",
        categoria: "Asistente conversacional general",
        tipo_cuenta: "Uso personal — no institucional MEP",
        semaforo: "amarillo",
        capacidades: "Conversación, lectura de documentos extensos, búsqueda web con citas, análisis de archivos.",
        datos: "En cuentas personales, el uso de conversaciones para mejorar los modelos depende de la configuración de privacidad de la cuenta.",
        estudiantes: "Uso restringido a mayores de 18 años según sus términos de consumo.",
        costo: "Gratuito con límites; planes de pago.",
        uso_en_curso: "Alternativa personal; nunca con datos de estudiantes.",
        advertencia: "Revise la configuración de privacidad de la cuenta.",
        fuente: "https://www.anthropic.com/legal"
    },
    {
        id: "magicschool-diffit",
        nombre: "MagicSchool, Diffit y otras plataformas educativas especializadas",
        categoria: "Herramientas docentes «empaquetadas»",
        tipo_cuenta: "Uso personal — no institucional MEP",
        semaforo: "amarillo",
        capacidades: "Formularios guiados para rúbricas, planes, adaptación de lecturas por nivel y cuestionarios.",
        datos: "Diseñadas para el sistema estadounidense; sus términos y planes cambian con frecuencia. No ingrese datos de estudiantes.",
        estudiantes: "Verifique edad mínima y términos de cada plataforma antes de invitar estudiantes.",
        costo: "Versiones gratuitas limitadas; planes de pago.",
        uso_en_curso: "Ejemplos opcionales (módulo 4); adapte siempre a la nomenclatura y programas del MEP.",
        advertencia: "Los «estándares» y niveles que proponen no son los del MEP.",
        fuente: "https://www.magicschool.ai/ · https://web.diffit.me/"
    },
    {
        id: "deepseek",
        nombre: "DeepSeek y otros servicios con datos alojados fuera de marcos de protección comparables",
        categoria: "Asistente conversacional general",
        tipo_cuenta: "Uso personal",
        semaforo: "rojo",
        capacidades: "Conversación y razonamiento similares a otros asistentes.",
        datos: "Según su política de privacidad, los datos se almacenan en servidores fuera de la región y bajo marcos jurídicos sin garantías equivalentes a la Ley 8968. No lo use con información escolar.",
        estudiantes: "No recomendado.",
        costo: "Gratuito.",
        uso_en_curso: "No se usa en el curso. La guía MEP lo menciona; aquí se explica por qué no se recomienda para contenido escolar.",
        advertencia: "Si lo usa a título personal, hágalo solo con información pública y no sensible.",
        fuente: "https://www.deepseek.com/ (política de privacidad)"
    }
];

// Semáforo de DATOS (independiente de la herramienta)
window.SEMAFORO_DATOS = [
    { color: "verde", titulo: "Puede usarse con cualquier herramienta", ejemplos: "Contenidos de los programas de estudio, temas, textos públicos, sus propias ideas didácticas, rúbricas sin nombres, ejemplos inventados." },
    { color: "amarillo", titulo: "Solo con herramienta institucional (cuenta @mep.go.cr) y anonimizado", ejemplos: "Resultados agregados de un grupo con códigos (E01, E02…), patrones de errores sin identificar personas, borradores de comunicados sin nombres." },
    { color: "rojo", titulo: "Nunca en ninguna herramienta de IA", ejemplos: "Nombres, cédulas, fotografías, calificaciones individuales identificables, diagnósticos, adecuaciones, situaciones familiares, socioemocionales o de salud, datos de contacto." }
];
