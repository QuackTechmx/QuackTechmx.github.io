(() => {
  const page = window.PROJECT_PAGE || {};
  const isKosto = page.title === "Kosto";
  const isPassport = page.title === "Pasaporte Méx-tizo";

  const common = {
    es: {
      navAbout:"Nosotros", navWork:"Proyectos", navServices:"Servicios", navContact:"Contacto",
      back:"Volver a proyectos", status:"PROYECTO DESARROLLADO",
      factTypeLabel:"TIPO DE PROYECTO", factStackLabel:"TECNOLOGÍAS", factStudioLabel:"ESTUDIO",
      contactEyebrow:"¿TIENES UN PROYECTO EN MENTE?",
      contactTitle:'Construyamos algo<br><span class="gradient-text">con propósito.</span>',
      contactCta:"Hablemos de tu idea", footer:"Pensamiento claro. Desarrollo con propósito."
    },
    en: {
      navAbout:"About", navWork:"Projects", navServices:"Services", navContact:"Contact",
      back:"Back to projects", status:"PROJECT OVERVIEW",
      factTypeLabel:"PROJECT TYPE", factStackLabel:"TECHNOLOGIES", factStudioLabel:"STUDIO",
      contactEyebrow:"HAVE A PROJECT IN MIND?",
      contactTitle:'Let’s build something<br><span class="gradient-text">with purpose.</span>',
      contactCta:"Let's talk about your idea", footer:"Clear thinking. Purposeful development."
    }
  };

  const pages = {
    blueyog: {
      es: {
        eyebrow:"APLICACIÓN MÓVIL · ECOSISTEMA DIGITAL",
        headline:'Una experiencia conectada<br><span class="gradient-text">para clientes y equipos.</span>',
        description:"BlueYog integra herramientas digitales para mejorar la experiencia de los clientes y apoyar la operación del negocio. La aplicación de clientes reúne en un mismo espacio sus funciones de cashback, beneficios y consulta de sucursales.",
        galleryEyebrow:"EXPLORA LA APLICACIÓN",
        galleryTitle:'Sus principales<br><span class="muted-heading">secciones.</span>',
        factType:"Aplicación móvil"
      },
      en: {
        eyebrow:"MOBILE APP · DIGITAL ECOSYSTEM",
        headline:'A connected experience<br><span class="gradient-text">for customers and teams.</span>',
        description:"BlueYog brings together digital tools designed to improve the customer experience and support business operations. The customer app combines cashback, benefits, and branch information in one place.",
        galleryEyebrow:"EXPLORE THE APP",
        galleryTitle:'Its main<br><span class="muted-heading">sections.</span>',
        factType:"Mobile application"
      },
      features: {
        es:[["Menú principal","El punto de entrada a las funciones principales de BlueYog."],["Cashback","Consulta de la sección de cashback y recompensas disponibles."],["Beneficios","Espacio dedicado a los beneficios y promociones para clientes."],["Sucursales","Consulta de las sucursales disponibles."]],
        en:[["Main menu","The entry point to BlueYog’s main features."],["Cashback","A view of the cashback and available rewards section."],["Benefits","A dedicated space for customer benefits and promotions."],["Branches","Browse the available branch locations."]]
      }
    },
    kosto: {
      es: {
        eyebrow:"APLICACIÓN DE PRODUCTIVIDAD · COSTEO",
        headline:'Tus ideas tienen un costo.<br><span class="gradient-text">Kosto te ayuda a calcularlo.</span>',
        description:"Kosto es una aplicación para calcular costos de compra y venta en proyectos de emprendimiento de alimentos, tejido, impresión 3D, sublimación y otros proyectos creativos. Permite organizar productos e insumos, calcular costos y preparar documentos PDF.",
        status:"PRODUCTO EN EVOLUCIÓN",
        galleryEyebrow:"EXPLORA KOSTO",
        galleryTitle:'Conoce sus principales<br><span class="muted-heading">herramientas.</span>',
        galleryText:"Una mirada a las funciones principales de Kosto.",
        factType:"Aplicación de productividad"
      },
      en: {
        eyebrow:"PRODUCTIVITY APP · COSTING",
        headline:'Every idea has a cost.<br><span class="gradient-text">Kosto helps you calculate it.</span>',
        description:"Kosto is an app for calculating costs and pricing for food businesses, knitting, 3D printing, sublimation, and other creative projects. It helps organize products and supplies, calculate costs, and generate PDF documents.",
        status:"PRODUCT IN DEVELOPMENT",
        galleryEyebrow:"EXPLORE KOSTO",
        galleryTitle:'Explore its main<br><span class="muted-heading">tools.</span>',
        galleryText:"A look at Kosto’s main features.",
        factType:"Productivity application"
      },
      features: {
        es:[["Pantalla principal","Acceso a las herramientas y proyectos de costeo."],["Nuevo proyecto","Configuración de un proyecto para comenzar a calcular sus costos."],["Productos guardados","Consulta y organización de productos registrados."],["Ingredientes y materiales","Insumos almacenados para reutilizarlos en distintos proyectos."]],
        en:[["Home screen","Access Kosto’s tools and costing projects."],["New project","Set up a project and start calculating its costs."],["Saved products","Browse and organize registered products."],["Ingredients and materials","Supplies saved for reuse across different projects."]]
      }
    },
    passport: {
      es: {
        eyebrow:"EXPERIENCIA DIGITAL · EXPLORACIÓN Y GAMIFICACIÓN",
        headline:'Explorar también<br><span class="gradient-text">puede convertirse en una aventura.</span>',
        description:"Pasaporte Méx-tizo es un proyecto de experiencia digital que combina exploración, colección de sellos y elementos interactivos. Su propuesta busca convertir el descubrimiento en una experiencia participativa y memorable.",
        status:"EN DESARROLLO",
        previewEyebrow:"VISIÓN DEL PRODUCTO",
        previewTitle:'Una experiencia diseñada<br><span class="muted-heading">para explorar y descubrir.</span>',
        previewText:"La galería visual de este proyecto se incorporará cuando estén listas las capturas oficiales.",
        factType:"Experiencia digital"
      },
      en: {
        eyebrow:"DIGITAL EXPERIENCE · EXPLORATION & GAMIFICATION",
        headline:'Exploration can become<br><span class="gradient-text">an adventure of its own.</span>',
        description:"Pasaporte Méx-tizo is a digital experience project combining exploration, collectible stamps, and interactive elements. Its goal is to make discovery participatory and memorable.",
        status:"IN DEVELOPMENT",
        previewEyebrow:"PRODUCT VISION",
        previewTitle:'An experience designed<br><span class="muted-heading">for exploration and discovery.</span>',
        previewText:"A visual gallery will be added once the official screenshots are ready.",
        factType:"Digital experience"
      }
    }
  };

  const projectKey = isKosto ? "kosto" : isPassport ? "passport" : "blueyog";
  const project = pages[projectKey];
  let language = localStorage.getItem("quacktech-language") || "es";

  function applyLanguage() {
    const labels = {...common[language], ...project[language]};
    document.documentElement.lang = language;

    document.querySelectorAll("[data-project-label]").forEach(element => {
      const key = element.dataset.projectLabel;
      if (labels[key] !== undefined) element.innerHTML = labels[key];
    });

    const titles = project.features?.[language] || [];
    document.querySelectorAll("[data-feature-title]").forEach(element => {
      const item = titles[Number(element.dataset.featureTitle)];
      if (item) element.textContent = item[0];
    });
    document.querySelectorAll("[data-feature-desc]").forEach(element => {
      const item = titles[Number(element.dataset.featureDesc)];
      if (item) element.textContent = item[1];
    });

    const button = document.querySelector(".language-toggle");
    if (button) {
      button.textContent = language === "es" ? "EN" : "ES";
      button.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
    }
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();

    const languageButton = document.querySelector(".language-toggle");
    if (languageButton) languageButton.addEventListener("click", () => {
      language = language === "es" ? "en" : "es";
      localStorage.setItem("quacktech-language", language);
      applyLanguage();
    });

    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const open = menuToggle.getAttribute("aria-expanded") !== "true";
        nav.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }));
    }
  });
})();
