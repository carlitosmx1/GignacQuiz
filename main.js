(function () {
  "use strict";
  /* Cada pregunta: q = texto, o = 4 opciones, a = índice correcto (0-3).
     IMÁGENES: guarda tu foto como assets/img/q01.jpg (o .webp / .png) ... q20.jpg y aparecerá sola. */
  var Q = [
    { q: "¿En qué país nació André-Pierre Gignac?", o: ["Bélgica", "Francia", "Suiza", "Argelia"], a: 1 },
    { q: "¿En qué ciudad francesa nació?", o: ["Martigues", "Lyon", "Burdeos", "Niza"], a: 0 },
    { q: "¿En qué año nació?", o: ["1983", "1984", "1985", "1987"], a: 2 },
    { q: "¿Cuál es su posición en la cancha?", o: ["Portero", "Lateral", "Mediocampista", "Delantero centro"], a: 3 },
    { q: "¿Cuál es su apodo más famoso entre la afición?", o: ["Bomboro", "El Tigre", "Gigante", "El Galo"], a: 0 },
    { q: "¿De qué club llegó a Tigres?", o: ["PSG", "Olympique de Marsella", "Mónaco", "Lyon"], a: 1 },
    { q: "¿En qué año llegó a Tigres?", o: ["2013", "2014", "2015", "2017"], a: 2 },
    { q: "¿Cuál es su dorsal más representativo en Tigres?", o: ["9", "10", "7", "11"], a: 1 },
    { q: "¿Cuál de estos clubes franceses también defendió antes de llegar a México?", o: ["Toulouse", "Rennes", "Lille", "Nantes"], a: 0 },
    { q: "¿Cuál es su nombre completo?", o: ["Jean-Pierre Gignac", "André-Paul Gignac", "André-Pierre Gignac", "Pierre-André Gignac"], a: 2 },
    { q: "¿En qué Mundial participó con su selección?", o: ["Alemania 2006", "Sudáfrica 2010", "Brasil 2014", "Rusia 2018"], a: 1 },
    { q: "¿Qué animal aparece en el escudo de Tigres?", o: ["Tigre", "León", "Jaguar", "Pantera"], a: 0 },
    { q: "En la final de la Eurocopa 2016, su remate en el tiempo añadido terminó en...", o: ["Gol", "El poste", "Atajada", "Fuera"], a: 1 },
    { q: "¿Qué equipo venció a Tigres en la final del Mundial de Clubes jugada en febrero de 2021?", o: ["Real Madrid", "Palmeiras", "Bayern Múnich", "Al Ahly"], a: 2 },
    { q: "¿Cómo se llama el estadio de Tigres?", o: ["Estadio Universitario", "Estadio BBVA", "Estadio Azteca", "Estadio Jalisco"], a: 0 },
    { q: "¿En qué estado de México está la sede de Tigres?", o: ["Jalisco", "Nuevo León", "Puebla", "Veracruz"], a: 1 },
    { q: "¿Cuáles son los colores del club?", o: ["Rojo y blanco", "Verde y blanco", "Azul y amarillo", "Negro y dorado"], a: 2 },
    { q: "¿Con qué universidad está ligado Tigres?", o: ["UNAM", "Tec de Monterrey", "UDG", "UANL"], a: 3 },
    { q: "¿Cómo se llama el clásico de Tigres contra Monterrey?", o: ["Clásico Regiomontano", "Clásico Nacional", "Clásico Tapatío", "Clásico Joven"], a: 0 },
    { q: "¿En qué liga juega Tigres?", o: ["MLS", "Liga MX", "Liga de Ascenso", "Concacaf Liga"], a: 1 }
  ];
  var EXT = ["jpg", "webp", "png"];
  var PRE = {};
  var CONTAIN = {12: 1};
  var i = 0, score = 0, locked = false;
  function $(id) { return document.getElementById(id); }
  function show(id) {
    ["intro", "quiz", "end"].forEach(function (s) { $(s).classList.toggle("is-on", s === id); });
    window.scrollTo(0, 0);
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function loadImg(n, suf) {
    suf = suf || "";
    var slot = $("slot"), base = "assets/img/q" + pad(n) + suf, key = n + suf;
    function put(im) { if (n === i + 1) { slot.innerHTML = ""; im.className = "fade" + (CONTAIN[n] ? " contain" : ""); slot.appendChild(im); } }
    if (PRE[key]) { var pi = new Image(); pi.alt = "Pregunta " + n; pi.src = PRE[key]; put(pi); return; }
    if (!suf) slot.innerHTML = "<span>Espacio para imagen<br>" + base + ".jpg</span>";
    (function tryExt(k) {
      if (k >= EXT.length) return;
      var im = new Image();
      im.onload = function () { put(im); };
      im.onerror = function () { tryExt(k + 1); };
      im.alt = "Pregunta " + n;
      im.src = base + "." + EXT[k] + "?v=20261211";
    })(0);
  }
  function render() {
    var d = Q[i], L = ["A", "B", "C", "D"];
    locked = false;
    $("num").textContent = i + 1;
    $("score").textContent = score + " pts";
    $("fill").style.width = ((i + 1) / Q.length * 100) + "%";
    $("question").textContent = d.q;
    $("fb").textContent = "";
    $("next").hidden = true;
    $("next").textContent = i === Q.length - 1 ? "Ver resultado" : "Siguiente";
    var box = $("opts"); box.innerHTML = "";
    var ord = [0, 1, 2, 3];
    for (var z = ord.length - 1; z > 0; z--) { var r = Math.floor(Math.random() * (z + 1)), t0 = ord[z]; ord[z] = ord[r]; ord[r] = t0; }
    d.c = ord.indexOf(d.a);
    ord.forEach(function (oi, k) {
      var b = document.createElement("button");
      b.className = "opt"; b.type = "button";
      b.innerHTML = "<b>" + L[k] + "</b><span></span>";
      b.lastChild.textContent = d.o[oi];
      b.addEventListener("click", function () { pick(k); });
      box.appendChild(b);
    });
    loadImg(i + 1);
  }
  function pick(k) {
    if (locked) return; locked = true;
    var d = Q[i], btns = $("opts").children;
    for (var j = 0; j < btns.length; j++) {
      btns[j].disabled = true;
      if (j === d.c) btns[j].classList.add("ok");
    }
    if (k === d.c) { score++; $("fb").textContent = "¡Golazo! Correcta."; }
    else { btns[k].classList.add("bad"); $("fb").textContent = "Fallaste. La correcta es la " + ["A", "B", "C", "D"][d.c] + "."; }
    $("score").textContent = score + " pts";
    $("next").hidden = false;
    loadImg(i + 1, "b");
  }
  function finish() {
    $("final").textContent = score;
    var v = score >= 18 ? "Eres de la Adicción más fiel: sabes de Gignac como si fuera tu vecino."
      : score >= 13 ? "Muy buen partido. Te falta poco para el dorsal 10."
      : score >= 7 ? "Cumpliste, pero toca repasar la historia del Bomboro."
      : "Banca por ahora. Vuelve a intentarlo y sube al Volcán.";
    $("verdict").textContent = v;
    show("end");
  }
  $("start").addEventListener("click", function () { i = 0; score = 0; show("quiz"); render(); });
  $("next").addEventListener("click", function () { if (i < Q.length - 1) { i++; render(); } else finish(); });
  $("again").addEventListener("click", function () { show("intro"); });
})();
