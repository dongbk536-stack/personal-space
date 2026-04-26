"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import photo1 from "../3575ed28b6dadea8260071cefc7b95d8.jpg";
import photo2 from "../3f7d52babfa14c953981a5ae4129f60b.jpg";
import photo3 from "../52b362dca95746166a811efd8bf919f1.jpg";
import photo4 from "../9be434c0b02b3f4b9c343ca2b27db885.jpg";
import photo5 from "../cf60dfb63d49c5f0cb88a8337da8c6bb.jpg";
import photo6 from "../lifestyle-6.png";

const filters = ["All", "Statistics", "Machine Learning", "Data Analysis", "Numerical Methods"] as const;

const quickFacts = [
  { label: "Current Focus", value: "Statistics, modeling, and machine learning" },
  { label: "Graduate Study", value: "M.S. in Statistics, CUHK-Shenzhen" },
  { label: "Working Style", value: "Calm, structured, and research-oriented" }
];

const researchInterests = [
  {
    title: "Statistical Learning",
    description:
      "I am interested in how statistical structure, regularization, and uncertainty estimation improve real-world decision systems."
  },
  {
    title: "Machine Learning Systems",
    description:
      "I enjoy turning models into reliable workflows, from data cleaning and training loops to evaluation pipelines that are easy to reproduce."
  },
  {
    title: "Causal & Applied Inference",
    description:
      "My academic attention leans toward interpretable methods that explain what changed, why it changed, and how confident we should be."
  }
];

const projectData = [
  {
    title: "LLM Pretraining and Mathematical Fine-Tuning",
    category: "Machine Learning",
    period: "Research Project",
    summary:
      "Built a NanoGPT training workflow, processed a 100M-token corpus, and adapted a GPT-2 style model for mathematical problem solving.",
    outcome: "Focused on training setup, data preparation, and task-specific adaptation.",
    tags: ["PyTorch", "Hugging Face", "Data Pipeline"],
    cover: "https://images-assets.nasa.gov/image/PIA14417/PIA14417~medium.jpg"
  },
  {
    title: "Conference Market Expansion Analytics",
    category: "Data Analysis",
    period: "Consulting Project",
    summary:
      "Designed and analyzed 500+ valid survey responses, then translated segmentation and regression outputs into an actionable market strategy.",
    outcome: "Produced a decision-oriented report combining descriptive, predictive, and business-facing analysis.",
    tags: ["SPSS", "Regression", "Survey Design"],
    cover: "https://images-assets.nasa.gov/image/PIA15658/PIA15658~medium.jpg"
  },
  {
    title: "RIS-Based Communication and Power Transfer Modeling",
    category: "Numerical Methods",
    period: "Academic Project",
    summary:
      "Developed beamforming logic and simulation workflows in MATLAB for long-distance communication and energy transfer scenarios.",
    outcome: "Connected algorithm design with simulation validation and paper-ready documentation.",
    tags: ["MATLAB", "Optimization", "Simulation"],
    cover:
      "https://images-assets.nasa.gov/image/hubble-sees-the-wings-of-a-butterfly-the-twin-jet-nebula_20283986193_o/hubble-sees-the-wings-of-a-butterfly-the-twin-jet-nebula_20283986193_o~small.jpg"
  },
  {
    title: "Regression and Visualization Practice Archive",
    category: "Statistics",
    period: "Coursework + Practice",
    summary:
      "Collected small applied studies around regression, statistical testing, and visual explanation for coursework and independent practice.",
    outcome: "Strengthened my ability to explain statistical reasoning clearly instead of only presenting final numbers.",
    tags: ["Inference", "Visualization", "Reporting"],
    cover: "https://images-assets.nasa.gov/image/PIA12235/PIA12235~medium.jpg"
  }
];

const timelineEvents = [
  {
    year: "2021",
    title: "B.S. in Mathematics and Applied Mathematics",
    type: "Education",
    detail: "Started undergraduate training with a focus on mathematical foundations and structured quantitative thinking."
  },
  {
    year: "2024",
    title: "First-Author Academic Papers",
    type: "Research",
    detail: "Contributed first-author papers for ICFTBA 2024 and CONF-MLA 2024."
  },
  {
    year: "2024",
    title: "National Competition Achievement",
    type: "Competition",
    detail: "Received first prize in a national communication and information processing competition."
  },
  {
    year: "2025",
    title: "Applied Analytics and Simulation Projects",
    type: "Projects",
    detail: "Expanded project work across market analytics, numerical modeling, and machine learning practice."
  },
  {
    year: "2025-2027",
    title: "M.S. in Statistics at CUHK-Shenzhen",
    type: "Education",
    detail: "Current graduate study centered on statistical learning, data visualization, and regression analysis."
  }
];

const strengths = [
  "Python (PyTorch / Hugging Face / NumPy / Pandas)",
  "SQL data querying and cleaning",
  "MATLAB modeling and simulation",
  "SPSS statistical analysis",
  "Research reading and academic writing",
  "IELTS 6.5"
];

const memories = [
  { src: photo1, alt: "Lifestyle photo 1", title: "Daily Note", caption: "Quiet moments and observation." },
  { src: photo2, alt: "Lifestyle photo 2", title: "Outside the Frame", caption: "A softer record of daily rhythm." },
  { src: photo3, alt: "Lifestyle photo 3", title: "Natural Light", caption: "Simple scenes with calm texture." },
  { src: photo4, alt: "Lifestyle photo 4", title: "Weekend Fragment", caption: "Short pauses away from coursework." },
  { src: photo5, alt: "Lifestyle photo 5", title: "Stillness", caption: "Minimal, personal, unforced." },
  { src: photo6, alt: "Lifestyle photo 6", title: "City Evening", caption: "A relaxed record of place and time." }
];

const regressionPoints = [
  { x: 36, y: 152 },
  { x: 70, y: 136 },
  { x: 112, y: 123 },
  { x: 145, y: 105 },
  { x: 188, y: 100 },
  { x: 224, y: 82 },
  { x: 274, y: 76 },
  { x: 318, y: 58 }
];

const particlePoints = [
  { x: 62, y: 92, r: 4 },
  { x: 108, y: 148, r: 3 },
  { x: 146, y: 74, r: 5 },
  { x: 184, y: 126, r: 3 },
  { x: 232, y: 64, r: 4 },
  { x: 268, y: 148, r: 5 },
  { x: 316, y: 96, r: 4 }
];

function normalCurvePath() {
  const points = Array.from({ length: 25 }, (_, index) => {
    const x = index / 24;
    const scaledX = -3 + x * 6;
    const density = Math.exp(-(scaledX * scaledX) / 2);
    const px = 28 + x * 304;
    const py = 176 - density * 108;

    return `${px},${py}`;
  });

  return points.join(" ");
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [labMode, setLabMode] = useState<"normal" | "regression" | "particles">("normal");
  const [copied, setCopied] = useState(false);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projectData;
    }

    return projectData.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("1979480683@qq.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="site-bg">
      <div className="hero-galaxy" aria-hidden="true" />
      <div className="hero-galaxy-overlay" aria-hidden="true" />
      <div className="content-galaxy" aria-hidden="true" />
      <div className="stars stars-one" />
      <div className="stars stars-two" />
      <div className="noise" />

      <header className="hero container" id="top">
        <nav className="hero-nav">
          <span className="brand">Dong Bokun</span>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#interests">Interests</a>
            <a href="#projects">Projects</a>
            <a href="#lab">Data Lab</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-copy">
          <p className="badge">OPEN TO WORK / STATISTICS / DATA SCIENCE / MACHINE LEARNING</p>
          <p className="hero-kicker">Hello, I&apos;m</p>
          <h1>Dong Bokun.</h1>
          <p className="hero-role">A statistics student building careful, research-driven data work.</p>
          <p className="hero-subtitle">
            I am currently pursuing an M.S. in Statistics at The Chinese University of Hong Kong,
            Shenzhen. My work sits between statistical reasoning, practical analysis, and machine
            learning workflows that aim to be rigorous, explainable, and useful.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore Projects
            </a>
            <a className="btn btn-ghost" href="/dong-bokun-cv.pdf" download>
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-metrics">
          {quickFacts.map((fact) => (
            <article key={fact.label} className="metric-card">
              <p className="metric-label">{fact.label}</p>
              <p className="metric-value">{fact.value}</p>
            </article>
          ))}
        </div>

        <p className="scroll-hint">Scroll to explore</p>
      </header>

      <section className="container section-shell" id="about">
        <div className="section-heading">
          <p className="section-tag">ABOUT</p>
          <h2>Research-minded, detail-sensitive, and still early in a long path.</h2>
        </div>
        <div className="about-panel">
          <div className="about-copy">
            <p>
              My academic background started from mathematics and is now moving deeper into
              statistics and data science. I care about how quantitative work is structured, how
              evidence is communicated, and how models behave outside ideal settings.
            </p>
            <p>
              I am especially motivated by projects that require both technical reasoning and calm
              judgment: cleaning imperfect data, selecting an appropriate method, and explaining the
              result with honesty rather than overclaiming.
            </p>
          </div>
          <div className="strength-grid">
            {strengths.map((skill) => (
              <article key={skill} className="skill-pill">
                {skill}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-shell" id="interests">
        <div className="section-heading">
          <p className="section-tag">RESEARCH INTERESTS</p>
          <h2>Areas I want to keep studying, building, and explaining better.</h2>
        </div>
        <div className="interest-grid">
          {researchInterests.map((item) => (
            <article key={item.title} className="interest-card">
              <div className="interest-glow" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-shell" id="projects">
        <div className="section-heading section-heading-row">
          <div>
            <p className="section-tag">PROJECT FILTER</p>
            <h2>Selected work across statistics, machine learning, and quantitative modeling.</h2>
          </div>
          <p className="section-note">
            The filter is meant to show range, not decoration. It helps recruiters and faculty read
            the work through the lens they care about.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Project categories">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-chip${activeFilter === filter ? " is-active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid-v2">
          {visibleProjects.map((project) => (
            <article key={project.title} className="project-card project-card-v2">
              <div className="project-cover" style={{ backgroundImage: `url(${project.cover})` }} />
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-period">{project.period}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <p className="project-outcome">{project.outcome}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-shell" id="timeline">
        <div className="section-heading">
          <p className="section-tag">ACADEMIC TIMELINE</p>
          <h2>A compact view of education, research, competitions, and project growth.</h2>
        </div>
        <div className="timeline-list">
          {timelineEvents.map((event) => (
            <article key={`${event.year}-${event.title}`} className="timeline-row">
              <div className="timeline-year">{event.year}</div>
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <p className="timeline-type">{event.type}</p>
                <h3>{event.title}</h3>
                <p>{event.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-shell" id="lab">
        <div className="section-heading section-heading-row">
          <div>
            <p className="section-tag">INTERACTIVE DATA LAB</p>
            <h2>A small visualization corner for how I think: probability, trend, and structure.</h2>
          </div>
          <div className="lab-switches">
            <button
              type="button"
              className={`filter-chip${labMode === "normal" ? " is-active" : ""}`}
              onClick={() => setLabMode("normal")}
            >
              Normal Curve
            </button>
            <button
              type="button"
              className={`filter-chip${labMode === "regression" ? " is-active" : ""}`}
              onClick={() => setLabMode("regression")}
            >
              Regression
            </button>
            <button
              type="button"
              className={`filter-chip${labMode === "particles" ? " is-active" : ""}`}
              onClick={() => setLabMode("particles")}
            >
              Data Particles
            </button>
          </div>
        </div>

        <div className="lab-panel">
          <div className="lab-copy">
            {labMode === "normal" && (
              <>
                <h3>Normal distribution as a visual language</h3>
                <p>
                  A simple curve, but a useful reminder: variance, density, and uncertainty are not
                  abstract concepts when interpreting real data.
                </p>
              </>
            )}
            {labMode === "regression" && (
              <>
                <h3>Regression as explanation, not only prediction</h3>
                <p>
                  I use regression thinking to connect signal with structure and to communicate what
                  the trend means, not only whether the fit is statistically acceptable.
                </p>
              </>
            )}
            {labMode === "particles" && (
              <>
                <h3>Data points before the model</h3>
                <p>
                  Good analysis starts with observation. Even small point clouds can reveal spread,
                  density, and pattern before any formal model is chosen.
                </p>
              </>
            )}
          </div>

          <div className="lab-visual" aria-live="polite">
            <svg viewBox="0 0 360 210" className="lab-svg" role="img" aria-label="Statistics visualization">
              <defs>
                <linearGradient id="labLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(184,200,255,0.35)" />
                  <stop offset="100%" stopColor="rgba(158,195,222,0.95)" />
                </linearGradient>
              </defs>

              <g className="lab-grid">
                <line x1="28" y1="180" x2="332" y2="180" />
                <line x1="28" y1="28" x2="28" y2="180" />
                <line x1="28" y1="130" x2="332" y2="130" />
                <line x1="28" y1="80" x2="332" y2="80" />
              </g>

              {labMode === "normal" && (
                <>
                  <polyline points={normalCurvePath()} className="curve-line" />
                  <line x1="180" y1="42" x2="180" y2="180" className="curve-guide" />
                </>
              )}

              {labMode === "regression" && (
                <>
                  <line x1="32" y1="154" x2="324" y2="56" className="curve-line" />
                  {regressionPoints.map((point) => (
                    <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="4.2" className="point-dot" />
                  ))}
                </>
              )}

              {labMode === "particles" && (
                <>
                  {particlePoints.map((point, index) => (
                    <circle
                      key={`${point.x}-${point.y}`}
                      cx={point.x}
                      cy={point.y}
                      r={point.r}
                      className={`particle-dot particle-${index + 1}`}
                    />
                  ))}
                  <path
                    d="M48 148 C102 92, 126 92, 180 112 S262 152, 324 84"
                    className="particle-trace"
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </section>

      <section className="container section-shell" id="life">
        <div className="section-heading">
          <p className="section-tag">LIFE OUTSIDE THE PAGE</p>
          <h2>Small records that keep the site personal, not just professional.</h2>
        </div>
        <div className="life-notes">
          <p>I keep a little space for reading, observation, and slow reflection.</p>
          <p>Photography helps me record texture, calmness, and the scenes I tend to notice.</p>
          <p>I prefer work that is complete first, and polished second.</p>
        </div>

        <div className="life-gallery" aria-label="Lifestyle gallery">
          {memories.map((memory) => (
            <figure key={memory.alt} className="life-card">
              <Image
                src={memory.src}
                alt={memory.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 920px) 50vw, 33vw"
                className="photo"
              />
              <figcaption className="photo-caption">
                <span>{memory.title}</span>
                <p>{memory.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container section-shell contact-shell" id="contact">
        <div className="section-heading section-heading-row">
          <div>
            <p className="section-tag">CONTACT</p>
            <h2>If the work feels relevant, I am happy to continue the conversation.</h2>
          </div>
          <p className="section-note">
            I am especially open to research internships, analytics roles, and early-career
            opportunities that value careful quantitative thinking.
          </p>
        </div>

        <div className="contact-panel">
          <div className="contact-primary">
            <p className="contact-email">1979480683@qq.com</p>
            <div className="contact-actions">
              <button type="button" className="btn btn-primary" onClick={handleCopyEmail}>
                {copied ? "Email Copied" : "Copy Email"}
              </button>
              <a className="btn btn-ghost" href="/dong-bokun-cv.pdf" download>
                Download CV
              </a>
            </div>
          </div>

          <div className="social-links" aria-label="Social links">
            <a className="social-link" href="mailto:1979480683@qq.com">
              Email
            </a>
            <a className="social-link" href="#projects">
              Selected Projects
            </a>
            <a className="social-link" href="#lab">
              Data Lab
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
