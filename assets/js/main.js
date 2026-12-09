/* Colegio Santa Margarita de Escocia — interacciones del sitio */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.getElementById("site-header");
  var announcement = document.getElementById("announcement");
  var closeAnnouncement = document.getElementById("announcement-close");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =======================================================
     Encabezado fijo
     ======================================================= */
  // Alto real del encabezado (barra de admisión + menú + borde). Se usa para dejar
  // espacio arriba en la portada, en los encabezados de página y en el collage.
  // El encabezado no cambia de alto al bajar, así que basta con medirlo.
  function syncHeaderHeight() {
    root.style.setProperty("--header-h", header.offsetHeight + "px");
  }

  // Al bajar, el encabezado se oscurece y se vuelve casi sólido después de la portada.
  // Las medidas se toman solo al cargar y al cambiar el tamaño (no en cada scroll),
  // y las clases se actualizan como máximo una vez por cuadro.
  var cover = document.querySelector(".hero, .page-header");
  var solidFrom = 24, ticking = false, lastScrolled = null, lastSolid = null;
  function measure() {
    solidFrom = Math.max(24, cover ? cover.offsetHeight - header.offsetHeight : 0);
  }
  function applyScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    // Sin foto de portada (p. ej. Misión y visión) el encabezado es sólido desde el inicio
    var scrolled = y > 24, solid = !cover || y > solidFrom;
    if (scrolled !== lastScrolled) { header.classList.toggle("is-scrolled", scrolled); lastScrolled = scrolled; }
    if (solid !== lastSolid) { header.classList.toggle("is-solid", solid); lastSolid = solid; }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(applyScroll); }
  }
  measure();
  applyScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); onScroll(); });
  window.addEventListener("load", function () { measure(); onScroll(); });

  // Barra de admisión: se puede cerrar y queda cerrada durante la sesión
  if (announcement) {
    try {
      if (sessionStorage.getItem("sme-aviso-cerrado") === "1") announcement.hidden = true;
    } catch (e) { /* almacenamiento no disponible */ }

    closeAnnouncement.addEventListener("click", function () {
      announcement.hidden = true;
      try { sessionStorage.setItem("sme-aviso-cerrado", "1"); } catch (e) {}
      syncHeaderHeight();
      measure();
    });
  }

  syncHeaderHeight();
  measure();

  // Si se llega con un ancla (#horarios), el navegador baja antes de que el
  // encabezado esté medido: se vuelve a ubicar la sección con la medida real.
  if (location.hash.length > 1) {
    var anchorTarget = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (anchorTarget) {
      // El bloque de destino aparece sin animación: así no está desplazado
      // cuando el navegador calcula a dónde bajar.
      anchorTarget.style.transition = "none";
      anchorTarget.classList.add("is-visible", "is-done");
      void anchorTarget.offsetHeight;
      anchorTarget.style.transition = "";
      // Posición real del bloque (offsetTop no incluye el desplazamiento de la animación de aparición)
      var reAnchor = function () {
        var top = 0, el = anchorTarget;
        while (el) { top += el.offsetTop; el = el.offsetParent; }
        var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || header.offsetHeight;
        window.scrollTo({ top: Math.max(0, top - pad), behavior: "instant" });
      };
      requestAnimationFrame(reAnchor);
      window.addEventListener("load", function () { setTimeout(reAnchor, 60); }, { once: true });
    }
  }
  window.addEventListener("resize", syncHeaderHeight);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderHeight);

  /* =======================================================
     Paneles: Documentos y menú del teléfono (panel lateral)
     ======================================================= */
  var panels = [
    { id: "documentos", btn: "documentos-btn", panel: "documentos-panel", focus: "a" },
    { id: "menu", btn: "menu-btn", panel: "mobile-menu", focus: "a", slide: true }
  ].map(function (p) {
    return { id: p.id, btn: document.getElementById(p.btn), panel: document.getElementById(p.panel), focus: p.focus, slide: p.slide };
  }).filter(function (p) { return p.btn && p.panel; });

  function find(id) {
    for (var i = 0; i < panels.length; i++) if (panels[i].id === id) return panels[i];
    return null;
  }

  function isOpen(item) {
    return item.slide ? item.panel.classList.contains("is-open") : !item.panel.hidden;
  }

  // El panel lateral entra y sale deslizándose: no se usa «hidden» (cortaría la
  // animación); mientras está cerrado queda invisible e inerte.
  function setOpen(item, open) {
    if (item.slide) {
      if (open) { item.panel.hidden = false; void item.panel.offsetWidth; }
      item.panel.classList.toggle("is-open", open);
      item.panel.inert = !open;
      document.body.classList.toggle("is-locked", open);
      item.btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    } else {
      item.panel.hidden = !open;
    }
    item.btn.setAttribute("aria-expanded", String(open));
  }

  function closeAll(except) {
    panels.forEach(function (item) {
      if (item !== except && isOpen(item)) setOpen(item, false);
    });
  }

  panels.forEach(function (item) {
    if (item.slide) {
      item.panel.inert = true;
      // Los enlaces entran uno tras otro
      Array.prototype.forEach.call(item.panel.querySelectorAll(".mobile-menu__panel > *"), function (el, i) {
        el.style.setProperty("--i", i);
      });
    }
    item.btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var willOpen = !isOpen(item);
      closeAll(item);
      setOpen(item, willOpen);
      if (willOpen && item.focus) {
        var first = item.panel.querySelector(item.focus);
        if (first) first.focus({ preventScroll: true });
      }
    });
    item.panel.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (ev.target.closest("[data-cerrar-menu]")) setOpen(item, false);
    });
  });


  // Teléfono: «Documentos» se abre y cierra dentro del panel lateral
  var mDocsBtn = document.getElementById("m-documentos-btn");
  var mDocs = document.getElementById("m-documentos");
  if (mDocsBtn && mDocs) {
    mDocsBtn.addEventListener("click", function () {
      var open = mDocsBtn.getAttribute("aria-expanded") !== "true";
      mDocsBtn.setAttribute("aria-expanded", String(open));
      mDocs.classList.toggle("is-open", open);
    });
  }

  // Clic fuera o tecla Escape → cerrar
  document.addEventListener("click", function () { closeAll(null); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    panels.forEach(function (item) {
      if (isOpen(item)) { setOpen(item, false); item.btn.focus(); }
    });
  });

  // Al pasar a pantalla ancha (menú completo visible), cerrar el menú del teléfono
  window.matchMedia("(min-width: 1101px)").addEventListener("change", function (mq) {
    var menu = find("menu");
    if (mq.matches && menu && isOpen(menu)) setOpen(menu, false);
  });

  /* =======================================================
     Enlaces que todavía no tienen destino
     ======================================================= */
  document.querySelectorAll("[data-pendiente]").forEach(function (el) {
    el.addEventListener("click", function (ev) { ev.preventDefault(); });
    el.title = el.getAttribute("data-pendiente");
    el.setAttribute("aria-disabled", "true");
  });

  /* =======================================================
     Matrícula: barra de secciones y copiar datos
     ======================================================= */
  // Barra de anclas: marca la sección que se está leyendo
  var subnav = document.querySelector("[data-subnav]");
  if (subnav) {
    var navLinks = Array.prototype.slice.call(subnav.querySelectorAll("a[href^='#']"));
    var navSecs = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var navActive = null, navTick = false;
    var spy = function () {
      navTick = false;
      var line = header.offsetHeight + subnav.offsetHeight + 40, current = null;
      navSecs.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top <= line) current = navLinks[i]; });
      if (current === navActive) return;
      if (navActive) { navActive.classList.remove("is-active"); navActive.removeAttribute("aria-current"); }
      navActive = current;
      if (current) {
        current.classList.add("is-active");
        current.setAttribute("aria-current", "true");
      }
    };
    window.addEventListener("scroll", function () {
      if (!navTick) { navTick = true; requestAnimationFrame(spy); }
    }, { passive: true });
    spy();
  }

  // Copiar datos para transferencia
  var bank = document.querySelector("[data-bank]");
  if (bank) {
    var copyStatus = bank.querySelector("[data-copy-status]");
    var copiarRespaldo = function (texto) {
      // Sin HTTPS o sin permiso: textarea temporal + execCommand
      var ta = document.createElement("textarea");
      ta.value = texto;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, texto.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok ? Promise.resolve() : Promise.reject();
    };
    var copiar = function (texto) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(texto).catch(function () { return copiarRespaldo(texto); });
      }
      return copiarRespaldo(texto);
    };
    var avisar = function (btn, mensaje) {
      copyStatus.textContent = mensaje;
      btn.classList.add("is-copied");
      clearTimeout(btn._copiado);
      btn._copiado = setTimeout(function () { btn.classList.remove("is-copied"); }, 1800);
    };
    var fallo = function () {
      copyStatus.textContent = "No se pudo copiar. Selecciona el dato y cópialo a mano.";
    };

    var copyBtns = Array.prototype.slice.call(bank.querySelectorAll("[data-copy]"));
    copyBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nombre = btn.getAttribute("data-copy-label");
        copiar(btn.getAttribute("data-copy")).then(function () { avisar(btn, nombre + " copiado"); }, fallo);
      });
    });
    var allBtn = bank.querySelector("[data-copy-all]");
    if (allBtn) {
      allBtn.addEventListener("click", function () {
        var texto = copyBtns.map(function (b) {
          return b.getAttribute("data-copy-label") + ": " + b.getAttribute("data-copy");
        }).join("\n");
        copiar(texto).then(function () { avisar(allBtn, "Datos de transferencia copiados"); }, fallo);
      });
    }
  }

  /* =======================================================
     Selector de nivel (Básica y Media)
     ======================================================= */
  document.querySelectorAll("[data-level-hub]").forEach(function (hub) {
    var tabs = Array.prototype.slice.call(hub.querySelectorAll('[role="tab"]'));

    function select(tab, moveFocus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (moveFocus) tab.focus();
      try { history.replaceState(null, "", "#" + tab.getAttribute("data-nivel")); } catch (e) {}
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (ev) {
        var next = null;
        if (ev.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (ev.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (ev.key === "Home") next = tabs[0];
        if (ev.key === "End") next = tabs[tabs.length - 1];
        if (next) { ev.preventDefault(); select(next, true); }
      });
    });

    // Abrir el nivel indicado en la dirección (#media, #electivos, #basica…)
    var hash = location.hash.replace("#", "");
    if (hash === "media" || hash === "electivos") select(hub.querySelector('[data-nivel="media"]'), false);
    if (hash === "electivos") {
      var target = document.getElementById("electivos");
      if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
    }
  });

  /* =======================================================
     Filtros por año y categoría (Noticias y Documentos)
     ======================================================= */
  document.querySelectorAll("[data-filters]").forEach(function (box) {
    var name = box.getAttribute("data-filters");
    var list = document.querySelector('[data-filter-list="' + name + '"]');
    var empty = document.querySelector('[data-filter-empty="' + name + '"]');
    if (!list) return;
    var items = Array.prototype.slice.call(list.children);
    var selects = Array.prototype.slice.call(box.querySelectorAll("select[data-filter]"));

    // Las opciones salen de los datos de cada tarjeta (data-anio, data-categoria)
    selects.forEach(function (sel) {
      var key = sel.getAttribute("data-filter");
      var values = [];
      items.forEach(function (it) {
        var v = (it.getAttribute("data-" + key) || "").trim();
        if (v && values.indexOf(v) === -1) values.push(v);
      });
      values.sort(function (a, b) { return key === "anio" ? b.localeCompare(a) : a.localeCompare(b, "es"); });
      values.forEach(function (v) {
        var opt = document.createElement("option");
        opt.value = v; opt.textContent = v;
        sel.appendChild(opt);
      });
      if (!values.length) sel.title = "Aún no hay publicaciones con este dato";
    });

    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = selects.every(function (sel) {
          return !sel.value || (it.getAttribute("data-" + sel.getAttribute("data-filter")) || "") === sel.value;
        });
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    selects.forEach(function (sel) { sel.addEventListener("change", apply); });
  });

  /* =======================================================
     Documentos: buscador por texto + categorías
     ======================================================= */
  var docsBox = document.querySelector("[data-docs]");
  if (docsBox) {
    var docsInput = docsBox.querySelector("[data-docs-search]");
    var docsEmpty = docsBox.querySelector("[data-docs-empty]");
    var docsStatus = docsBox.querySelector("[data-docs-status]");
    var docsChips = Array.prototype.slice.call(docsBox.querySelectorAll("[data-docs-chip]"));
    var docsCats = Array.prototype.slice.call(docsBox.querySelectorAll("[data-docs-cat]"));
    var docsCat = "";
    var sinTildes = function (t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
    var docsItems = Array.prototype.slice.call(docsBox.querySelectorAll("[data-docs-item]")).map(function (el) {
      return { el: el, cat: el.closest("[data-docs-cat]"), text: sinTildes(el.querySelector(".doc-item__info").textContent) };
    });

    var docsApply = function () {
      var words = sinTildes(docsInput.value.trim()).split(/\s+/).filter(Boolean);
      var total = 0;
      docsCats.forEach(function (cat) {
        var inCat = !docsCat || cat.getAttribute("data-docs-cat") === docsCat;
        var shown = 0;
        docsItems.forEach(function (it) {
          if (it.cat !== cat) return;
          var ok = inCat && words.every(function (w) { return it.text.indexOf(w) > -1; });
          it.el.hidden = !ok;
          if (ok) shown++;
        });
        cat.hidden = shown === 0;
        total += shown;
      });
      docsEmpty.hidden = total > 0;
      docsStatus.textContent = total === 1 ? "1 documento" : total + " documentos";
    };

    docsInput.addEventListener("input", docsApply);
    docsChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        docsCat = chip.getAttribute("data-docs-chip");
        docsChips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", String(on));
        });
        docsApply();
      });
    });
  }

  /* =======================================================
     Galería: las cuatro fotos giran en cascada y avanzan juntas
     (así nunca se repite una foto en pantalla)
     ======================================================= */
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var tiles = Array.prototype.slice.call(gallery.querySelectorAll(".flip-tile"));
    if (tiles.length < 2 || reduceMotion) return;
    var slides = tiles.map(function (t) {
      var img = t.querySelector("img");
      return { src: img.getAttribute("src"), alt: img.getAttribute("alt"), label: t.querySelector("figcaption").textContent };
    });
    var state = tiles.map(function (t, i) { return i; });
    var timer = null;

    function round() {
      tiles.forEach(function (t, i) { setTimeout(function () { flip(i); }, i * 160); });
    }

    function flip(i) {
      var tile = tiles[i];
      state[i] = (state[i] + 1) % slides.length;
      var s = slides[state[i]];
      tile.classList.add("is-flipping");
      setTimeout(function () {
        var img = tile.querySelector("img");
        img.src = s.src; img.alt = s.alt;
        tile.querySelector("figcaption").textContent = s.label;
        tile.classList.remove("is-flipping");
      }, 450);
    }

    function start() {
      if (timer) return;
      timer = setInterval(round, 5000);
    }
    function stop() { clearInterval(timer); timer = null; }

    // Solo gira mientras la galería está a la vista y nadie la apunta con el mouse
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.3 }).observe(gallery);
    } else { start(); }
    gallery.addEventListener("mouseenter", stop);
    gallery.addEventListener("mouseleave", start);
  });

  /* =======================================================
     Formulario de contacto (Web3Forms)
     Valida los campos y envía sin salir de la página.
     La clave de acceso se define en construir.py.
     ======================================================= */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("contact-status");
    var submitBtn = form.querySelector("[type=submit]");
    var submitText = submitBtn.textContent;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var FALLO = 'No pudimos enviarlo. Escríbenos a <a href="mailto:info@colegiosme.cl">info@colegiosme.cl</a>';

    function check(input) {
      var value = input.value.trim();
      var ok = input.type === "email" ? emailOk.test(value) : value.length > 0;
      var field = input.closest(".field");
      var error = document.getElementById(input.id + "-error");
      field.classList.toggle("is-invalid", !ok);
      field.classList.toggle("is-valid", ok);
      input.setAttribute("aria-invalid", String(!ok));
      if (error) {
        error.hidden = ok;
        if (!ok) input.setAttribute("aria-describedby", error.id); else input.removeAttribute("aria-describedby");
      }
      return ok;
    }

    function avisar(html, error) {
      status.hidden = false;
      status.className = "form-card__status" + (error ? " is-error" : " is-ok");
      status.innerHTML = html;
    }

    var inputs = Array.prototype.slice.call(form.querySelectorAll("[required]"));
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value.trim()) check(input); });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("is-invalid")) check(input);
      });
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var firstBad = null;
      inputs.forEach(function (input) { if (!check(input) && !firstBad) firstBad = input; });
      if (firstBad) {
        avisar("Revisa los campos marcados en rojo.", true);
        (firstBad._proxy || firstBad).focus();
        return;
      }
      var datos = {};
      new FormData(form).forEach(function (v, k) { datos[k] = v; });
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando…";
      form.setAttribute("aria-busy", "true");
      status.hidden = true;

      var listo = function (ok) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitText;
        form.removeAttribute("aria-busy");
        if (ok) {
          form.reset();
          form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("is-valid", "is-invalid"); });
          avisar("¡Gracias! Recibimos tu mensaje.", false);
        } else {
          avisar(FALLO, true);
        }
      };

      // Sin clave configurada no se intenta el envío
      if (!datos.access_key || datos.access_key === "WEB3FORMS_ACCESS_KEY") { listo(false); return; }

      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(datos)
      })
        .then(function (res) { return res.json().then(function (j) { return res.ok && j && j.success; }); })
        .then(listo, function () { listo(false); });
    });
  }

  /* =======================================================
     Buscador del sitio (busqueda.html)
     ======================================================= */
  var searchList = document.querySelector("[data-search-list]");
  if (searchList && window.SME_INDICE) {
    var params = new URLSearchParams(location.search);
    var q = (params.get("q") || "").trim();
    var input = document.getElementById("q-pagina");
    var resultsBox = document.querySelector("[data-search-results]");
    var emptyBox = document.querySelector("[data-search-empty]");
    var count = document.querySelector("[data-search-count]");
    var title = document.querySelector("[data-search-title]");
    var lead = document.querySelector("[data-search-lead]");
    var heading = document.querySelector("[data-search-heading]");
    if (input) input.value = q;

    var norm = function (s) {
      return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    };
    var escapeHtml = function (s) {
      return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
    };

    if (q) {
      var terms = norm(q).split(/\s+/).filter(function (t) { return t.length > 1; });
      var results = [];
      window.SME_INDICE.forEach(function (page) {
        var hayTitle = norm(page.titulo);
        var hay = norm(page.titulo + " " + page.descripcion + " " + page.texto);
        var score = 0;
        var all = terms.every(function (t) {
          var n = hay.split(t).length - 1;
          if (!n) return false;
          score += n + (hayTitle.indexOf(t) > -1 ? 10 : 0);
          return true;
        });
        if (all && terms.length) results.push({ page: page, score: score });
      });
      results.sort(function (a, b) { return b.score - a.score; });

      if (results.length) {
        resultsBox.hidden = false;
        count.textContent = results.length === 1 ? "1 resultado para «" + q + "»." : results.length + " resultados para «" + q + "».";
        results.forEach(function (r) {
          var p = r.page;
          // Extracto alrededor de la primera coincidencia
          var plain = p.texto;
          var idx = norm(plain).indexOf(terms[0]);
          var from = Math.max(0, idx - 80);
          var excerpt = (from > 0 ? "…" : "") + plain.slice(from, from + 220) + (plain.length > from + 220 ? "…" : "");
          var safe = escapeHtml(excerpt);
          terms.forEach(function (t) {
            var re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
            safe = safe.replace(re, "<mark>$1</mark>");
          });
          var a = document.createElement("a");
          a.className = "result-card";
          a.href = p.url;
          a.innerHTML = '<span class="result-card__title">' + escapeHtml(p.titulo) + "</span>" +
            '<span class="result-card__text">' + safe + "</span>";
          searchList.appendChild(a);
        });
      } else {
        emptyBox.hidden = false;
        if (title) title.textContent = "Sin resultados";
        if (lead) lead.textContent = "No encontramos coincidencias para «" + q + "».";
        if (heading) heading.textContent = "Buscar nuevamente";
        document.title = "Sin resultados · Colegio Santa Margarita de Escocia";
      }
    } else if (input) {
      input.focus();
    }
  }

  /* =======================================================
     Pizarra: pizarra limpia si no hay avisos
     ======================================================= */
  document.querySelectorAll("[data-board]").forEach(function (board) {
    var cards = board.querySelectorAll(".board-card");
    var empty = board.querySelector("[data-board-empty]");
    var count = board.querySelector("[data-board-count]");
    if (empty) empty.hidden = cards.length > 0;
    if (count) count.textContent = cards.length === 1 ? "1 aviso" : cards.length > 1 ? cards.length + " avisos" : "";
  });

  /* =======================================================
     Noticias: si una foto del medio no carga, queda la ilustración
     ======================================================= */
  document.querySelectorAll("[data-news-img]").forEach(function (img) {
    function fail() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail);
  });

  /* =======================================================
     Noticias del Inicio: se ven de a 3 y rotan solas
     (cada 9 s, solo a la vista y sin el mouse encima;
     nunca si la persona pidió reducir el movimiento)
     ======================================================= */
  document.querySelectorAll("[data-rotator]").forEach(function (box) {
    var size = parseInt(box.getAttribute("data-rotator"), 10) || 3;
    var items = Array.prototype.slice.call(box.children);
    var groups = Math.ceil(items.length / size);
    if (groups < 2) return;
    var current = 0, timer = null, visible = false, hover = false;
    var dotsBox = box.parentNode.querySelector("[data-rotator-dots]");
    var dots = [];

    function show(g, animate) {
      g = (g + groups) % groups;
      function swap() {
        items.forEach(function (it, n) {
          var on = Math.floor(n / size) === g;
          it.hidden = !on;
          if (on) it.classList.add("is-visible", "is-done");
        });
        dots.forEach(function (d, n) { d.setAttribute("aria-current", String(n === g)); });
        current = g;
      }
      if (animate && !reduceMotion) {
        box.classList.add("is-swapping");
        setTimeout(function () { swap(); box.classList.remove("is-swapping"); }, 450);
      } else { swap(); }
    }

    if (dotsBox) {
      for (var g = 0; g < groups; g++) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "news-dot";
        b.setAttribute("aria-label", "Ver noticias " + (g * size + 1) + " a " + Math.min(items.length, (g + 1) * size));
        (function (n) { b.addEventListener("click", function () { show(n, true); restart(); }); })(g);
        dotsBox.appendChild(b); dots.push(b);
      }
    }

    function tick() { if (visible && !hover) show(current + 1, true); }
    function restart() { clearInterval(timer); timer = reduceMotion ? null : setInterval(tick, 9000); }

    box.addEventListener("mouseenter", function () { hover = true; });
    box.addEventListener("mouseleave", function () { hover = false; });
    box.addEventListener("focusin", function () { hover = true; });
    box.addEventListener("focusout", function () { hover = false; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.35 }).observe(box);
    } else { visible = true; }

    show(0, false);
    restart();
  });

  /* =======================================================
     Año del pie de página
     ======================================================= */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* =======================================================
     Animaciones al aparecer en pantalla
     Cada elemento aparece una sola vez y luego queda quieto.
     La lista es la misma que en diseno.css.
     ======================================================= */
  var REVELAR = ".section__title, .section__lead, .section__note, .section__body, .eyebrow, .subsection__title, " +
    ".grid > *, .modules > *, .doc-list > *, .event-list > *, .steps > *, .soft-grid > *, .result-list > *, .gallery > *, " +
    ".contact-grid > *, .contact-cards > *, .mv-card, .panel, .board, .resource-block, .process__step, .data-table, .alert, .info-box, .mv__block, .mv__img, " +
    ".filters, .level-hub__intro, .cta, .collage-intro__side, .search-bar--wide, .btn--block, .article-img, .doc-card--single, " +
    ".dl-grid > *, .price-grid > *, .checklist > *, .cal-table, .bank, .pay__side, " +
    ".chips, .docs-grid > *, .docs-link, .contact-summary, .course-board";

  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    requestAnimationFrame(step);
  }

  if (root.classList.contains("js-motion")) {
    window.SME_MOTION = true;
    var items = Array.prototype.slice.call(document.querySelectorAll(REVELAR))
      .filter(function (el) { return !el.closest(".site-header, .page-header, .hero, .footer"); });

    // Retraso escalonado entre hermanos (máximo 6 pasos)
    items.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (s) { return items.indexOf(s) > -1; });
      el.style.setProperty("--i", Math.min(sibs.indexOf(el), 6));
    });

    // Collage: cada foto con su propio retraso para que se descubran en cascada
    var collages = Array.prototype.slice.call(document.querySelectorAll("[data-collage]"));
    collages.forEach(function (c) {
      Array.prototype.forEach.call(c.children, function (fig, i) { fig.style.setProperty("--i", i); });
    });

    var targets = items.concat(collages);

    function show(el) {
      el.classList.add("is-visible");
      el.querySelectorAll("[data-count]").forEach(countUp);
      // Terminada la animación se libera la capa reservada en la tarjeta gráfica
      setTimeout(function () { el.classList.add("is-done"); }, 2200);
    }

    // Lo que ya está a la vista al cargar aparece de inmediato (con su escalonado)
    var vh = window.innerHeight;
    targets = targets.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width && r.top < vh * 0.94 && r.bottom > 0) { show(el); return false; }
      return true;
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(show);
    }
  }

  /* =========================================================
     Foto ampliada (Comunidad): toca una foto del collage y se ve completa
     ========================================================= */
  var lbBox = document.querySelector("[data-lightbox]");
  if (lbBox && typeof HTMLDialogElement === "function") {
    var lbBtns = Array.prototype.slice.call(lbBox.querySelectorAll(".collage__btn"));
    var lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.setAttribute("aria-label", "Foto ampliada");
    var ICO_X = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var ICO_L = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    var ICO_R = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    lb.innerHTML =
      '<p class="lightbox__count num" aria-live="polite"></p>' +
      '<figure class="lightbox__fig"><img class="lightbox__img" alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Foto anterior">' + ICO_L + '</button>' +
      '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Foto siguiente">' + ICO_R + '</button>' +
      '<button class="lightbox__close" type="button" aria-label="Cerrar foto">' + ICO_X + '</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector(".lightbox__img");
    var lbCap = lb.querySelector(".lightbox__cap");
    var lbCount = lb.querySelector(".lightbox__count");
    var lbIdx = 0;
    var lbFrom = null;
    var lbKeyboard = false;

    function lbShow(i) {
      lbIdx = (i + lbBtns.length) % lbBtns.length;
      var src = lbBtns[lbIdx].querySelector("img");
      lbImg.classList.add("is-changing");
      var swap = function () {
        lbImg.src = src.currentSrc || src.src;
        lbImg.alt = src.alt;
        lbCap.textContent = src.alt;
        lbCount.textContent = (lbIdx + 1) + " / " + lbBtns.length;
        lbImg.classList.remove("is-changing");
      };
      if (lb.open) setTimeout(swap, 160); else swap();
    }
    function lbOpen(i) {
      lbFrom = lbBtns[i];
      lbShow(i);
      lb.showModal();
      document.body.classList.add("is-locked");
      requestAnimationFrame(function () { lb.classList.add("is-open"); });
    }
    function lbClose() {
      lb.classList.remove("is-open");
      setTimeout(function () {
        if (lb.open) lb.close();
      }, 220);
    }
    lb.addEventListener("close", function () {
      lb.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      if (lbFrom) {
        try { lbFrom.focus({ preventScroll: true, focusVisible: lbKeyboard }); } catch (e) { lbFrom.focus(); }
      }
    });
    lb.addEventListener("cancel", function (ev) { ev.preventDefault(); lbClose(); });
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb || ev.target.classList.contains("lightbox__fig")) lbClose();
    });
    lb.querySelector(".lightbox__close").addEventListener("click", lbClose);
    lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { lbShow(lbIdx - 1); });
    lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { lbShow(lbIdx + 1); });
    lb.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { ev.preventDefault(); lbShow(lbIdx - 1); }
      if (ev.key === "ArrowRight") { ev.preventDefault(); lbShow(lbIdx + 1); }
    });
    // Deslizar con el dedo para pasar de foto
    var lbX = null;
    lb.addEventListener("touchstart", function (ev) { lbX = ev.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (ev) {
      if (lbX === null) return;
      var dx = ev.changedTouches[0].clientX - lbX;
      if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
      lbX = null;
    });
    // Doble toque o doble clic dentro de la foto ampliada: no hace zoom
    lb.addEventListener("dblclick", function (ev) { ev.preventDefault(); });
    lbBtns.forEach(function (b, i) {
      b.addEventListener("click", function (ev) {
        lbKeyboard = ev.detail === 0; // 0 = se abrió con teclado
        var fig = b.parentNode;
        fig.classList.remove("is-pressed");
        void fig.offsetWidth;
        fig.classList.add("is-pressed");
        setTimeout(function () { fig.classList.remove("is-pressed"); }, 450);
        setTimeout(function () { lbOpen(i); }, 160);
      });
    });
  }

  /* =========================================================
     Lista plegable de cursos (Básica y Media): uno abierto a la vez
     ========================================================= */
  document.querySelectorAll("[data-accordion]").forEach(function (list) {
    var toggles = Array.prototype.slice.call(list.querySelectorAll(".course-toggle"));
    function setOpen(btn, open) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (panel) panel.classList.toggle("is-open", open);
    }
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") !== "true";
        toggles.forEach(function (other) { if (other !== btn) setOpen(other, false); });
        setOpen(btn, open);
      });
    });
  });

  /* =========================================================
     Listas desplegables del formulario (Motivo): misma estética del sitio.
     El <select> original sigue en la página (oculto) y es el que se envía.
     ========================================================= */
  Array.prototype.slice.call(document.querySelectorAll(".select--field select")).forEach(function (sel, n) {
    var wrap = sel.parentNode;
    var opts = Array.prototype.slice.call(sel.options);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "field__input pick__btn";
    btn.id = sel.id + "-btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    var list = document.createElement("ul");
    list.className = "pick__list";
    list.id = sel.id + "-lista";
    list.setAttribute("role", "listbox");
    list.tabIndex = -1;
    btn.setAttribute("aria-controls", list.id);
    var items = [];
    opts.forEach(function (o, i) {
      if (!o.value) return;
      var li = document.createElement("li");
      li.className = "pick__opt";
      li.id = sel.id + "-op-" + i;
      li.setAttribute("role", "option");
      li.setAttribute("data-value", o.value);
      li.innerHTML = '<span></span><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
      li.firstChild.textContent = o.textContent;
      list.appendChild(li);
      items.push(li);
    });
    var placeholder = opts[0] && !opts[0].value ? opts[0].textContent : "";
    sel.classList.add("pick__native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel._proxy = btn;
    wrap.classList.add("pick");
    wrap.appendChild(btn);
    wrap.appendChild(list);
    var label = document.querySelector('label[for="' + sel.id + '"]');
    if (label) {
      if (!label.id) label.id = sel.id + "-label";
      label.htmlFor = btn.id;
      list.setAttribute("aria-labelledby", label.id);
    }
    var active = -1;

    function pintar() {
      var val = sel.value;
      btn.innerHTML = '<span class="pick__value"></span><svg class="pick__chev" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      btn.firstChild.textContent = val ? sel.options[sel.selectedIndex].textContent : placeholder;
      btn.firstChild.id = sel.id + "-valor";
      if (label) btn.setAttribute("aria-labelledby", label.id + " " + btn.firstChild.id);
      btn.classList.toggle("is-empty", !val);
      items.forEach(function (li) { li.setAttribute("aria-selected", li.getAttribute("data-value") === val ? "true" : "false"); });
      btn.setAttribute("aria-invalid", sel.getAttribute("aria-invalid") || "false");
    }
    function marcar(i) {
      active = i;
      items.forEach(function (li, k) { li.classList.toggle("is-active", k === i); });
      if (i >= 0) list.setAttribute("aria-activedescendant", items[i].id);
    }
    function abrir() {
      wrap.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      var cur = -1;
      items.forEach(function (li, k) { if (li.getAttribute("aria-selected") === "true") cur = k; });
      marcar(cur < 0 ? 0 : cur);
      list.focus({ preventScroll: true });
    }
    function cerrar(devolverFoco) {
      if (!wrap.classList.contains("is-open")) return;
      wrap.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      if (devolverFoco) btn.focus({ preventScroll: true });
    }
    function elegir(i) {
      sel.value = items[i].getAttribute("data-value");
      sel.dispatchEvent(new Event("input", { bubbles: true }));
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      pintar();
      cerrar(true);
    }

    btn.addEventListener("click", function () {
      if (wrap.classList.contains("is-open")) cerrar(true); else abrir();
    });
    btn.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); abrir(); }
    });
    list.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); marcar(Math.min(items.length - 1, active + 1)); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); marcar(Math.max(0, active - 1)); }
      else if (ev.key === "Home") { ev.preventDefault(); marcar(0); }
      else if (ev.key === "End") { ev.preventDefault(); marcar(items.length - 1); }
      else if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); if (active >= 0) elegir(active); }
      else if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); cerrar(true); }
      else if (ev.key === "Tab") { cerrar(false); }
    });
    items.forEach(function (li, k) {
      li.addEventListener("mousemove", function () { if (active !== k) marcar(k); });
      li.addEventListener("click", function () { elegir(k); });
    });
    document.addEventListener("pointerdown", function (ev) {
      if (!wrap.contains(ev.target)) cerrar(false);
    });
    list.addEventListener("blur", function () {
      setTimeout(function () { if (!wrap.contains(document.activeElement)) cerrar(false); }, 0);
    });
    // Al marcar el error o limpiar el formulario, el botón se actualiza
    new MutationObserver(pintar).observe(sel, { attributes: true, attributeFilter: ["aria-invalid"] });
    if (sel.form) sel.form.addEventListener("reset", function () { setTimeout(pintar, 0); });
    pintar();
  });

})();
