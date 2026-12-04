/* =========================================================
   CONTENIDO DEL PORTAFOLIO
   Edita estos arreglos para agregar o cambiar proyectos,
   trayectoria y habilidades. El HTML se genera solo.
   ========================================================= */

const PROYECTOS = [
  {
    titulo: "FaenMedical",
    tipo: "Aplicación de escritorio",
    categoria: "escritorio",
    descripcion:
      "Sistema de gestión para FaenMedical en Iquique. Administra usuarios, sucursales e insumos con historial completo.",
    puntos: [
      "Inicio de sesión con tarjetas NFC (lector ACR1252U)",
      "Gestión de usuarios con confirmación por clave o tarjeta",
      "Papelera con eliminación lógica y recuperación en 60 días",
      "Base de datos MySQL con migración a Supabase (PostgreSQL)",
    ],
    tags: ["Java", "NetBeans", "MySQL", "Supabase", "NFC"],
    // La primera imagen es la portada de la tarjeta; todas se ven en la galería.
    // Las imágenes que no cargan se omiten y la tarjeta muestra el nombre del proyecto.
    imagenes: [
      { src: "img/proyectos/faenmedical/login.webp", texto: "Inicio de sesión con tarjeta NFC" },
      { src: "img/proyectos/faenmedical/inventario.webp", texto: "Panel de inventario" },
      { src: "img/proyectos/faenmedical/requerimientos.webp", texto: "Requerimientos de insumos" },
    ],
    mock: "FaenMedical",
    color: "linear-gradient(135deg, #0f766e, #22d3ee)",
    enlace: "",
    estado: "En desarrollo",
  },
  {
    titulo: "IKIGAI Sushi",
    tipo: "Landing page",
    categoria: "web",
    descripcion:
      "Sitio web para el local de sushi IKIGAI en Iquique, con menú, galería de Instagram y pedidos directos por WhatsApp.",
    puntos: [
      "Menú y galería cargados dinámicamente desde archivos JSON",
      "Pedidos integrados con WhatsApp",
      "Analítica de visitas con Cloudflare Web Analytics",
      "Sitio estático rápido y publicado en dominio propio",
    ],
    tags: ["HTML", "CSS", "JavaScript", "JSON", "Cloudflare"],
    imagenes: [
      { src: "img/proyectos/ikigai/inicio.webp", texto: "Portada del sitio" },
      { src: "img/proyectos/ikigai/carta.webp", texto: "Carta cargada desde JSON" },
      { src: "img/proyectos/ikigai/ubicacion.webp", texto: "Ubicación del local" },
    ],
    mock: "IKIGAI",
    color: "linear-gradient(135deg, #7c2d12, #f97316)",
    enlace: "",
    estado: "En producción",
  },
];

const TRAYECTORIA = [
  {
    fecha: "2026",
    titulo: "Desarrollo de FaenMedical",
    lugar: "FaenMedical, Iquique",
    descripcion:
      "Diseño y desarrollo de una aplicación de escritorio en Java con base de datos MySQL, login con tarjetas NFC y migración de la base a Supabase.",
  },
  {
    fecha: "2026",
    titulo: "Landing page IKIGAI Sushi",
    lugar: "Proyecto freelance, Iquique",
    descripcion:
      "Diseño, desarrollo y publicación del sitio web del local, con contenido dinámico en JSON y analítica con Cloudflare.",
  },
  {
    fecha: "Actualidad",
    titulo: "Estudiante",
    lugar: "Universidad Santo Tomás, Iquique",
    descripcion:
      "Formación en ingeniería de software, con cursos de seguridad informática y pentesting.",
  },
];

const HABILIDADES = [
  {
    grupo: "Frontend",
    descripcion: "Conocimientos en desarrollo de sitios web.",
    items: ["HTML", "CSS", "JavaScript", "JSON"],
  },
  {
    grupo: "Backend, escritorio y móvil",
    descripcion: "Conocimientos en servidores, aplicaciones y bases de datos.",
    items: ["Node.js", "WebSocket", "Java", "NetBeans", "Android Studio", "MySQL", "PostgreSQL", "Supabase"],
  },
  {
    grupo: "Infraestructura y seguridad",
    descripcion: "Conocimientos en servidores, publicación y seguridad.",
    items: ["Cloudflare", "GitHub", "Linux", "Pentesting"],
  },
];

const FRASES_HERO = [
  "sitios web a medida.",
  "aplicaciones de escritorio.",
  "sistemas con bases de datos.",
  "soluciones para negocios locales.",
];

/* =========================================================
   RENDER
   ========================================================= */

// Comprueba qué imágenes existen de verdad (las que fallan se descartan)
function comprobarImagen(src) {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(true);
    img.onerror = () => ok(false);
    img.src = src;
  });
}

async function cargarGalerias() {
  await Promise.all(
    PROYECTOS.map(async (p, i) => {
      const lista = p.imagenes || [];
      const existe = await Promise.all(lista.map((im) => comprobarImagen(im.src)));
      p.galeria = lista.filter((_, k) => existe[k]);

      const visual = document.querySelector(`.project[data-index="${i}"] .project__visual`);
      if (!visual || !p.galeria.length) return;

      // Portada
      const portada = document.createElement("img");
      portada.src = p.galeria[0].src;
      portada.alt = `${p.titulo}: ${p.galeria[0].texto || "captura"}`;
      portada.onload = () => portada.classList.add("cargada");
      visual.appendChild(portada);

      // Indicador y apertura de la galería
      const badge = document.createElement("span");
      badge.className = "project__badge";
      badge.textContent = p.galeria.length > 1 ? `Ver ${p.galeria.length} imágenes` : "Ampliar";
      visual.appendChild(badge);

      visual.classList.add("con-galeria");
      visual.tabIndex = 0;
      visual.setAttribute("role", "button");
      visual.setAttribute("aria-label", `Ver imágenes de ${p.titulo}`);
      visual.addEventListener("click", () => Lightbox.abrir(p.galeria, 0));
      visual.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); Lightbox.abrir(p.galeria, 0); }
      });
    })
  );
}

function renderProyectos() {
  const cont = document.getElementById("projects");
  cont.innerHTML = PROYECTOS.map((p, i) => {
    // El nombre queda de respaldo; la portada se pone encima si la imagen existe
    const visual = `<span class="project__mock">${p.mock}</span>`;
    const pie = p.enlace
      ? `<a class="project__link" href="${p.enlace}" target="_blank" rel="noopener">Ver sitio <span class="arrow">&rarr;</span></a>`
      : `<span class="project__status">${p.estado}</span>`;
    return `
      <article class="project reveal" data-cat="${p.categoria}" data-index="${i}">
        <div class="project__visual" style="background:${p.color}">${visual}</div>
        <div class="project__body">
          <span class="project__type">${p.tipo}</span>
          <h3 class="project__title">${p.titulo}</h3>
          <p class="project__desc">${p.descripcion}</p>
          <ul class="project__points">${p.puntos.map((x) => `<li>${x}</li>`).join("")}</ul>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          ${pie}
        </div>
      </article>`;
  }).join("");
}

function renderTrayectoria() {
  const cont = document.getElementById("timeline");
  cont.insertAdjacentHTML(
    "beforeend",
    TRAYECTORIA.map(
      (t) => `
      <div class="timeline__item reveal">
        <span class="timeline__dot"></span>
        <span class="timeline__date">${t.fecha}</span>
        <h3 class="timeline__title">${t.titulo}</h3>
        <p class="timeline__place">${t.lugar}</p>
        <p class="timeline__desc">${t.descripcion}</p>
      </div>`
    ).join("")
  );
}

function renderHabilidades() {
  document.getElementById("skills").innerHTML = HABILIDADES.map(
    (g, i) => `
    <div class="skill-group reveal" style="transition-delay:${i * 0.1}s">
      <h3>${g.grupo}</h3>
      <p class="skill-group__desc">${g.descripcion}</p>
      <ul class="skill-chips">
        ${g.items
          .map((s, k) => `<li class="skill-chip" style="transition-delay:${0.2 + k * 0.07}s">${s}</li>`)
          .join("")}
      </ul>
    </div>`
  ).join("");

  // Cinta animada con todas las tecnologías (duplicada para que el bucle sea continuo)
  const nombres = HABILIDADES.flatMap((g) => g.items);
  const html = nombres.map((n) => `<span>${n}</span><span>/</span>`).join("");
  document.getElementById("marquee").innerHTML = html + html;
}

// Cifras de "Sobre mí" calculadas desde los arreglos de contenido
function renderEstadisticas() {
  const tecnologias = new Set(HABILIDADES.flatMap((g) => g.items));
  document.getElementById("statProyectos").dataset.count = PROYECTOS.length;
  document.getElementById("statTecnologias").dataset.count = tecnologias.size;
}

/* =========================================================
   ANIMACIONES
   ========================================================= */

// Texto que se escribe y borra en el hero
function typing() {
  const el = document.getElementById("typed");
  let frase = 0, letra = 0, borrando = false;

  function paso() {
    const actual = FRASES_HERO[frase];
    el.textContent = actual.slice(0, letra);

    if (!borrando && letra < actual.length) { letra++; setTimeout(paso, 70); }
    else if (!borrando) { borrando = true; setTimeout(paso, 1600); }
    else if (letra > 0) { letra--; setTimeout(paso, 35); }
    else { borrando = false; frase = (frase + 1) % FRASES_HERO.length; setTimeout(paso, 300); }
  }
  setTimeout(paso, 1000);
}

// Red de partículas en el hero que reacciona al mouse
function particulas() {
  const canvas = document.getElementById("heroCanvas");
  const ctx = canvas.getContext("2d");
  const mouse = { x: -9999, y: -9999 };
  let puntos = [], w, h, dpr;

  function ajustar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cantidad = Math.min(Math.floor((w * h) / 14000), 110);
    puntos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function dibujar() {
    ctx.clearRect(0, 0, w, h);
    for (const p of puntos) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // Empuje suave alejándose del mouse
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 120) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(180, 170, 255, .7)";
      ctx.fill();
    }
    // Líneas entre partículas cercanas
    for (let i = 0; i < puntos.length; i++) {
      for (let j = i + 1; j < puntos.length; j++) {
        const a = puntos[i], b = puntos[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(124, 92, 255, ${0.25 * (1 - d / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(dibujar);
  }

  canvas.parentElement.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
  window.addEventListener("resize", ajustar);
  ajustar(); dibujar();
}

// Aparición de elementos al hacer scroll + barras + contadores
function revelar() {
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        e.target.querySelectorAll("[data-count]").forEach(contar);
        if (e.target.matches("[data-count]")) contar(e.target);
        obs.unobserve(e.target);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function contar(el) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const fin = +el.dataset.count, sufijo = el.dataset.suffix || "";
  const dur = 1400, inicio = performance.now();
  (function tick(t) {
    const p = Math.min((t - inicio) / dur, 1);
    el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))) + sufijo;
    if (p < 1) requestAnimationFrame(tick);
  })(inicio);
}

// Inclinación 3D y brillo que sigue al mouse en las tarjetas
function tarjetas3D() {
  document.querySelectorAll(".project").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// Botones magnéticos
function magneticos() {
  if (matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });
}

// Filtros de proyectos
function filtros() {
  const botones = document.querySelectorAll(".filter");
  botones.forEach((b) =>
    b.addEventListener("click", () => {
      botones.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const f = b.dataset.filter;
      document.querySelectorAll(".project").forEach((p) => {
        p.classList.toggle("hidden", f !== "todos" && p.dataset.cat !== f);
      });
    })
  );
}

// Navegación: fondo al bajar, menú móvil, barra de progreso, línea de tiempo, cursor
function navegacion() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const barra = document.getElementById("scrollProgress");
  const timeline = document.getElementById("timeline");
  const relleno = document.getElementById("timelineFill");
  const glow = document.getElementById("cursorGlow");

  toggle.addEventListener("click", () => {
    const abierto = links.classList.toggle("open");
    toggle.classList.toggle("open", abierto);
    toggle.setAttribute("aria-expanded", abierto);
    toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      toggle.classList.remove("open");
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    })
  );

  function alScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (total > 0 ? (y / total) * 100 : 0) + "%";

    const r = timeline.getBoundingClientRect();
    const avance = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
    relleno.style.height = avance * 100 + "%";
  }
  window.addEventListener("scroll", alScroll, { passive: true });
  alScroll();

  window.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

/* =========================================================
   FORMULARIO DE CONTACTO
   Valida los campos y envía el mensaje a FormSubmit sin salir de la página.
   ========================================================= */
function formulario() {
  const form = document.getElementById("contactForm");
  const estado = document.getElementById("formStatus");
  const boton = form.querySelector(".form__submit");
  const respaldo = 'Escríbeme a <a href="mailto:gonzalofuentes768@gmail.com">gonzalofuentes768@gmail.com</a>.';

  function mostrar(texto, tipo) {
    estado.className = "form__status" + (tipo ? " " + tipo : "");
    estado.innerHTML = texto;
  }

  form.querySelectorAll("input, textarea").forEach((campo) =>
    campo.addEventListener("input", () => campo.closest(".form__field")?.classList.remove("invalido"))
  );

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const campos = [...form.querySelectorAll(".form__field input, .form__field textarea")];
    const invalidos = campos.filter((c) => !c.value.trim() || !c.checkValidity());
    campos.forEach((c) => c.closest(".form__field").classList.toggle("invalido", invalidos.includes(c)));
    if (invalidos.length) {
      mostrar("Revisa los campos marcados: todos son obligatorios y el correo debe ser válido.", "error");
      invalidos[0].focus();
      return;
    }

    boton.disabled = true;
    boton.textContent = "Enviando…";
    mostrar("");

    try {
      const datos = Object.fromEntries(new FormData(form));
      const resp = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos),
      });
      const json = await resp.json().catch(() => ({}));
      if (!resp.ok || String(json.success) !== "true") throw new Error(json.message || resp.status);

      form.reset();
      mostrar("¡Gracias! Tu mensaje fue enviado. Te responderé pronto.", "ok");
    } catch (err) {
      mostrar("No se pudo enviar el mensaje. " + respaldo, "error");
    } finally {
      boton.disabled = false;
      boton.textContent = "Enviar mensaje";
    }
  });
}

/* =========================================================
   VISOR DE IMÁGENES
   Flechas del teclado, Esc para cerrar y deslizar en celular.
   ========================================================= */
const Lightbox = (() => {
  let lista = [], actual = 0;
  const caja = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const caption = document.getElementById("lbCaption");
  const count = document.getElementById("lbCount");
  const thumbs = document.getElementById("lbThumbs");

  function mostrar(i) {
    actual = (i + lista.length) % lista.length;
    const item = lista[actual];
    img.classList.remove("lista");
    img.onload = () => img.classList.add("lista");
    img.src = item.src;
    img.alt = item.texto || "";
    caption.textContent = item.texto || "";
    count.textContent = `${actual + 1} / ${lista.length}`;
    thumbs.querySelectorAll("button").forEach((b, k) => b.classList.toggle("activa", k === actual));
    // Precarga la siguiente
    if (lista.length > 1) new Image().src = lista[(actual + 1) % lista.length].src;
  }

  function abrir(imagenes, inicio) {
    lista = imagenes;
    caja.classList.toggle("single", lista.length < 2);
    thumbs.innerHTML = lista
      .map((im, k) => `<button data-k="${k}" aria-label="Imagen ${k + 1}"><img src="${im.src}" alt=""></button>`)
      .join("");
    thumbs.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => mostrar(+b.dataset.k)));
    mostrar(inicio);
    caja.classList.add("open");
    caja.setAttribute("aria-hidden", "false");
    document.body.classList.add("sin-scroll");
  }

  function cerrar() {
    caja.classList.remove("open");
    caja.setAttribute("aria-hidden", "true");
    document.body.classList.remove("sin-scroll");
  }

  document.getElementById("lbClose").addEventListener("click", cerrar);
  document.getElementById("lbPrev").addEventListener("click", () => mostrar(actual - 1));
  document.getElementById("lbNext").addEventListener("click", () => mostrar(actual + 1));
  caja.addEventListener("click", (e) => { if (e.target === caja) cerrar(); });

  document.addEventListener("keydown", (e) => {
    if (!caja.classList.contains("open")) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowRight") mostrar(actual + 1);
    if (e.key === "ArrowLeft") mostrar(actual - 1);
  });

  let x0 = null;
  caja.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  caja.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  return { abrir };
})();

/* =========================================================
   INICIO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderProyectos();
  cargarGalerias();
  renderTrayectoria();
  renderHabilidades();
  renderEstadisticas();
  navegacion();
  filtros();
  revelar();
  tarjetas3D();
  magneticos();
  formulario();
  particulas();
  typing();
});
