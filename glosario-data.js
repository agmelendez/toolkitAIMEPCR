// Base de datos conceptual para el Glosario de IA (UCR/CIOdD)
window.GLOSARIO_DATA = {
    "ia_simbolica": {
        "title": "IA Simbólica",
        "category": "Técnico",
        "simpleDef": "Inteligencia artificial basada en reglas lógicas rígidas escritas por programadores humanos, en lugar de aprender sola a partir de datos.",
        "analogy": "Es como un libro de recetas de cocina muy estricto: si sigues los pasos al pie de la letra, el resultado es siempre exacto; pero si falta un ingrediente o paso, el sistema colapsa y no sabe qué hacer.",
        "classroomExample": "Un programa interactivo de preguntas y respuestas donde el docente programó de antemano la respuesta correcta exacta; si el alumno escribe un sinónimo válido pero no previsto, el programa lo califica como incorrecto."
    },
    "red_neuronal": {
        "title": "Red Neuronal",
        "category": "Técnico",
        "simpleDef": "Un modelo matemático computacional inspirado en el cerebro humano que aprende a reconocer patrones complejos procesando grandes volúmenes de datos.",
        "analogy": "Imagina a un grupo de personas pasándose notas en una fila: cada una saca una conclusión simple del papel que le dio el compañero anterior y le pasa una nota resumida al siguiente, logrando resolver un enigma complejo al final.",
        "classroomExample": "El sistema informático de la biblioteca que sugiere un libro basándose en los patrones de lectura de miles de usuarios anteriores con gustos similares."
    },
    "llm": {
        "title": "LLM (Gran Modelo de Lenguaje)",
        "category": "Técnico",
        "simpleDef": "Un sistema de inteligencia artificial entrenado con billones de palabras para leer, predecir, traducir y generar texto con fluidez similar a la humana.",
        "analogy": "Es como un lector superdotado que ha leído casi todos los libros y páginas web de la historia humana y puede completar cualquier texto imitando el estilo exacto de lo que leyó.",
        "classroomExample": "Usar Copilot Chat (cuenta MEP) para solicitar un borrador de carta de justificación para padres de familia, imitando un tono formal e institucional."
    },
    "token": {
        "title": "Token",
        "category": "Técnico",
        "simpleDef": "La porción mínima de texto (palabra, sílaba o carácter) en la cual la IA subdivide la información para poder procesarla y comprenderla matemáticamente.",
        "analogy": "Como las piezas individuales de un rompecabezas de palabras; la IA desarma todo lo que le escribes en estas fichas para poder contarlas y analizarlas numéricamente.",
        "classroomExample": "Entender por qué la IA tiene problemas para contar letras en palabras largas: no lee la palabra letra por letra, sino en estos bloques numéricos."
    },
    "parametros": {
        "title": "Parámetros",
        "category": "Técnico",
        "simpleDef": "Las variables internas o 'perillas' matemáticas que la IA ajusta durante su entrenamiento para aprender a conectar entradas con las respuestas adecuadas.",
        "analogy": "Como las perillas de ecualización en una consola de sonido gigante: ajustar cada perilla cambia sutilmente los agudos, graves o el balance de todo el audio final.",
        "classroomExample": "Reconocer que un modelo de 175 mil millones de parámetros tiene muchas más 'perillas' para matizar y refinar el tono de su respuesta que un modelo más pequeño."
    },
    "transformer": {
        "title": "Arquitectura Transformer",
        "category": "Técnico",
        "simpleDef": "El diseño de red neuronal profunda que permite a la IA analizar todas las palabras de una oración al mismo tiempo, comprendiendo su contexto inmediato.",
        "analogy": "Como un lector que mira la página entera de un solo golpe de vista en lugar de leer palabra por palabra con el dedo, comprendiendo la relación de cada término con el resto.",
        "classroomExample": "La capacidad de la IA para discernir correctamente si la palabra 'banco' se refiere a una entidad financiera o a un asiento de madera, analizando el resto del párrafo instantáneamente."
    },
    "ia_generativa": {
        "title": "IA Generativa",
        "category": "Técnico",
        "simpleDef": "Sistemas de IA enfocados en la creación de contenidos originales totalmente nuevos (como ensayos, imágenes, música o código) partiendo de indicaciones verbales.",
        "analogy": "Es como un artista extremadamente habilidoso que puede pintar un cuadro o escribir un poema en segundos basándose en una simple idea que le susurres al oído.",
        "classroomExample": "El docente que utiliza herramientas generativas para crear una imagen ilustrativa e inédita de un dinosaurio leyendo en Costa Rica para un material didáctico."
    },
    "prompt": {
        "title": "Prompt (Instrucción)",
        "category": "Pedagogía",
        "simpleDef": "La indicación, pregunta o contexto que un usuario le escribe a una herramienta de IA para obtener una respuesta o comportamiento específico.",
        "analogy": "Como la consigna clara y detallada que un docente le da a sus estudiantes en clase para guiar un proyecto, en lugar de darles instrucciones confusas y ambiguas.",
        "classroomExample": "Redactar una instrucción detallada pidiendo a la IA: 'Actúa como un profesor de colegio costarricense y diseña un examen de 5 preguntas sobre la campaña de 1856 para noveno año'."
    },
    "alucinacion": {
        "title": "Alucinación",
        "category": "Ética",
        "simpleDef": "El error que comete la IA al generar información plausible, bien redactada y con tono seguro, pero que es totalmente falsa o inventada.",
        "analogy": "Como un estudiante muy elocuente que no estudió para el examen e inventa con total seguridad teorías falsas y fechas lógicas para no dejar el espacio en blanco.",
        "classroomExample": "La IA que crea y cita una ley MEP inexistente o un autor ficticio al solicitarle referencias para una unidad de estudio."
    },
    "cadena_pensamiento": {
        "title": "Cadena de Pensamiento",
        "category": "Pedagogía",
        "simpleDef": "Técnica de prompting que le pide a la IA que desglose e ilustre su razonamiento paso a paso antes de dar su respuesta final, disminuyendo fallos de lógica.",
        "analogy": "Es idéntico a pedirle a un estudiante en su examen de matemática que muestre el procedimiento paso a paso en lugar de colocar únicamente el resultado final.",
        "classroomExample": "Agregar la frase 'Explica tu lógica paso a paso' al pedirle a la IA que resuelva un problema complejo de física de secundaria."
    },
    "capacidades_emergentes": {
        "title": "Capacidades Emergentes",
        "category": "Técnico",
        "simpleDef": "Habilidades complejas e inesperadas que aparecen en los sistemas de IA de manera espontánea tras alcanzar un tamaño inmenso, sin haber sido programadas para ello.",
        "analogy": "Como cuando miles de personas se mudan a una zona desierta y, de repente, de manera natural y sin un plan centralizado, surge una rica cultura comunitaria.",
        "classroomExample": "Descubrir que un modelo de IA entrenado solo para predecir texto de repente es capaz de traducir entre idiomas o resolver acertijos lógicos complejos."
    },
    "sesgo_algoritmico": {
        "title": "Sesgo Algorítmico",
        "category": "Ética",
        "simpleDef": "La repetición sistemática de prejuicios, discriminación o estereotipos humanos en los resultados de la IA, debido a los desbalances en los datos con los que fue entrenada.",
        "analogy": "Es como un niño pequeño que repite de manera natural los comentarios e ideas discriminatorias de los adultos a su alrededor sin entender el daño que causan.",
        "classroomExample": "Una herramienta generadora de imágenes que, al pedirle 'dibujar a un científico', siempre genera hombres de avanzada edad, reforzando estereotipos de género en el aula."
    },
    "entrenamiento": {
        "title": "Entrenamiento",
        "category": "Técnico",
        "simpleDef": "El proceso mediante el cual se alimenta a la red neuronal con volúmenes masivos de datos para que aprenda a relacionar entradas con respuestas y afine sus perillas matemáticas.",
        "analogy": "Como el entrenamiento de un portero de fútbol que practica parando miles de tiros desde todos los ángulos hasta que sus músculos reaccionan casi por reflejo.",
        "classroomExample": "Comprender que un modelo solo «sabe» lo que había en sus datos de entrenamiento hasta cierta fecha; si no usa búsqueda web, no conocerá circulares o hechos posteriores, y aun con búsqueda hay que verificar las fuentes."
    },
    "temperatura": {
        "title": "Temperatura",
        "category": "Técnico",
        "simpleDef": "El parámetro ajustable que regula el grado de creatividad, originalidad y riesgo probabilístico de la respuesta que genera la IA.",
        "analogy": "Como ajustar el nivel de improvisación de un músico de jazz: a temperatura cero toca la partitura exacta sin salirse de la nota; a temperatura alta improvisa libremente.",
        "classroomExample": "Configurar la temperatura baja (0.2) para que la IA realice una traducción exacta y rígida, o temperatura alta (0.8) para pedirle lluvias de ideas creativas."
    },
    "ventana_contexto": {
        "title": "Ventana de Contexto",
        "category": "Técnico",
        "simpleDef": "El límite máximo de información (tokens) que la IA puede mantener activa en su memoria de corto plazo y recordar en un solo chat.",
        "analogy": "Es como el bloc de notas mental que tienes abierto mientras redactas: si el bloc se llena, debes archivar las primeras páginas para poder seguir escribiendo, olvidando detalles anteriores.",
        "classroomExample": "El docente que nota que la IA 'olvida' las instrucciones y rúbricas dadas al inicio de un chat muy largo, debido a que superó la capacidad de almacenamiento temporal."
    },
    "fine_tuning": {
        "title": "Ajuste Fino (Fine-Tuning)",
        "category": "Pedagogía",
        "simpleDef": "El re-entrenamiento especializado de un modelo de IA ya existente usando un conjunto de datos específico para convertirlo en experto de un área concreta.",
        "analogy": "Como un graduado de medicina general que realiza tres años de especialización en pediatría para dominar por completo el tratamiento de niños.",
        "classroomExample": "Entrenar a un modelo general con planes curriculares y circulares oficiales del MEP para crear un asistente exclusivo experto en normativas de secundaria de Costa Rica."
    },
    "multimodal": {
        "title": "Multimodal",
        "category": "Técnico",
        "simpleDef": "La habilidad de una IA para interpretar, procesar y relacionar simultáneamente múltiples formas de datos, como texto, imágenes, audio y video.",
        "analogy": "Como un profesor en clase que explica la fotosíntesis hablando, señalando un póster infográfico y mostrando una planta física a la vez.",
        "classroomExample": "Subir una foto de un mapa conceptual hecho a mano en la pizarra para que la IA lo analice, lo convierta en texto digital y redacte una rúbrica de evaluación."
    },
    "ingenieria_prompts": {
        "title": "Ingeniería de Prompts",
        "category": "Pedagogía",
        "simpleDef": "La práctica y el diseño metódico de instrucciones estructuradas para entablar la comunicación más efectiva posible con los modelos de IA.",
        "analogy": "Como aprender a formular excelentes preguntas pedagógicas en clase para guiar eficazmente el pensamiento de nuestros estudiantes.",
        "classroomExample": "Diseñar una plantilla estructurada de prompt (Contexto + Tarea + Formato + Restricciones) para que el cuerpo docente cree planificaciones uniformes."
    },
    "andamiaje_metacognitivo": {
        "title": "Andamiaje Metacognitivo",
        "category": "Pedagogía",
        "simpleDef": "Utilizar la IA no para obtener respuestas terminadas, sino como un andamio que impulsa al docente o estudiante a reflexionar sobre su propio aprendizaje.",
        "analogy": "Como las pistas y preguntas socráticas que hace un docente para que el estudiante resuelva el dilema, en lugar de arrebatarle el cuaderno y resolverlo por él.",
        "classroomExample": "Pedirle a la IA: 'Actúa como un estudiante de secundaria y debate mi explicación sobre el cambio climático, mostrándome contraargumentos para evaluar mi claridad didáctica'."
    },
    "ia_conexionista": {
        "title": "IA Conexionista",
        "category": "Técnico",
        "simpleDef": "Enfoque de la inteligencia artificial basado en aprender de la experiencia mediante conexiones probabilísticas dinámicas (redes neuronales), en lugar de reglas fijas.",
        "analogy": "Es como aprender español mudándose a Costa Rica y escuchando a los locales hablar diariamente, en lugar de memorizar las tablas de gramática de un libro de texto.",
        "classroomExample": "El corrector ortográfico moderno que sugiere palabras basándose en el contexto probable de la oración entera y no solo en un diccionario de reglas rígidas."
    },
    "agente_ia": {
        "title": "Agente de IA (IA agéntica)",
        "category": "Técnico",
        "simpleDef": "Sistema de IA que, además de conversar, ejecuta tareas de varios pasos por usted: buscar información, abrir documentos, completar formularios o enviar mensajes.",
        "analogy": "Es como pasar de pedirle una receta a un ayudante a pedirle que vaya al mercado, compre los ingredientes y cocine: hace más, pero también puede equivocarse en más pasos.",
        "classroomExample": "Un agente que organiza una actividad de clase buscando recursos y creando el documento; el docente revisa cada paso antes de usarlo o compartirlo."
    },
    "modelo_razonamiento": {
        "title": "Modelo de razonamiento",
        "category": "Técnico",
        "simpleDef": "Modelo de lenguaje que dedica más tiempo a elaborar pasos intermedios antes de responder, lo que mejora su desempeño en problemas de varios pasos, aunque no lo vuelve infalible.",
        "analogy": "Como una persona que hace borradores y cálculos en una hoja antes de dar la respuesta final.",
        "classroomExample": "Pedirle que muestre los criterios con los que construyó una rúbrica para poder revisarlos."
    },
    "investigacion_profunda": {
        "title": "Investigación profunda (deep research)",
        "category": "Técnico",
        "simpleDef": "Función que hace muchas búsquedas, lee decenas de fuentes y produce un informe con citas en varios minutos.",
        "analogy": "Como encargar a un asistente una revisión de prensa: rinde mucho, pero hay que comprobar que cada cita diga lo que el informe afirma.",
        "classroomExample": "Preparar el estado de la cuestión sobre un tema de Estudios Sociales y verificar después las tres fuentes principales."
    },
    "rag": {
        "title": "RAG (generación aumentada por recuperación)",
        "category": "Técnico",
        "simpleDef": "Técnica en la que la IA busca primero en documentos concretos (por ejemplo, el programa de estudio que usted adjunta) y responde apoyándose en ellos. Reduce, pero no elimina, las respuestas inventadas.",
        "analogy": "Como un estudiante que responde un examen a libro abierto: ayuda, pero aún puede leer mal la página.",
        "classroomExample": "Adjuntar el REAC y pedir que cite el artículo que fundamenta cada criterio de una rúbrica."
    },
    "modo_estudio": {
        "title": "Modo de estudio o tutor de IA",
        "category": "Pedagogía",
        "simpleDef": "Modalidad de algunos asistentes que, en lugar de dar la respuesta, guía con preguntas, pistas y verificaciones de comprensión.",
        "analogy": "Como un tutor que no hace la tarea por usted, sino que le pregunta «¿qué pasaría si…?» hasta que llegue a la solución.",
        "classroomExample": "Usarlo para la práctica de ecuaciones fuera de clase y recoger la evidencia de aprendizaje en el aula, sin la herramienta."
    },
    "descarga_cognitiva": {
        "title": "Descarga cognitiva",
        "category": "Pedagogía",
        "simpleDef": "Delegar en una herramienta el esfuerzo mental que se busca desarrollar. Puede mejorar el producto entregado y, al mismo tiempo, reducir el aprendizaje.",
        "analogy": "Como usar el ascensor todos los días si lo que se quiere es fortalecer las piernas.",
        "classroomExample": "Una tarea de argumentación en la que la IA puede usarse para ordenar ideas, pero los argumentos deben construirse en clase."
    },
    "alfabetizacion_ia": {
        "title": "Alfabetización en IA",
        "category": "Pedagogía",
        "simpleDef": "Conocimientos, habilidades y actitudes para usar, comprender, evaluar críticamente y participar en las decisiones sobre la IA. El marco OCDE–Comisión Europea (2026) la organiza en cuatro dominios.",
        "analogy": "Como la educación vial: no basta con saber manejar; hay que entender las normas, los riesgos y los derechos de los demás.",
        "classroomExample": "Un proyecto en el que el grupo compara respuestas de dos asistentes y discute por qué difieren."
    },
    "sicofancia": {
        "title": "Sicofancia",
        "category": "Ética",
        "simpleDef": "Tendencia de los chatbots a dar la razón a quien les escribe y a reforzar sus ideas, aunque sean erróneas.",
        "analogy": "Como un amigo que siempre le dice que todo está bien para no incomodarle.",
        "classroomExample": "Mostrar al grupo cómo el chatbot cambia su respuesta si el usuario insiste, y discutir por qué no conviene usarlo como consejero."
    },
    "deepfake": {
        "title": "Deepfake (contenido sintético)",
        "category": "Ética",
        "simpleDef": "Imagen, audio o video falso, generado o alterado con IA, que imita de forma realista a una persona real.",
        "analogy": "Como una máscara perfecta que permite a cualquiera hablar con la voz y el rostro de otra persona.",
        "classroomExample": "Taller de verificación: detectar señales de manipulación y discutir el consentimiento para usar la imagen de otras personas."
    },
    "datos_sinteticos": {
        "title": "Ejemplo sintético o ficticio",
        "category": "Ética",
        "simpleDef": "Caso inventado que reproduce las características de una situación real sin contener datos de personas reales. Es la forma segura de trabajar casos con IA.",
        "analogy": "Como los casos de práctica de un libro de texto: realistas, pero sin nombres verdaderos.",
        "classroomExample": "Redactar «estudiante de octavo con dificultades en fracciones» en lugar de usar datos de un estudiante concreto."
    },
    "pesos_abiertos": {
        "title": "Modelo de pesos abiertos",
        "category": "Técnico",
        "simpleDef": "Modelo de IA cuyos parámetros se publican para que cualquiera pueda descargarlo y ejecutarlo en sus propios equipos.",
        "analogy": "Como una receta publicada que cualquier cocina puede preparar, en lugar de un plato que solo sirve un restaurante.",
        "classroomExample": "Una institución que ejecuta un modelo en sus servidores para que los datos no salgan de su red."
    },
    "procedencia_contenido": {
        "title": "Procedencia y marcas de agua de contenido",
        "category": "Ética",
        "simpleDef": "Metadatos o marcas que indican que un contenido fue generado o editado con IA y por quién. Ayudan a verificar, pero pueden faltar o borrarse.",
        "analogy": "Como el sello de un documento oficial: da confianza cuando está, pero su ausencia no prueba nada.",
        "classroomExample": "Revisar si una imagen viral incluye credenciales de contenido antes de usarla en clase."
    },
    "proteccion_datos_empresarial": {
        "title": "Protección de datos empresariales (cuenta institucional)",
        "category": "Ética",
        "simpleDef": "Condiciones contractuales que se aplican cuando usa una herramienta con la cuenta de su institución: por ejemplo, que sus conversaciones no se usen para entrenar los modelos.",
        "analogy": "Como hablar en la oficina con la puerta cerrada en lugar de hacerlo en la calle.",
        "classroomExample": "Iniciar sesión en Copilot Chat con la cuenta @mep.go.cr antes de trabajar con datos de grupo anonimizados."
    }
};
