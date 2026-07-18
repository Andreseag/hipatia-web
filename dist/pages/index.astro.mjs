import {
  c as createComponent,
  m as maybeRenderHead,
  a as renderTemplate,
  b as addAttribute,
  r as renderComponent,
  F as Fragment,
} from "../chunks/astro/server_BJvfNyyW.mjs";
import "kleur/colors";
import "html-escaper";
import { $ as $$Layout } from "../chunks/Layout_DLPZGWUW.mjs";
import "clsx";
export { renderers } from "../renderers.mjs";

const $$Header = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<header class="header" id="header"> <div class="container header-inner"> <a href="#" class="logo" aria-label="Hipatia - Inicio"> <div class="logo-icon"> <img src="/log-hipatia.jpg" alt="Logo Hipatia" class="logo-image"> </div> <span class="logo-text">Hipatia</span> </a> <nav class="nav" aria-label="Navegacion principal"> <a href="#inicio" class="nav-link">Inicio</a> <a href="#filosofia" class="nav-link">Nosotros</a> <a href="#programas" class="nav-link">Programas</a> <a href="#admisiones" class="nav-link">Admisiones</a> <a href="#contacto" class="nav-link">Contacto</a> <a href="#admisiones" class="btn btn-accent nav-cta">Admisiones Abiertas</a> </nav> <button class="mobile-menu-btn" aria-label="Abrir menu movil" aria-expanded="false" id="mobileMenuBtn"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path> </svg> </button> </div> </header> <nav class="mobile-nav" id="mobileNav" aria-label="Navegacion movil"> <a href="#inicio">Inicio</a> <a href="#filosofia">Nosotros</a> <a href="#programas">Programas</a> <a href="#admisiones">Admisiones</a> <a href="#contacto">Contacto</a> <a href="#admisiones" class="btn btn-accent">Admisiones Abiertas</a> </nav>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Header.astro",
  void 0,
);

const $$Hero = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<section class="hero" id="inicio"> <div class="hero-pattern"></div> <div class="container"> <div class="hero-content"> <div class="hero-badge"> <span class="dot" aria-hidden="true"></span> <span>Admisiones 2027 abiertas</span> </div> <h1 class="fade-in">Forjando las <span>mentes brillantes</span> del manana</h1> <p class="fade-in fade-in-delay-1">Educacion integral basada en la ciencia, el arte y el pensamiento critico.
        Inspirados en el legado de Hipatia de Alejandria, cultivamos el conocimiento, la curiosidad y la empatia en
        cada estudiante.</p> <div class="hero-buttons fade-in fade-in-delay-2"> <a href="#filosofia" class="btn btn-accent">Conoce nuestro metodo</a> <a href="#admisiones" class="btn btn-outline-light">Iniciar Proceso de Admision</a> </div> </div> </div> <div class="hero-visual" aria-hidden="true"> <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"> <circle cx="50" cy="50" r="48" fill="none" stroke="white" stroke-width="0.5"></circle> <circle cx="50" cy="50" r="38" fill="none" stroke="white" stroke-width="0.5"></circle> <path d="M50 5 L50 15 M50 85 L50 95 M5 50 L15 50 M85 50 L95 50" stroke="white" stroke-width="0.5"></path> <path d="M20 20 L28 28 M72 72 L80 80 M20 80 L28 72 M72 28 L80 20" stroke="white" stroke-width="0.5"></path> </svg> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Hero.astro",
  void 0,
);

const $$Philosophy = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<section class="philosophy section-padding" id="filosofia"> <div class="container"> <div class="philosophy-grid"> <div class="philosophy-content"> <h2 class="fade-in">Por que Hipatia?</h2> <p class="lead fade-in fade-in-delay-1">Nuestro nombre honra a Hipatia de Alejandria, filosofa, astronomia y
              matematica que encarno el amor por el conocimiento puro y el libre pensamiento.</p> <div class="philosophy-features"> <div class="feature-item fade-in fade-in-delay-2"> <div class="feature-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path> </svg> </div> <div class="feature-text"> <h3>Amor por el conocimiento</h3> <p>Fomentamos la curiosidad intelectual como motor de aprendizaje permanente.</p> </div> </div> <div class="feature-item fade-in fade-in-delay-3"> <div class="feature-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> </div> <div class="feature-text"> <h3>Ciencia y tecnologia</h3> <p>Laboratorios modernos y metodologias activas para descubrir el mundo natural.</p> </div> </div> <div class="feature-item fade-in fade-in-delay-4"> <div class="feature-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path> </svg> </div> <div class="feature-text"> <h3>Empatia social</h3> <p>Formamos ciudadanos comprometidos con la justicia, la equidad y el bien comun.</p> </div> </div> </div> </div> <div class="philosophy-visual fade-in"> <div class="philosophy-visual-inner"> <h3>La ensenanza de Hipatia</h3> <blockquote class="philosophy-quote">
"Reserve your right to think, for even to think wrongly is better than not to think at all."
<cite>— Hipatia de Alejandria</cite> </blockquote> <svg class="laurel-decoration" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"> <path d="M60 55 Q30 55 10 30 Q5 20 15 15 Q25 10 30 20 Q35 30 25 35 Q20 40 30 45 Q40 50 60 50" fill="none" stroke="white" stroke-width="1.5"></path> <path d="M60 55 Q90 55 110 30 Q115 20 105 15 Q95 10 90 20 Q85 30 95 35 Q100 40 90 45 Q80 50 60 50" fill="none" stroke="white" stroke-width="1.5"></path> </svg> </div> </div> </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Philosophy.astro",
  void 0,
);

const $$Programs = createComponent(
  ($$result, $$props, $$slots) => {
    const filters = [
      { filter: "todos", label: "Todos los programas", active: true },
      { filter: "tecnico", label: "Programas T\xE9cnicos" },
      { filter: "administrativo", label: "\xC1rea Administrativa" },
      { filter: "academico", label: "Validaci\xF3n Acad\xE9mica" },
      { filter: "salud_educacion", label: "Salud y Educaci\xF3n" },
    ];
    const iconPaths = {
      zap: "M13 10V3L4 14h7v7l9-11h-7z",
      briefcase:
        "M21 13.255A23.93 23.93 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      calculator:
        "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M12 11h.01M9 11h.01M15 11h.01M12 8h.01M9 8h.01M15 8h.01M9 20h6a2 2 0 002-2V6a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z",
      academic:
        "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
      child:
        "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      truck:
        "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13.446 12.5l1.63-4.89A2.997 2.997 0 0012.35 4H4a1 1 0 00-1 1v11a1 1 0 001 1h1.564",
      shield:
        "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      heart:
        "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
      smile:
        "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    };
    const programs = [
      {
        category: "tecnico",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Profesional",
        age: "16+ a\xF1os",
        title: "T\xE9cnico Electricista",
        description:
          "Formaci\xF3n en instalaci\xF3n, mantenimiento y reparaci\xF3n de sistemas el\xE9ctricos residenciales e industriales bajo normativa vigente.",
        icon: "zap",
        detailsTitle: "\xC1reas de formaci\xF3n",
        subjects: [
          "Instalaciones el\xE9ctricas residenciales",
          "Interpretaci\xF3n de planos y diagramas",
          "Normativa t\xE9cnica (RETIE)",
          "Mantenimiento preventivo y correctivo",
          "Seguridad y salud en el trabajo el\xE9ctrico",
        ],
        schedule: [
          { label: "Jornada Nocturna", range: "18:00 \u2014 21:00" },
          { label: "S\xE1bados", range: "8:00 \u2014 13:00" },
        ],
        requirementsTitle: "Requisitos de Ingreso",
        requirements: [
          "Diploma de bachiller o certificado de noveno grado",
          "Documento de identidad",
          "Prueba de aptitud t\xE9cnica",
        ],
      },
      {
        category: "administrativo",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Profesional",
        age: "16+ a\xF1os",
        title: "T\xE9cnico Asistente Administrativo",
        description:
          "Capacitaci\xF3n en gesti\xF3n documental, atenci\xF3n al cliente y apoyo en procesos operativos dentro de organizaciones p\xFAblicas o privadas.",
        icon: "briefcase",
        detailsTitle: "Competencias a desarrollar",
        subjects: [
          "Gesti\xF3n documental y archivo",
          "Ofim\xE1tica y herramientas digitales",
          "Servicio al cliente y comunicaci\xF3n asertiva",
          "Redacci\xF3n comercial",
          "Apoyo en procesos de talento humano",
        ],
        schedule: [
          { label: "Diurna", range: "8:00 \u2014 12:00" },
          { label: "Tarde", range: "14:00 \u2014 18:00" },
        ],
        requirementsTitle: "Requisitos de Ingreso",
        requirements: [
          "Certificado de educaci\xF3n media",
          "Documento de identidad",
          "Entrevista de admisi\xF3n",
        ],
      },
      {
        category: "administrativo",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Profesional",
        age: "16+ a\xF1os",
        title: "T\xE9cnico Contabilidad y Finanzas",
        description:
          "Programa enfocado en el manejo de libros contables, liquidaci\xF3n de impuestos, n\xF3mina y uso de software contable especializado.",
        icon: "calculator",
        detailsTitle: "Plan de formaci\xF3n",
        subjects: [
          "Contabilidad general y comercial",
          "Legislaci\xF3n tributaria",
          "Liquidaci\xF3n de n\xF3mina y seguridad social",
          "Manejo de software contable (ERP)",
          "An\xE1lisis financiero b\xE1sico",
        ],
        schedule: [{ label: "Jornada Nocturna", range: "18:00 \u2014 21:00" }],
        requirementsTitle: "Requisitos de Ingreso",
        requirements: [
          "Certificado de educaci\xF3n media",
          "Copia del documento de identidad",
          "Inter\xE9s en \xE1reas num\xE9ricas",
        ],
      },
      {
        category: "academico",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "Validaci\xF3n",
        age: "18+ a\xF1os",
        title: "Validaci\xF3n de Bachillerato",
        description:
          "Programa acelerado por ciclos lectivos especiales integrados (CLEI) para culminar el bachillerato en menor tiempo.",
        icon: "academic",
        detailsTitle: "Ciclos de estudio",
        subjects: [
          "Preparaci\xF3n intensiva en \xE1reas fundamentales",
          "Metodolog\xEDa de aprendizaje aut\xF3nomo",
          "Preparaci\xF3n para pruebas de estado (ICFES)",
          "Refuerzo en competencias comunicativas",
          "Proyecto de vida y orientaci\xF3n vocacional",
        ],
        schedule: [
          { label: "S\xE1bados intensivos", range: "7:00 \u2014 14:00" },
        ],
        requirementsTitle: "Requisitos",
        requirements: [
          "Certificados de aprobaci\xF3n de grados anteriores",
          "Documento de identidad",
          "Edad m\xEDnima 18 a\xF1os",
        ],
      },
      {
        category: "salud_educacion",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Laboral",
        age: "17+ a\xF1os",
        title: "T\xE9cnico Laboral en Educaci\xF3n Infantil",
        description:
          "Formaci\xF3n integral para el apoyo pedag\xF3gico en instituciones educativas, enfocada en metodolog\xEDas de ense\xF1anza y desarrollo infantil.",
        icon: "child",
        detailsTitle: "Enfoque pedag\xF3gico",
        subjects: [
          "Pedagog\xEDa y did\xE1ctica infantil",
          "Psicolog\xEDa del desarrollo",
          "Dise\xF1o de material did\xE1ctico",
          "Literatura infantil y expresi\xF3n art\xEDstica",
          "Inclusi\xF3n escolar",
        ],
        schedule: [{ label: "Lunes a Viernes", range: "8:00 \u2014 12:00" }],
        requirementsTitle: "Requisitos",
        requirements: [
          "T\xEDtulo de bachiller",
          "Certificado m\xE9dico",
          "Entrevista de vocaci\xF3n",
        ],
      },
      {
        category: "tecnico",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Laboral",
        age: "18+ a\xF1os",
        title: "T\xE9cnico Laboral en Maquinaria Pesada",
        description:
          "Capacitaci\xF3n t\xE9cnica para la operaci\xF3n segura, mantenimiento preventivo y manejo de maquinaria de construcci\xF3n y miner\xEDa.",
        icon: "truck",
        detailsTitle: "Contenidos t\xE9cnicos",
        subjects: [
          "Seguridad industrial y manejo de riesgos",
          "Operaci\xF3n de maquinaria pesada (simuladores)",
          "Mec\xE1nica b\xE1sica de maquinaria",
          "Hidr\xE1ulica y neum\xE1tica",
          "Normativa ambiental para maquinaria",
        ],
        schedule: [
          {
            label: "Flexible (Teor\xEDa/Pr\xE1ctica)",
            range: "S\xE1bados y Domingos",
          },
        ],
        requirementsTitle: "Requisitos",
        requirements: [
          "Licencia de conducci\xF3n vigente",
          "Certificado de educaci\xF3n media",
          "Examen de aptitud f\xEDsica",
        ],
      },
      {
        category: "salud_educacion",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Laboral",
        age: "17+ a\xF1os",
        title: "T\xE9cnico Laboral en Seguridad Ocupacional",
        description:
          "Programa para la gesti\xF3n de riesgos, prevenci\xF3n de accidentes y aseguramiento de entornos laborales seguros (SGSST).",
        icon: "shield",
        detailsTitle: "Normatividad y pr\xE1ctica",
        subjects: [
          "Sistemas de Gesti\xF3n de Seguridad y Salud (SGSST)",
          "Matriz de identificaci\xF3n de peligros",
          "Normas ISO y normatividad legal",
          "Prevenci\xF3n y respuesta ante emergencias",
          "Promoci\xF3n de la salud en el trabajo",
        ],
        schedule: [{ label: "Jornada Nocturna", range: "18:00 \u2014 21:00" }],
        requirementsTitle: "Requisitos",
        requirements: [
          "T\xEDtulo de bachiller",
          "Documento de identidad",
          "Vacunas al d\xEDa",
        ],
      },
      {
        category: "salud_educacion",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "Curso Corto",
        age: "15+ a\xF1os",
        title: "Curso B\xE1sico en Primeros Auxilios",
        description:
          "Capacitaci\xF3n esencial de corta duraci\xF3n para la atenci\xF3n inicial de emergencias y soporte vital b\xE1sico.",
        icon: "heart",
        detailsTitle: "Temario del curso",
        subjects: [
          "Evaluaci\xF3n primaria del lesionado",
          "Reanimaci\xF3n Cardiopulmonar (RCP)",
          "Control de hemorragias y heridas",
          "Inmovilizaci\xF3n y transporte de pacientes",
          "Protocolo PAS (Proteger, Avisar, Socorrer)",
        ],
        schedule: [{ label: "Intensivo", range: "Fin de semana (2 sesiones)" }],
        requirementsTitle: "Requisitos",
        requirements: [
          "Documento de identidad",
          "Disposici\xF3n para pr\xE1cticas f\xEDsicas",
        ],
      },
      {
        category: "salud_educacion",
        img: "https://images.pexels.com/photos/15371598/pexels-photo-15371598.jpeg",
        badge: "T\xE9cnica Laboral",
        age: "17+ a\xF1os",
        title: "T\xE9cnico en Atenci\xF3n a la Primera Infancia",
        description:
          "Especializado en el cuidado integral, salud y nutrici\xF3n de ni\xF1os en sus primeros a\xF1os, enfocado en centros de cuidado y desarrollo social.",
        icon: "smile",
        detailsTitle: "\xC1reas de enfoque",
        subjects: [
          "Salud y nutrici\xF3n infantil",
          "Primeros auxilios pedi\xE1tricos",
          "Recreaci\xF3n y juego",
          "Gesti\xF3n de centros de cuidado",
          "\xC9tica y atenci\xF3n al usuario",
        ],
        schedule: [{ label: "Diurna", range: "8:00 \u2014 12:00" }],
        requirementsTitle: "Requisitos",
        requirements: [
          "T\xEDtulo de bachiller",
          "Certificado de antecedentes",
          "Entrevista personal",
        ],
      },
    ];
    return renderTemplate`${maybeRenderHead()}<section class="programs section-padding" id="programas"> <div class="container"> <div class="section-header fade-in"> <h2>Programas academicos</h2> <p>Explora nuestra oferta educativa disenada para cada etapa del desarrollo. Todos los programas incluyen formacion bilingue y enfoque en pensamiento critico.</p> </div> <!-- Render dinámico de Filtros --> <div class="program-filters fade-in fade-in-delay-1"> ${filters.map(({ filter, label, active }) => renderTemplate`<button${addAttribute(`filter-btn ${active ? "active" : ""}`, "class")}${addAttribute(filter, "data-filter")}> ${label} </button>`)} </div> <!-- Grid Dinámico de Programas --> <div class="programs-detailed-grid"> ${programs.map(
      (program, index) => {
        const delayModulo = index % 3;
        const delayClass =
          delayModulo > 0 ? `fade-in-delay-${delayModulo}` : "";
        return renderTemplate`<article${addAttribute(`program-detailed-card fade-in ${delayClass}`, "class")}${addAttribute(program.category, "data-category")}> <div class="program-card-image"> <img${addAttribute(program.img, "src")}${addAttribute(`Imagen del programa ${program.title}`, "alt")}> </div> <div class="program-card-header"> <div class="program-card-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"> <path stroke-linecap="round" stroke-linejoin="round"${addAttribute(iconPaths[program.icon], "d")}></path> </svg> </div> <div class="program-card-meta"> <span class="program-badge">${program.badge}</span> <span class="program-age">${program.age}</span> </div> </div> <h3>${program.title}</h3> <p class="program-card-desc">${program.description}</p> <div class="program-details"> <!-- Bloque 1: Asignaturas / Contenido --> <div class="detail-block"> <h4>${program.detailsTitle}</h4> <ul> ${program.subjects.map((item) => renderTemplate`<li>${item}</li>`)} </ul> </div> <!-- Bloque 2: Horarios --> <div class="detail-block"> <h4>Horario</h4> <p> ${program.schedule.map((sch, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { default: ($$result2) => renderTemplate` <strong>${sch.label}:</strong> ${sch.range}${i < program.schedule.length - 1 && renderTemplate`<br>`}` })}`)} </p> </div> <!-- Bloque 3: Requisitos / Inscripción --> <div class="detail-block"> <h4>${program.requirementsTitle}</h4> <ul> ${program.requirements.map((req) => renderTemplate`<li>${req}</li>`)} </ul> </div> </div> <button class="program-toggle" aria-expanded="false"> <span>Ver detalles completos</span> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path> </svg> </button> <a href="#contacto" class="btn btn-primary program-cta">Solicitar informacion</a> </article>`;
      },
    )} </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Programs.astro",
  void 0,
);

const $$Admissions = createComponent(
  ($$result, $$props, $$slots) => {
    const steps = [
      {
        number: "01",
        title: "Solicita informacion",
        text: "Completa el formulario de contacto o escribenos por WhatsApp. Nuestro equipo de admisiones te respondera en menos de 24 horas.",
      },
      {
        number: "02",
        title: "Visita el colegio",
        text: "Agenda una visita guiada a nuestras instalaciones en Villanueva, Casanare y conoce de cerca nuestro metodo pedagogico.",
      },
      {
        number: "03",
        title: "Entrevista y evaluacion diagnostica",
        text: "El estudiante presenta una evaluacion diagnostica y sostenemos una entrevista con la familia para conocer sus expectativas.",
      },
      {
        number: "04",
        title: "Entrega de documentos",
        text: "Radica los documentos requeridos en la oficina de admisiones para formalizar el cupo.",
      },
      {
        number: "05",
        title: "Matricula",
        text: "Formaliza la matricula y recibe la bienvenida oficial a la comunidad Hipatia.",
      },
    ];
    const requirements = [
      "Registro civil de nacimiento o tarjeta de identidad (original y copia)",
      "Boletines o certificados de los dos ultimos años escolares",
      "Certificado de afiliacion a EPS y carne de vacunas al dia",
      "Paz y salvo del colegio de procedencia",
      "Dos fotografias tamano documento fondo blanco",
      "Fotocopia del documento de identidad de padres o acudientes",
    ];
    const dates = [
      { label: "Apertura de convocatoria", value: "Todo el a\xF1 o" },
      { label: "Visitas guiadas", value: "Martes y jueves, previa cita" },
      {
        label: "Inicio de clases (Calendario A)",
        value: "Ultima semana de enero",
      },
      {
        label: "Cupos disponibles",
        value: "Sujetos a disponibilidad por grado",
      },
    ];
    return renderTemplate`${maybeRenderHead()}<section class="admissions section-padding" id="admisiones"> <div class="container"> <div class="section-header fade-in"> <h2>Proceso de Admision</h2> <p>Un camino claro y acompanado, desde el primer contacto hasta el primer dia de clases en Villanueva,
        Casanare.</p> </div> <div class="admission-steps"> ${steps.map((step, i) => renderTemplate`<div${addAttribute(["admission-step", "fade-in", `fade-in-delay-${(i % 3) + 1}`], "class:list")}> <div class="admission-step-number" aria-hidden="true">${step.number}</div> <div class="admission-step-content"> <h3>${step.title}</h3> <p>${step.text}</p> </div> </div>`)} </div> <div class="admission-details-grid"> <div class="admission-card fade-in fade-in-delay-1"> <h3>Documentos requeridos</h3> <ul class="admission-requirements"> ${requirements.map((r) => renderTemplate`<li> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"></path> </svg> <span>${r}</span> </li>`)} </ul> </div> <div class="admission-card fade-in fade-in-delay-2"> <h3>Fechas clave</h3> <dl class="admission-dates"> ${dates.map((d) => renderTemplate`<div class="admission-date-item"> <dt>${d.label}</dt> <dd>${d.value}</dd> </div>`)} </dl> <a href="#contacto" class="btn btn-primary admission-cta">Iniciar mi proceso de admision</a> </div> </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Admissions.astro",
  void 0,
);

const $$Stats = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<section class="stats section-padding" id="admisiones" aria-label="Cifras destacadas"> <div class="container"> <div class="stats-grid"> <div class="stat-item fade-in"> <div class="stat-number" data-target="98">0</div> <div class="stat-divider"></div> <div class="stat-label">% de egresados universitarios</div> </div> <div class="stat-item fade-in fade-in-delay-1"> <div class="stat-number" data-target="15">0</div> <div class="stat-divider"></div> <div class="stat-label">+ Talleres extracurriculares</div> </div> <div class="stat-item fade-in fade-in-delay-2"> <div class="stat-number" data-target="100">0</div> <div class="stat-divider"></div> <div class="stat-label">% Educacion bilingue</div> </div> <div class="stat-item fade-in fade-in-delay-3"> <div class="stat-number" data-target="25">0</div> <div class="stat-divider"></div> <div class="stat-label">Años de trayectoria</div> </div> </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Stats.astro",
  void 0,
);

const $$Testimonials = createComponent(
  ($$result, $$props, $$slots) => {
    const testimonials = [
      {
        text: '"Hipatia ha transformado la forma en que mi hija ve el aprendizaje. Ya no estudia por obligacion, sino por pura curiosidad. El enfoque en el pensamiento critico es evidente en cada conversacion en casa."',
        initials: "MR",
        name: "Maria Rodriguez",
        role: "Madre de familia, Nivel Primaria",
        delay: "fade-in-delay-1",
      },
      {
        text: '"Como exalumno, puedo decir que Hipatia me preparo no solo para la universidad, sino para la vida. Aprendi a cuestionar, a investigar y a defender mis ideas con respeto. Eso no tiene precio."',
        initials: "CG",
        name: "Carlos Gomez",
        role: "Egresado 2022, Ingenieria en la Universidad Nacional",
        delay: "fade-in-delay-2",
      },
      {
        text: '"El programa bilingue es excepcional. Mis hijos no solo aprenden ingles, sino que desarrollan una mentalidad global desde pequenos. La comunidad de padres tambien es increiblemente colaborativa."',
        initials: "AL",
        name: "Ana Lopez",
        role: "Madre de familia, Nivel Inicial y Primaria",
        delay: "fade-in-delay-3",
      },
    ];
    return renderTemplate`${maybeRenderHead()}<section class="testimonials section-padding" id="testimonios"> <div class="container"> <div class="section-header fade-in"> <h2>Comunidad Hipatia</h2> <p>Lo que dicen las familias que forman parte de nuestra institucion.</p> </div> <div class="testimonials-grid"> ${testimonials.map((t) => renderTemplate`<article${addAttribute(["testimonial-card", "fade-in", t.delay], "class:list")}> <div class="testimonial-stars" aria-label="5 de 5 estrellas"> ${Array.from({ length: 5 }).map(() => renderTemplate`<svg viewBox="0 0 20 20"> <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path> </svg>`)} </div> <p class="testimonial-text">${t.text}</p> <div class="testimonial-author"> <div class="testimonial-avatar" aria-hidden="true">${t.initials}</div> <div class="testimonial-info"> <h4>${t.name}</h4> <span>${t.role}</span> </div> </div> </article>`)} </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Testimonials.astro",
  void 0,
);

const $$Contact = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<section class="contact section-padding" id="contacto"> <div class="container"> <div class="section-header fade-in"> <h2>Solicita informacion</h2> <p>Completa el formulario y nuestro equipo de admisiones te contactara para resolver todas tus dudas.</p> </div> <div class="contact-grid"> <div class="contact-form-wrapper fade-in fade-in-delay-1"> <form class="contact-form" id="contactForm" novalidate${addAttribute("", "data-endpoint")}> <input type="hidden" name="source" value="hipatia-web"> <div class="form-row"> <div class="form-group"> <label for="nombre">Nombre completo <span aria-label="obligatorio">*</span></label> <input type="text" id="nombre" name="nombre" required placeholder="Ej. Maria Gonzalez" aria-required="true"> <span class="form-error" id="error-nombre">Por favor ingresa tu nombre.</span> </div> <div class="form-group"> <label for="email">Correo electronico <span aria-label="obligatorio">*</span></label> <input type="email" id="email" name="email" required placeholder="tu@email.com" aria-required="true"> <span class="form-error" id="error-email">Ingresa un correo valido.</span> </div> </div> <div class="form-row"> <div class="form-group"> <label for="telefono">Telefono</label> <input type="tel" id="telefono" name="telefono" placeholder="+57 320 000 0000"> </div> <div class="form-group"> <label for="programa">Programa de interes <span aria-label="obligatorio">*</span></label> <select id="programa" name="programa" required aria-required="true"> <option value="" disabled selected>Selecciona un programa</option> <optgroup label="Técnicos"> <option value="tecnico-electricista">Técnico Electricista</option> <option value="tecnico-maquinaria-pesada">Técnico Laboral en Maquinaria Pesada</option> </optgroup> <optgroup label="Administrativos"> <option value="tecnico-administrativo">Técnico Asistente Administrativo</option> <option value="tecnico-contabilidad">Técnico Contabilidad y Finanzas</option> </optgroup> <optgroup label="Salud y Educación"> <option value="tecnico-educacion-infantil">Técnico Laboral en Educación Infantil</option> <option value="tecnico-atencion-primera-infancia">Técnico en Atención a la Primera Infancia</option> <option value="tecnico-seguridad-ocupacional">Técnico Laboral en Seguridad Ocupacional</option> <option value="curso-primeros-auxilios">Curso Básico en Primeros Auxilios</option> </optgroup> <optgroup label="Académicos"> <option value="validacion-bachillerato">Validación de Bachillerato</option> </optgroup> <option value="otro">Otro / No estoy seguro</option> </select> <span class="form-error" id="error-programa">Selecciona un programa.</span> </div> </div> <div class="form-group"> <label for="mensaje">Mensaje o consulta</label> <textarea id="mensaje" name="mensaje" rows="4" placeholder="Cuentanos en que podemos ayudarte..."></textarea> </div> <button type="submit" class="btn btn-primary btn-submit" id="submitBtn"> <span class="btn-text">Enviar solicitud</span> <span class="btn-loader" aria-hidden="true"> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle> <path d="M12 2a10 10 0 010 20" stroke-linecap="round"></path> </svg> </span> </button> <div class="form-success" id="formSuccess" role="status" aria-live="polite"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path> </svg> <div> <strong>Solicitud enviada!</strong> <p>Nos pondremos en contacto contigo en menos de 24 horas.</p> </div> </div> </form> </div> <div class="contact-info fade-in fade-in-delay-2"> <div class="contact-info-card"> <div class="contact-info-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"> <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path> <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path> </svg> </div> <div class="contact-info-text"> <h4>Direccion</h4> <p>Calle 8 No. 12-45, Barrio Centro<br>Villanueva, Casanare, Colombia</p> </div> </div> <div class="contact-info-card"> <div class="contact-info-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"> <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path> </svg> </div> <div class="contact-info-text"> <h4>Telefono</h4> <p><a href="tel:+573200000000">+57 320 000 0000</a><br><a href="tel:+578123456">(8) 123 4567</a></p> </div> </div> <div class="contact-info-card"> <div class="contact-info-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"> <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> </div> <div class="contact-info-text"> <h4>Correo electronico</h4> <p><a href="mailto:admisiones@hipatia.edu.co">admisiones@hipatia.edu.co</a><br><a href="mailto:info@hipatia.edu.co">info@hipatia.edu.co</a></p> </div> </div> <div class="contact-info-card"> <div class="contact-info-icon"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"> <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg> </div> <div class="contact-info-text"> <h4>Horario de atencion</h4> <p>Lunes a Viernes<br><strong>7:00 — 18:00</strong></p> </div> </div> <div class="contact-map"> <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15907.351659714392!2d-72.9252!3d4.6148!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMMMNDYnNTMuMyJOIDcywrA1NSczMC43Ilc!5e0!3m2!1ses!2sco!4v1710000000000!5m2!1ses!2sco" width="100%" height="180" style="border:0; border-radius: 16px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Ubicacion de Hipatia en el mapa">
  </iframe></div> </div> </div> </div> </section>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Contact.astro",
  void 0,
);

const $$Footer = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${maybeRenderHead()}<footer class="footer" id="contacto-footer"> <div class="container"> <div class="footer-grid"> <div class="footer-brand"> <span class="logo-text">Hipatia</span> <p>Institucion educativa comprometida con la excelencia academica, el pensamiento critico y la formacion
            integral de seres humanos conscientes y responsables.</p> <div class="footer-social"> <a href="https://www.facebook.com/hipatia.edu/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path> </svg> </a> <a href="#" aria-label="Instagram"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path> </svg> </a> <a href="#" aria-label="Twitter"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path> </svg> </a> <a href="#" aria-label="YouTube"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path> </svg> </a> </div> </div> <div class="footer-column"> <h4>Enlaces rapidos</h4> <ul> <li><a href="#inicio">Inicio</a></li> <li><a href="#filosofia">Nosotros</a></li> <li><a href="#programas">Programas</a></li> <li><a href="#admisiones">Admisiones</a></li> <li><a href="#testimonios">Testimonios</a></li> </ul> </div> <div class="footer-column"> <h4>Programas</h4> <ul> <li><a href="#">Educacion Inicial</a></li> <li><a href="#">Primaria</a></li> <li><a href="#">Secundaria</a></li> <li><a href="#">Talleres extracurriculares</a></li> <li><a href="#">Programa bilingue</a></li> </ul> </div> <div class="footer-column"> <h4>Contacto</h4> <ul> <li><a href="#">Calle 8 No. 12-45, Villanueva, Casanare</a></li> <li><a href="tel:+573200000000">+57 320 000 0000</a></li> <li><a href="mailto:info@hipatia.edu.co">info@hipatia.edu.co</a></li> <li><a href="#">Lunes a Viernes: 7:00 - 18:00</a></li> </ul> </div> </div> <div class="footer-bottom"> <p>Hipatia Institucion Educativa. Todos los derechos reservados.</p> <p>Disenado con amor al conocimiento.</p> </div> </div> </footer>`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/components/Footer.astro",
  void 0,
);

const $$Index = createComponent(
  ($$result, $$props, $$slots) => {
    return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { default: ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main> ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Philosophy", $$Philosophy, {})} ${renderComponent($$result2, "Programs", $$Programs, {})} ${renderComponent($$result2, "Admissions", $$Admissions, {})} ${renderComponent($$result2, "Stats", $$Stats, {})} ${renderComponent($$result2, "Testimonials", $$Testimonials, {})} ${renderComponent($$result2, "Contact", $$Contact, {})} </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
  },
  "/home/andres/Documentos/freelance/hipatia/src/pages/index.astro",
  void 0,
);

const $$file =
  "/home/andres/Documentos/freelance/hipatia/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/ Object.freeze(
  /*#__PURE__*/ Object.defineProperty(
    {
      __proto__: null,
      default: $$Index,
      file: $$file,
      url: $$url,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);

const page = () => _page;

export { page };
