// Portafolio de Edwin Carabalí — interacciones y Píxel, el asistente.
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Barra de progreso y encabezado ---------- */
  var progress = document.getElementById("progress");
  var top = document.querySelector(".top");

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (top) top.classList.toggle("scrolled", y > 12);
    if (bubble && y > 420) hideBubble();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Aparición de secciones ---------- */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) { reveal.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Sección activa en el menú ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".top nav a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var current = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { current.observe(s); });
  }

  /* ---------- Los ojos de Píxel siguen el cursor ---------- */
  var mascots = Array.prototype.slice.call(document.querySelectorAll(".mascot"));
  var pupils = mascots.map(function (m) { return Array.prototype.slice.call(m.querySelectorAll(".pupil")); });

  if (!reduce.matches && window.matchMedia("(pointer: fine)").matches) {
    var pending = false;
    var lastX = 0;
    var lastY = 0;

    window.addEventListener("pointermove", function (e) {
      lastX = e.clientX;
      lastY = e.clientY;
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        mascots.forEach(function (m, i) {
          var box = m.getBoundingClientRect();
          if (!box.width) return;
          var dx = lastX - (box.left + box.width / 2);
          var dy = lastY - (box.top + box.height / 2);
          var max = 2.8;
          var len = Math.sqrt(dx * dx + dy * dy) || 1;
          var ox = (dx / len) * max;
          var oy = (dy / len) * max;
          pupils[i].forEach(function (p) {
            p.style.transform = "translate(" + ox.toFixed(2) + "px," + oy.toFixed(2) + "px)";
          });
        });
      });
    }, { passive: true });
  }

  /* ---------- Burbuja de bienvenida ---------- */
  var bubble = document.getElementById("hero-bubble");
  var bubbleSeen = false;
  try { bubbleSeen = sessionStorage.getItem("pixel-intro") === "1"; } catch (err) { bubbleSeen = false; }
  if (bubbleSeen && bubble) bubble.classList.add("is-hidden");

  function hideBubble() {
    if (!bubble || bubble.classList.contains("is-hidden")) return;
    bubble.classList.add("is-hidden");
    try { sessionStorage.setItem("pixel-intro", "1"); } catch (err) {}
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-bubble]"), function (btn) {
    btn.addEventListener("click", function () {
      var action = btn.getAttribute("data-bubble");
      hideBubble();
      if (action === "tour") {
        var target = document.getElementById("proyectos");
        if (target) target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      } else if (action === "who") {
        openBot();
        ask("quien", "¿Quién es Edwin?");
      }
    });
  });

  /* ---------- Asistente ---------- */
  var launcher = document.getElementById("bot-launcher");
  var panel = document.getElementById("bot-panel");
  var closeBtn = document.getElementById("bot-close");
  var log = document.getElementById("bot-log");
  var statusEl = document.getElementById("bot-status");
  var chipBox = document.getElementById("bot-chips");
  var isOpen = false;
  var busy = false;
  var typeTimer = null;

  var CHIPS = [
    ["Stack", "stack"],
    ["Proyectos", "proyectos"],
    ["Soporte TI", "soporte"],
    ["Estudios", "estudios"],
    ["¿Está disponible?", "disponibilidad"],
    ["Ver CV", "cv"],
    ["Contacto", "contacto"]
  ];

  var REPLIES = {
    quien: {
      text: "Edwin Andrés Carabalí Cabezas cursa 7.º semestre de Ingeniería de Sistemas en la UNIAJC (Cali). Se enfoca en backend: APIs REST con NestJS, TypeScript y PHP 8, y además tiene formación de soporte TI.",
    },
    stack: {
      text: "Su stack fuerte es TypeScript, Node.js, NestJS, Express y PHP 8 para APIs REST; PostgreSQL, MySQL, MongoDB y Redis; Docker, nginx y Linux. Es lo que puede defender en entrevista.",
      links: [["Ver habilidades", "#habilidades"]]
    },
    proyectos: {
      text: "Tres para mirar: Gestión Comercial (ERP operativo), Reity (app de finanzas con 8 sprints) y ProLink (su proyecto de grado, en curso).",
      links: [["Ir a proyectos", "#proyectos"]]
    },
    soporte: {
      text: "Además de backend se formó en soporte: 5 cursos de Microsoft, Linux Unhatched de Cisco y práctica en diagnóstico de hardware y software, redes TCP/IP, Microsoft 365 y respaldos.",
      links: [["Descargar CV soporte TI", "CV_Edwin_Carabali_Soporte.pdf", true]]
    },
    estudios: {
      text: "Ingeniería de Sistemas y Computación en la UNIAJC, 7.º semestre, graduación esperada en junio de 2028. Certificaciones: Microsoft (Coursera), Linux (Cisco) y Claude Code in Action.",
      links: [["Ver educación", "#educacion"]]
    },
    cv: {
      text: "Hay dos versiones de una página:",
      links: [
        ["Descargar CV backend", "CV_Edwin_Carabali.pdf", true],
        ["Descargar CV soporte TI", "CV_Edwin_Carabali_Soporte.pdf", true]
      ]
    },
    contacto: {
      text: "Correo: edwinacarabali@gmail.com. También está en LinkedIn y GitHub.",
      links: [
        ["Abrir correo", "mailto:edwinacarabali@gmail.com"],
        ["LinkedIn", "https://linkedin.com/in/edwin-carabali-526a1a3b1"],
        ["GitHub", "https://github.com/wytreep"]
      ]
    },
    disponibilidad: {
      text: "Está disponible de inmediato y puede viajar. No se mudaría de ciudad ni tiene vehículo propio.",
    },
    saludo: {
      text: "¡Hola! Soy Píxel, el robot de Edwin. Pregúntame por su stack, sus proyectos o cómo contactarlo."
    },
    gracias: {
      text: "Con gusto. Si quieres, te dejo el CV listo para descargar.",
    },
    chiste: {
      text: "¿Qué le dijo un byte a otro byte? —Nos vemos en el próximo ciclo."
    },
    irProyectos: { scroll: "#proyectos" },
    irEducacion: { scroll: "#educacion" },
    habilidades: { scroll: "#habilidades" },
    cvSoporte: {
      text: "El CV de soporte está en una página, con cursos, habilidades y proyectos.",
      links: [["Descargar CV soporte TI", "CV_Edwin_Carabali_Soporte.pdf", true]]
    },
    fallback: {
      text: "Eso no lo tengo cargado. Puedo mostrarte proyectos, stack, soporte TI o cómo contactarlo.",
    }
  };

  function normalize(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function detect(text) {
    var t = normalize(text);
    if (/chiste|broma|gracioso/.test(t)) return "chiste";
    if (/gracias|genial|perfecto/.test(t)) return "gracias";
    if (/hola|buenas|hey|saludos/.test(t)) return "saludo";
    if (/cv|hoja de vida|curriculum|pdf/.test(t)) return "cv";
    if (/contacto|correo|email|escribir|linkedin|github/.test(t)) return "contacto";
    if (/disponib|viajar|horario|remoto|salario|mudar/.test(t)) return "disponibilidad";
    if (/soporte|mesa de ayuda|redes|hardware|microsoft 365|windows/.test(t)) return "soporte";
    if (/estudio|universidad|ingenier|semestre|educacion|certificacion/.test(t)) return "estudios";
    if (/proyecto|portafolio|constru|repositorio|repo/.test(t)) return "proyectos";
    if (/stack|tecnolog|lenguaje|herramienta|sabes|manejas/.test(t)) return "stack";
    if (/quien|edwin|perfil|sobre el|sobre ti/.test(t)) return "quien";
    return "fallback";
  }

  function addMsg(who, text) {
    var el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function addLinks(container, links) {
    links.forEach(function (info) {
      var a = document.createElement("a");
      a.href = info[1];
      a.textContent = info[0];
      if (info[2]) a.setAttribute("download", "");
      if (info[1].charAt(0) === "#") {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          var target = document.querySelector(info[1]);
          closeBot();
          if (target) target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
        });
      } else if (info[1].indexOf("mailto:") === 0) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          window.location.href = info[1];
        });
      }
      container.appendChild(document.createElement("br"));
      container.appendChild(a);
    });
  }

  function renderChips(list) {
    chipBox.textContent = "";
    (list || CHIPS).forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = pair[0];
      b.addEventListener("click", function () { ask(pair[1], pair[0]); });
      chipBox.appendChild(b);
    });
  }

  function setBusy(value) {
    busy = value;
    Array.prototype.forEach.call(chipBox.querySelectorAll("button"), function (b) {
      b.disabled = value;
    });
  }

  function removeTyping() {
    var dots = log.querySelector(".msg.pix.typing-wrap");
    if (dots) dots.remove();
  }

  function typeInto(el, text, done) {
    if (reduce.matches) {
      el.textContent = text;
      log.scrollTop = log.scrollHeight;
      done();
      return;
    }
    var i = 0;
    el.textContent = "";
    (function step() {
      i += 2;
      el.textContent = text.slice(0, i);
      log.scrollTop = log.scrollHeight;
      if (i < text.length) typeTimer = window.setTimeout(step, 16);
      else done();
    })();
  }

  function reply(key) {
    var data = REPLIES[key] || REPLIES.fallback;
    if (data.scroll) {
      var target = document.querySelector(data.scroll);
      closeBot();
      if (target) target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      setBusy(false);
      return;
    }

    var wrap = document.createElement("div");
    wrap.className = "msg pix typing-wrap";
    var dots = document.createElement("span");
    dots.className = "typing";
    dots.innerHTML = "<i></i><i></i><i></i>";
    wrap.appendChild(dots);
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;

    window.setTimeout(function () {
      removeTyping();
      var msg = addMsg("pix", "");
      typeInto(msg, data.text, function () {
        if (data.links && data.links.length) addLinks(msg, data.links);
        if (statusEl) statusEl.textContent = data.text;
        renderChips();
        setBusy(false);
        log.scrollTop = log.scrollHeight;
      });
    }, reduce.matches ? 0 : 420);
  }

  function ask(key, label) {
    if (busy) return;
    setBusy(true);
    if (label) addMsg("user", label);
    reply(key);
  }

  function openBot() {
    if (isOpen) return;
    hideBubble();
    isOpen = true;
    launcher.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    if (!log.childElementCount) {
      addMsg("pix", "¡Hola! Soy Píxel. Te ayudo a moverte por el portafolio de Edwin. ¿Qué quieres ver?");
      renderChips();
    }
    closeBtn.focus({ preventScroll: true });
  }

  function closeBot() {
    if (!isOpen) return;
    isOpen = false;
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus({ preventScroll: true });
  }

  launcher.addEventListener("click", function () {
    if (isOpen) closeBot();
    else openBot();
  });
  closeBtn.addEventListener("click", closeBot);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen) closeBot();
  });

  var form = document.getElementById("bot-form");
  var input = document.getElementById("bot-input");
  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      var text = input.value.trim();
      if (!text) return;
      input.value = "";
      ask(detect(text), text);
    });
  }

  // El propio Píxel del hero abre el asistente.
  var heroMascot = document.querySelector(".mascot-hero");
  if (heroMascot) {
    heroMascot.addEventListener("click", function () {
      hideBubble();
      openBot();
    });
    heroMascot.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        hideBubble();
        openBot();
      }
    });
    heroMascot.setAttribute("tabindex", "0");
    heroMascot.setAttribute("role", "button");
    heroMascot.setAttribute("aria-label", "Abrir el asistente Píxel");
  }

  /* ---------- Copiar correo ---------- */
  var copyBtn = document.getElementById("copy");
  var copyStatus = document.getElementById("copy-status");
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.dataset.email;
      function done(msg) {
        copyStatus.textContent = msg;
        window.setTimeout(function () { copyStatus.textContent = ""; }, 2600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { done("Correo copiado ✓"); },
          function () { done("Escribe a " + email); }
        );
      } else {
        done("Escribe a " + email);
      }
    });
  }
})();
