(function () {
  "use strict";

  var hasGsap = typeof window.gsap !== "undefined";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var animate = hasGsap && !reduce;
  var hasST = animate && typeof window.ScrollTrigger !== "undefined";
  var hasSplit = animate && typeof window.SplitText !== "undefined";
  var hasMotion = animate && typeof window.MotionPathPlugin !== "undefined";
  var hasScramble = animate && typeof window.ScrambleTextPlugin !== "undefined";

  if (hasGsap) {
    var plugins = [];
    if (typeof window.ScrollTrigger !== "undefined") plugins.push(ScrollTrigger);
    if (hasSplit) plugins.push(SplitText);
    if (hasMotion) plugins.push(MotionPathPlugin);
    if (hasScramble) plugins.push(ScrambleTextPlugin);
    if (plugins.length) gsap.registerPlugin.apply(gsap, plugins);
  }

  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var suave = reduce ? "auto" : "smooth";

  /* ================= Navegación (ambas páginas) ================= */
  var nav = $("nav");
  var menu = $("menu");
  var menuBtn = $("menuBtn");

  window.addEventListener("scroll", function () {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  function cerrarMenu() {
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menú";
  }
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Cerrar" : "Menú";
    if (open && animate) {
      gsap.from($$("a", menu), { y: -10, opacity: 0, stagger: 0.05, duration: 0.3, ease: "power2.out" });
    }
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && menu.classList.contains("is-open")) cerrarMenu();
  });

  /* ================= Animaciones comunes ================= */
  function revelarTitulos(selector) {
    if (!hasSplit || !hasST) return;
    $$(selector).forEach(function (el) {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: function (self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.09,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true }
          });
        }
      });
    });
  }

  function aparecer(selector, opciones) {
    if (!hasST) return;
    opciones = opciones || {};
    $$(selector).forEach(function (el) {
      gsap.from(el, {
        y: opciones.y === undefined ? 36 : opciones.y,
        opacity: 0,
        duration: opciones.duration || 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: opciones.start || "top 88%", once: true }
      });
    });
  }

  function aparecerEnGrupo(contenedor, hijos, opciones) {
    if (!hasST) return;
    opciones = opciones || {};
    $$(contenedor).forEach(function (box) {
      var items = $$(hijos, box);
      if (!items.length) return;
      gsap.from(items, {
        y: opciones.y === undefined ? 40 : opciones.y,
        opacity: 0,
        duration: opciones.duration || 0.75,
        stagger: opciones.stagger || 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: box, start: opciones.start || "top 82%", once: true }
      });
    });
  }

  /* ================= Arranque por página ================= */
  if ($("tripForm")) iniciarPrincipal();
  if (document.body.classList.contains("page-empresa")) iniciarEmpresa();

  /* ================= Página principal ================= */
  function iniciarPrincipal() {
    var form = $("tripForm");
    var IMG = function (id, w) {
      return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1200) + "&q=70&auto=format&fit=crop";
    };

    var PAQUETES = {
      escape: { nombre: "Mystery Escape", precio: 6499, dias: "3 días · 2 noches" },
      secret: { nombre: "Secret Adventure", precio: 8999, dias: "4 días · 3 noches" },
      unknown: { nombre: "Unknown Destination", precio: 12005, dias: "5 días · 4 noches" },
      premium: { nombre: "Premium Surprise", precio: 18999, dias: "7 días · 6 noches" }
    };

    var DESTINOS = {
      aventura: [
        { nombre: "Barrancas del Cobre, Chihuahua", foto: "1765434941022-d96e5975d4e3", alt: "Vía del tren entre montañas y barrancas", texto: "Cañones más profundos que el Gran Cañón, un recorrido en el tren Chepe y miradores colgados sobre el vacío." },
        { nombre: "Huasteca Potosina, San Luis Potosí", foto: "1634433153947-30099fd27f06", alt: "Cascada de agua turquesa entre la selva", texto: "Ríos turquesa, la cascada de Tamul en lancha y saltos en las cascadas de Micos." },
        { nombre: "Valle de Bravo, Estado de México", foto: "1659553761498-6a8728fbf281", alt: "Pueblo entre montañas cubiertas de bosque", texto: "Vuelo en parapente sobre el lago, bosque de pinos y un pueblo mágico de calles empedradas." },
        { nombre: "Islas Marietas, Nayarit", foto: "1772082060471-349b2036303c", alt: "Isla verde con un cráter junto al mar", texto: "Nadas por un túnel natural hasta la Playa Escondida, una playa dentro de un cráter en medio del mar." },
        { nombre: "Cenotes de Yucatán", foto: "1686338540664-6c7651a78daa", alt: "Cenote de agua oscura con raíces colgando", texto: "Bajas a cenotes rodeados de raíces colgantes, nadas en agua cristalina y recorres la ruta en bicicleta." }
      ],
      relajacion: [
        { nombre: "Bacalar, Quintana Roo", foto: "1729563475971-596608abde22", alt: "Laguna de varios tonos de azul vista desde arriba", texto: "La laguna de los siete colores: agua tranquila, kayak al amanecer y cabañas frente al agua." },
        { nombre: "Holbox, Quintana Roo", foto: "1618245318763-a15156d6b23c", alt: "Playa de arena blanca con palmeras y palapas", texto: "Una isla sin coches, calles de arena, flamencos y atardeceres en la orilla." },
        { nombre: "Sayulita, Nayarit", foto: "1747338611027-9997d54d1bd0", alt: "Palmeras en una playa bajo un cielo nublado", texto: "Pueblo de surfistas con playa tranquila, clases de surf para principiantes y atardeceres en la arena." },
        { nombre: "Isla Mujeres, Quintana Roo", foto: "1772657158522-d55df48e3542", alt: "Olas turquesas contra una costa rocosa", texto: "Agua turquesa, carrito de golf para recorrer la isla y Playa Norte, una de las más tranquilas del Caribe." },
        { nombre: "Mazunte, Oaxaca", foto: "1591853082864-dc81bfbdeb92", alt: "Atardecer sobre el mar junto a una montaña", texto: "Playa sin prisa, hamacas, comida del mar y el atardecer desde Punta Cometa." }
      ],
      cultura: [
        { nombre: "Oaxaca de Juárez, Oaxaca", foto: "1763821530010-89534ec80d19", alt: "Calle con papel picado de colores", texto: "Calles con papel picado, mercados, mole, mezcal y el templo de Santo Domingo." },
        { nombre: "Guanajuato, Guanajuato", foto: "1657691308877-19ddae2b6eee", alt: "Casas de colores en las laderas de una ciudad", texto: "Callejones, túneles bajo la ciudad, casas de colores y callejoneadas por la noche." },
        { nombre: "San Miguel de Allende, Guanajuato", foto: "1739582766996-15122a4022b5", alt: "Parroquia de cantera rosa sobre los techos de la ciudad", texto: "La Parroquia de cantera rosa, galerías de arte, terrazas y calles coloniales." },
        { nombre: "Mérida, Yucatán", foto: "1700264120929-11e7420a7082", alt: "Calle empedrada con casas amarillas", texto: "La Ciudad Blanca: casonas coloniales, cochinita pibil, el Paseo de Montejo y zonas mayas cercanas." },
        { nombre: "San Cristóbal de las Casas, Chiapas", foto: "1705670195825-5c286709a5aa", alt: "Calle peatonal con casas de colores", texto: "Pueblo en las montañas con mercados de artesanía, café de Chiapas y tradiciones de los pueblos tsotsiles." }
      ],
      naturaleza: [
        { nombre: "Cañón del Sumidero, Chiapas", foto: "1762316152162-531d7114d959", alt: "Río entre paredes altas de roca", texto: "Paredes de más de mil metros que recorres en lancha, con cocodrilos y monos en la orilla." },
        { nombre: "Palenque, Chiapas", foto: "1547996807-75e34d9e1e53", alt: "Templo maya entre la selva", texto: "Templos mayas rodeados de selva y las cascadas de Agua Azul y Misol-Ha." },
        { nombre: "Hierve el Agua, Oaxaca", foto: "1675520745683-07cc407da44b", alt: "Pozas naturales al borde de un acantilado", texto: "Cascadas de piedra que parecen congeladas y pozas naturales al borde del acantilado." },
        { nombre: "Santuario de la Mariposa Monarca, Michoacán", foto: "1672088365490-e4f4d294c70b", alt: "Mariposas monarca sobre hojas verdes", texto: "Millones de mariposas monarca cubren los árboles del bosque. Solo se ven de noviembre a marzo.", meses: [10, 11, 0, 1, 2] },
        { nombre: "Bahía de Banderas, Nayarit", foto: "1709000353177-c4f086b81dbf", alt: "Cola de ballena saliendo del mar", texto: "Avistamiento de ballenas jorobadas que llegan a tener a sus crías. Temporada de diciembre a marzo.", meses: [11, 0, 1, 2] }
      ]
    };

    /* Bolsa por tipo: salen los 5 destinos en orden al azar antes de repetir,
       y nunca sale dos veces seguidas el mismo, aunque elijas lo mismo. */
    var memoria = {};
    function guardar(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { memoria[k] = v; } }
    function leer(k) {
      try { var v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return memoria[k] === undefined ? null : memoria[k]; }
    }
    function barajar(a) {
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
    function enTemporada(d, salida) {
      return !d.meses || d.meses.indexOf(salida.getMonth()) !== -1;
    }
    function siguienteDestino(tipo, salida) {
      var lista = DESTINOS[tipo];
      var kb = "mt-bolsa-" + tipo, ku = "mt-ultimo-" + tipo;
      var bolsa = leer(kb) || [];
      var ultimo = leer(ku);
      var validos = lista.map(function (_, i) { return i; }).filter(function (i) { return enTemporada(lista[i], salida); });
      // Toma el primero de la bolsa que esté en temporada para esa fecha
      var pos = -1;
      for (var k = 0; k < bolsa.length; k++) {
        if (validos.indexOf(bolsa[k]) !== -1 && (bolsa[k] !== ultimo || validos.length === 1)) { pos = k; break; }
      }
      if (pos === -1) {
        bolsa = barajar(validos.slice());
        if (bolsa[0] === ultimo && bolsa.length > 1) bolsa.push(bolsa.shift());
        pos = 0;
      }
      var idx = bolsa.splice(pos, 1)[0];
      guardar(kb, bolsa);
      guardar(ku, idx);
      return lista[idx];
    }

    var pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
    var fmtFecha = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var fmtCorta = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric" });

    /* ---------- Hero ---------- */
    if (animate) {
      document.documentElement.classList.add("js-motion");
      var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-img", { scale: 1.12, duration: 2.4, ease: "power2.out" }, 0);
      var titulo = document.querySelector(".hero-title");
      gsap.set(titulo, { opacity: 1 });
      if (hasSplit) {
        var partes = SplitText.create(titulo, { type: "words,lines", mask: "lines" });
        tl.from(partes.words, { yPercent: 115, duration: 1, stagger: 0.08, ease: "power4.out" }, 0.2);
      } else {
        tl.from(titulo, { y: 28, opacity: 0, duration: 1 }, 0.2);
      }
      tl.fromTo(".hero-lede", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.6)
        .fromTo(".hero-fact", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, 0.75)
        .fromTo(".hero-actions", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, 0.85);

      if (hasMotion) {
        gsap.set("#flightPath", { opacity: 0 });
        tl.to("#flightPath", { opacity: 1, duration: 1.2 }, 0.9);
        var vuelo = gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 1.2 });
        vuelo.set("#flightPlane", { opacity: 0 })
          .to("#flightPlane", {
            duration: 7,
            ease: "power1.inOut",
            motionPath: { path: "#flightPath", align: "#flightPath", alignOrigin: [0.5, 0.5], autoRotate: true }
          }, 0)
          .to("#flightPlane", { opacity: 1, duration: 0.6 }, 0)
          .to("#flightPlane", { opacity: 0, duration: 0.6 }, 6.4);
      }

      if (hasST) {
        gsap.to(".hero-img", {
          yPercent: 14, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
        });
        gsap.to(".hero-body", {
          y: -60, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "30% top", end: "bottom top", scrub: true }
        });
      }
    }

    /* ---------- Secciones ---------- */
    revelarTitulos(".sec h2, .close h2");
    aparecer(".sec .lede", { y: 20 });
    aparecerEnGrupo(".steps", "li", { stagger: 0.12 });
    if (hasST) {
      gsap.from(".step-n", {
        scale: 0.3, rotation: -25, opacity: 0, duration: 0.7, stagger: 0.12, ease: "back.out(2.2)",
        scrollTrigger: { trigger: ".steps", start: "top 82%", once: true }
      });
      $$(".ticket").forEach(function (t, i) {
        gsap.timeline({ scrollTrigger: { trigger: t, start: "top 88%", once: true } })
          .from(t, { x: i % 2 ? 70 : -70, opacity: 0, duration: 0.9, ease: "power3.out" })
          .from(t.querySelector(".ticket-photo img"), { scale: 1.25, duration: 1.4, ease: "power2.out" }, 0)
          .from(t.querySelector(".price"), { y: 16, opacity: 0, duration: 0.5 }, 0.35)
          .from(t.querySelector(".ticket-stub .btn"), { scale: 0.5, opacity: 0, duration: 0.5, ease: "back.out(2.5)" }, 0.5);
      });
      aparecerEnGrupo(".choice-grid", ".choice", { y: 24, stagger: 0.06, duration: 0.55, start: "top 88%" });
      aparecer(".form-row, .form-total", { y: 20 });
      gsap.to(".close-img", {
        yPercent: 12, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: ".close", start: "top bottom", end: "bottom top", scrub: true }
      });
      aparecer(".close .btn", { y: 20, start: "top 92%" });
    }

    /* ---------- Formulario ---------- */
    var fecha = $("fecha");
    var personasOut = $("personas");
    var menos = $("menos");
    var mas = $("mas");
    var totalEl = $("total");
    var personas = 2;
    var totalAnterior = 0;

    function isoLocal(d) {
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return d.getFullYear() + "-" + m + "-" + day;
    }
    function parseLocal(s) {
      var p = s.split("-");
      return new Date(+p[0], +p[1] - 1, +p[2]);
    }
    var manana = new Date();
    manana.setHours(0, 0, 0, 0);
    manana.setDate(manana.getDate() + 1);
    var limite = new Date(manana);
    limite.setFullYear(limite.getFullYear() + 5);
    fecha.min = isoLocal(manana);
    fecha.max = isoLocal(limite);

    // Devuelve la fecha si es válida; si no, muestra por qué y devuelve null
    function revisarFecha(mostrar) {
      var err = $("err-fecha");
      var v = fecha.value;
      var msg = "";
      var d = null;
      if (!v) {
        msg = "Elige tu fecha de salida.";
      } else {
        d = parseLocal(v);
        if (isNaN(d.getTime()) || d.getFullYear() < 1000) { msg = "Esa fecha no es válida. Elígela en el calendario."; d = null; }
        else if (d < manana) { msg = "Esa fecha ya pasó o es hoy. Elige una a partir de mañana, " + fmtCorta.format(manana) + "."; d = null; }
        else if (d > limite) { msg = "Solo reservamos con hasta cinco años de anticipación: elige una fecha antes del " + fmtCorta.format(limite) + "."; d = null; }
      }
      if (d) { err.hidden = true; fecha.removeAttribute("aria-invalid"); }
      else if (mostrar) {
        err.textContent = msg;
        err.hidden = false;
        fecha.setAttribute("aria-invalid", "true");
        if (animate) gsap.fromTo(err, { y: -6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, overwrite: true });
      }
      return d;
    }
    fecha.addEventListener("change", function () { revisarFecha(!!fecha.value); });
    fecha.addEventListener("blur", function () { if (fecha.value) revisarFecha(true); });

    function valor(nombre) {
      var el = form.querySelector('input[name="' + nombre + '"]:checked');
      return el ? el.value : null;
    }

    function actualizarTotal() {
      var pk = valor("paquete");
      personasOut.textContent = personas;
      menos.disabled = personas <= 1;
      mas.disabled = personas >= 6;
      totalEl.classList.toggle("is-empty", !pk);
      if (!pk) { totalEl.textContent = "Elige un paquete"; totalAnterior = 0; return; }
      var nuevo = PAQUETES[pk].precio * personas;
      if (animate && totalAnterior && totalAnterior !== nuevo) {
        var obj = { v: totalAnterior };
        gsap.to(obj, {
          v: nuevo, duration: 0.5, ease: "power2.out",
          onUpdate: function () { totalEl.textContent = pesos.format(Math.round(obj.v)); }
        });
        gsap.fromTo(totalEl, { scale: 1.12 }, { scale: 1, duration: 0.4, ease: "power2.out" });
      } else {
        totalEl.textContent = pesos.format(nuevo);
      }
      totalAnterior = nuevo;
    }

    function pulso(el) {
      if (animate) gsap.fromTo(el, { scale: 0.8 }, { scale: 1, duration: 0.35, ease: "back.out(3)" });
    }
    menos.addEventListener("click", function () { if (personas > 1) { personas--; actualizarTotal(); pulso(personasOut); } });
    mas.addEventListener("click", function () { if (personas < 6) { personas++; actualizarTotal(); pulso(personasOut); } });
    form.addEventListener("change", function (e) {
      actualizarTotal();
      if (e.target.name && e.target.name !== "fecha") ocultarError(e.target.name);
      if (animate && e.target.type === "radio") {
        gsap.fromTo(e.target.nextElementSibling, { scale: 0.96 }, { scale: 1, duration: 0.35, ease: "back.out(3)" });
      }
    });

    function mostrarError(campo) {
      var el = $("err-" + campo);
      el.hidden = false;
      if (animate) gsap.fromTo(el, { y: -6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, overwrite: true });
    }
    function ocultarError(campo) { var el = $("err-" + campo); if (el) el.hidden = true; }

    $$("[data-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var radio = form.querySelector('input[name="paquete"][value="' + btn.dataset.pick + '"]');
        radio.checked = true;
        ocultarError("paquete");
        actualizarTotal();
        $("descubre").scrollIntoView({ behavior: suave });
        if (animate) {
          gsap.fromTo(radio.nextElementSibling, { boxShadow: "0 0 0 0 rgba(165,50,31,.9)" },
            { boxShadow: "0 0 0 12px rgba(165,50,31,0)", duration: 1.1, delay: 0.7, ease: "power2.out", clearProps: "boxShadow" });
        }
      });
    });

    /* ---------- Sobre ---------- */
    var stage = $("stage");
    var envelope = $("envelope");
    var flap = $("envFlap");
    var seal = $("envSeal");
    var card = $("envCard");
    var hint = $("stageHint");
    var reveal = $("reveal");
    var abriendo = false;
    var flotar = null;
    var destinoActual = null;

    function empezarFlotar() {
      if (!animate) return;
      flotar = gsap.to(envelope, { y: -10, rotation: -1.2, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    }
    empezarFlotar();

    function codigo() {
      var abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      var s = "";
      for (var i = 0; i < 4; i++) s += abc[Math.floor(Math.random() * abc.length)];
      return "MT-" + s;
    }

    function llenar(tipo, pk, salida) {
      var d = siguienteDestino(tipo, salida);
      destinoActual = d;
      var paquete = PAQUETES[pk];
      var sobre = new Date(salida);
      sobre.setDate(sobre.getDate() - 1);

      var img = $("revealImg");
      img.src = IMG(d.foto, 1200);
      img.alt = d.alt;
      $("revealName").textContent = hasScramble ? " " : d.nombre;
      $("revealText").textContent = d.texto;
      $("rPaquete").textContent = paquete.nombre + " · " + paquete.dias;
      $("rSalida").textContent = fmtFecha.format(salida);
      $("rPersonas").textContent = personas + (personas === 1 ? " persona" : " personas");
      $("rTotal").textContent = pesos.format(paquete.precio * personas);
      $("rCodigo").textContent = codigo();
      $("rSobre").textContent = fmtCorta.format(sobre);
    }

    function mostrarRevelacion() {
      envelope.style.display = "none";
      hint.hidden = true;
      reveal.hidden = false;
      abriendo = false;
      if (!animate) return;
      var t = gsap.timeline();
      t.fromTo(reveal, { opacity: 0, y: 50, scale: 0.94, rotation: -1.5 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.8, ease: "power3.out" })
        .fromTo("#revealImg", { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power2.out" }, 0)
        .fromTo(".reveal-label", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.3);
      if (hasScramble) {
        t.to("#revealName", {
          duration: 1.4,
          scrambleText: { text: destinoActual.nombre, chars: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ", revealDelay: 0.3, speed: 0.5 }
        }, 0.35);
      }
      t.fromTo(".reveal-text", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.2)
        .fromTo($$(".reveal-data > div"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.45 }, 1.3)
        .fromTo(".reveal-note, #otraVez", { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.4 }, 1.6);
    }

    function abrirSobre() {
      if (!animate) { mostrarRevelacion(); return; }
      if (flotar) { flotar.kill(); flotar = null; }
      gsap.timeline({ onComplete: mostrarRevelacion })
        .to(envelope, { y: 0, rotation: 0, duration: 0.25, ease: "power2.out" })
        .to(envelope, { x: -5, duration: 0.06, repeat: 5, yoyo: true, ease: "none" })
        .to(seal, { scale: 1.2, duration: 0.18, ease: "power2.out" })
        .to(seal, { scale: 0.2, rotation: -40, opacity: 0, duration: 0.35, ease: "back.in(2)" })
        .to(flap, { rotationX: 180, duration: 0.6, ease: "power2.inOut" }, "-=0.1")
        .set(flap, { zIndex: 0 })
        .to(card, { yPercent: -75, duration: 0.7, ease: "power3.out" }, "-=0.05")
        .to(envelope, { opacity: 0, y: 30, scale: 0.95, duration: 0.4, ease: "power2.in" }, "+=0.2");
    }

    function reiniciarSobre() {
      reveal.hidden = true;
      envelope.style.display = "";
      hint.hidden = false;
      hint.textContent = "Tu sobre está cerrado. Arma tu viaje para abrirlo.";
      if (hasGsap) {
        if (flotar) { flotar.kill(); flotar = null; }
        gsap.killTweensOf([seal, flap, card, envelope]);
        gsap.set([seal, flap, card, envelope], { clearProps: "all" });
      }
      empezarFlotar();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (abriendo) return;
      var tipo = valor("tipo");
      var pk = valor("paquete");
      var ok = true;
      if (!tipo) { mostrarError("tipo"); ok = false; }
      if (!pk) { mostrarError("paquete"); ok = false; }
      var salida = revisarFecha(true);
      if (!salida) ok = false;

      if (!ok) {
        if (animate) gsap.fromTo(stage, { x: -10 }, { x: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        var primero = form.querySelector(".field-error:not([hidden])");
        if (primero && window.innerWidth <= 980) primero.scrollIntoView({ behavior: suave, block: "center" });
        return;
      }

      abriendo = true;
      reiniciarSobre();
      hint.textContent = "Abriendo tu sobre…";
      llenar(tipo, pk, salida);
      if (window.innerWidth <= 980) {
        stage.scrollIntoView({ behavior: suave, block: "center" });
        setTimeout(abrirSobre, reduce ? 0 : 450);
      } else {
        abrirSobre();
      }
    });

    $("otraVez").addEventListener("click", function () {
      reiniciarSobre();
      form.scrollIntoView({ behavior: suave, block: "start" });
    });

    actualizarTotal();
  }

  /* ================= Página de la empresa ================= */
  function iniciarEmpresa() {
    var chips = $$(".subject-nav a");
    function activar(id) {
      chips.forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("href") === "#" + id); });
    }
    if (hasGsap && typeof window.ScrollTrigger !== "undefined") {
      $$(".subject").forEach(function (s) {
        ScrollTrigger.create({
          trigger: s, start: "top 45%", end: "bottom 45%",
          onToggle: function (self) { if (self.isActive) activar(s.id); }
        });
      });
    }

    if (!animate) return;

    revelarTitulos(".page-title, .subject-title, .back h2");
    gsap.timeline()
      .from(".page-head .lede", { y: 20, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.3)
      .from(".subject-nav a", { y: 16, opacity: 0, stagger: 0.07, duration: 0.5, ease: "power3.out" }, 0.45);

    if (!hasST) return;

    aparecerEnGrupo(".mv", ":scope > div", { stagger: 0.15 });
    aparecerEnGrupo(".two-col", ":scope > div", { stagger: 0.15 });
    aparecer(".note-line, .slogan, .prose, .check", { y: 24 });
    aparecer(".table-wrap", { y: 30 });

    $$(".org").forEach(function (org) {
      gsap.timeline({ scrollTrigger: { trigger: org, start: "top 80%", once: true } })
        .from(org.querySelector(".org-top"), { y: -20, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(org.querySelector(".org-row"), { opacity: 0, duration: 0.3 }, "-=0.1")
        .from($$(".org-box", org), { y: 30, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }, "-=0.2");
    });

    aparecerEnGrupo(".process", ":scope > div", { stagger: 0.15 });
    aparecerEnGrupo(".concepts", ":scope > div", { y: 20, stagger: 0.08 });
    aparecerEnGrupo(".offers", ".offer", { stagger: 0.15 });
    gsap.from(".badge", {
      scale: 0, rotation: -20, duration: 0.6, ease: "back.out(2.5)", delay: 0.6,
      scrollTrigger: { trigger: ".offers", start: "top 70%", once: true }
    });

    // Contadores: los números suben de 0 a su valor
    $$("[data-count]").forEach(function (el) {
      var texto = el.textContent.trim();
      var signo = texto.charAt(0) === "$" ? "$" : "";
      var meta = parseInt(texto.replace(/[^0-9]/g, ""), 10);
      if (!meta) return;
      var obj = { v: 0 };
      gsap.to(obj, {
        v: meta, duration: 1.4, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onStart: function () { el.textContent = signo + "0"; },
        onUpdate: function () { el.textContent = signo + Math.round(obj.v).toLocaleString("en-US"); },
        onComplete: function () { el.textContent = texto; }
      });
    });

    gsap.from(".check-eq strong", {
      scale: 2.4, opacity: 0, rotation: -12, duration: 0.6, ease: "back.out(2)", delay: 0.3,
      scrollTrigger: { trigger: ".check", start: "top 85%", once: true }
    });
  }
})();
