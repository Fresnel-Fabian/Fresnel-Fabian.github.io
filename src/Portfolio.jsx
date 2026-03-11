
import { useState, useEffect, useRef } from "react";

const NAV = ["Work", "Projects", "Skills", "About"];

const EXPERIENCE = [
  {
    role: "Software Engineer — ML Platform",
    company: "Turbolab Technologies",
    location: "Kerala, India",
    dates: "Mar 2023 – Sep 2025",
    bullets: [
      "Designed model serving infrastructure for real-time inference endpoints with MLflow experiment tracking & model versioning",
      "Led Kubernetes migration from Apache Mesos — deployed 1,500+ production APIs with zero-downtime canary rollouts",
      "Cut API response latency 50% through distributed system profiling, caching optimization & Kubernetes resource tuning",
      "Contributed to open-source MLflow: distributed training integrations & model registry documentation",
    ],
  },
];

const PROJECTS = [
  {
    title: "Agentic Legal Document Analysis",
    stack: ["LangChain", "LLMs", "FastAPI", "React", "Kubernetes"],
    desc: "Hierarchical multi-agent RAG pipeline — local LLM autonomously analyzes, summarizes, and extracts legal insights on-premise. Adversarial review agents + citation verification engine minimize hallucinations.",
    tag: "GenAI",
  },
  {
    title: "NLP Text Classification — HuffPost",
    stack: ["PyTorch", "CNN", "Word2Vec", "FastText", "Scikit-learn"],
    desc: "End-to-end EDA and feature engineering on unstructured news data. Benchmarked RF → XGBoost → ANN → CNN; achieved ~86% classification accuracy with transformer embedding comparison.",
    tag: "NLP",
  },
  {
    title: "ML Drift Detection — Policy Shift Analysis",
    stack: ["XGBoost", "Evidently AI", "Prometheus", "Grafana"],
    desc: "Classification pipeline detecting policy shifts in text data with automated Evidently AI drift monitoring, Prometheus alerting, and retraining triggers.",
    tag: "MLOps",
  },
  {
    title: "Cost-Sensitive Threshold Optimization",
    stack: ["Scikit-learn", "Pandas", "Matplotlib"],
    desc: "Clinical ML framework on breast cancer dataset — threshold selection balancing precision/recall under real-world cost constraints, with ROC/PR curve visualizations for stakeholder communication.",
    tag: "ML",
  },
  {
    title: "Kubernetes ML Serving Platform",
    stack: ["Kubernetes", "Helm", "Prometheus", "Grafana", "Go"],
    desc: "Kubernetes-native model serving with automated canary deployments, HPA on inference latency SLOs, and full observability stack for throughput/error-rate monitoring.",
    tag: "MLOps",
  },
  {
    title: "Homomorphic Encryption on Healthcare Data",
    stack: ["Python", "Paillier HE", "Privacy-ML"],
    desc: "Privacy-preserving ML implementation applying Paillier homomorphic encryption to a healthcare dataset — enabling computation on encrypted data without exposing sensitive records.",
    tag: "Privacy",
  },
];

const SKILLS = {
  "ML & AI": ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Hugging Face", "LSTM", "CNN", "Vision Transformers"],
  "NLP & GenAI": ["BERT / GPT fine-tuning", "LangChain", "LLM orchestration", "RAG pipelines", "Word2Vec", "FastText"],
  "MLOps": ["MLflow", "Evidently AI", "Canary Deployment", "Model Monitoring", "CI/CD", "GitLab"],
  "Infrastructure": ["Kubernetes", "Docker", "Helm", "Prometheus", "Grafana", "Proxmox"],
  "Languages": ["Python", "Go", "Rust", "SQL", "Bash"],
  "Cloud & Data": ["AWS", "PostgreSQL", "Redis", "Kafka", "Feature Engineering"],
};

const TAG_COLORS = {
  GenAI: "#f5a623",
  NLP: "#7ee8a2",
  MLOps: "#4fc3f7",
  ML: "#ce93d8",
  Privacy: "#ff8a65",
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("Work");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c10",
      color: "#e8e3db",
      fontFamily: "'DM Sans', sans-serif",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=Space+Mono:wght@400;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #f5a62340; color: #f5a623; }

        .glitch {
          position: relative;
        }
        .glitch::before {
          content: attr(data-text);
          position: absolute;
          left: -2px;
          text-shadow: 2px 0 #f5a623;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim 4s infinite linear alternate-reverse;
          color: #e8e3db;
          opacity: 0.4;
        }
        @keyframes glitch-anim {
          0% { clip: rect(10px, 9999px, 18px, 0); }
          10% { clip: rect(60px, 9999px, 80px, 0); }
          20% { clip: rect(30px, 9999px, 45px, 0); }
          30% { clip: rect(75px, 9999px, 90px, 0); }
          40% { clip: rect(5px, 9999px, 25px, 0); }
          50% { clip: rect(50px, 9999px, 65px, 0); }
          60% { clip: rect(20px, 9999px, 35px, 0); }
          70% { clip: rect(85px, 9999px, 95px, 0); }
          80% { clip: rect(40px, 9999px, 55px, 0); }
          90% { clip: rect(15px, 9999px, 30px, 0); }
          100% { clip: rect(70px, 9999px, 82px, 0); }
        }

        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .card {
          background: #0d1219;
          border: 1px solid #1e2a38;
          border-radius: 12px;
          padding: 28px;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
          cursor: default;
        }
        .card:hover {
          border-color: #f5a62360;
          transform: translateY(-4px);
          box-shadow: 0 20px 60px #f5a62312;
        }

        .skill-pill {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 100px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          border: 1px solid #1e2a38;
          background: #0d1219;
          color: #8fa3bc;
          margin: 4px;
          transition: border-color 0.2s, color 0.2s;
        }
        .skill-pill:hover {
          border-color: #f5a62380;
          color: #f5a623;
        }

        .nav-link {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          color: #4a6480;
          cursor: pointer;
          padding: 8px 0;
          border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
          background: none;
          border-top: none;
          border-left: none;
          border-right: none;
        }
        .nav-link:hover, .nav-link.active {
          color: #f5a623;
          border-bottom-color: #f5a623;
        }

        .amber { color: #f5a623; }
        .teal { color: #4fc3f7; }
        .muted { color: #4a6480; }

        .grid-dots {
          background-image: radial-gradient(circle, #1e2a3820 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .tag {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 3px 10px;
          border-radius: 4px;
          display: inline-block;
        }

        .section-num {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: #f5a623;
          letter-spacing: 0.15em;
          margin-bottom: 8px;
        }

        .timeline-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #f5a623;
          flex-shrink: 0;
          margin-top: 6px;
          box-shadow: 0 0 12px #f5a62380;
        }

        .cursor-glow {
          position: fixed;
          pointer-events: none;
          z-index: 0;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, #f5a62308 0%, transparent 70%);
          transform: translate(-50%, -50%);
          transition: left 0.1s, top 0.1s;
        }
      `}</style>

      {/* Cursor glow */}
      <div className="cursor-glow" style={{ left: mousePos.x, top: mousePos.y }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "18px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "linear-gradient(to bottom, #080c10f0, #080c1000)",
        backdropFilter: "blur(8px)",
      }}>
        <span style={{ fontFamily: "Space Mono", fontSize: 13, color: "#f5a623", letterSpacing: "0.05em" }}>
          FF<span style={{ color: "#4a6480" }}>.dev</span>
        </span>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV.map(n => (
            <button key={n} className={`nav-link ${activeSection === n ? "active" : ""}`} onClick={() => scrollTo(n)}>
              {n.toUpperCase()}
            </button>
          ))}
          <a
            href="mailto:fabian.f@northeastern.edu"
            style={{
              fontFamily: "Space Mono", fontSize: 12, letterSpacing: "0.1em",
              color: "#080c10", background: "#f5a623",
              padding: "8px 18px", borderRadius: 6, textDecoration: "none",
              transition: "opacity 0.2s"
            }}
          >CONTACT</a>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="grid-dots" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "0 48px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative arc */}
        <div style={{
          position: "absolute", right: -180, top: "50%", transform: "translateY(-50%)",
          width: 600, height: 600, borderRadius: "50%",
          border: "1px solid #f5a62318",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: -80, top: "50%", transform: "translateY(-50%)",
          width: 400, height: 400, borderRadius: "50%",
          border: "1px solid #4fc3f718",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 820, position: "relative", zIndex: 1 }}>
          <p className="section-num" style={{
            opacity: loaded ? 1 : 0, transition: "opacity 0.6s 0.1s",
          }}>PORTLAND, ME — ROUX INSTITUTE</p>

          <h1 className="glitch" data-text="Fresnel Fabian" style={{
            fontFamily: "Syne", fontWeight: 800,
            fontSize: "clamp(56px, 8vw, 96px)",
            lineHeight: 1.0, letterSpacing: "-0.02em",
            color: "#e8e3db",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.8s 0.2s, transform 0.8s 0.2s",
            marginBottom: 16,
          }}>
            Fresnel Fabian
          </h1>

          <div style={{
            display: "flex", alignItems: "center", gap: 16, marginBottom: 32,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s 0.35s, transform 0.8s 0.35s",
          }}>
            <span style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 400, color: "#4a6480" }}>
              ML Engineer
            </span>
            <span style={{ color: "#f5a623", fontSize: 20 }}>×</span>
            <span style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 400, color: "#4a6480" }}>
              Data Scientist
            </span>
            <span style={{ color: "#f5a623", fontSize: 20 }}>×</span>
            <span style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 400, color: "#4a6480" }}>
              Systems Builder
            </span>
          </div>

          <p style={{
            fontSize: 17, lineHeight: 1.75, color: "#8fa3bc", maxWidth: 560,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s 0.5s, transform 0.8s 0.5s",
            marginBottom: 48,
          }}>
            M.P.S. Applied Machine Intelligence @ Northeastern · 4.0 GPA<br/>
            Building production ML systems, generative AI pipelines,
            and the infrastructure that keeps them honest.
          </p>

          <div style={{
            display: "flex", gap: 16, flexWrap: "wrap",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s 0.65s, transform 0.8s 0.65s",
          }}>
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/fresnel-fabian" },
              { label: "GitHub", href: "https://github.com/Fresnel-Fabian" },
              { label: "fabian.f@northeastern.edu", href: "mailto:fabian.f@northeastern.edu" },
            ].map(link => (
              <a key={link.label} href={link.href}
                style={{
                  fontFamily: "Space Mono", fontSize: 12,
                  color: "#4a6480", borderBottom: "1px solid #1e2a38",
                  textDecoration: "none", paddingBottom: 2,
                  transition: "color 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => { e.target.style.color = "#f5a623"; e.target.style.borderBottomColor = "#f5a623"; }}
                onMouseLeave={e => { e.target.style.color = "#4a6480"; e.target.style.borderBottomColor = "#1e2a38"; }}
              >{link.label}</a>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          opacity: loaded ? 0.4 : 0, transition: "opacity 1s 1.2s",
        }}>
          <span style={{ fontFamily: "Space Mono", fontSize: 10, letterSpacing: "0.2em", color: "#4a6480" }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #4a6480, transparent)" }} />
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "100px 48px", maxWidth: 900, margin: "0 auto" }}>
        <p className="section-num">01 — EXPERIENCE</p>
        <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 40, marginBottom: 56, letterSpacing: "-0.02em" }}>
          Where I've <span className="amber">shipped</span> things
        </h2>

        {EXPERIENCE.map((job, i) => (
          <div key={i} style={{ display: "flex", gap: 32, marginBottom: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div className="timeline-dot" />
              <div style={{ flex: 1, width: 1, background: "#1e2a38" }} />
            </div>
            <div className="card" style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
                <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20 }}>{job.role}</h3>
                <span style={{ fontFamily: "Space Mono", fontSize: 11, color: "#4a6480" }}>{job.dates}</span>
              </div>
              <p style={{ fontFamily: "Space Mono", fontSize: 12, color: "#f5a623", marginBottom: 20 }}>
                {job.company} · {job.location}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {job.bullets.map((b, j) => (
                  <li key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: "#f5a623", marginTop: 2, flexShrink: 0 }}>›</span>
                    <span style={{ fontSize: 15, lineHeight: 1.65, color: "#8fa3bc" }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {/* Education inline */}
        <div style={{ display: "flex", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div className="timeline-dot" style={{ background: "#4fc3f7", boxShadow: "0 0 12px #4fc3f780" }} />
          </div>
          <div className="card" style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
              <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20 }}>M.P.S. Applied Machine Intelligence</h3>
              <span style={{ fontFamily: "Space Mono", fontSize: 11, color: "#4a6480" }}>Aug 2025 – May 2027</span>
            </div>
            <p style={{ fontFamily: "Space Mono", fontSize: 12, color: "#4fc3f7", marginBottom: 16 }}>
              Northeastern University — Roux Institute · Portland, ME
            </p>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{
                fontFamily: "Space Mono", fontSize: 12,
                background: "#f5a62318", color: "#f5a623",
                padding: "4px 12px", borderRadius: 4, border: "1px solid #f5a62340"
              }}>GPA: 4.0 / 4.0</span>
              <span style={{ fontSize: 14, color: "#4a6480" }}>Finance Concentration</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 48px", background: "#0a0f16" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="section-num">02 — PROJECTS</p>
          <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 40, marginBottom: 56, letterSpacing: "-0.02em" }}>
            Things I've <span className="amber">built</span>
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 24,
          }}>
            {PROJECTS.map((proj, i) => (
              <div key={i} className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, lineHeight: 1.3, flex: 1 }}>{proj.title}</h3>
                  <span className="tag" style={{
                    background: `${TAG_COLORS[proj.tag]}18`,
                    color: TAG_COLORS[proj.tag],
                    border: `1px solid ${TAG_COLORS[proj.tag]}40`,
                    marginLeft: 12, flexShrink: 0,
                  }}>{proj.tag}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#8fa3bc", flex: 1 }}>{proj.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: "auto" }}>
                  {proj.stack.map(s => (
                    <span key={s} style={{
                      fontFamily: "Space Mono", fontSize: 10,
                      color: "#4a6480", border: "1px solid #1e2a38",
                      padding: "3px 8px", borderRadius: 4,
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 48px", maxWidth: 1000, margin: "0 auto" }}>
        <p className="section-num">03 — SKILLS</p>
        <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 40, marginBottom: 56, letterSpacing: "-0.02em" }}>
          The <span className="amber">toolkit</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className="card">
              <p style={{ fontFamily: "Space Mono", fontSize: 11, color: "#f5a623", letterSpacing: "0.1em", marginBottom: 16 }}>
                {cat.toUpperCase()}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {items.map(item => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 48px", background: "#0a0f16" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <p className="section-num">04 — ABOUT</p>
          <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 40, marginBottom: 48, letterSpacing: "-0.02em" }}>
            The <span className="amber">person</span> behind the pipelines
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            <div>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "#8fa3bc", marginBottom: 24 }}>
                I relocated from Kerala, India to Portland, Maine to pursue graduate studies at the Roux Institute — a place where applied AI meets regional impact. I'm drawn to the intersection of rigorous ML engineering and real-world deployment, particularly in domains where the stakes are high and the data is messy.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "#8fa3bc" }}>
                Outside of ML, I'm building a homelab Kubernetes cluster on Proxmox, swimming at local pools to stay grounded in the community, and exploring questions at the edge of AI, consciousness, and cognitive architecture.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "Current Focus", value: "Graduate ML coursework + local AI infrastructure for Maine municipalities" },
                { label: "Open Source", value: "MLflow contributor — distributed training integrations & model registry docs" },
                { label: "Homelab", value: "Proxmox · Kubernetes · RX 6600 XT · Qwen3 8B inference · Tailscale" },
                { label: "Interests", value: "Neuroplasticity · Consciousness · Contemplative practice · Sci-fi film" },
              ].map(item => (
                <div key={item.label} style={{ borderLeft: "2px solid #1e2a38", paddingLeft: 20 }}>
                  <p style={{ fontFamily: "Space Mono", fontSize: 11, color: "#f5a623", marginBottom: 6, letterSpacing: "0.08em" }}>
                    {item.label.toUpperCase()}
                  </p>
                  <p style={{ fontSize: 14, color: "#8fa3bc", lineHeight: 1.6 }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER / CTA */}
      <section style={{
        padding: "100px 48px",
        textAlign: "center",
        borderTop: "1px solid #1e2a38",
      }}>
        <p style={{ fontFamily: "Space Mono", fontSize: 11, color: "#4a6480", letterSpacing: "0.15em", marginBottom: 24 }}>
          AVAILABLE FOR CO-OP · PORTLAND, ME
        </p>
        <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.1, marginBottom: 40 }}>
          Let's build something<br/><span className="amber">worth shipping.</span>
        </h2>
        <a href="mailto:fabian.f@northeastern.edu" style={{
          fontFamily: "Space Mono", fontSize: 14, letterSpacing: "0.1em",
          color: "#080c10", background: "#f5a623",
          padding: "16px 40px", borderRadius: 8,
          textDecoration: "none", display: "inline-block",
          transition: "opacity 0.2s, transform 0.2s",
        }}
          onMouseEnter={e => { e.target.style.opacity = "0.85"; e.target.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.target.style.opacity = "1"; e.target.style.transform = "translateY(0)"; }}
        >GET IN TOUCH →</a>
        <p style={{ marginTop: 64, fontFamily: "Space Mono", fontSize: 11, color: "#1e2a38" }}>
          © 2026 Fresnel Fabian · Portland, Maine
        </p>
      </section>
    </div>
  );
}
