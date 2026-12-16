/*
 * BASE DE CONOCIMIENTO DEL CHATBOT
 * ---------------------------------
 * Cada entrada responde una consulta frecuente. Para agregar contenido de un PDF:
 *
 *   {
 *     id: "identificador-unico",
 *     pregunta: "Texto del botón sugerido",
 *     palabras: ["palabra clave", "otra frase", "sinonimo"],   // sin tildes ni mayúsculas
 *     respuesta: "Respuesta corta.",
 *     pasos: ["Paso 1", "Paso 2"],                              // opcional (guía paso a paso)
 *     fuente: "Nombre del PDF, página X"                        // para que admin pueda verificar
 *   },
 *
 * Las entradas de abajo salen SOLO de lo visible en la página de inicio de la web
 * (captura del 15/12/2026). Cuando carguemos los PDFs se reemplazan por respuestas completas.
 */
window.FAQ_DATA = {
  bienvenida:
    "¡Hola! Soy el asistente virtual para ingresantes. Puedo ayudarte con información sobre ingreso, calendario y trámites. ¿Qué necesitás saber?",
  noEncontrado:
    "No encontré una respuesta para eso. Probá con otras palabras o elegí una de las opciones. También podés consultar la sección «Secretarías» de la web de la facultad.",
  saludo: "¡Hola! ¿En qué te puedo ayudar?",
  gracias: "¡De nada! Si tenés otra consulta, escribila acá.",

  sugeridas: ["preinscripcion-entrenamiento", "ingreso-2027", "calendario", "autogestion", "campus-virtual", "carreras"],

  entradas: [
    {
      id: "preinscripcion-entrenamiento",
      pregunta: "Preinscripción a Entrenamiento y Actividad Física",
      palabras: ["preinscripcion", "preinscribirme", "inscribirme", "inscripcion", "entrenamiento", "actividad fisica", "licenciatura", "cierre", "hasta cuando"],
      respuesta:
        "Las preinscripciones a la Licenciatura en Entrenamiento y Actividad Física están abiertas hasta el 21 de diciembre (novedad publicada el 15 de diciembre de 2026).",
      fuente: "Novedad en la página de inicio, 15/12/2026"
    },
    {
      id: "ingreso-2027",
      pregunta: "Ingreso 2027",
      palabras: ["ingreso", "ingresar", "ingresante", "ingresantes", "requisitos", "nuevo alumno", "empezar", "cursillo"],
      respuesta:
        "La información de ingreso está en la sección «Ingreso 2027» de la página de inicio de la web de la facultad.",
      fuente: "Página de inicio (acceso «Ingreso 2027»)"
    },
    {
      id: "calendario",
      pregunta: "Calendario académico",
      palabras: ["calendario", "fechas", "inicio de clases", "comienzo de clases", "cuando empiezan", "examenes", "mesas", "cursada"],
      respuesta:
        "En la página de inicio hay dos accesos: «Calendario Académico 2026» y «Calendario Académico 2027». Ahí figuran las fechas del año lectivo.",
      fuente: "Página de inicio (accesos de calendario)"
    },
    {
      id: "autogestion",
      pregunta: "Autogestión y Siu-Guaraní",
      palabras: ["autogestion", "siu", "guarani", "inscribirme a materias", "materias", "notas", "tutorial", "tutoriales", "usuario", "clave"],
      respuesta:
        "El acceso para estudiantes está en «Autogestión Estudiantes y Docentes». Para aprender a usar el sistema, mirá «Tutoriales Siu-Guaraní». Los dos accesos están en la página de inicio.",
      fuente: "Página de inicio (accesos de autogestión y tutoriales)"
    },
    {
      id: "campus-virtual",
      pregunta: "Campus Virtual",
      palabras: ["campus", "aula virtual", "clases virtuales", "plataforma"],
      respuesta: "El acceso al Campus Virtual está en la página de inicio de la web de la facultad.",
      fuente: "Página de inicio (acceso «Campus Virtual»)"
    },
    {
      id: "carreras",
      pregunta: "Carreras",
      palabras: ["carrera", "carreras", "que se puede estudiar", "ofrecen", "oferta academica", "planes de estudio"],
      respuesta: "El listado de carreras está en la opción «Carreras» del menú superior de la web.",
      fuente: "Menú principal (opción «Carreras»)"
    },
    {
      id: "tramites",
      pregunta: "Trámites",
      palabras: ["tramite", "tramites", "constancia", "certificado", "analitico", "titulo"],
      respuesta: "Los trámites disponibles figuran en la opción «Trámites» del menú superior de la web.",
      fuente: "Menú principal (opción «Trámites»)"
    },
    {
      id: "secretarias",
      pregunta: "Contacto con Secretarías",
      palabras: ["secretaria", "secretarias", "contacto", "contactar", "telefono", "mail", "correo", "consulta", "hablar con"],
      respuesta: "Podés ver las áreas de contacto en el menú «Secretarías» de la web de la facultad.",
      fuente: "Menú principal (opción «Secretarías»)"
    }
  ]
};
