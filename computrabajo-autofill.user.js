// ==UserScript==
// @name         Auto relleno CV · Computrabajo / Pandapé (Edwin Carabalí)
// @namespace    https://github.com/wytreep
// @version      1.0.0
// @description  Rellena cursos, experiencia, educación, idiomas y datos de contacto en formularios de postulación de Computrabajo / Pandapé. No envía ni guarda nada: tú revisas y pulsas Incluir / Guardar.
// @author       Edwin Andrés Carabalí Cabezas
// @match        https://*.pandape.computrabajo.com/*
// @match        https://computrabajo.com/*
// @match        https://*.computrabajo.com/*
// @downloadURL  https://portafolio-tau-bay.vercel.app/computrabajo-autofill.user.js
// @updateURL    https://portafolio-tau-bay.vercel.app/computrabajo-autofill.user.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  if (window.__edwinAutoRelleno) return;
  window.__edwinAutoRelleno = true;

  var DATA = {
    personal: {
      nombre: 'Edwin Andrés',
      apellido: 'Carabalí Cabezas',
      prefijoMovil: '57',
      telefonoMovil: '3184336334',
      linkedin: 'https://www.linkedin.com/in/edwin-carabali-526a1a3b1'
    },
    perfiles: {
      mixto: {
        etiqueta: 'mixto',
        titulo: 'Desarrollador Backend y Soporte TI Junior | NestJS · TypeScript · Linux · Redes',
        puesto: 'Desarrollador Backend Junior o Soporte TI Junior',
        resumen: 'Estudiante de 7.º semestre de Ingeniería de Sistemas (UNIAJC, Cali) con enfoque en backend y soporte TI. Construyo APIs REST con NestJS, TypeScript y PHP 8, PostgreSQL, MySQL y Redis, con JWT, pruebas y Docker. Tengo formación en soporte y ciberseguridad: 5 cursos de Microsoft (Coursera), Linux (Cisco) y bases de redes, hardware y respaldos. Desarrollé un ERP, lideré la arquitectura de una app móvil y di soporte a un LMS. Busco posición junior o pasantía en backend o soporte TI.'
      },
      backend: {
        etiqueta: 'backend',
        titulo: 'Desarrollador Backend Junior | NestJS, TypeScript, PHP 8 y APIs REST | Disponibilidad inmediata',
        puesto: 'Desarrollador Backend Junior o pasantía en desarrollo backend',
        resumen: 'Estudiante de 7.º semestre de Ingeniería de Sistemas (UNIAJC, Cali) enfocado en backend y APIs REST. Construyo servicios con NestJS, TypeScript y PHP 8, bases de datos PostgreSQL, MySQL y MongoDB, caché con Redis, autenticación JWT y RBAC y pruebas automatizadas. Desarrollé un ERP de inventario y ventas, lideré la arquitectura de una plataforma móvil de empleabilidad y participé en un LMS con 21 endpoints. Trabajo con Docker, Git y Scrum. Busco posición junior o pasantía en desarrollo backend.'
      },
      soporte: {
        etiqueta: 'soporte TI',
        titulo: 'Soporte TI Junior | Mesa de ayuda · Windows · Linux · Redes · Microsoft 365 | Ingreso inmediato',
        puesto: 'Soporte TI Junior o mesa de ayuda',
        resumen: 'Estudiante de 7.º semestre de Ingeniería de Sistemas (UNIAJC, Cali) con formación en soporte TI y ciberseguridad: 5 cursos de Microsoft (Coursera), Linux (Cisco Networking Academy) y bases de redes, hardware, software y respaldos. He instalado y administrado servicios en Linux con Docker y nginx, diagnosticado fallas, configurado permisos y documentado procedimientos. Me caracterizo por la comunicación clara y el seguimiento de casos. Busco un cargo junior de soporte técnico o mesa de ayuda.'
      }
    },
    certificaciones: [
      {
        id: 'computers',
        nombre: 'Introduction to Computers',
        centro: 'Microsoft (Coursera)',
        descripcion: 'Fundamentos de computación: componentes de hardware, sistemas operativos, gestión de archivos y uso seguro del equipo.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: 'https://www.coursera.org/verify/7APBCW2Z4VAJ'
      },
      {
        id: 'networking',
        nombre: 'Introduction to Secure Networking',
        centro: 'Microsoft (Coursera)',
        descripcion: 'Redes seguras: TCP/IP, direccionamiento IP, subnetting, protocolos y diagnóstico básico de conectividad.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: 'https://www.coursera.org/verify/YVEZOK4BD0EV'
      },
      {
        id: 'backup',
        nombre: 'Essential Aspects of Software, Hardware, and Data Backup',
        centro: 'Microsoft (Coursera)',
        descripcion: 'Diagnóstico y mantenimiento de hardware y software, instalación de programas, respaldo y recuperación de datos.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: 'https://www.coursera.org/verify/YLV5J92TUTBU'
      },
      {
        id: 'cyber',
        nombre: 'Cybersecurity and Privacy',
        centro: 'Microsoft (Coursera)',
        descripcion: 'Ciberseguridad y privacidad: contraseñas y MFA, identificación de phishing, protección de datos y buenas prácticas de privacidad.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: 'https://www.coursera.org/verify/3USJ923ANUBH'
      },
      {
        id: 'm365',
        nombre: 'The Microsoft 365 Ecosystem',
        centro: 'Microsoft (Coursera)',
        descripcion: 'Ecosistema Microsoft 365: administración de cuentas, correo, archivos, colaboración y seguridad básica.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: 'https://www.coursera.org/verify/WS6BC73TQKPZ'
      },
      {
        id: 'linux',
        nombre: 'Linux Unhatched',
        centro: 'Cisco Networking Academy',
        descripcion: 'Fundamentos de Linux: línea de comandos, sistema de archivos y administración básica.',
        anio: '2025',
        duracion: 'Corta (hasta 40 horas)',
        url: ''
      },
      {
        id: 'claude',
        nombre: 'Claude Code in Action',
        centro: 'Claude Academy (Anthropic)',
        descripcion: 'Badge de Claude Academy sobre el uso de Claude Code en tareas de desarrollo.',
        anio: '2026',
        duracion: 'Corta (hasta 40 horas)',
        url: ''
      }
    ],
    experiencias: [
      {
        id: 'prolink',
        posicion: 'Desarrollador Backend (Proyecto de Ingeniería)',
        empresa: 'Institución Universitaria Antonio José Camacho (UNIAJC)',
        area: 'Informática / Telecomunicaciones',
        inicio: '01/05/2026',
        fin: '',
        actualmente: true,
        descripcion: 'ProLink: plataforma móvil de empleabilidad y finanzas para estudiantes. Diseñé la arquitectura en 3 capas y el modelo de datos del backend con Node.js, Express, TypeScript y MongoDB Atlas. Definí autenticación y permisos por rol (estudiante y empresa), OTP de 6 dígitos y sincronización offline sin duplicados; traduje 8 épicas y 32 historias de usuario a endpoints en Jira.'
      },
      {
        id: 'gestion',
        posicion: 'Desarrollador Full-Stack (Proyecto independiente)',
        empresa: 'Independiente',
        area: 'Informática / Telecomunicaciones',
        inicio: '01/09/2026',
        fin: '30/11/2026',
        actualmente: false,
        descripcion: 'Gestión Comercial: ERP para negocios que compran, almacenan y venden por peso o unidad. Desarrollé la API REST en PHP 8.4 + MySQL 8 y la interfaz en React 18 + TypeScript. Implementé JWT con refresh token, rate limiting y roles admin/vendedor/solo lectura validados en la API; cartera, caja, estado de resultados, indicadores (DSO, margen, punto de equilibrio), PDF, QR, copias de seguridad y Docker.'
      },
      {
        id: 'reity',
        posicion: 'Desarrollador Backend (Proyecto personal)',
        empresa: 'Independiente',
        area: 'Informática / Telecomunicaciones',
        inicio: '01/01/2026',
        fin: '30/09/2026',
        actualmente: false,
        descripcion: 'Reity: app móvil de finanzas personales. API con NestJS, TypeORM, PostgreSQL y Redis: transacciones, categorías y presupuestos con alertas al 80 % y 100 %. Implementé rotación de refresh tokens, bloqueo de cuenta, OTP por correo, rate limiting, CORS, CSP, auditoría y criterios de la Ley 1581. Pantallas en React Native + Expo.'
      }
    ],
    estudios: [
      {
        id: 'uniajc',
        nombre: 'Ingeniería de Sistemas y Computación',
        nivel: 'Universitario',
        institucion: 'Institución Universitaria Antonio José Camacho (UNIAJC)',
        estado: 'Studying',
        inicio: '01/03/2022',
        fin: '30/06/2028'
      }
    ],
    idiomas: [
      { id: 'espanol', idioma: 'Español', nivel: 'Nativo' },
      { id: 'ingles', idioma: 'Inglés', nivel: 'Básico' }
    ]
  };

  /* ---------- Utilidades ---------- */

  function qs(sel, root) {
    try { return (root || document).querySelector(sel); } catch (e) { return null; }
  }

  function norm(s) {
    return String(s == null ? '' : s)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function isShown(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return !!(r.width || r.height);
  }

  async function waitFor(sel, timeout) {
    var limit = timeout || 7000;
    var start = Date.now();
    while (Date.now() - start < limit) {
      var el = qs(sel);
      if (el) return el;
      await sleep(80);
    }
    return null;
  }

  async function waitForOption(sel, candidates, timeout) {
    var limit = timeout || 2500;
    var start = Date.now();
    var el = qs(sel);
    while (Date.now() - start < limit) {
      el = qs(sel) || el;
      if (el && el.tagName === 'SELECT' && el.options && el.options.length > 1) {
        if (findOption(el, candidates)) return el;
      }
      await sleep(100);
    }
    return el;
  }

  function findOption(el, candidates) {
    if (!el || !el.options) return null;
    var opts = Array.prototype.slice.call(el.options);
    var cands = Array.isArray(candidates) ? candidates : [candidates];
    var i, j, c, nc;
    // 1) Texto visible exacto (evita confundir p. ej. "Básico" con "Muy Básico"
    //    o "Universitario" con valores numéricos de otro portal).
    for (i = 0; i < cands.length; i++) {
      nc = norm(cands[i]);
      if (!nc) continue;
      for (j = 0; j < opts.length; j++) {
        if (norm(opts[j].textContent) === nc) return opts[j];
      }
    }
    // 2) Valor exacto (códigos de diccionario tipo "1", "4", "2026", "57").
    for (i = 0; i < cands.length; i++) {
      c = String(cands[i] == null ? '' : cands[i]);
      if (!c) continue;
      for (j = 0; j < opts.length; j++) {
        if (opts[j].value === c) return opts[j];
      }
    }
    // 3) Coincidencia parcial por texto visible.
    for (i = 0; i < cands.length; i++) {
      nc = norm(cands[i]);
      if (!nc) continue;
      for (j = 0; j < opts.length; j++) {
        if (opts[j].value && norm(opts[j].textContent).indexOf(nc) !== -1) return opts[j];
      }
    }
    return null;
  }

  function flash(el) {
    if (!el || !el.closest) return;
    var target = el.closest('.form-group') || el.closest('.input-group') || el;
    if (!target || !target.style) return;
    if (target.__edwinFlashTimer) clearTimeout(target.__edwinFlashTimer);
    target.style.outline = '3px solid rgba(11, 110, 107, 0.55)';
    target.style.outlineOffset = '2px';
    target.style.borderRadius = target.style.borderRadius || '8px';
    target.__edwinFlashTimer = setTimeout(function () {
      target.style.outline = '';
      target.style.outlineOffset = '';
    }, 2200);
  }

  function setVal(el, value) {
    if (!el) return false;
    var val = value == null ? '' : String(value);
    var max = el.getAttribute && parseInt(el.getAttribute('maxlength'), 10);
    if (max && val.length > max) val = val.slice(0, max);
    var proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(el, val);
    else el.value = val;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    flash(el);
    return true;
  }

  function blurField(el) {
    if (!el) return;
    try { el.dispatchEvent(new Event('blur')); } catch (e) {}
    try { el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); } catch (e) {}
  }

  function setDate(el, value) {
    if (!el) return false;
    setVal(el, value);
    blurField(el);
    return true;
  }

  function setSelect(el, candidates) {
    var opt = findOption(el, candidates);
    if (!opt) return false;
    var desc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    if (desc && desc.set) desc.set.call(el, opt.value);
    else el.value = opt.value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    flash(el);
    return true;
  }

  function setCheck(el, checked) {
    if (!el) return false;
    if (!!el.checked !== !!checked) el.click();
    if (!!el.checked !== !!checked) {
      el.checked = !!checked;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    flash(el);
    return true;
  }

  function openSection(id) {
    var target = document.getElementById(id);
    if (!target) return;
    if (target.classList.contains('show')) return;
    var toggle = qs('[data-target="#' + id + '"]') || qs('[href="#' + id + '"]');
    if (toggle) toggle.click();
  }

  async function openAndWait(linkSel, formSel, sectionId) {
    if (sectionId) openSection(sectionId);
    if (qs(formSel)) return qs(formSel);
    var link = qs(linkSel);
    if (!link) return null;
    link.click();
    return await waitFor(formSel, 7000);
  }

  function scrollToForm(formSel) {
    var el = qs(formSel);
    if (!el) return;
    var root = el.closest('.js_divAggregate') || el.closest('.js_includeForm') || el;
    setTimeout(function () {
      try { root.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { root.scrollIntoView(); }
    }, 120);
  }

  /* ---------- Rellenos ---------- */

  function fieldByLabel(re) {
    var labels = document.querySelectorAll('label[for]');
    var i, lab, el;
    for (i = 0; i < labels.length; i++) {
      lab = labels[i];
      if (!re.test(norm(lab.textContent))) continue;
      el = document.getElementById(lab.getAttribute('for'));
      if (el && el.type !== 'hidden' && !el.disabled) return el;
    }
    return null;
  }

  async function fillContacto() {
    var hechos = [];
    openSection('collapsePersonalInformation');
    if (qs('#Name')) { setVal(qs('#Name'), DATA.personal.nombre); hechos.push('Nombre'); }
    if (qs('#Surname')) { setVal(qs('#Surname'), DATA.personal.apellido); hechos.push('Apellido'); }
    // El número va SIEMPRE en "Teléfono móvil" (#Phone2), nunca en #Phone (fijo).
    var movil = qs('#Phone2') || fieldByLabel(/telefono movil|celular/);
    if (movil) {
      var prefijo = qs('#PrefixPhone2') || (movil.id ? qs('#Prefix' + movil.id) : null) || fieldByLabel(/prefijo/);
      if (prefijo) { setVal(prefijo, DATA.personal.prefijoMovil); blurField(prefijo); }
      setVal(movil, DATA.personal.telefonoMovil);
      blurField(movil);
      if (prefijo) blurField(prefijo);
      hechos.push('Teléfono móvil (+57 ' + DATA.personal.telefonoMovil + ')');
    }
    if (!hechos.length) {
      throw new Error('No encontré los campos Nombre / Apellido / Teléfono móvil en esta página.');
    }
    var msg = 'Listo: ' + hechos.join(', ') + '.';
    if (!movil) msg += ' No encontré el campo "Teléfono móvil"; escríbelo a mano.';
    else if (qs('#Phone')) msg += ' El campo "Teléfono" (fijo) queda sin tocar.';
    return msg;
  }

  async function fillPerfil(clave) {
    var perfil = DATA.perfiles[clave];
    if (!perfil) throw new Error('Perfil no reconocido.');
    openSection('collapseProfessionalProfile');
    var hechos = [];
    if (qs('#Job')) { setVal(qs('#Job'), perfil.titulo); hechos.push('Título'); }
    if (qs('#Summary')) { setVal(qs('#Summary'), perfil.resumen); hechos.push('Resumen'); }
    if (qs('#PreferredJob')) { setVal(qs('#PreferredJob'), perfil.puesto); hechos.push('Puesto deseado'); }
    if (!hechos.length) {
      throw new Error('No encontré los campos Título / Resumen en esta página.');
    }
    return 'Perfil ' + perfil.etiqueta + ' aplicado en ' + hechos.join(', ') + '. Revisa y guarda.';
  }

  async function fillLinkedIn() {
    var campo = await openAndWait('#lnkIncludeSocialNetwork', '#SocialNetwork', 'collapsePersonalInformation');
    if (!campo) throw new Error('No pude abrir "+ Incluir Red Social". Ábrelo y vuelve a intentar.');
    await sleep(180);
    var sel = qs('#SocialNetwork');
    if (!setSelect(sel, ['Linkedin', 'LinkedIn', '1'])) {
      throw new Error('No encontré la opción LinkedIn en la lista de redes sociales.');
    }
    var root = sel.closest('.js_includeForm') || sel.closest('.js_addComponent') || document;
    var url = qs('#Url', root) || qs('input[id="Url"]', root);
    if (!url) throw new Error('No encontré el campo de enlace de la red social.');
    setVal(url, DATA.personal.linkedin);
    return 'LinkedIn rellenado. Revisa y pulsa Incluir.';
  }

  async function fillCert(cert) {
    var campo = await openAndWait('#lnkIncludeCertification', '#CertName', 'collapseCertifications');
    if (!campo) throw new Error('No pude abrir el formulario de cursos. Pulsa "+ Incluir curso o certificación" y vuelve a intentar.');
    await sleep(220);
    var faltan = [];
    if (!qs('#CertName')) throw new Error('El formulario de cursos no está abierto.');
    if (!setVal(qs('#CertName'), cert.nombre)) faltan.push('Nombre');
    if (!setVal(qs('#CertInstitution'), cert.centro)) faltan.push('Centro');
    if (!setVal(qs('#CertDescription'), cert.descripcion)) faltan.push('Descripción');
    var anio = await waitForOption('#CertEndDate', [cert.anio], 2500);
    if (!setSelect(anio, [cert.anio])) faltan.push('Año');
    var durSel = '#CertDurationTime select, select[name$=".DurationTime"]';
    var dur = await waitForOption(durSel, [cert.duracion, '1'], 2500);
    if (!setSelect(dur, [cert.duracion, '1'])) faltan.push('Duración');
    if (!setVal(qs('#CertUrl'), cert.url || '')) faltan.push('URL');
    scrollToForm('#CertName');
    var msg = 'Curso rellenado: ' + cert.nombre + '. Revisa y pulsa Incluir.';
    if (faltan.length) msg += ' Sin completar: ' + faltan.join(', ') + '.';
    return msg;
  }

  async function fillExp(exp) {
    var campo = await openAndWait('#lnkIncludeExperience', '#ExpJob', 'collapseExperience');
    if (!campo) throw new Error('No pude abrir el formulario de experiencia. Pulsa "+ Incluir experiencia" y vuelve a intentar.');
    await sleep(220);
    if (!qs('#ExpJob')) throw new Error('El formulario de experiencia no está abierto.');
    var faltan = [];
    if (!setVal(qs('#ExpJob'), exp.posicion)) faltan.push('Posición');
    if (!setVal(qs('#ExpCompany'), exp.empresa)) faltan.push('Empresa');
    var cat = await waitForOption('#ExpIdCategory1 select, select[name$=".IdCategory1"]', [exp.area], 2500);
    if (!setSelect(cat, [exp.area])) faltan.push('Área');
    if (!setDate(qs('#ExpBeginDate'), exp.inicio)) faltan.push('Fecha de inicio');
    var chk = qs('#ExpCurrentlyWorking');
    if (chk) {
      setCheck(chk, exp.actualmente);
      await sleep(120);
    }
    if (exp.actualmente) {
      setVal(qs('#ExpEndDate'), '');
    } else if (!setDate(qs('#ExpEndDate'), exp.fin)) {
      faltan.push('Fecha de fin');
    }
    if (!setVal(qs('#ExpDescription'), exp.descripcion)) faltan.push('Descripción');
    scrollToForm('#ExpJob');
    var msg = 'Experiencia rellenada: ' + exp.posicion + ' · ' + exp.empresa + '. Revisa y pulsa Incluir.';
    if (faltan.length) msg += ' Sin completar: ' + faltan.join(', ') + '.';
    return msg;
  }

  async function fillStudy(est) {
    var campo = await openAndWait('#lnkIncludeStudy', '#StdStudy', 'collapseStudy');
    if (!campo) throw new Error('No pude abrir el formulario de educación. Pulsa "+ Incluir formación académica" y vuelve a intentar.');
    await sleep(220);
    if (!qs('#StdStudy')) throw new Error('El formulario de educación no está abierto.');
    var faltan = [];
    if (!setVal(qs('#StdStudy'), est.nombre)) faltan.push('Curso/Carrera');
    // Perú (portal 3): 4 = Universitario. Colombia (portal 1): 6 = Universidad / Carrera Profesional.
    var niveles = [est.nivel, 'Universitario', 'Universidad / Carrera Profesional', 'Universidad / Carrera profesional', 'Profesional', '6', '4'];
    var nivel = await waitForOption('#StdIdStudy1 select, select[name$=".IdStudy1"]', niveles, 3000);
    if (!setSelect(nivel, niveles)) faltan.push('Nivel');
    if (!setVal(qs('#StdCenter'), est.institucion)) faltan.push('Institución');
    var root = qs('#StdStudy').closest('.js_divStudy') || document;
    var radio = root.querySelector('input[name$=".StudyStatus"][value="' + est.estado + '"]') ||
      root.querySelector('input.js_studyStatusStudying') || root.querySelector('input.js_studyStatusStudy');
    if (radio) {
      radio.click();
      await sleep(160);
    } else {
      faltan.push('Estado');
    }
    if (!setDate(qs('#StdBeginDate'), est.inicio)) faltan.push('Fecha de inicio');
    if (!setDate(qs('#StdEndDate'), est.fin)) faltan.push('Fecha de fin');
    scrollToForm('#StdStudy');
    var msg = 'Educación rellenada: ' + est.nombre + ' · ' + est.institucion + '. Revisa y pulsa Incluir.';
    if (faltan.length) msg += ' Sin completar: ' + faltan.join(', ') + '.';
    return msg;
  }

  async function fillLang(idioma) {
    var campo = await openAndWait('#lnkIncludeLanguage', '#Language', 'collapseLanguages');
    if (!campo) throw new Error('No pude abrir el formulario de idiomas. Pulsa "+ Incluir idioma" y vuelve a intentar.');
    await sleep(200);
    if (!qs('#Language')) throw new Error('El formulario de idiomas no está abierto.');
    var faltan = [];
    if (!setSelect(qs('#Language'), [idioma.idioma])) faltan.push('Idioma');
    await sleep(120);
    var lvl = await waitForOption('#LanguageLevel', [idioma.nivel], 2000);
    if (!setSelect(lvl, [idioma.nivel])) faltan.push('Nivel');
    scrollToForm('#Language');
    var msg = 'Idioma rellenado: ' + idioma.idioma + ' (' + idioma.nivel + '). Revisa y pulsa Incluir.';
    if (faltan.length) msg += ' Sin completar: ' + faltan.join(', ') + '.';
    return msg;
  }

  /* ---------- Interfaz (Shadow DOM) ---------- */

  var host, shadow, panel, fab, toast, toastTimer, observerTimer;

  var CSS = [
    ':host{all:initial}',
    '[hidden]{display:none!important}',
    '*{box-sizing:border-box}',
    'button{font-family:inherit}',
    '.fab{position:fixed;right:14px;bottom:14px;z-index:2147483647;display:inline-flex;align-items:center;gap:7px;padding:10px 15px;border:none;border-radius:999px;background:#0b6e6b;color:#fff;font:600 13px/1 "Segoe UI",system-ui,-apple-system,sans-serif;letter-spacing:.01em;cursor:pointer;box-shadow:0 8px 24px rgba(11,110,107,.38),0 2px 6px rgba(0,0,0,.18);transition:transform .15s ease,background .15s ease}',
    '.fab:hover{background:#095e5b;transform:translateY(-1px)}',
    '.fab:focus-visible,.chip:focus-visible,.act:focus-visible,.close:focus-visible{outline:2px solid #0b6e6b;outline-offset:2px}',
    '.fab .spark{font-size:15px;line-height:1}',
    '.panel{position:fixed;right:14px;bottom:64px;z-index:2147483647;display:flex;flex-direction:column;width:min(370px,calc(100vw - 24px));max-height:min(78vh,640px);background:#fff;color:#12201d;border:1px solid #d5dfda;border-radius:16px;box-shadow:0 20px 55px rgba(10,30,26,.28),0 4px 12px rgba(10,30,26,.14);font:13px/1.38 "Segoe UI",system-ui,-apple-system,sans-serif;overflow:hidden}',
    '.head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;background:#0b6e6b;color:#fff;flex:0 0 auto}',
    '.head strong{display:block;font-size:14.5px;font-weight:700;letter-spacing:.01em}',
    '.head small{display:block;font-size:11px;opacity:.86;font-weight:400;margin-top:1px}',
    '.close{appearance:none;border:none;background:rgba(255,255,255,.14);color:#fff;width:28px;height:28px;border-radius:8px;font-size:20px;line-height:1;cursor:pointer;padding:0 0 2px;flex:0 0 auto}',
    '.close:hover{background:rgba(255,255,255,.26)}',
    '.body{padding:8px 12px 12px;overflow-y:auto;background:#f5f9f7;overscroll-behavior:contain}',
    'section{margin:0 0 12px}',
    'h4{display:flex;align-items:center;gap:6px;margin:8px 0 6px;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.065em;color:#0b6e6b}',
    '.count{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#dcece8;color:#0b6e6b;font-size:10.5px;letter-spacing:0}',
    '.act{display:block;width:100%;margin:0 0 6px;padding:8px 10px;text-align:left;background:#fff;color:#12201d;border:1px solid #d5dfda;border-radius:10px;font:600 12.5px/1.3 "Segoe UI",system-ui,-apple-system,sans-serif;cursor:pointer;transition:border-color .12s ease,background .12s ease}',
    '.act:hover{border-color:#0b6e6b;background:#eef7f5}',
    '.act:disabled{opacity:.55;cursor:wait}',
    '.act small{display:block;margin-top:2px;color:#5a6b66;font-size:10.8px;font-weight:400}',
    '.act.ghost{background:#eef7f5;border-color:#bfdcd6;color:#0b4f4c}',
    '.act.ghost:hover{background:#dceeea}',
    '.mini{margin:7px 0 3px;font-size:11px;color:#5a6b66}',
    '.chips{display:flex;gap:6px;margin:0 0 8px}',
    '.chip{flex:1 1 0;padding:7px 6px;border:1px solid #b9d8d2;border-radius:999px;background:#e6f3f0;color:#0b5f5c;font:600 12px/1.1 "Segoe UI",system-ui,-apple-system,sans-serif;cursor:pointer;transition:background .12s ease}',
    '.chip:hover{background:#d3eae5}',
    '.foot{margin:2px 0 0;padding-top:8px;border-top:1px dashed #cfdcd7;font-size:10.8px;line-height:1.35;color:#5a6b66}',
    '.toast{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(540px,calc(100vw - 24px));padding:10px 14px;border-radius:12px;background:#12201d;color:#fff;font:600 12.5px/1.35 "Segoe UI",system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.28);pointer-events:none}',
    '.toast.err{background:#9f2d20}',
    '@media (max-width:480px){.panel{right:10px;left:10px;width:auto;bottom:60px;max-height:72vh}.fab{right:10px;bottom:10px;padding:9px 13px;font-size:12.5px}}',
    '@media (prefers-reduced-motion:reduce){.fab,.act,.chip{transition:none}}'
  ].join('');

  function mk(tag, attrs, text) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') el.className = attrs[k];
        else if (k === 'dataset') Object.keys(attrs[k]).forEach(function (d) { el.dataset[d] = attrs[k][d]; });
        else if (k === 'hidden') el.hidden = !!attrs[k];
        else if (k === 'type') el.type = attrs[k];
        else el.setAttribute(k, attrs[k]);
      });
    }
    if (text != null) el.textContent = text;
    return el;
  }

  function buildPanel() {
    function section(key, title) {
      var s = mk('section', { dataset: { section: key } });
      var h = mk('h4', null, title);
      s.appendChild(h);
      return s;
    }

    var body = mk('div', { class: 'body' });

    // Datos personales y perfil
    var sPersonal = section('personal', 'Datos personales y perfil');
    var bContacto = mk('button', { class: 'act', type: 'button', dataset: { action: 'contacto' } });
    bContacto.appendChild(mk('span', null, 'Nombre, apellido y teléfono móvil'));
    bContacto.appendChild(mk('small', null, 'El número va en “Teléfono móvil” (prefijo 57).'));
    sPersonal.appendChild(bContacto);
    sPersonal.appendChild(mk('p', { class: 'mini' }, 'Título + Resumen + Puesto deseado (elige versión):'));
    var chips = mk('div', { class: 'chips' });
    [['mixto', 'Mixto'], ['backend', 'Backend'], ['soporte', 'Soporte TI']].forEach(function (p) {
      chips.appendChild(mk('button', { class: 'chip', type: 'button', dataset: { profile: p[0] } }, p[1]));
    });
    sPersonal.appendChild(chips);
    sPersonal.appendChild(mk('button', { class: 'act ghost', type: 'button', dataset: { action: 'linkedin' } }, 'Red social: LinkedIn'));
    body.appendChild(sPersonal);

    // Cursos y certificaciones
    var sCert = section('certificaciones', 'Cursos y certificaciones');
    sCert.querySelector('h4').appendChild(mk('span', { class: 'count' }, String(DATA.certificaciones.length)));
    DATA.certificaciones.forEach(function (c) {
      var b = mk('button', { class: 'act', type: 'button', dataset: { kind: 'cert', id: c.id } });
      b.appendChild(mk('span', null, c.nombre));
      b.appendChild(mk('small', null, c.centro + ' · ' + c.anio + ' · ' + c.duracion));
      sCert.appendChild(b);
    });
    body.appendChild(sCert);

    // Experiencia
    var sExp = section('experiencias', 'Experiencia (proyectos)');
    sExp.querySelector('h4').appendChild(mk('span', { class: 'count' }, String(DATA.experiencias.length)));
    DATA.experiencias.forEach(function (x) {
      var b = mk('button', { class: 'act', type: 'button', dataset: { kind: 'exp', id: x.id } });
      b.appendChild(mk('span', null, x.id === 'prolink' ? 'ProLink · Backend' : (x.id === 'gestion' ? 'Gestión Comercial · Full-Stack' : 'Reity · Backend')));
      b.appendChild(mk('small', null, x.empresa + ' · ' + (x.actualmente ? 'actualidad' : x.fin.slice(3) + '/' + x.fin.slice(6))));
      sExp.appendChild(b);
    });
    body.appendChild(sExp);

    // Educación
    var sEst = section('estudios', 'Educación');
    DATA.estudios.forEach(function (e) {
      var b = mk('button', { class: 'act', type: 'button', dataset: { kind: 'study', id: e.id } });
      b.appendChild(mk('span', null, e.nombre));
      b.appendChild(mk('small', null, e.institucion + ' · en curso'));
      sEst.appendChild(b);
    });
    body.appendChild(sEst);

    // Idiomas
    var sLang = section('idiomas', 'Idiomas');
    DATA.idiomas.forEach(function (l) {
      var b = mk('button', { class: 'act', type: 'button', dataset: { kind: 'lang', id: l.id } });
      b.appendChild(mk('span', null, l.idioma));
      b.appendChild(mk('small', null, l.nivel));
      sLang.appendChild(b);
    });
    body.appendChild(sLang);

    body.appendChild(mk('p', { class: 'foot' }, 'Solo rellena el formulario que tengas abierto. No envía ni guarda nada: revisa y pulsa Incluir o Guardar tú mismo.'));

    var head = mk('div', { class: 'head' });
    var titles = mk('div');
    titles.appendChild(mk('strong', null, 'Auto relleno · Edwin Carabalí'));
    titles.appendChild(mk('small', null, 'Elige qué quieres pegar en el formulario'));
    var close = mk('button', { class: 'close', type: 'button', id: 'close', 'aria-label': 'Cerrar auto relleno' }, '×');
    head.appendChild(titles);
    head.appendChild(close);

    var p = mk('div', { class: 'panel', id: 'panel', role: 'dialog', 'aria-label': 'Auto relleno de Edwin Carabalí', hidden: true });
    p.appendChild(head);
    p.appendChild(body);
    return { panel: p, close: close };
  }

  function setupUI() {
    if (host) return;
    host = document.createElement('div');
    host.id = 'edwin-auto-relleno';
    host.style.cssText = 'all: initial;';
    shadow = host.attachShadow({ mode: 'open' });

    var style = document.createElement('style');
    style.textContent = CSS;
    shadow.appendChild(style);

    fab = mk('button', { class: 'fab', type: 'button', id: 'fab', 'aria-expanded': 'false', 'aria-controls': 'panel' });
    fab.appendChild(mk('span', { class: 'spark', 'aria-hidden': 'true' }, '✦'));
    fab.appendChild(mk('span', null, 'Auto relleno'));
    shadow.appendChild(fab);

    var built = buildPanel();
    panel = built.panel;
    shadow.appendChild(panel);

    toast = mk('div', { class: 'toast', id: 'toast', role: 'status', 'aria-live': 'polite', hidden: true });
    shadow.appendChild(toast);

    (document.documentElement || document.body).appendChild(host);

    fab.addEventListener('click', function () {
      if (panel.hidden) openPanel(); else closePanel();
    });
    built.close.addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel && !panel.hidden) closePanel();
    });

    panel.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!btn || !panel.contains(btn)) return;
      handleAction(btn);
    });

    refreshUI();
    try {
      var mo = new MutationObserver(function () {
        if (observerTimer) clearTimeout(observerTimer);
        observerTimer = setTimeout(refreshUI, 180);
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(refreshUI, 800);
  }

  function has(sel) { return !!qs(sel); }

  function formDetected() {
    return has('#formSendCV') || has('#Name') || has('#Surname') || has('#Phone2') || has('#Job') || has('#Summary') ||
      has('#CertName') || has('#lnkIncludeCertification') || has('#ExpJob') || has('#lnkIncludeExperience') ||
      has('#StdStudy') || has('#lnkIncludeStudy') || has('#Language') || has('#lnkIncludeLanguage') ||
      has('#SocialNetwork') || has('#lnkIncludeSocialNetwork');
  }

  function refreshUI() {
    if (!host) return;
    var show = formDetected();
    if (fab) fab.hidden = !show;
    if (!show) {
      if (panel) panel.hidden = true;
      if (fab) fab.setAttribute('aria-expanded', 'false');
      return;
    }
    var vis = {
      personal: has('#Name') || has('#Surname') || has('#Phone2') || has('#Job') || has('#Summary') || has('#PreferredJob') || has('#lnkIncludeSocialNetwork'),
      certificaciones: has('#CertName') || has('#lnkIncludeCertification'),
      experiencias: has('#ExpJob') || has('#lnkIncludeExperience'),
      estudios: has('#StdStudy') || has('#lnkIncludeStudy'),
      idiomas: has('#Language') || has('#lnkIncludeLanguage')
    };
    Object.keys(vis).forEach(function (key) {
      var sec = shadow.querySelector('section[data-section="' + key + '"]');
      if (sec) sec.hidden = !vis[key];
    });
    var linkedin = shadow.querySelector('[data-action="linkedin"]');
    if (linkedin) linkedin.hidden = !(has('#SocialNetwork') || has('#lnkIncludeSocialNetwork'));
    var chips = shadow.querySelector('.chips');
    if (chips) chips.hidden = !(has('#Job') || has('#Summary') || has('#PreferredJob'));
  }

  function openPanel() {
    refreshUI();
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    var close = shadow.getElementById ? shadow.getElementById('close') : null;
    if (close) { try { close.focus({ preventScroll: true }); } catch (e) {} }
  }

  function closePanel() {
    if (!panel) return;
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
  }

  function notify(msg, isError) {
    if (toast) {
      toast.textContent = (isError ? '⚠ ' : '✓ ') + msg;
      toast.className = 'toast' + (isError ? ' err' : '');
      toast.hidden = false;
    }
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (toast) toast.hidden = true; }, isError ? 6500 : 5200);
  }

  async function handleAction(btn) {
    if (btn.disabled) return;
    var run;
    if (btn.dataset.action === 'contacto') run = fillContacto;
    else if (btn.dataset.action === 'linkedin') run = fillLinkedIn;
    else if (btn.dataset.profile) run = function () { return fillPerfil(btn.dataset.profile); };
    else if (btn.dataset.kind === 'cert') {
      var cert = DATA.certificaciones.filter(function (c) { return c.id === btn.dataset.id; })[0];
      run = function () { return fillCert(cert); };
    } else if (btn.dataset.kind === 'exp') {
      var exp = DATA.experiencias.filter(function (x) { return x.id === btn.dataset.id; })[0];
      run = function () { return fillExp(exp); };
    } else if (btn.dataset.kind === 'study') {
      var est = DATA.estudios.filter(function (x) { return x.id === btn.dataset.id; })[0];
      run = function () { return fillStudy(est); };
    } else if (btn.dataset.kind === 'lang') {
      var lang = DATA.idiomas.filter(function (x) { return x.id === btn.dataset.id; })[0];
      run = function () { return fillLang(lang); };
    }
    if (!run) return;
    btn.disabled = true;
    try {
      var msg = await run();
      notify(msg, false);
      closePanel();
    } catch (err) {
      notify(err && err.message ? err.message : String(err), true);
    } finally {
      btn.disabled = false;
      if (host) refreshUI();
    }
  }

  /* ---------- Arranque ---------- */

  function boot() {
    setupUI();
    if (window.__edwinAutoRellenoHint) {
      setTimeout(function () {
        if (!formDetected()) {
          notify('Abre el formulario de una oferta (botón Postularme) y ejecuta otra vez el auto relleno.', true);
        }
      }, 2000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
