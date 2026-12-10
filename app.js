// ==========================================================================
// DATOS DE OFERTA TECNOLÓGICA Y CASOS DE TRANSFERENCIA (LDS - DCCTI UBB)
// ==========================================================================

const OFFER_DATA = {
  software: {
    badge: 'Línea 01 · Ingeniería de Software',
    title: 'Desarrollo de Software a Medida e Interoperabilidad',
    selectValue: 'Software a Medida',
    description:
      'Diseño, construcción e integración de plataformas web, aplicaciones móviles y sistemas de gestión adaptados a los flujos operativos específicos de organizaciones públicas y privadas.',
    deliverables: [
      'Sistemas de gestión operativa, trazabilidad y control documental.',
      'Integración de plataformas vía APIs REST y estándares de interoperabilidad.',
      'Modernización de sistemas heredados y migración a arquitecturas cloud.',
      'Entrega íntegra de código fuente, arquitectura y manuales técnicos.'
    ],
    technologies: ['Python', 'JavaScript / React', 'Node.js', 'PostgreSQL / Oracle', 'Docker', 'APIs REST']
  },
  datos: {
    badge: 'Línea 02 · Analítica Avanzada',
    title: 'Ciencia de Datos, Business Intelligence e IA Aplicada',
    selectValue: 'Ciencia de Datos e IA',
    description:
      'Transformación de registros históricos y operativos en tableros ejecutivos, modelos predictivos y herramientas basadas en inteligencia artificial para la toma de decisiones.',
    deliverables: [
      'Tableros interactivos de monitoreo de indicadores clave (KPIs).',
      'Procesos automatizados de extracción, limpieza e integración de datos (ETL).',
      'Modelos de aprendizaje automático (Machine Learning) y análisis predictivo.',
      'Asistentes y procesamiento de lenguaje natural aplicado a gestión documental.'
    ],
    technologies: ['Python (Pandas / Scikit-learn)', 'R', 'Power BI / Looker Studio', 'SQL', 'NLP / LLMs']
  },
  calidad: {
    badge: 'Línea 03 · Aseguramiento Técnico',
    title: 'Auditoría de Requisitos, Calidad de Software y Seguridad',
    selectValue: 'Auditoría y Calidad',
    description:
      'Evaluación independiente de sistemas existentes o en desarrollo bajo estándares internacionales (IEEE / ISO), asegurando continuidad operativa, mantenibilidad y resguardo de información.',
    deliverables: [
      'Levantamiento y auditoría de Especificación de Requisitos de Software (ERS).',
      'Evaluación de arquitectura, rendimiento y deuda técnica.',
      'Revisión de controles de seguridad en sistemas de información críticos.',
      'Informes ejecutivos y planes de mitigación priorizados.'
    ],
    technologies: ['Estándares IEEE 830 / 29148', 'OWASP', 'Análisis Estático', 'Pruebas Automatizadas']
  },
  idi: {
    badge: 'Línea 04 · Innovación Aplicada',
    title: 'Prototipado Rápido y Formulación de Proyectos I+D+i',
    selectValue: 'Prototipado e I+D+i',
    description:
      'Acompañamiento técnico para validar soluciones tecnológicas tempranas (MVP) y co-formular iniciativas de innovación postulables a fondos públicos y regionales.',
    deliverables: [
      'Diseño y validación de Productos Mínimos Viables (MVP) funcionales.',
      'Transferencia tecnológica desde líneas de investigación del DCCTI.',
      'Soporte técnico para postulación a instrumentos CORFO, ANID y FIC-R.',
      'Pruebas de concepto en terreno junto a usuarios finales.'
    ],
    technologies: ['Prototipado Ágil', 'UX/UI Testing', 'Cloud Sandbox', 'Transferencia I+D+i']
  }
};

const TRANSFER_CASES = [
  {
    sector: 'salud',
    sectorLabel: 'Salud Pública',
    title: 'Interoperabilidad y Monitoreo de Listas de Espera Regionales',
    challenge: 'Fragmentación de registros clínicos y necesidad de visibilidad oportuna para la gestión de la red asistencial en Ñuble.',
    solution: 'Plataforma interoperable y tableros analíticos para el seguimiento de tiempos de espera y derivaciones.',
    impact: 'Trazabilidad regional y soporte directo a la toma de decisiones sanitarias.'
  },
  {
    sector: 'agro',
    sectorLabel: 'Agroindustria & Pymes',
    title: 'Trazabilidad Productiva y Control de Operaciones en Terreno',
    challenge: 'Registro manual de lotes, cosechas y despachos que dificultaba el control de costos y certificación.',
    solution: 'Sistema web modular adaptado a operación en campo con reportes consolidados de producción y logística.',
    impact: 'Reducción de errores de digitación y visibilidad en tiempo real por predio y lote.'
  },
  {
    sector: 'publico',
    sectorLabel: 'Gestión Municipal & Pública',
    title: 'Digitalización de Trámites y Gestión Territorial',
    challenge: 'Procesos internos basados en planillas aisladas y alta carga operativa en la atención ciudadana.',
    solution: 'Portal de gestión de solicitudes con flujos de aprobación, notificaciones y panel de indicadores comunales.',
    impact: 'Disminución en tiempos de respuesta y estandarización de atención.'
  },
  {
    sector: 'salud',
    sectorLabel: 'Salud Pública',
    title: 'Evaluación de Controles de Seguridad en Sistemas Clínicos',
    challenge: 'Necesidad de verificar el cumplimiento de estándares de seguridad en aplicaciones críticas de información.',
    solution: 'Auditoría automatizada y análisis de controles de seguridad aplicando técnicas avanzadas de ingeniería de software.',
    impact: 'Identificación temprana de brechas y fortalecimiento de arquitectura.'
  },
  {
    sector: 'agro',
    sectorLabel: 'Agroindustria & Pymes',
    title: 'Analítica Comercial y Pronóstico de Demanda para Pymes',
    challenge: 'Dificultad para anticipar quiebres de stock y estacionalidad en empresas comerciales de la región.',
    solution: 'Modelo de integración de ventas históricas y tablero de inteligencia de negocios.',
    impact: 'Optimización de compras y mejora en rotación de inventario.'
  },
  {
    sector: 'publico',
    sectorLabel: 'Gestión Municipal & Pública',
    title: 'Catastro e Infraestructura Tecnológica para Polos de Desarrollo',
    challenge: 'Requerimiento de levantamiento técnico de equipamiento, mantenimiento y brechas digitales.',
    solution: 'Sistema de inventario técnico y diagnóstico estructurado de necesidades administrativas y operativas.',
    impact: 'Hoja de ruta tecnológica priorizada para inversión institucional.'
  }
];

// ==========================================================================
// INICIALIZACIÓN Y MANEJO DEL DOM
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initOfferTabs();
  initTransferCases();
  initContactForm();
});

// 1. Menú móvil
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Pestañas de Oferta Tecnológica
function initOfferTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panelContainer = document.getElementById('offerPanel');

  if (!tabButtons.length || !panelContainer) return;

  function renderOffer(key) {
    const item = OFFER_DATA[key];
    if (!item) return;

    const deliverablesHtml = item.deliverables.map((d) => `<li>${d}</li>`).join('');
    const techTagsHtml = item.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join('');

    panelContainer.innerHTML = `
      <div class="offer-detail-grid">
        <div class="offer-detail-main">
          <span class="offer-badge">${item.badge}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <ul class="offer-deliverables">${deliverablesHtml}</ul>
          <a href="#contacto" class="btn btn-primary btn-sm" data-preselect="${item.selectValue}">
            Cotizar esta línea de servicio
          </a>
        </div>
        <aside class="offer-sidebar">
          <h4>Stack y Estándares Aplicados</h4>
          <div class="tech-tags">${techTagsHtml}</div>
          <p style="font-size: 0.84rem; color: var(--text-muted);">
            Todos los desarrollos incluyen acompañamiento académico del DCCTI-UBB y transferencia documentada al equipo de la contraparte.
          </p>
        </aside>
      </div>
    `;

    // Enlazar botón de preselección con el formulario
    const ctaBtn = panelContainer.querySelector('[data-preselect]');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        const select = document.getElementById('lineaSelect');
        if (select) select.value = ctaBtn.getAttribute('data-preselect');
      });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderOffer(btn.dataset.tab);
    });
  });

  // Render inicial
  renderOffer('software');
}

// 3. Filtro de Casos de Transferencia
function initTransferCases() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const casesGrid = document.getElementById('casesGrid');

  if (!filterButtons.length || !casesGrid) return;

  function renderCases(filter) {
    const filtered =
      filter === 'todos'
        ? TRANSFER_CASES
        : TRANSFER_CASES.filter((c) => c.sector === filter);

    casesGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="case-card">
          <div>
            <span class="case-sector">${item.sectorLabel}</span>
            <h3>${item.title}</h3>
            <div class="case-block">
              <strong>Desafío</strong>
              <p>${item.challenge}</p>
            </div>
            <div class="case-block">
              <strong>Solución LDS</strong>
              <p>${item.solution}</p>
            </div>
          </div>
          <div class="case-impact">✓ ${item.impact}</div>
        </article>
      `
      )
      .join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCases(btn.dataset.filter);
    });
  });

  // Render inicial
  renderCases('todos');
}

// 4. Validación de Formulario y Modal de Confirmación
function initContactForm() {
  const form = document.getElementById('contactForm');
  const modal = document.getElementById('confirmModal');
  const modalSummary = document.getElementById('modalSummary');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (!form || !modal) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const organizacion = document.getElementById('organizacion').value.trim();
    const email = document.getElementById('email').value.trim();
    const linea = document.getElementById('lineaSelect').value;
    const mensaje = document.getElementById('mensaje').value.trim();

    let isValid = true;

    // Limpiar errores previos
    document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));

    if (!nombre) {
      document.getElementById('errorNombre').textContent = 'Ingresa tu nombre y cargo.';
      isValid = false;
    }

    if (!organizacion) {
      document.getElementById('errorOrganizacion').textContent = 'Indica el nombre de tu empresa o institución.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      document.getElementById('errorEmail').textContent = 'Ingresa un correo electrónico válido.';
      isValid = false;
    }

    if (!mensaje) {
      document.getElementById('errorMensaje').textContent = 'Describe brevemente tu requerimiento.';
      isValid = false;
    }

    if (!isValid) return;

    modalSummary.textContent = `Gracias, ${nombre} (${organizacion}). Hemos registrado tu interés en "${linea}". El equipo del Laboratorio de Desarrollo de Software (DCCTI-UBB) se contactará contigo a ${email}.`;
    modal.hidden = false;
    form.reset();
  });

  closeModalBtn.addEventListener('click', () => {
    modal.hidden = true;
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}
