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
      "Sistema de gestión para FaenMedical, centro médico ocupacional en Iquique. Administra usuarios, sucursales e insumos con historial completo.",
    puntos: [
      "Inicio de sesión con tarjetas NFC (lector ACR1252U)",
      "Gestión de usuarios con confirmación por clave o tarjeta",
      "Papelera con eliminación lógica y recuperación en 60 días",
      "Base de datos MySQL con migración a Supabase (PostgreSQL)",
    ],
    tags: ["Java", "NetBeans", "MySQL", "Supabase", "NFC"],
    // Si tienes una captura, pon la ruta aquí, por ejemplo: "img/faenmedical.png"
    imagen: "",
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
    imagen: "",
    mock: "IKIGAI",
    color: "linear-gradient(135deg, #7c2d12, #f97316)",
    enlace: "https://www.gfuentes.dev",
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
    lugar: "Universidad Arturo Prat, Iquique",
    descripcion:
      "Formación en ingeniería de software, con cursos de seguridad informática y pentesting.",
  },
];

const HABILIDADES = [
  {
    grupo: "Frontend",
    items: [
      { nombre: "HTML", nivel: 90 },
      { nombre: "CSS", nivel: 85 },
      { nombre: "JavaScript", nivel: 80 },
    ],
  },
  {
    grupo: "Backend y escritorio",
    items: [
      { nombre: "Java", nivel: 80 },
      { nombre: "MySQL", nivel: 80 },
      { nombre: "PostgreSQL / Supabase", nivel: 65 },
    ],
  },
  {
    grupo: "Infraestructura y seguridad",
    items: [
      { nombre: "Cloudflare", nivel: 70 },
      { nombre: "Linux", nivel: 65 },
      { nombre: "Pentesting", nivel: 55 },
    ],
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

function renderProyectos() {
  const cont = document.getElementById("projects");
  cont.innerHTML = PROYECTOS.map((p) => {
    const visual = p.imagen
      ? `<img src="${p.imagen}" alt="${p.titulo}" loading="lazy">`
      : `<span class="project__mock">${p.mock}</span>`;
    const pie = p.enlace
      ? `<a class="project__link" href="${p.enlace}" target="_blank" rel="noopener">Ver sitio <span class="arrow">&rarr;</span></a>`
      : `<span class="project__status">${p.estado}</span>`;
    return `
      <article class="project reveal" data-cat="${p.categoria}">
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
      ${g.items
        .map(
          (s) => `
        <div class="skill">
          <div class="skill__top"><span>${s.nombre}</span><span>${s.nivel}%</span></div>
          <div class="skill__bar"><div class="skill__fill" data-level="${s.nivel}"></div></div>
        </div>`
        )
        .join("")}
    </div>`
  ).join("");

  // Cinta animada con todas las tecnologías (duplicada para que el bucle sea continuo)
  const nombres = HABILIDADES.flatMap((g) => g.items.map((s) => s.nombre));
  const html = nombres.map((n) => `<span>${n}</span><span>/</span>`).join("");
  document.getElementById("marquee").innerHTML = html + html;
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
      if (d < 120) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }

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
        e.target.querySelectorAll(".skill__fill").forEach((b) => (b.style.width = b.dataset.level + "%"));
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
    toggle.classList.toggle("open");
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      toggle.classList.remove("open");
      links.classList.remove("open");
    })
  );

  function alScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (y / total) * 100 + "%";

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
   INICIO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderProyectos();
  renderTrayectoria();
  renderHabilidades();
  navegacion();
  filtros();
  revelar();
  tarjetas3D();
  magneticos();
  particulas();
  typing();
});
