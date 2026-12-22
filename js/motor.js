/*
 * Motor de búsqueda del chatbot (sin dependencias, sin red).
 * Compara la consulta con las palabras clave de cada entrada de FAQ_DATA.
 */
(function (raiz) {
  "use strict";

  function normalizar(texto) {
    return String(texto)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // quita tildes
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Devuelve la mejor entrada o null si no hay coincidencia suficiente. */
  function buscar(consulta, entradas) {
    var q = " " + normalizar(consulta) + " ";
    var mejor = null;
    var mejorPuntos = 0;

    entradas.forEach(function (entrada) {
      // «excluir»: frases que descartan la entrada (ej.: "fecha de nacimiento" no es una consulta de calendario)
      if (entrada.excluir && entrada.excluir.some(function (x) { return q.indexOf(" " + normalizar(x)) !== -1; })) return;
      var puntos = 0;
      entrada.palabras.forEach(function (palabra) {
        var k = normalizar(palabra);
        if (k && q.indexOf(" " + k) !== -1) {      // coincide al inicio de una palabra
          puntos += k.indexOf(" ") !== -1 ? 3 : 2; // las frases pesan más
        }
      });
      // «bonus»: entradas prioritarias (ej.: cualquier consulta con la palabra "fecha")
      if (puntos > 0 && entrada.bonus) puntos += entrada.bonus;
      if (puntos > mejorPuntos) {
        mejorPuntos = puntos;
        mejor = entrada;
      }
    });

    return mejorPuntos >= 2 ? mejor : null;
  }

  function esSaludo(consulta) {
    return /^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey)\b/.test(normalizar(consulta));
  }

  function esAgradecimiento(consulta) {
    return /\bgracias\b/.test(normalizar(consulta));
  }

  raiz.Motor = { normalizar: normalizar, buscar: buscar, esSaludo: esSaludo, esAgradecimiento: esAgradecimiento };
})(typeof window !== "undefined" ? window : globalThis);
