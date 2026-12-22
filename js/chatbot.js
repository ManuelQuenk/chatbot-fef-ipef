/*
 * Interfaz del chatbot. Todo el texto se inserta con textContent,
 * así que lo que escriba el usuario no puede ejecutar código en la página.
 * No se envía ni guarda nada: todo ocurre en el navegador.
 */
(function () {
  "use strict";

  var datos = window.FAQ_DATA;
  var Motor = window.Motor;

  var panel = document.getElementById("chat-panel");
  var lanzador = document.getElementById("chat-launcher");
  var cerrar = document.getElementById("chat-close");
  var registro = document.getElementById("chat-log");
  var sugerencias = document.getElementById("chat-chips");
  var formulario = document.getElementById("chat-form");
  var campo = document.getElementById("chat-input");

  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  function bajar() {
    registro.scrollTop = registro.scrollHeight;
  }

  function mensajeUsuario(texto) {
    registro.appendChild(crear("div", "msg msg--usuario", texto));
    bajar();
  }

  function mensajeBot(texto, entrada) {
    var burbuja = crear("div", "msg msg--bot");
    burbuja.appendChild(crear("p", "", texto));

    if (entrada && entrada.pasos && entrada.pasos.length) {
      var lista = crear("ol");
      entrada.pasos.forEach(function (paso) {
        lista.appendChild(crear("li", "", paso));
      });
      burbuja.appendChild(lista);
    }
    if (entrada && entrada.enlaces && entrada.enlaces.length) {
      var contenedor = crear("div", "msg__enlaces");
      entrada.enlaces.forEach(function (enlace) {
        // Solo se aceptan enlaces https: o mailto: definidos en faq.js
        if (!/^(https:\/\/|mailto:)/.test(enlace.url)) return;
        var a = crear("a", "", enlace.texto);
        a.href = enlace.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        contenedor.appendChild(a);
      });
      burbuja.appendChild(contenedor);
    }
    if (entrada && entrada.fuente) {
      burbuja.appendChild(crear("span", "msg__fuente", "Fuente: " + entrada.fuente));
    }
    registro.appendChild(burbuja);
    bajar();
  }

  // --- Indicador "escribiendo…" ---
  var pensando = false;
  var reducirMovimiento = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function crearIndicador() {
    var burbuja = crear("div", "msg msg--bot msg--escribiendo");
    burbuja.setAttribute("role", "status");
    burbuja.appendChild(crear("span", "solo-lectores", "El asistente está escribiendo"));
    for (var i = 0; i < 3; i++) {
      var punto = crear("span", "punto");
      punto.setAttribute("aria-hidden", "true");
      burbuja.appendChild(punto);
    }
    return burbuja;
  }

  function actualizarEstadoEntrada() {
    campo.disabled = pensando;
    formulario.querySelector("button").disabled = pensando;
    var chips = sugerencias.querySelectorAll("button");
    for (var i = 0; i < chips.length; i++) chips[i].disabled = pensando;
    if (!pensando && !panel.hidden) campo.focus();
  }

  // Muestra los puntitos un momento (más tiempo si la respuesta es larga) y luego responde.
  function responderConPausa(texto, entrada) {
    if (pensando) return;
    pensando = true;
    actualizarEstadoEntrada();
    var indicador = crearIndicador();
    registro.appendChild(indicador);
    bajar();
    var espera = reducirMovimiento ? 250 : 600 + Math.min(texto.length * 4, 900);
    setTimeout(function () {
      registro.removeChild(indicador);
      mensajeBot(texto, entrada);
      pensando = false;
      actualizarEstadoEntrada();
    }, espera);
  }

  function responderConEntrada(entrada) {
    responderConPausa(entrada.respuesta, entrada);
  }

  function mostrarSugerencias() {
    sugerencias.textContent = "";
    datos.sugeridas.forEach(function (id) {
      var entrada = datos.entradas.filter(function (e) { return e.id === id; })[0];
      if (!entrada) return;
      var boton = crear("button", "", entrada.pregunta);
      boton.type = "button";
      boton.addEventListener("click", function () {
        if (pensando) return;
        mensajeUsuario(entrada.pregunta);
        responderConEntrada(entrada);
      });
      sugerencias.appendChild(boton);
    });
  }

  function procesar(consulta) {
    if (Motor.esSaludo(consulta)) return responderConPausa(datos.saludo);
    if (Motor.esAgradecimiento(consulta)) return responderConPausa(datos.gracias);
    var entrada = Motor.buscar(consulta, datos.entradas);
    if (entrada) responderConEntrada(entrada);
    else responderConPausa(datos.noEncontrado);
  }

  formulario.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (pensando) return;
    var texto = campo.value.trim();
    if (!texto) return;
    campo.value = "";
    mensajeUsuario(texto);
    procesar(texto);
  });

  function abrir() {
    panel.hidden = false;
    lanzador.setAttribute("aria-expanded", "true");
    campo.focus();
  }
  function cerrarPanel() {
    panel.hidden = true;
    lanzador.setAttribute("aria-expanded", "false");
    lanzador.focus();
  }

  lanzador.addEventListener("click", function () { panel.hidden ? abrir() : cerrarPanel(); });
  cerrar.addEventListener("click", cerrarPanel);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !panel.hidden) cerrarPanel();
  });

  // Inicio: panel abierto con bienvenida y preguntas sugeridas
  mensajeBot(datos.bienvenida);
  mostrarSugerencias();
})();
