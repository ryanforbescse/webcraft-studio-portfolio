import HeroTitle from "./hero-title";
import CurrentYear from "./current-year";
import ContactActions from "./contact-actions";
import Reveal from "./reveal";
import { siteConfig } from "./site-config";

const projects = [
  {
    number: "01",
    category: "E-COMMERCE · NEXT.JS",
    name: "Ceylon Spice Co.",
    description:
      "A premium e-commerce experience showcasing Ceylon tea and selected products from Sri Lanka, with product management, customer accounts and order functionality.",
    tags: ["Next.js", "Supabase", "E-commerce"],
    url: siteConfig.projects.ceylonSpice,
    status: "INDEPENDENT PROJECT",
  },
  {
    number: "02",
    category: "BUSINESS SOFTWARE · NEXT.JS",
    name: "Veyora",
    description:
      "A business software concept bringing inventory, procurement, finance, sales and logistics workflows into one connected platform.",
    tags: ["Next.js", "Business Systems", "UI Design"],
    url: siteConfig.projects.veyora,
    status: "CONCEPT PROJECT",
  },
  {
    number: "03",
    category: "B2B PLATFORM · NEXT.JS",
    name: "Global Trade Network",
    description:
      "A B2B trading platform designed to connect businesses through company profiles, product listings and trade enquiries.",
    tags: ["Next.js", "Supabase", "B2B"],
    url: siteConfig.projects.globalTrade,
    status: "INDEPENDENT PROJECT",
  },
  {
    number: "04",
    category: "PROPERTY MAINTENANCE · NEXT.JS",
    name: "CoolFix Maintenance",
    description:
      "A professional property maintenance website for Dubai, featuring service information, service areas and direct WhatsApp enquiries.",
    tags: ["Next.js", "Business Website", "WhatsApp"],
    url: "https://coolfix-maintenance.vercel.app/",
    status: "WEBSITE DEMO",
  },
  {
    number: "05",
    category: "BEAUTY & WELLNESS · NEXT.JS",
    name: "Maison Elara",
    description:
      "A luxury salon website featuring an editorial visual experience, service presentations and elegant beauty-focused photography.",
    tags: ["Next.js", "Luxury Design", "Salon Website"],
    url: "https://maison-elara-ten.vercel.app/",
    status: "WEBSITE DEMO",
  },
];

const services = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Modern, responsive business websites designed to communicate your brand and help customers discover your services.",
  },
  {
    number: "02",
    title: "E-commerce Development",
    description:
      "Online shopping experiences with product catalogues, customer accounts, carts and order management.",
  },
  {
    number: "03",
    title: "Web Applications",
    description:
      "Custom digital platforms and practical business tools designed around your requirements.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <img src="/logos/hexodes-logo.svg" alt="HEXODES Digital Studio" />
          </a>

          <nav className="nav-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact" className="nav-contact">
              Contact Us <span>↗</span>
            </a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-content">
          <Reveal>
            <p className="eyebrow">
              WEB DESIGN & DIGITAL DEVELOPMENT · DUBAI, UAE
            </p>
          </Reveal>

          <Reveal delay={120}>
            <HeroTitle />
          </Reveal>

          <Reveal delay={220}>
            <p className="hero-description">
              We design and develop modern websites, e-commerce experiences and
              practical digital solutions for businesses ready to move forward.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-actions">
              <a href="#work" className="button-primary">
                Explore Our Work <span>↗</span>
              </a>

              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                  "Hello, I came across your website and would like to discuss a project.",
                )}`}
                className="button-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Us <span>↗</span>
              </a>
            </div>
          </Reveal>

          <div className="hero-bottom">
            <span>DESIGN · DEVELOPMENT · DIGITAL</span>
            <span>{siteConfig.tagline.toUpperCase()}</span>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-inner">
          <p>
            Thoughtful design. Useful technology. Digital experiences built
            around real business needs.
          </p>
          <span>01 — 03</span>
        </div>
      </section>

      <div
        className="marquee"
        aria-label="Web design, development, e-commerce and digital experiences"
      >
        <div className="marquee-track" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <span className="marquee-group" key={index}>
              WEB DESIGN <span>✳</span> DEVELOPMENT <span>✳</span>
              E-COMMERCE <span>✳</span> DIGITAL EXPERIENCES <span>✳</span>
              CREATIVE TECHNOLOGY <span>✳</span>
            </span>
          ))}
        </div>
      </div>

      <section className="section work-section" id="work">
        <div className="container">
          <Reveal>
            <p className="eyebrow">SELECTED PROJECTS</p>
            <h2 className="section-heading">
              Digital ideas brought to <span className="gold-text">life.</span>
            </h2>
            <p className="section-description">
              A selection of independent projects exploring e-commerce, business
              systems and digital platforms.
            </p>
          </Reveal>

          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={index * 100}>
                <article className="project-card">
                  <div className="project-number">{project.number}</div>

                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-status">
                    <span>{project.status}</span>

                    {project.url ? (
                      <a
                        href={project.url}
                        className="project-arrow"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name}`}
                      >
                        VIEW PROJECT ↗
                      </a>
                    ) : (
                      <span
                        className="project-arrow"
                        aria-label="Project link coming soon"
                      >
                        ↗
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <Reveal>
            <p className="eyebrow">WHAT WE DO</p>
            <h2 className="section-heading">
              Digital solutions for{" "}
              <span className="gold-text">modern business.</span>
            </h2>
            <p className="section-description">
              From a professional online presence to a customised digital
              platform, we focus on creating useful and accessible experiences.
            </p>
          </Reveal>

          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 120}>
                <article className="service-card">
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-line" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <Reveal>
            <div>
              <p className="eyebrow">BEHIND THE STUDIO</p>
              <h2 className="section-heading">
                Creative thinking.{" "}
                <span className="gold-text">Business understanding.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="about-copy">
              <p>
                HEXODES is an independent digital studio founded by{" "}
                {siteConfig.owner}, based in {siteConfig.location}.
              </p>
              <p>
                With a background in business operations, logistics, FMCG
                distribution and e-commerce, I understand the practical
                challenges businesses face and the importance of technology that
                delivers real value.
              </p>
              <p>
                At HEXODES, creative thinking meets intelligent technology. I
                combine modern web technologies with AI-assisted development
                workflows to build high-performance websites and digital
                experiences designed to help businesses grow.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <Reveal>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>
              Let's create something
              <br />
              <span>worth experiencing.</span>
            </h2>
            <p>
              Tell us about your business, your idea or the website you have in
              mind. Let's explore what we can create together.
            </p>
            <ContactActions />
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#home" className="brand">
            <img src="/logos/hexodes-logo.svg" alt="HEXODES Digital Studio" />
          </a>
          <p>Independent Digital Studio · {siteConfig.location}</p>
          <span>
            © <CurrentYear /> {siteConfig.name}
          </span>
        </div>
      </footer>
    </main>
  );
}
