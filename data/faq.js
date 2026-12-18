/*
 * BASE DE CONOCIMIENTO DEL CHATBOT
 * ---------------------------------
 * Cada entrada responde una consulta frecuente. Formato:
 *
 *   {
 *     id: "identificador-unico",
 *     pregunta: "Texto del botón sugerido",
 *     palabras: ["palabra clave", "otra frase"],   // sin tildes ni mayúsculas
 *     respuesta: "Respuesta corta.",
 *     pasos: ["Paso 1", "Paso 2"],                 // opcional
 *     enlaces: [{ texto: "Nombre", url: "https://..." }],  // opcional (https: o mailto:)
 *     fuente: "Nombre del documento, página X"     // para que admin pueda verificar
 *   },
 *
 * Fuentes cargadas hasta ahora:
 *  - Página de inicio de la web (captura del 15/12/2026)
 *  - doc_LEAF.pdf: «Preinscripciones de aspirantes a cursar el ciclo lectivo 2027»
 *    (Licenciatura en Entrenamiento y Actividad Física)
 *  - doc_PEF.pdf: mismo documento para el Profesorado de Educación Física
 *
 * Los dos documentos coinciden en fechas, pasos, documentación, mail y links, por eso las
 * respuestas de ingreso valen para ambas carreras. Si algún día difieren, separar la entrada
 * en una por carrera.
 *
 * IMPORTANTE: las fechas vencen. Revisar este archivo cada vez que cambien las fechas del ingreso.
 */

(function () {
  var DOC = "Documentos informativos de preinscripción 2027 (doc_LEAF.pdf y doc_PEF.pdf)";
  var MAIL_INGRESO = "ingreso.fef@upc.edu.ar";

  window.FAQ_DATA = {
    bienvenida:
      "¡Hola! Soy el asistente virtual para ingresantes. Puedo ayudarte con el ingreso 2027 a la Licenciatura en Entrenamiento y Actividad Física y al Profesorado de Educación Física: fechas, documentación, ficha médica y más. ¿Qué necesitás saber?",
    noEncontrado:
      "No encontré una respuesta para eso. Probá con otras palabras o elegí una de las opciones. También podés escribir a " + MAIL_INGRESO + " o llamar al 0351-4348394.",
    saludo: "¡Hola! ¿En qué te puedo ayudar?",
    gracias: "¡De nada! Si tenés otra consulta, escribila acá.",

    sugeridas: [
      "ingreso-2027",
      "preinscripcion-fechas",
      "preinscripcion-como",
      "documentacion-preinscripcion",
      "ficha-medica",
      "cieu",
      "matriculacion",
      "inicio-cursado"
    ],

    entradas: [
      {
        id: "ingreso-2027",
        pregunta: "Pasos para ingresar",
        palabras: ["ingreso", "ingresar", "ingresante", "ingresantes", "pasos", "etapas", "empezar", "nuevo alumno", "quiero estudiar", "requisitos"],
        respuesta:
          "Para ser estudiante de la UPC (Licenciatura en Entrenamiento y Actividad Física y Profesorado de Educación Física, ciclo lectivo 2027) hay 4 etapas. Cada una tiene sus fechas, requisitos y tareas:",
        pasos: [
          "Preinscripción online (aspirante): completar los datos, subir la foto, descargar la ficha médica y enviar la documentación por mail. Del 1/12/2026 al 21/12/2026.",
          "Curso de Introducción a los Estudios Universitarios (CIEU): 3, 4 y 5 de marzo de 2027.",
          "Matriculación inicial e inscripción a la carrera (ingresante): entrega de la documentación en papel, del 8/3/2027 al 12/3/2027.",
          "Cursado (estudiante): inscripción a las unidades curriculares. El cursado empieza el 22/3/2027."
        ],
        fuente: DOC + ", pág. 1"
      },
      {
        id: "preinscripcion-fechas",
        pregunta: "Fechas de preinscripción",
        palabras: ["preinscripcion", "preinscripciones", "preinscribirme", "preinscribir", "inscribirme", "inscripcion", "preinscribo", "hasta cuando", "cierre", "fecha limite", "plazo"],
        respuesta:
          "La preinscripción online para el ciclo lectivo 2027 se hace en Guaraní del 1/12/2026 al 21/12/2026, tanto para la Licenciatura en Entrenamiento y Actividad Física como para el Profesorado de Educación Física. Se realiza todo de manera virtual.",
        fuente: DOC + ", pág. 1"
      },
      {
        id: "preinscripcion-como",
        pregunta: "Cómo me preinscribo",
        palabras: ["como me preinscribo", "como preinscribirme", "como me inscribo", "como me anoto", "formulario", "guarani", "instructivo", "completar datos"],
        respuesta:
          "Se hace todo de forma virtual, en Guaraní. Si no cumplís estos pasos, no se habilita el acceso a las siguientes instancias administrativas del ingreso.",
        pasos: [
          "Leé el instructivo para completar el formulario de preinscripción online.",
          "Completá el formulario en Guaraní (del 1/12/2026 al 21/12/2026).",
          "Adjuntá en el formulario, en PDF, tu Documento de Identidad o Pasaporte y una foto carnet digital.",
          "Cargá los datos para la ficha médica y descargala (el link se habilita desde el 1/12/2026).",
          "Enviá por mail la documentación que corresponde a tu perfil (egresado/a, mayor de 25 años o extranjero/a)."
        ],
        enlaces: [{ texto: "Instructivo de preinscripción online", url: "https://bit.ly/4iTlRIg" }],
        fuente: DOC + ", págs. 1 y 2"
      },
      {
        id: "documentacion-preinscripcion",
        pregunta: "Documentación a presentar",
        palabras: ["documentacion", "documentos", "papeles", "que necesito", "que tengo que presentar", "que tengo que enviar", "adjuntar", "dni", "pasaporte"],
        respuesta:
          "En la preinscripción se presenta documentación en dos lugares. Escribime «egresado», «mayor de 25» o «extranjero» para ver qué corresponde a tu perfil.",
        pasos: [
          "En el formulario de Guaraní (en PDF): Documento de Identidad o Pasaporte y foto carnet digital.",
          "Por mail a " + MAIL_INGRESO + " (en PDF), según tu perfil: egresado/a de secundario, mayor de 25 años sin secundario, o persona extranjera con estudios en el exterior."
        ],
        enlaces: [{ texto: "Escribir a " + MAIL_INGRESO, url: "mailto:" + MAIL_INGRESO }],
        fuente: DOC + ", págs. 1 y 2"
      },
      {
        id: "docs-egresados",
        pregunta: "Documentación si terminé el secundario",
        palabras: ["egresado", "egresada", "egresados", "egresadas", "termine el secundario", "secundario completo", "analitico", "constancia en tramite", "adeudo materias", "debo materias"],
        respuesta:
          "Si terminaste el secundario, enviá por mail (en PDF) el Certificado Analítico de Estudios Secundarios finalizados, o una constancia de que está en trámite, expedida por tu colegio. Si adeudás materias, enviá una constancia de estudios secundarios que indique las asignaturas que todavía no aprobaste.",
        fuente: DOC + ", pág. 2"
      },
      {
        id: "docs-mayores25",
        pregunta: "Documentación si soy mayor de 25 sin secundario",
        palabras: ["mayor de 25", "mayores de 25", "25 anos", "no termine el secundario", "sin secundario", "secundario incompleto", "examen de idoneidad", "idoneidad", "nivel primario"],
        respuesta: "Si sos mayor de 25 años y no terminaste el secundario, tenés que enviar por mail (en PDF):",
        pasos: [
          "Nota formal de solicitud de Examen de Idoneidad, contando tus motivaciones para inscribirte, tus conocimientos y tu experiencia previa relacionada con la carrera.",
          "CV y/o certificados que muestren tu preparación o experiencia laboral vinculada a la carrera.",
          "Certificado de estudios de nivel primario finalizado, legalizado."
        ],
        enlaces: [
          { texto: "Disposición Académica 0017/15 (Anexo II, requisitos)", url: "https://www.upc.edu.ar/wp-content/uploads/2024/07/Disposicion-Academica-0017-15-2.pdf" }
        ],
        fuente: DOC + ", pág. 2"
      },
      {
        id: "docs-extranjeros",
        pregunta: "Documentación si estudié en el exterior",
        palabras: ["extranjero", "extranjera", "extranjeros", "extranjeras", "exterior", "apostilla", "convalidar", "convalidacion", "otro pais"],
        respuesta:
          "Si terminaste el secundario en el exterior, tenés que enviar por mail (en PDF) el título de educación secundaria con la apostilla de La Haya, traducido al español, convalidado o reconocido en Argentina según convenio entre países.",
        enlaces: [
          { texto: "Cómo convalidar el título secundario", url: "https://www.argentina.gob.ar/educacion/tramites/convalidar-titulo-secundario-de-paises-con-convenio" }
        ],
        fuente: DOC + ", pág. 2"
      },
      {
        id: "envio-mail",
        pregunta: "Cómo enviar la documentación por mail",
        palabras: ["mail", "correo", "email", "asunto", "adjuntos", "adjunto", "zip", "rar", "carpeta compartida", "enviar documentacion", "nombre de los archivos", "rechazado"],
        respuesta:
          "Enviá todo en un único mail por aspirante a " + MAIL_INGRESO + ", con los archivos adjuntos en PDF.",
        pasos: [
          "Usá un correo personal de uso habitual, para que la Universidad pueda comunicarse con vos.",
          "Asunto: «Preinscripción Apellido/s, Nombre/s, DNI del aspirante y nombre de la carrera».",
          "Nombrá cada archivo con nombre y apellido, DNI, detalle de la documentación y nombre de la carrera. Ejemplo: «Certificado analítico secundario - Romero, Laura 40.555.555 – Profesorado de Educación Física».",
          "Mandá los documentos como archivos adjuntos en PDF. No los pegues en el cuerpo del mail, no uses carpeta compartida ni formatos comprimidos (ZIP, RAR). Si los archivos no van adjuntos, el correo se rechaza."
        ],
        enlaces: [{ texto: "Escribir a " + MAIL_INGRESO, url: "mailto:" + MAIL_INGRESO }],
        fuente: DOC + ", págs. 2 y 3"
      },
      {
        id: "ficha-medica",
        pregunta: "Ficha médica",
        palabras: ["ficha medica", "ficha", "medico", "medica", "turno medico", "estudios medicos", "certificado medico"],
        respuesta:
          "La ficha médica se carga y se descarga desde un link que se habilita desde el 1/12/2026. Se recomienda pedir los turnos médicos con anticipación, para tenerla completa antes del 8/3/2027.",
        pasos: [
          "Ingresá al link, registrate y subí una foto.",
          "Descargá la Ficha Médica Completa.",
          "Pedí turno para hacerte los estudios.",
          "Pedile a un médico de una institución estatal o privada que la firme. Tiene que estar hecha con fecha posterior a la preinscripción. Si tenés una patología o tomás medicación crónica, adjuntá un certificado médico.",
          "Entregala completa (original y copia) cuando te matricules, del 8/3/2027 al 12/3/2027."
        ],
        enlaces: [{ texto: "Ficha médica (registro y descarga)", url: "https://ipef.edu.ar/agaw/preing27.php" }],
        fuente: DOC + ", págs. 2 y 4"
      },
      {
        id: "cieu",
        pregunta: "CIEU (curso de ingreso)",
        palabras: ["cieu", "curso de introduccion", "curso de ingreso", "introduccion a los estudios", "material de estudio", "modalidad"],
        respuesta:
          "El CIEU (Curso de Introducción a los Estudios Universitarios) se realiza los días 3, 4 y 5 de marzo de 2027. Para hacerlo es requisito excluyente haber completado la preinscripción online y el envío de la documentación por mail. La modalidad de cursado se publica en la web de la facultad, en la pestaña «Ingresantes 2027».",
        enlaces: [
          { texto: "Material de estudio del CIEU", url: "https://ingreso.upc.edu.ar/material-cieu-2027/" },
          { texto: "Web de la facultad", url: "https://fef.upc.edu.ar/" }
        ],
        fuente: DOC + ", pág. 3"
      },
      {
        id: "matriculacion",
        pregunta: "Matriculación e inscripción a la carrera",
        palabras: ["matriculacion", "matricula", "matricularme", "entregar", "carpeta", "carpeta naranja", "colgante", "autorizacion", "otra persona", "8 de marzo", "no puedo ir"],
        respuesta:
          "Después de hacer y aprobar el CIEU, tenés que entregar la documentación en papel en la Facultad de Educación Física Ipef (Av. Cárcano s/n, contigua al Estadio Kempes) del 8/3/2027 al 12/3/2027. Los horarios se publican en la web de la facultad, en la pestaña «Ingresantes 2027».",
        pasos: [
          "Entregá la documentación completa y en papel en una carpeta colgante color naranja con ganchos de plástico nepaco (se vende en la Fotocopiadora FEF Ipef).",
          "Si no podés ir personalmente, puede ir otra persona con una autorización y fotocopia de tu DNI."
        ],
        enlaces: [{ texto: "Modelo de autorización", url: "https://bit.ly/4AfUP3B" }],
        fuente: DOC + ", pág. 3"
      },
      {
        id: "docs-matriculacion",
        pregunta: "Documentación en papel para matricularme",
        palabras: ["documentacion en papel", "que llevo", "que tengo que llevar", "llevar", "partida de nacimiento", "partida", "cuil", "anses", "cue", "fotos", "foto carnet", "fotocopia", "original"],
        respuesta: "Para la matriculación tenés que entregar en papel:",
        pasos: [
          "Documento de Identidad: original actualizado y fotocopia frente y dorso.",
          "Partida de nacimiento legalizada y actualizada (se puede tramitar por Ciudadano Digital). Si sos de otra provincia, se reciben partidas o actas de nacimiento.",
          "Según tu perfil. Egresado/a: Certificado Analítico definitivo (fotocopia legalizada), o constancia de analítico en trámite (original), o, si adeudás materias, constancia de estudios secundarios con las materias no aprobadas (original). Mayor de 25 sin secundario: certificado de finalización del nivel primario, CV y certificados, y nota de solicitud de Examen de Idoneidad. Extranjero/a: título con apostilla de La Haya, traducido, convalidado o reconocido en Argentina.",
          "Clave Única de Establecimiento (CUE) de la institución que emitió tu título anterior. Si no figura en la documentación, pedile una constancia a la institución.",
          "Constancia de CUIL (se descarga de la web de ANSES).",
          "2 fotos carnet 4x4.",
          "Ficha médica completa (original y copia), con firma del médico y fecha posterior a la preinscripción."
        ],
        enlaces: [{ texto: "Ciudadano Digital (partida de nacimiento)", url: "https://cidi.cba.gov.ar/portal-publico/" }],
        fuente: DOC + ", pág. 4"
      },
      {
        id: "inicio-cursado",
        pregunta: "Inicio de clases",
        palabras: ["inicio de clases", "comienzo de clases", "cuando empiezan", "empiezan las clases", "empieza la cursada", "inicio de cursado", "cursado", "cursada", "unidades curriculares", "inscribirme a materias", "anotarme a materias"],
        respuesta:
          "El cursado empieza el 22/3/2027. Antes tenés que inscribirte a las unidades curriculares que querés cursar, en el período correspondiente.",
        fuente: DOC + ", pág. 4"
      },
      {
        id: "titulo-intermedio",
        pregunta: "Título que otorga la carrera",
        palabras: ["titulo", "que titulo", "tuaf", "titulo intermedio", "tecnico universitario", "tecnica universitaria"],
        respuesta:
          "La Licenciatura en Entrenamiento y Actividad Física tiene un título intermedio: Técnica/o Universitaria/o en Actividad Física (TUAF). El documento informativo del Profesorado de Educación Física no menciona un título intermedio; para otras consultas sobre títulos, comunicate con la facultad.",
        fuente: "doc_LEAF.pdf, pág. 1 (el doc_PEF.pdf no menciona título intermedio)"
      },
      {
        id: "contacto",
        pregunta: "Contacto y ubicación",
        palabras: ["contacto", "contactar", "telefono", "llamar", "direccion", "donde queda", "donde esta", "ubicacion", "como llegar", "hablar con", "consulta", "secretaria", "secretarias"],
        respuesta:
          "Teléfono: 0351-4348394. Para consultas de ingreso: " + MAIL_INGRESO + ". La facultad está en el Campus Norte, Av. Ramón J. Cárcano s/n, Córdoba Capital (contigua al Estadio Kempes).",
        enlaces: [
          { texto: "Web de la facultad", url: "https://fef.upc.edu.ar/" },
          { texto: "Escribir a " + MAIL_INGRESO, url: "mailto:" + MAIL_INGRESO }
        ],
        fuente: DOC + ", pie de página"
      },
      {
        id: "calendario",
        pregunta: "Calendario académico",
        palabras: ["calendario", "calendario academico", "examenes", "mesas de examen"],
        respuesta:
          "En la página de inicio de la web hay dos accesos: «Calendario Académico 2026» y «Calendario Académico 2027». Ahí figuran las fechas del año lectivo.",
        fuente: "Página de inicio de la web (accesos de calendario)"
      },
      {
        id: "autogestion",
        pregunta: "Autogestión y Siu-Guaraní",
        palabras: ["autogestion", "siu", "tutorial", "tutoriales", "usuario", "clave", "notas"],
        respuesta:
          "El acceso para estudiantes está en «Autogestión Estudiantes y Docentes». Para aprender a usar el sistema, mirá «Tutoriales Siu-Guaraní». Los dos accesos están en la página de inicio de la web.",
        fuente: "Página de inicio de la web (accesos de autogestión y tutoriales)"
      },
      {
        id: "campus-virtual",
        pregunta: "Campus Virtual",
        palabras: ["campus", "aula virtual", "clases virtuales", "plataforma"],
        respuesta: "El acceso al Campus Virtual está en la página de inicio de la web de la facultad.",
        fuente: "Página de inicio de la web (acceso «Campus Virtual»)"
      },
      {
        id: "carreras",
        pregunta: "Carreras",
        palabras: ["carrera", "carreras", "profesorado", "licenciatura", "entrenamiento", "actividad fisica", "que se puede estudiar", "ofrecen", "oferta academica", "planes de estudio"],
        respuesta:
          "La información de ingreso 2027 de este asistente corresponde a la Licenciatura en Entrenamiento y Actividad Física y al Profesorado de Educación Física. El listado completo de carreras está en la opción «Carreras» del menú superior de la web.",
        fuente: DOC + ", pág. 1; menú principal de la web (opción «Carreras»)"
      },
      {
        id: "tramites",
        pregunta: "Trámites",
        palabras: ["tramite", "tramites", "constancia de alumno", "constancia"],
        respuesta: "Los trámites disponibles figuran en la opción «Trámites» del menú superior de la web.",
        fuente: "Menú principal de la web (opción «Trámites»)"
      }
    ]
  };
})();
