
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Gauge,
  RefreshCw,
  ShieldCheck,
  Users,
  Truck,
  Warehouse,
  Package,
  Network,
  ShoppingCart,
  Factory,
  Leaf,
  Ship,
  Layers3,
  Search,
  Settings,
  Menu,
  X,
} from "lucide-react";
import "./App.css";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Sectores", href: "#sectores" },
  { label: "Modelo operativo", href: "#modelo" },
  { label: "Visibilidad", href: "#visibilidad" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Contacto", href: "#contacto" },
];

const platforms = [
  { title: "Clientes", icon: Package, href: "https://clientes.vectria.cl" },
  { title: "Colaboradores", icon: Users, href: "https://equipo.vectria.cl" },
  { title: "Transportistas", icon: Truck, href: "https://transportistas.vectria.cl" },
];

const benefits = [
  {
    title: "Visibilidad",
    descriptionLines: ["Información clara", "y trazabilidad de cada", "operación."],
    icon: Eye,
  },
  {
    title: "Eficiencia",
    descriptionLines: ["Coordinación de", "recursos, procesos", "y tiempos."],
    icon: Gauge,
  },
  {
    title: "Continuidad",
    descriptionLines: [
      "Gestión de contingencias",
      "para mantener la operación",
      "en marcha.",
    ],
    icon: RefreshCw,
  },
  {
    title: "Seguridad",
    descriptionLines: ["Control y seguimiento", "para resguardar", "la carga."],
    icon: ShieldCheck,
  },
  {
    title: "Aliados",
    descriptionLines: ["Red de proveedores", "y colaboradores", "estratégicos."],
    icon: Users,
  },
];

const solutions = [
  {
    number: "01",
    title: "Transporte terrestre",
    description:
      "Coordinación de transporte de contenedores dry y reefer entre puertos, centros de distribución y destinos finales.",
    image: "/images/transporte-terrestre-reefer-msc.png",
    icon: Truck,
  },
  {
    number: "02",
    title: "Soluciones de almacenaje",
    description:
      "Almacenamiento y gestión de bodegas para pallets, bultos y carga general, con control de inventarios y movimientos de mercancías.",
    image: "/images/almacenaje-gestion.png",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "Distribución y última milla",
    description:
      "Coordinación de distribución y entregas desde centros de almacenamiento hasta puntos de venta y destinos finales.",
    image: "/images/distribucion-ultima-milla.png",
    icon: Package,
  },
  {
    number: "04",
    title: "Coordinación de operaciones",
    description:
      "Planificación y seguimiento de operaciones, articulando recursos, proveedores y actores de la cadena de suministro.",
    image: "/images/coordinacion-operaciones.png",
    icon: Layers3,
  },
  {
    number: "05",
    title: "Soluciones 3PL / 4PL",
    description:
      "Integración y administración de servicios logísticos mediante modelos de externalización 3PL y 4PL.",
    image: "/images/soluciones-3pl-4pl.png",
    icon: Network,
  },
  {
    number: "06",
    title: "Almacenaje portuario",
    description:
      "Coordinación de almacenamiento de contenedores y servicios a la carga: consolidado, desconsolidado, repaletizado, trasvasije y gestión de vacíos.",
    image: "/images/gestion-portuaria-deposito-contenedores.png",
    icon: Ship,
  },
];

const industries = [
  {
    number: "01",
    title: "Importación y exportación",
    image: "/images/sector-importacion-exportacion.png",
    imagePosition: "center",
  },
  {
    number: "02",
    title: "Retail y consumo",
    image: "/images/sector-retail-consumo.png",
    imagePosition: "center",
  },
  {
    number: "03",
    title: "Industria y manufactura",
    image: "/images/sector-industria-manufactura.png",
    imagePosition: "center",
  },
  {
    number: "04",
    title: "Agroindustria y alimentos",
    image: "/images/sector-agroindustria-alimentos.png",
    imagePosition: "center",
  },
  {
    number: "05",
    title: "Construcción y materiales",
    image: "/images/sector-construccion-materiales.png",
    imagePosition: "center",
  },
  {
    number: "06",
    title: "Minería y energía",
    image: "/images/sector-mineria-energia.png",
    imagePosition: "center",
  },
];

const operatingSteps = [
  {
    number: "01",
    title: "Understand the Need",
    description:
      "Analizamos las necesidades, características y requerimientos de cada operación para identificar oportunidades y definir sus objetivos.",
    descriptionEn:
      "We analyze the needs, characteristics and requirements of each operation to identify opportunities and define its objectives.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design the Solution",
    description:
      "Estructuramos una solución logística a medida, definiendo servicios, procesos, recursos y criterios de gestión.",
    descriptionEn:
      "We structure a tailored logistics solution, defining services, processes, resources and management criteria.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Integrate Capabilities",
    description:
      "Articulamos proveedores, colaboradores, tecnología y capacidades para conectar los distintos actores de la cadena.",
    descriptionEn:
      "We coordinate providers, partners, technology and capabilities to connect the different players across the supply chain.",
    icon: Network,
  },
  {
    number: "04",
    title: "Manage the Operation",
    description:
      "Coordinamos y supervisamos la operación, realizando seguimiento de servicios, cumplimiento, incidencias y resultados.",
    descriptionEn:
      "We coordinate and oversee the operation, monitoring services, compliance, incidents and results.",
    icon: RefreshCw,
  },
];

function Brand() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="VECTRIA Supply Chain Solutions"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        width: "320px",
        minWidth: "320px",
        maxWidth: "320px",
        flexShrink: 0,
      }}
    >
      <img
        src="/logos/vectria-logo-horizontal.png"
        alt="VECTRIA Supply Chain Solutions"
        style={{
          display: "block",
          width: "320px",
          maxWidth: "320px",
          height: "auto",
          maxHeight: "74px",
          objectFit: "contain",
          objectPosition: "left center",
        }}
      />
    </a>
  );
}

function PlatformAccess({ isEnglish }: { isEnglish: boolean }) {
  return (
    <div className="platform-access">
      {platforms.map(({ title, icon: Icon, href }, index) => (
        <a
          className="platform-link"
          key={title}
          href={href}
          aria-label={isEnglish ? `Access ${["Clients", "Team", "Carriers"][index]}` : `Acceder a ${title}`}
        >
          <Icon size={23} strokeWidth={1.8} />
          <span>
            <strong>{isEnglish ? ["Clients", "Team", "Carriers"][index] : title}</strong>
          </span>
        </a>
      ))}
    </div>
  );
}

function App() {
  const [openPanel, setOpenPanel] = useState<"navigation" | "platforms" | null>(null);
  const [language, setLanguage] = useState<"ES" | "EN">("ES");
  const isEnglish = language === "EN";
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    document.documentElement.lang = isEnglish ? "en" : "es";
  }, [isEnglish]);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const closeMenu = () => setOpenPanel(null);

  useEffect(() => {
    if (!openPanel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPanel(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openPanel]);

  useEffect(() => {
    const updateActiveSection = () => {
      const headerOffset = window.innerWidth <= 650 ? 76 : 96;
      // Activate a section when its top reaches the upper third of the
      // visible content area, rather than waiting until it passes the header.
      const activationLine = headerOffset + Math.min(220, window.innerHeight * 0.3);
      let currentSection = "inicio";

      const sectionPositions = navigation
        .map(({ href }) => {
          const section = document.querySelector<HTMLElement>(href);
          return section
            ? { id: href.slice(1), top: section.getBoundingClientRect().top }
            : null;
        })
        .filter((section): section is { id: string; top: number } => section !== null)
        .sort((a, b) => a.top - b.top);

      for (const section of sectionPositions) {
        if (section.top <= activationLine) currentSection = section.id;
        else break;
      }

      const atPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atPageBottom) currentSection = "contacto";

      setActiveSection((previous) => previous === currentSection ? previous : currentSection);
    };

    let frame = 0;
    const scheduleUpdate = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  const updateFormField = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_uh49san",
          template_id: "template_ksb5c6w",
          user_id: "aYkWu7u9cA9HxdVZu",
          template_params: formData,
        }),
      });

      if (!response.ok) throw new Error("EmailJS no pudo enviar la solicitud.");

      setFormStatus("success");
      setFormData({ name: "", company: "", email: "", phone: "", service: "", message: "" });
    } catch (error) {
      console.error("Error al enviar el formulario de contacto:", error);
      setFormStatus("error");
    }
  };

  return (
    <main>
      <header className={`site-header dual-header ${openPanel ? "panel-open" : ""}`}>
        <button
          className={`dual-menu-trigger dual-menu-trigger-left ${openPanel === "navigation" ? "is-active" : ""}`}
          type="button"
          aria-label={openPanel === "navigation" ? (isEnglish ? "Close navigation" : "Cerrar navegación") : (isEnglish ? "Open navigation" : "Abrir navegación")}
          aria-expanded={openPanel === "navigation"}
          aria-controls="navigation-drawer"
          onClick={() => setOpenPanel((current) => current === "navigation" ? null : "navigation")}
        >
          {openPanel === "navigation" ? <X size={23} /> : <Menu size={23} />}
        </button>

        <Brand />

        <button
          className={`dual-menu-trigger dual-menu-trigger-right ${openPanel === "platforms" ? "is-active" : ""}`}
          type="button"
          aria-label={openPanel === "platforms" ? (isEnglish ? "Close platforms" : "Cerrar plataformas") : (isEnglish ? "Open platforms and language" : "Abrir plataformas e idioma")}
          aria-expanded={openPanel === "platforms"}
          aria-controls="platforms-drawer"
          onClick={() => setOpenPanel((current) => current === "platforms" ? null : "platforms")}
        >
          {openPanel === "platforms" ? <X size={23} /> : <Menu size={23} />}
        </button>


      </header>

      {openPanel && createPortal(
        <>
          <button className="dual-panel-backdrop" type="button" aria-label={isEnglish ? "Close panel" : "Cerrar panel"} onClick={closeMenu} />
          <aside className={`dual-drawer dual-drawer-left ${openPanel === "navigation" ? "is-open" : ""}`} id="navigation-drawer" aria-hidden={openPanel !== "navigation"}>
            <div className="dual-drawer-heading">
              <span className="eyebrow">VECTRIA</span>
              <h2>{isEnglish ? "Navigation" : "Navegación"}</h2>
            </div>
            <nav className="main-nav" id="main-navigation" aria-label={isEnglish ? "Main navigation" : "Navegación principal"}>
              {navigation.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.href.slice(1));
                    closeMenu();
                  }}
                  className={activeSection === item.href.slice(1) ? "active" : ""}
                  aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                >
                  {(isEnglish ? ["Home", "About", "Solutions", "Industries", "Operating model", "Visibility", "Coverage", "Contact"] : navigation.map((entry) => entry.label))[index]}
                </a>
              ))}
            </nav>
          </aside>
          <aside className={`dual-drawer dual-drawer-right ${openPanel === "platforms" ? "is-open" : ""}`} id="platforms-drawer" aria-hidden={openPanel !== "platforms"}>
            <div className="dual-drawer-heading">
              <span className="eyebrow">VECTRIA</span>
              <h2>{isEnglish ? "Platforms" : "Plataformas"}</h2>
            </div>
            <div className="dual-drawer-platforms">
              <PlatformAccess isEnglish={isEnglish} />
            </div>
            <div className="dual-drawer-language">
              <span className="drawer-section-label">{isEnglish ? "Language" : "Idioma"}</span>
              <div className="header-language" aria-label={isEnglish ? "Selected language" : "Idioma seleccionado"}>
                <button type="button" className={language === "ES" ? "selected" : ""} onClick={() => setLanguage("ES")} aria-pressed={language === "ES"}>ES</button>
                <span className="language-divider">|</span>
                <button type="button" className={language === "EN" ? "selected" : ""} onClick={() => setLanguage("EN")} aria-pressed={language === "EN"}>EN</button>
              </div>
            </div>
          </aside>
        </>,
        document.body,
      )}

      <section className="hero" id="inicio">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <span className="eyebrow">SUPPLY CHAIN SOLUTIONS</span>

          <h1>
            {isEnglish ? <>We manage your<br />supply chain with<br /><span>visibility,</span><br /><span>control and efficiency.</span></> : <>Gestionamos tu<br />cadena de suministro<br />con <span>visibilidad,</span><br /><span>control y eficiencia.</span></>}
          </h1>

          <p className="hero-description">
            {isEnglish ? "We integrate logistics, technology and operational management to turn your operations into competitive advantages." : "Integramos logística, tecnología y gestión operacional para transformar tus operaciones en ventajas competitivas."}
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#contacto">
              {isEnglish ? "Let’s discuss your operation" : "Conversemos de tu operación"} <ArrowRight size={17} />
            </a>

            <a className="button-secondary" href="#soluciones">
              {isEnglish ? "Our solutions" : "Nuestras soluciones"}
            </a>
          </div>
        </div>
      </section>

      <section className="benefits-bar" aria-label={isEnglish ? "VECTRIA benefits" : "Beneficios VECTRIA"}>
        {benefits.map(({ title, descriptionLines, icon: Icon }, index) => (
          <div className="benefit-item" key={title}>
            <Icon className="benefit-icon" size={30} strokeWidth={1.7} />
            <div className="benefit-copy">
              <strong>{isEnglish ? ["Visibility", "Efficiency", "Continuity", "Security", "Partners"][index] : title}</strong>
              <p>
                {(isEnglish ? [["Clear information", "and traceability for every", "operation."], ["Coordination of", "resources, processes", "and timelines."], ["Contingency management", "to keep operations", "running."], ["Control and monitoring", "to safeguard", "your cargo."], ["A network of strategic", "suppliers and", "partners."]][index] : descriptionLines).map((line, lineIndex) => (
                  <span key={`${title}-${lineIndex}`}>{line}</span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="about-section" id="nosotros">
        <div className="about-content">
          <span className="eyebrow">{isEnglish ? "WHO WE ARE" : "QUIÉNES SOMOS"}</span>
          <h2>
            {isEnglish ? <>We integrate solutions.<br /><span>We connect operations.</span></> : <>Integramos soluciones.<br /><span>Conectamos operaciones.</span></>}
          </h2>
          <p>
            {isEnglish ? "VECTRIA is a Supply Chain Solutions company specializing in the coordination and management of logistics operations, integrating services, technology and a strategic partner network." : "VECTRIA es una empresa de Supply Chain Solutions especializada en la coordinación y gestión de operaciones logísticas, integrando servicios, tecnología y una red estratégica de colaboradores."}
          </p>
          <p>
            {isEnglish ? "We connect every stage of the supply chain through efficient, flexible management tailored to each client’s needs." : "Conectamos cada etapa de la cadena de suministro mediante una gestión eficiente, flexible y orientada a las necesidades de cada cliente."}
          </p>
          <a className="about-button" href="#sectores">
            {isEnglish ? "Discover VECTRIA" : "Conoce VECTRIA"} <ArrowRight size={17} />
          </a>
        </div>

        <div className="about-image">
          <img
            src="/images/nosotros-equipo.png"
            alt="Equipo de profesionales colaborando en una reunión estratégica"
            loading="lazy"
          />
          <div className="about-image-caption">
            <span>VECTRIA</span>
            <strong>SUPPLY CHAIN SOLUTIONS</strong>
          </div>
        </div>
      </section>

      <section className="solutions-section" id="soluciones">
        <div className="solutions-heading">
          <div className="solutions-intro">
            <span className="eyebrow">{isEnglish ? "OUR SOLUTIONS" : "NUESTRAS SOLUCIONES"}</span>
            <h2>
              {isEnglish ? <>An integrated<br /> <span>Supply Chain offering.</span></> : <>Una oferta integral<br />de <span>Supply Chain.</span></>}
            </h2>
          </div>
          <p className="solutions-lead">
            {isEnglish ? "We integrate logistics capabilities, specialized services and technology to connect every stage of your supply chain." : "Integramos capacidades logísticas, servicios especializados y tecnología para conectar cada etapa de tu cadena de suministro."}
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map(({ number, title, description, image, icon: Icon }) => (
            <a className="solution-card" href="#contacto" key={number}>
              <img
                src={image}
                alt=""
                loading="lazy"
                aria-hidden="true"
              />
              <div className="solution-card-overlay" />
              <div className="solution-card-content">
                <div className="solution-card-topline">
                  <span className="solution-number">{number}</span>
                  <Icon className="solution-icon" size={29} strokeWidth={1.6} />
                </div>
                <div className="solution-card-copy">
                  <h3>{isEnglish ? ["Ground transportation", "Warehousing solutions", "Distribution & last mile", "Operations coordination", "3PL / 4PL solutions", "Port warehousing"][Number(number)-1] : title}</h3>
                  <p>{isEnglish ? ["Coordination of dry and reefer container transportation between ports, distribution centers and final destinations.", "Warehousing and storage management for pallets, packages and general cargo, with inventory and goods movement control.", "Coordination of distribution and deliveries from storage centers to points of sale and final destinations.", "Planning and monitoring of operations, coordinating resources, suppliers and supply chain stakeholders.", "Integration and administration of logistics services through 3PL and 4PL outsourcing models.", "Coordination of container storage and cargo services: consolidation, deconsolidation, repalletizing, transloading and empty container management."][Number(number)-1] : description}</p>
                  <span className="solution-card-link">
                    {isEnglish ? "Explore solution" : "Conoce la solución"} <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="industries-section" id="sectores">
        <div className="industries-heading">
          <span className="eyebrow">{isEnglish ? "INDUSTRIES WE SERVE" : "SECTORES QUE ATENDEMOS"}</span>
          <h2>
            {isEnglish ? <>We connect industries.<br /><span>We drive operations.</span></> : <>Conectamos industrias.<br /><span>Impulsamos operaciones.</span></>}
          </h2>
          <p>
            {isEnglish ? "We develop Supply Chain solutions tailored to the needs, dynamics and challenges of each industry." : "Desarrollamos soluciones de Supply Chain adaptadas a las necesidades, dinámicas y desafíos de cada industria."}
          </p>
        </div>

        <div className="industries-grid">
          {industries.map(({ number, title, image, imagePosition }) => (
            <article className="industry-card" key={number}>
              <img
                src={image}
                alt=""
                loading="lazy"
                aria-hidden="true"
                style={{ objectPosition: imagePosition }}
              />
              <div className="industry-card-overlay" />
              <div className="industry-card-content">
                <span className="industry-number">{number}</span>
                <h3>{isEnglish ? ["Import & export", "Retail & consumer goods", "Industry & manufacturing", "Agribusiness & food", "Construction & materials", "Mining & energy"][Number(number)-1] : title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="operating-section" id="modelo">
        <div className="operating-heading">
          <span className="eyebrow">{isEnglish ? "OUR OPERATING MODEL" : "NUESTRO MODELO OPERATIVO"}</span>
          <h2>
            {isEnglish ? <>From strategy<br />to <span>execution.</span></> : <>De la estrategia<br />a la <span>operación.</span></>}
          </h2>
          <p>
            {isEnglish ? "Every operation starts with a need. At VECTRIA, we assess its requirements, design a solution, integrate the necessary capabilities and coordinate execution from start to finish." : "Cada operación comienza con una necesidad. En VECTRIA analizamos sus requerimientos, diseñamos una solución, integramos las capacidades necesarias y coordinamos su ejecución de principio a fin."}
          </p>
        </div>

        <div className="operating-process">
          <div className="operating-steps">
            {operatingSteps.map(({ number, title, description, descriptionEn, icon: Icon }) => (
              <article className="operating-step" key={number}>
                <div className="operating-step-icon">
                  <Icon size={31} strokeWidth={1.7} />
                </div>
                <div className="operating-step-content">
                  <span className="operating-step-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{isEnglish ? descriptionEn : description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="operating-timeline" aria-hidden="true">
            {operatingSteps.map(({ number }) => (
              <span className="operating-timeline-marker" key={number}>
                {number}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="visibility-section" id="visibilidad">
        <div className="visibility-heading">
          <span className="eyebrow">VECTRIA DIGITAL VISIBILITY</span>
          <div className="visibility-title-block">
            <h2>
              {isEnglish ? <>Your entire operation.<br /><span>All in one place.</span></> : <>Toda tu operación.<br /><span>En un solo lugar.</span></>}
            </h2>
            <a className="visibility-button" href="https://clientes.vectria.cl">
              {isEnglish ? "Explore our platform" : "Conoce nuestra plataforma"} <ArrowRight size={17} />
            </a>
          </div>
          <p>
            {isEnglish ? "Centralize your operational information on a digital platform that simplifies service tracking, document management and incident control, providing visibility and traceability at every stage of the supply chain." : "Centraliza la información de tus operaciones en una plataforma digital que facilita el seguimiento de servicios, la gestión documental y el control de incidencias, entregando visibilidad y trazabilidad en cada etapa de la cadena de suministro."}
          </p>
        </div>

        <div className="visibility-image">
          <img
            src="/images/vectria-digital-visibility.png"
            alt={isEnglish ? "VECTRIA digital logistics tracking and management platform" : "Plataforma digital VECTRIA de seguimiento y gestión logística"}
            loading="lazy"
          />
        </div>
      </section>

      <section className="coverage-section" id="cobertura">
        <div className="coverage-image">
          <img
            src="/images/cobertura-chile-santiago.png"
            alt={isEnglish ? "Santiago, Chile and the Andes Mountains" : "Santiago de Chile y la cordillera de los Andes"}
            loading="lazy"
          />
        </div>

        <div className="coverage-content">
          <div className="coverage-copy">
            <span className="eyebrow">{isEnglish ? "COVERAGE & OUTLOOK" : "COBERTURA Y PROYECCIÓN"}</span>
            <h2>
              {isEnglish ? <>Operating in Chile,<br /><span>with a regional outlook.</span></> : <>Operación en Chile,<br /><span>con visión regional.</span></>}
            </h2>
          </div>
          <div className="coverage-description">
            <p>
              {isEnglish ? "High-level logistics solutions for companies seeking continuity, control and sustainable growth." : "Soluciones logísticas de alto nivel para empresas que buscan continuidad, control y crecimiento sostenible."}
            </p>
            <a className="button-primary coverage-cta" href="#contacto">
              <span>
                {isEnglish ? "Let’s discuss your operation" : "Conversemos de tu operación"}
              </span>
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-heading">
          <span className="eyebrow">{isEnglish ? "LET’S CONNECT" : "CONECTEMOS"}</span>
          <h2>
            {isEnglish ? <>Your operation needs a solution.<br /><span>We can bring it together.</span></> : <>Tu operación necesita una solución.<br /><span>Nosotros podemos integrarla.</span></>}
          </h2>
          <p>
            {isEnglish ? "Tell us about your operation, logistics challenges or the opportunities you want to develop. Our team will review your requirements to find a solution that meets your needs." : "Cuéntanos sobre tu operación, tus desafíos logísticos o las oportunidades que buscas desarrollar. Nuestro equipo analizará tus requerimientos para encontrar una solución adecuada a tus necesidades."}
          </p>
        </div>

        <form className="contact-form" onSubmit={handleContactSubmit}>
          <div className="contact-form-grid">
            <label className="contact-field">
              <span>{isEnglish ? "Full name" : "Nombre y apellido"} <i>*</i></span>
              <input name="name" type="text" autoComplete="name" value={formData.name} onChange={updateFormField} placeholder={isEnglish ? "Your full name" : "Tu nombre completo"} required maxLength={120} />
            </label>
            <label className="contact-field">
              <span>{isEnglish ? "Company" : "Empresa"} <i>*</i></span>
              <input name="company" type="text" autoComplete="organization" value={formData.company} onChange={updateFormField} placeholder={isEnglish ? "Your company name" : "Nombre de tu empresa"} required maxLength={150} />
            </label>
            <label className="contact-field">
              <span>{isEnglish ? "Email address" : "Correo electrónico"} <i>*</i></span>
              <input name="email" type="email" autoComplete="email" value={formData.email} onChange={updateFormField} placeholder={isEnglish ? "name@company.com" : "nombre@empresa.cl"} required maxLength={254} />
            </label>
            <label className="contact-field">
              <span>{isEnglish ? "Phone" : "Teléfono"} <i>*</i></span>
              <input name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={updateFormField} placeholder="+56 9 1234 5678" required maxLength={30} />
            </label>
            <label className="contact-field contact-field-full">
              <span>{isEnglish ? "Service of interest" : "Servicio de interés"} <i>*</i></span>
              <select name="service" value={formData.service} onChange={updateFormField} required>
                <option value="" disabled>{isEnglish ? "Select a service" : "Selecciona un servicio"}</option>
                <option value="Transporte terrestre">{isEnglish ? "Ground transportation" : "Transporte terrestre"}</option>
                <option value="Soluciones de almacenaje">{isEnglish ? "Warehousing solutions" : "Soluciones de almacenaje"}</option>
                <option value="Distribución y última milla">{isEnglish ? "Distribution & last mile" : "Distribución y última milla"}</option>
                <option value="Coordinación de operaciones">{isEnglish ? "Operations coordination" : "Coordinación de operaciones"}</option>
                <option value="Soluciones 3PL / 4PL">{isEnglish ? "3PL / 4PL solutions" : "Soluciones 3PL / 4PL"}</option>
                <option value="Almacenaje portuario">{isEnglish ? "Port warehousing" : "Almacenaje portuario"}</option>
                <option value="Otro requerimiento">{isEnglish ? "Other requirement" : "Otro requerimiento"}</option>
              </select>
            </label>
            <label className="contact-field contact-field-full">
              <span>{isEnglish ? "Message" : "Mensaje"} <i>*</i></span>
              <textarea name="message" value={formData.message} onChange={updateFormField} placeholder={isEnglish ? "Briefly tell us what you need..." : "Cuéntanos brevemente qué necesitas..."} rows={5} required maxLength={3000} />
            </label>
          </div>

          <div className="contact-form-bottom">
            <p>{isEnglish ? "Fields marked with * are required." : "Los campos marcados con * son obligatorios."}</p>
            <button className="button-primary contact-submit" type="submit" disabled={formStatus === "sending"}>
              {formStatus === "sending" ? (isEnglish ? "Sending request..." : "Enviando solicitud...") : (isEnglish ? "Send request" : "Enviar solicitud")}
              <ArrowRight size={17} />
            </button>
          </div>
          {formStatus === "success" && (
            <p className="contact-feedback is-success" role="status">{isEnglish ? "Your message has been sent successfully. Thank you for contacting VECTRIA." : "Tu solicitud fue enviada correctamente. Gracias por contactar a VECTRIA."}</p>
          )}
          {formStatus === "error" && (
            <p className="contact-feedback is-error" role="alert">{isEnglish ? "We could not send your message. Please try again in a few minutes." : "No pudimos enviar tu solicitud. Inténtalo nuevamente en unos minutos."}</p>
          )}
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <a href="#inicio" aria-label={isEnglish ? "VECTRIA - back to home" : "VECTRIA - volver al inicio"}>
            <img
              src="/logos/vectria-logo-primary.png"
              alt="VECTRIA Supply Chain Solutions"
            />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 VECTRIA. {isEnglish ? "All rights reserved." : "Todos los derechos reservados."}</span>
          <span className="footer-credit">
            {isEnglish ? "Designed and developed by" : "Diseño y desarrollo por"}{" "}
            <a href="mailto:developersvito@gmail.com">Vito Developers</a>
          </span>
        </div>
      </footer>
    </main>
  );
}

export default App;
