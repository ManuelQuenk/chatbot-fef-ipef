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
 *  - Instructivo_Preinscripciones_UPC_en_SIU_Guaraní_2027.pdf: guía de SIU-Guaraní (cohorte 2027),
 *    válida para todas las carreras de la UPC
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
  var GUA = "Instructivo SIU-Guaraní Cohorte 2027";
  var URL_PREINSC = "https://upc.psi.unc.edu.ar/preinscripcion";
  var URL_AUTOGESTION = "https://upc.psi.unc.edu.ar/autogestion/";

  window.FAQ_DATA = {
    bienvenida:
      "¡Hola! Soy el asistente virtual para ingresantes. Puedo ayudarte con el ingreso 2027 a la Licenciatura en Entrenamiento y Actividad Física y al Profesorado de Educación Física: fechas (escribí «fechas» para ver el calendario completo), documentación, ficha médica y más. ¿Qué necesitás saber?",
    noEncontrado:
      "No encontré una respuesta para eso. Probá con otras palabras o elegí una de las opciones. También podés escribir a " + MAIL_INGRESO + " o llamar al 0351-4348394.",
    saludo: "¡Hola! ¿En qué te puedo ayudar?",
    gracias: "¡De nada! Si tenés otra consulta, escribila acá.",

    sugeridas: [
      "ingreso-2027",
      "fechas",
      "preinscripcion-fechas",
      "preinscripcion-como",
      "guarani-sin-usuario",
      "documentacion-preinscripcion",
      "ficha-medica",
      "cieu",
      "matriculacion",
      "inicio-cursado"
    ],

    entradas: [
      {
        id: "fechas",
        pregunta: "Fechas importantes",
        palabras: ["fecha", "fechas limite", "fecha limite", "fechas importantes", "fechas clave", "cronograma", "calendario de ingreso", "linea de tiempo", "vencimiento", "vence"],
        excluir: ["fecha de nacimiento", "fecha de emision", "fecha de vencimiento del dni", "fecha de modificacion"],
        bonus: 20,
        respuesta:
          "Estas son las fechas del ingreso 2027 a la Licenciatura en Entrenamiento y Actividad Física y al Profesorado de Educación Física (son las mismas en los dos documentos).:",
        cronograma: [
          { etiqueta: "Preinscripción online en Guaraní", texto: "del 1/12/2026 al 21/12/2026", pag: "pág. 1" },
          { etiqueta: "Ficha médica completa y firmada", texto: "el link se habilita desde el 1/12/2026 y tiene que estar lista antes del 8/3/2027. ¡Pedí el turno médico cuanto antes!", pag: "pág. 2" },
          { etiqueta: "CIEU (curso de ingreso)", texto: "3, 4 y 5 de marzo de 2027", pag: "pág. 3" },
          { etiqueta: "Matriculación (entrega de documentación en papel)", texto: "del 8/3/2027 al 12/3/2027", pag: "pág. 3" },
          { etiqueta: "Inicio de cursado", texto: "22/3/2027", pag: "pág. 4" }
        ],
        aviso: "Importante: pedí el turno médico para la ficha médica lo antes posible.",
        nota:
          "El envío de la documentación por mail no tiene una fecha propia, pero el CIEU exige tener hecha la preinscripción y ese envío, así que conviene mandarla apenas completes el formulario. Estas fechas valen solo para estas dos carreras: en otras carreras el CIEU y la matriculación cambian, y figuran en su documento informativo.",
        enlaces: [
          { texto: "Documento informativo: Licenciatura en Entrenamiento y Actividad Física", url: "https://drive.google.com/file/d/1ABQ49EA6xZkyHC7TjB7NLbS4RFS9O68e/view?usp=drive_link" },
          { texto: "Documento informativo: Profesorado de Educación Física", url: "https://drive.google.com/file/d/1G4-FYBH5og0PZSGCQk0cDiwFzOTbdehD/view?usp=drive_link" },
          { texto: "Documentos informativos de todas las carreras", url: "https://ingreso.upc.edu.ar/documentos-informativos-por-carrera/" },
          { texto: "Web de ingreso de la UPC", url: "https://ingreso.upc.edu.ar/" }
        ],
        fuente: "doc_LEAF.pdf y doc_PEF.pdf (páginas indicadas en cada fecha); ingreso.upc.edu.ar (Fechas y plazos)"
      },
      {
        id: "ingreso-2027",
        sugerir: ["fechas"],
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
        sugerir: ["fechas"],
        pregunta: "Fechas de preinscripción",
        palabras: ["preinscripcion", "preinscripciones", "preinscribirme", "preinscribir", "inscribirme", "inscripcion", "preinscribo", "hasta cuando", "cierre", "fecha limite", "plazo"],
        respuesta:
          "La preinscripción online para el ciclo lectivo 2027 se hace en Guaraní del 1/12/2026 al 21/12/2026, tanto para la Licenciatura en Entrenamiento y Actividad Física como para el Profesorado de Educación Física. Se realiza todo de manera virtual.",
        fuente: DOC + ", pág. 1"
      },
      {
        id: "preinscripcion-como",
        sugerir: ["fechas"],
        pregunta: "Cómo me preinscribo",
        palabras: ["como me preinscribo", "como preinscribirme", "como me inscribo", "como me anoto", "formulario", "guarani", "instructivo", "completar datos"],
        respuesta:
          "Se hace todo de forma virtual, en Guaraní. Si no cumplís estos pasos, no se habilita el acceso a las siguientes instancias administrativas del ingreso.",
        pasos: [
          "Leé el instructivo para completar el formulario de preinscripción online. Si es tu primera vez, preguntame «crear usuario» y te explico cómo registrarte en Guaraní; si ya tenés usuario, preguntame «ya tengo usuario Guaraní».",
          "Completá el formulario en Guaraní (del 1/12/2026 al 21/12/2026).",
          "Adjuntá en el formulario, en PDF, tu Documento de Identidad o Pasaporte y una foto carnet digital.",
          "Cargá los datos para la ficha médica y descargala (el link se habilita desde el 1/12/2026).",
          "Enviá por mail la documentación que corresponde a tu perfil (egresado/a, mayor de 25 años o extranjero/a)."
        ],
        enlaces: [
          { texto: "Instructivo de preinscripción online", url: "https://bit.ly/4iTlRIg" },
          { texto: "Preinscripción en Guaraní (primera vez)", url: URL_PREINSC }
        ],
        fuente: DOC + ", págs. 1 y 2; " + GUA
      },
      {
        id: "guarani-sin-usuario",
        pregunta: "Crear usuario en Guaraní (primera vez)",
        palabras: ["crear usuario", "crear un usuario", "crear mi usuario", "creo mi usuario", "creo el usuario", "creo usuario", "usuario de guarani", "como me registro", "crear cuenta", "registrarme", "registrarse", "registro", "no tengo usuario", "sin usuario", "primera vez", "nuevo usuario", "usuario nuevo", "activar cuenta", "activar mi cuenta", "link de activacion", "no me llego el mail", "no me llega el mail", "spam", "firefox", "navegador"],
        respuesta:
          "Si nunca te inscribiste en Guaraní, tenés que crear tu usuario. Se puede hacer solo con tu DNI. El navegador recomendado es Mozilla Firefox: con otros pueden fallar algunos componentes del sistema.",
        pasos: [
          "Entrá a la página de preinscripción y hacé clic en «Registrarse».",
          "Completá tus datos personales: género, fecha de nacimiento, nacionalidad, país emisor y tipo y número de documento (sin puntos ni espacios). Si sos extranjero/a, podés registrarte con el pasaporte.",
          "Escribí tus apellidos y nombres completos, en mayúsculas y tal como figuran en tu documento. «Nombre de pila elegido» se completa solo si hiciste el cambio de identidad o autopercibida según la Ley N° 26.743 de Identidad de Género.",
          "Completá los datos del usuario: pregunta y respuesta secreta (te sirven para recuperar el acceso), e-mail que revises seguido (mejor una cuenta de Gmail) escrito dos veces, y una clave segura escrita dos veces.",
          "Marcá «No soy un robot» y hacé clic en «Generar usuario».",
          "Vas a recibir un mail con un enlace para activar tu cuenta. Si no lo ves en la bandeja de entrada, revisá Correo no deseado o Spam. Si no llegó, podés pedir el reenvío desde el link que aparece en la pantalla.",
          "Entrá al enlace del mail. El sistema te lleva a Guaraní para confirmar tu usuario (que es tu número de DNI) y establecer tu contraseña.",
          "Después seguí con la elección de la carrera. Preguntame «elegir carrera en Guaraní»."
        ],
        enlaces: [{ texto: "Preinscripción en Guaraní (Registrarse)", url: URL_PREINSC }],
        fuente: GUA + ", págs. 2 a 5"
      },
      {
        id: "guarani-con-usuario",
        pregunta: "Ya tengo usuario Guaraní",
        palabras: ["ya tengo usuario", "ya tengo cuenta", "ya tengo mi usuario", "tengo usuario guarani", "ya me inscribi", "ya cursé", "ya curse", "ya estudie", "isep", "politecnico", "instituto politecnico", "cuenta activa", "iniciar sesion"],
        respuesta:
          "Si antes te inscribiste o cursaste una propuesta en la UPC, el ISEP o el Instituto Politécnico a través de Guaraní y tu cuenta está activa, no crees un usuario nuevo. Ingresá a Guaraní Autogestión con tus credenciales.",
        pasos: [
          "En el menú superior, entrá a «Trámites» y después a «Preinscripción a Propuestas».",
          "Hacé clic en «Elegir propuesta». En «Responsable Académica» elegí la facultad donde se dicta la carrera, en «Propuesta» elegí la carrera, verificá Ubicación y Modalidad, y hacé clic en «Aceptar».",
          "Completá la información de cada pestaña del menú lateral y subí tu documentación. Preguntame «cómo subo el DNI» y «qué foto subo» para ver los requisitos.",
          "Hacé clic en «Finalizar» (arriba a la derecha) para generar el PDF del formulario de preinscripción. Preguntame «finalizar preinscripción» para ver qué sigue."
        ],
        enlaces: [{ texto: "Guaraní Autogestión", url: URL_AUTOGESTION }],
        fuente: GUA + ", págs. 11 a 16"
      },
      {
        id: "guarani-recuperar",
        pregunta: "Olvidé mi contraseña de Guaraní",
        palabras: ["olvide mi contrasena", "olvide la contrasena", "olvide mi clave", "recuperar contrasena", "recuperar clave", "recuperar cuenta", "recuperar acceso", "no puedo ingresar", "no puedo entrar", "no puedo acceder", "no me deja ingresar", "pregunta secreta", "respuesta secreta", "cambiar contrasena"],
        respuesta:
          "En la pantalla de ingreso de Guaraní hay un link «Olvidé mi contraseña». Para recuperar el acceso te va a servir la pregunta y respuesta secreta que elegiste al crear tu usuario. Si seguís sin poder ingresar, escribí a " + MAIL_INGRESO + ".",
        enlaces: [
          { texto: "Preinscripción en Guaraní", url: URL_PREINSC },
          { texto: "Escribir a " + MAIL_INGRESO, url: "mailto:" + MAIL_INGRESO }
        ],
        fuente: GUA + ", págs. 2 y 3 (el instructivo no detalla el paso a paso de la recuperación)"
      },
      {
        id: "guarani-elegir-carrera",
        pregunta: "Elegir carrera en Guaraní",
        palabras: ["elegir carrera", "elijo la carrera", "elijo carrera", "elijo la propuesta", "elegir mi carrera", "elegir propuesta", "elegir la carrera", "seleccionar carrera", "seleccionar propuesta", "responsable academica", "propuesta", "ubicacion", "pestanas", "datos adicionales", "completar pestanas", "completar la informacion", "menu lateral"],
        respuesta:
          "Una vez que ingresaste a Guaraní, tenés que elegir la carrera y completar tus datos:",
        pasos: [
          "En la pantalla de preinscripción, hacé clic en «Elegir propuesta».",
          "En «Responsable Académica» elegí la unidad académica o facultad donde se dicta la carrera. En «Propuesta» elegí la carrera que querés cursar.",
          "Verificá la Ubicación y la Modalidad, y hacé clic en «Aceptar».",
          "Completá cada pestaña del menú lateral izquierdo: Datos adicionales, Datos principales, Datos personales, Financiamiento de estudios, Situación laboral, Situación familiar, Estudios, Tecnología, Deportes, Idiomas, Discapacidad, Datos de salud y Documentación.",
          "Los campos con (*) son obligatorios. No hace falta cargarlos todos en una sola sesión: podés guardar y seguir después."
        ],
        fuente: GUA + ", págs. 6 y 7 (y 11 a 13)"
      },
      {
        id: "guarani-dni",
        pregunta: "Cómo subo el DNI",
        palabras: ["subir dni", "subo el dni", "cargar dni", "foto del dni", "escanear", "escaneo", "frente y dorso", "dni tarjeta", "dni en tramite", "constancia de dni", "tamano maximo", "tamano", "puede pesar", "cuanto pesa", "pesar", "peso", "2 mb", "2mb", "peso del archivo", "extensiones", "formato del archivo", "archivo muy pesado", "documento de identidad"],
        respuesta:
          "En la pestaña «Documentación» de Guaraní se sube la copia del DNI. Cada archivo puede pesar hasta 2 MB. Los formatos aceptados son pdf, doc, docx, odt, png, jpg, jpeg, gif y bmp.",
        pasos: [
          "Subí un único archivo en PDF que tenga el frente y el dorso del DNI.",
          "El único documento válido es el DNI tarjeta vigente (el último ejemplar tramitado).",
          "No se aceptan DNI de menores de 14 años ni constancias de DNI en trámite.",
          "Usá una aplicación de escaneo desde el celular para unir ambas caras en una sola página. La imagen tiene que ser nítida, plana (sin tomas en perspectiva ni diagonales) y legible completa, como una fotocopia."
        ],
        fuente: GUA + ", págs. 7, 8, 13 y 14 (para pasaporte, el instructivo solo lo menciona en el registro: si sos extranjero/a, consultá a " + MAIL_INGRESO + ")"
      },
      {
        id: "guarani-foto",
        pregunta: "Qué foto subo",
        palabras: ["foto", "foto carnet", "foto tipo carnet", "foto 4x4", "foto 3x3", "selfie", "selfies", "foto personal", "foto del rostro", "foto blanco y negro", "anteojos"],
        respuesta:
          "En la pestaña «Documentación» de Guaraní también se sube una foto personal tipo carnet (máximo 2 MB). Tiene que cumplir con esto:",
        pasos: [
          "Fotografía actual, con fondo claro y liso.",
          "Encuadre cuadrado (proporción 3x3 o 4x4 cm), de frente, centrada, con buena iluminación y el rostro completamente despejado.",
          "No se aceptan selfies, tomas con el torso descubierto, anteojos de sol u otros accesorios que oculten rasgos, ni fotos en blanco y negro o con filtros."
        ],
        fuente: GUA + ", págs. 7, 8, 13 y 14"
      },
      {
        id: "guarani-finalizar",
        sugerir: ["fechas"],
        pregunta: "Finalizar la preinscripción",
        palabras: ["finalizar", "como finalizo", "como finalizar", "terminar la preinscripcion", "termino la preinscripcion", "finalizar preinscripcion", "enviar preinscripcion", "realizar preinscripcion", "reabrir", "reabrir preinscripcion", "cambiar algo", "modificar", "corregir", "pestana en rojo", "falta un campo", "campo obligatorio", "formulario pdf", "descargar formulario", "comprobante", "imprimir", "firmado"],
        respuesta:
          "Cuando completes todas las pestañas y adjuntes los archivos, hacé clic en el botón de arriba a la derecha. En el instructivo figura como «Enviar preinscripción» en el caso de usuarios nuevos y como «Finalizar» en el de usuarios que ya tenían cuenta; es el mismo paso.",
        pasos: [
          "Si todos los datos están completos, el sistema genera el PDF del formulario de preinscripción. Descargalo.",
          "Si falta algún campo obligatorio, la preinscripción no se cierra y el sistema marca en rojo la pestaña que tenés que revisar.",
          "Si después necesitás hacer cambios o preinscribirte a otra propuesta, elegí «Reabrir Preinscripción», hacé el cambio, guardalo y volvé a presionar «Finalizar».",
          "Con el formulario descargado, tenés que hacer el CIEU y después presentar toda la documentación en papel para poder matricularte. Preguntame «CIEU» y «matriculación» para ver las fechas.",
          "La pantalla de inicio de SIU-Preinscripción aclara que la preinscripción no está completa hasta que presentes la documentación y el formulario obtenido del sistema, firmado por vos, en Sección Alumnos de la Facultad."
        ],
        fuente: GUA + ", págs. 2, 9, 10, 15 y 16"
      },
      {
        id: "documentacion-preinscripcion",
        pregunta: "Documentación a presentar",
        palabras: ["documentacion", "documentos", "papeles", "que necesito", "que tengo que presentar", "que tengo que enviar", "adjuntar", "dni", "pasaporte"],
        respuesta:
          "En la preinscripción se presenta documentación en dos lugares. Escribime «egresado/a» del secundario, «mayor de 25» o «extranjero» para ver qué corresponde a tu perfil.",
        pasos: [
          "En el formulario de Guaraní: copia del DNI (frente y dorso en un único PDF) y foto carnet digital, con un máximo de 2 MB por archivo. Preguntame «cómo subo el DNI» o «qué foto subo» para ver los requisitos.",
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
        sugerir: ["fechas"],
        pregunta: "Ficha médica",
        palabras: ["ficha medica", "ficha", "medico", "medica", "turno medico", "turnos medicos", "pedir turno", "sacar turno", "estudios medicos", "certificado medico"],
        aviso: "Importante: pedí el turno médico lo antes posible, así tenés la ficha completa antes del 8/3/2027.",
        respuesta:
          "La ficha médica se carga y se descarga desde un link que se habilita desde el 1/12/2026. El documento recomienda pedir los turnos médicos con anticipación, para tenerla completa antes del 8/3/2027.",
        pasos: [
          "Ingresá al link, registrate y subí una foto.",
          "Descargá la Ficha Médica Completa.",
          "Pedí turno cuanto antes para hacerte los estudios.",
          "Pedile a un médico de una institución estatal o privada que la firme. Tiene que estar hecha con fecha posterior a la preinscripción. Si tenés una patología o tomás medicación crónica, adjuntá un certificado médico.",
          "Entregala completa (original y copia) cuando te matricules, del 8/3/2027 al 12/3/2027."
        ],
        enlaces: [{ texto: "Ficha médica (registro y descarga)", url: "https://ipef.edu.ar/agaw/preing27.php" }],
        fuente: DOC + ", págs. 2 y 4"
      },
      {
        id: "cieu",
        sugerir: ["fechas"],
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
        sugerir: ["fechas"],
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
        sugerir: ["fechas"],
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
        sugerir: ["fechas"],
        pregunta: "Calendario académico",
        palabras: ["calendario", "calendario academico", "examenes", "mesas de examen"],
        respuesta:
          "En la página de inicio de la web hay dos accesos: «Calendario Académico 2026» y «Calendario Académico 2027». Ahí figuran las fechas del año lectivo.",
        fuente: "Página de inicio de la web (accesos de calendario)"
      },
      {
        id: "autogestion",
        pregunta: "Autogestión y Siu-Guaraní",
        palabras: ["autogestion", "siu", "tutorial", "tutoriales", "notas"],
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
