import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Braces,
  ChevronRight,
  Cpu,
  Gauge,
  Grid3X3,
  Layers3,
  ScanLine,
  Sparkles,
} from "lucide-react";

const gsap = window.gsap;
const Lenis = window.Lenis;

const appState = {
  profile: {
    name: "Sohail Amr Anwar",
    role: "Creative Technologist / Senior Graphic Designer / AI Specialist",
    academic:
      "Bachelor of Computer Science, El Sadat Academy for Management Science (Expected Graduation: 2027)",
    location: "Cairo, Egypt",
    summary:
      "High-impact creative technologist working at the intersection of graphic design, marketing, AI automation, and computer science. Builds GCC-focused visual identities, growth-design systems, and custom web tools that accelerate production and drive business results.",
    toolkit: [
      "Growth Design",
      "Motion Graphics",
      "AI Automation",
      "React / WordPress",
      "GCC Brand Systems",
    ],
    telemetry: [
      "Creative Technologist",
      "Senior Graphic Designer",
      "AI Workflow Specialist",
      "Enactus Project Manager",
      "Computer Science Student",
    ],
    impact: [
      "Gemini / Groq API workflows",
      "Adobe Creative Suite + After Effects",
      "Microsoft Dynamics 365 F&O",
      "Agile project leadership",
    ],
  },
  projects: [
    {
      id: "mai-hesham",
      index: "01",
      title: "Dr. Mai Hesham",
      category: "Pharmacy Social Media Campaigns",
      path: "/projects/1/",
      accent: "#00F0FF",
      focus:
        "Medical and lifestyle content optimization. High-end natural lighting compositions balanced by clean typographic design frameworks.",
      assets: [
        {
          src: "/projects/1/1.jpg",
          sourceId: "image_e549e4.jpg",
          caption:
            "Women's hormonal health, clear layout tracking, professional grading.",
        },
        {
          src: "/projects/1/2.jpg",
          sourceId: "image_e54a07.jpg",
          caption:
            "Seasonal commercial product campaign for Spasmodigestin, sharp staging.",
        },
        {
          src: "/projects/1/3.jpg",
          sourceId: "campaign-frame-03",
          caption: "Campaign visual frame 03.",
        },
        {
          src: "/projects/1/4.jpg",
          sourceId: "campaign-frame-04",
          caption: "Campaign visual frame 04.",
        },
      ],
    },
    {
      id: "elnozha",
      index: "02",
      title: "Elnozha",
      category: "B2B & Public Awareness",
      path: "/projects/2/",
      accent: "#FF3CF7",
      focus:
        "High-impact medical technology awareness. Heavy plum and indigo palettes punctuated by high-contrast typographic layouts.",
      assets: [
        {
          src: "/projects/2/1.jpg",
          sourceId: "image_e54d44.jpg",
          caption: "Audiogram awareness feature, integrated typographic blocking.",
        },
        {
          src: "/projects/2/2.jpg",
          sourceId: "image_e54d65.jpg",
          caption:
            "World Heart Day visual, anatomical 3D heart model, wave layout matrices.",
        },
        {
          src: "/projects/2/3.jpg",
          sourceId: "solution-asset-03",
          caption: "Solution asset 03.",
        },
        {
          src: "/projects/2/4.jpg",
          sourceId: "solution-asset-04",
          caption: "Solution asset 04.",
        },
      ],
    },
    {
      id: "dum",
      index: "03",
      title: "DUM",
      category: "Drive Ur Moment Packaging & Branding",
      path: "/projects/3/",
      accent: "#FF6B1A",
      focus:
        "Bold lifestyle packaging design systems. Vibrant orange palettes contrasting against vintage physical objects and structural textures.",
      assets: [
        {
          src: "/projects/3/1.jpg",
          sourceId: "image_e54dc6.jpg",
          caption:
            "Custom food packaging mockups staged on a vintage yellow car hood.",
        },
        {
          src: "/projects/3/2.png",
          sourceId: "image_e55089.png",
          caption:
            "Minimalist commercial delivery branding over architectural teal spaces.",
        },
        {
          src: "/projects/3/3.jpg",
          sourceId: "identity-asset-03",
          caption: "Identity asset 03.",
        },
        {
          src: "/projects/3/4.jpg",
          sourceId: "identity-asset-04",
          caption: "Identity asset 04.",
        },
      ],
    },
  ],
  experience: [
    {
      company: "PMC",
      title: "Senior Graphic Designer",
      detail:
        "Led motion graphic production and social media design for high-profile creative campaigns at Pyramids Media City, collaborating with production and marketing teams to align visuals with client brand goals and KPIs.",
      skills: ["Motion Graphics", "Campaign Design", "KPI Alignment"],
    },
    {
      company: "S-Plus / COPARTNER",
      title: "Graphic Designer",
      detail:
        "Developed creative concepts and branding materials for high-growth GCC clients, shaping visuals around regional market trends across digital and print media.",
      skills: ["GCC Markets", "Branding", "Digital / Print"],
    },
    {
      company: "Freelance",
      title: "WordPress Developer & AI Integrator",
      detail:
        "Designs and deploys custom SEO-optimized WordPress websites while building AI-powered tools, including student document summarizers and automated social media reel generators using the Groq API.",
      skills: ["WordPress", "Groq API", "SEO"],
    },
    {
      company: "Galaxy",
      title: "Microsoft Dynamics 365 F&O Consultant Intern",
      detail:
        "Specialized in Microsoft Dynamics 365 Finance & Operations consulting, enterprise specification mapping, ERP implementation drills, and business process analysis.",
      skills: ["Dynamics 365", "ERP Systems", "Business Mapping"],
    },
    {
      company: "AI Systems",
      title: "Growth Design Tool Builder",
      detail:
        "Designed AI-integrated workflow systems for product introductions and recipe approvals, plus web-based tools for automated marketing scripts and visual generation.",
      skills: ["Gemini API", "Automation", "Content Systems"],
    },
    {
      company: "ENACTUS",
      title: "Project Manager / Fundraising Vice Manager",
      detail:
        "Leads strategic planning and execution of social enterprise projects aligned with UN SDGs, after managing fundraising strategy, corporate sponsorships, and project capital as Vice Manager.",
      skills: ["Project Leadership", "Fundraising", "UN SDGs"],
    },
  ],
  cvProjects: [
    {
      title: "La Poire Workflow System",
      label: "Business Process Management",
      detail:
        "AI-integrated workflow for product introductions and recipe approvals, designed to reduce handoff friction and make approvals traceable.",
      stack: ["AI workflow", "Ops design", "Approval logic"],
    },
    {
      title: "AI Content Generator",
      label: "Marketing Production Tool",
      detail:
        "Web-based generator for automated campaign scripts and visual concepts, built to compress social media production time.",
      stack: ["Gemini / Groq", "Prompt systems", "Creative automation"],
    },
    {
      title: "Student Helper App",
      label: "Education Utility",
      detail:
        "Technical application that turns dense PDF and PPTX material into summaries and MCQ study flows for faster revision.",
      stack: ["PDF parsing", "PPTX analysis", "Study UX"],
    },
  ],
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function useLenisWarp() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });

    lenis.on("scroll", ({ velocity }) => {
      const warp = clamp(velocity * 0.02, -7, 7);
      const progress =
        window.scrollY /
        Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      gsap.to(document.documentElement, {
        "--scroll-warp": warp,
        "--scroll-stretch": Math.abs(warp) * 0.008,
        "--scroll-progress": progress,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      });
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      gsap.set(document.documentElement, {
        "--scroll-warp": 0,
        "--scroll-stretch": 0,
        "--scroll-progress": 0,
      });
    };
  }, []);
}

function ScrollHud() {
  return (
    <div className="scroll-hud" aria-hidden="true">
      <span />
    </div>
  );
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.16, ease: "power3.out" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.16, ease: "power3.out" });
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: 0.42, ease: "expo.out" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: 0.42, ease: "expo.out" });

    const move = (event) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const over = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (!target) return;
      const state = target.dataset.cursor;
      gsap.to(ringRef.current, {
        width: state === "project" ? 154 : 76,
        height: state === "project" ? 54 : 76,
        borderRadius: state === "project" ? 18 : 999,
        borderColor: state === "project" ? "rgba(199,255,46,0.95)" : "rgba(245,245,247,0.85)",
        duration: 0.34,
        ease: "elastic.out(1, 0.55)",
      });
      gsap.to(dotRef.current, {
        scale: state === "project" ? 0.55 : 1.7,
        backgroundColor: state === "project" ? "#C7FF2E" : "#F5F5F7",
        duration: 0.2,
      });
    };

    const out = (event) => {
      if (!event.target.closest("[data-cursor]")) return;
      gsap.to(ringRef.current, {
        width: 34,
        height: 34,
        borderRadius: 999,
        borderColor: "rgba(245,245,247,0.36)",
        duration: 0.32,
        ease: "power3.out",
      });
      gsap.to(dotRef.current, {
        scale: 1,
        backgroundColor: "#F5F5F7",
        duration: 0.2,
      });
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerout", out);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerout", out);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let points = [];
    let frame;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = [];
      const gap = width < 700 ? 42 : 58;
      for (let x = 0; x <= width + gap; x += gap) {
        for (let y = 0; y <= height + gap; y += gap) {
          points.push({ x, y, ox: x, oy: y });
        }
      }
    };

    const move = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const render = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(245,245,247,0.28)";
      context.strokeStyle = "rgba(245,245,247,0.045)";
      context.lineWidth = 1;

      points.forEach((point) => {
        const dx = pointer.x - point.ox;
        const dy = pointer.y - point.oy;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const force = Math.max(0, 1 - dist / 220);
        point.x += (point.ox - (dx / dist) * force * 34 - point.x) * 0.08;
        point.y += (point.oy - (dy / dist) * force * 34 - point.y) * 0.08;
        context.beginPath();
        context.arc(point.x, point.y, force > 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        context.fill();
      });

      for (let i = 0; i < points.length - 1; i += 1) {
        if (i % 7 === 0) {
          context.beginPath();
          context.moveTo(points[i].x, points[i].y);
          context.lineTo(points[i + 1].x, points[i + 1].y);
          context.stroke();
        }
      }

      frame = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}

function HeroTerminal({ profile }) {
  const terminalRef = useRef(null);

  useLayoutEffect(() => {
    const lines = gsap.utils.toArray(".terminal-line", terminalRef.current);
    gsap.fromTo(
      lines,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.4,
      },
    );
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden border-b border-bone/15 px-4 pb-8 pt-6 sm:px-8 lg:px-10">
      <ParticleField />
      <div className="relative z-10 flex min-h-[calc(100vh-56px)] flex-col justify-between gap-12">
        <nav className="flex items-center justify-between font-mono text-[10px] uppercase tracking-telemetry text-bone/70">
          <span>SOHAIL.SYSTEM</span>
          <span>PORTFOLIO BUILD / 2026</span>
        </nav>

        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
          <div>
            <p className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-telemetry text-volt">
              <ScanLine size={14} />
              Creative engine online
            </p>
            <h1 className="max-w-[1100px] font-display text-[clamp(4.4rem,13vw,13.5rem)] font-black uppercase leading-[0.78] text-bone">
              Sohail Amr Anwar
              <span className="block text-bone/30">// Creative Technologist</span>
            </h1>
          </div>

          <aside
            ref={terminalRef}
            className="terminal-panel"
            aria-label="Real-time profile telemetry"
          >
            <div className="mb-6 flex items-center justify-between border-b border-bone/15 pb-4">
              <span className="font-mono text-[10px] uppercase tracking-telemetry text-bone/45">
                realtime.bio
              </span>
              <span className="h-2 w-2 rounded-full bg-volt shadow-[0_0_18px_#C7FF2E]" />
            </div>
            {profile.telemetry.map((item, index) => (
              <div className="terminal-line" key={item}>
                <span className="text-bone/35">0{index + 1}</span>
                <span>{item}</span>
              </div>
            ))}
            <div className="mt-7 grid gap-3 border-t border-bone/15 pt-5">
              <p className="text-sm leading-6 text-bone/78">{profile.summary}</p>
              <div className="impact-grid">
                {profile.impact.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-telemetry text-bone/40">
                Academic profile
              </p>
              <p className="text-sm leading-6 text-bone/78">{profile.academic}</p>
            </div>
          </aside>
        </div>

        <div className="grid gap-3 border-t border-bone/15 pt-5 sm:grid-cols-5">
          {profile.toolkit.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[10px] uppercase tracking-telemetry text-bone/55"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase({ projects }) {
  const [hovered, setHovered] = useState(projects[0].id);
  const activeProject = projects.find((project) => project.id === hovered) || projects[0];

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".project-row",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#projects",
            start: "top 72%",
          },
        },
      );
      gsap.fromTo(
        ".campaign-stage",
        { clipPath: "inset(18% 0 18% 0)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0 0% 0)",
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".campaign-stage",
            start: "top 78%",
          },
        },
      );
    });
    return () => context.revert();
  }, []);

  return (
    <section id="projects" className="campaign-section border-b border-bone/15">
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow">
            <Grid3X3 size={14} />
            Curated Visual Archive
          </p>
          <h2 className="section-title">Campaigns</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-bone/58">
          Full-frame campaign artboards and kinetic hover states preserve the
          social designs as designed pieces instead of crushing them into
          thumbnail strips.
        </p>
      </div>

      <div className="campaign-layout">
        <div className="project-list">
          {projects.map((project) => {
            const isActive = hovered === project.id;
            return (
              <article
                className={`project-row group ${isActive ? "is-active" : ""}`}
                key={project.id}
                tabIndex={0}
                onFocus={() => setHovered(project.id)}
                onMouseEnter={() => setHovered(project.id)}
                data-cursor="project"
                style={{ "--project-accent": project.accent }}
              >
                <span className="project-index">{project.index}</span>
                <span className="project-copy">
                  <span className="project-title">{project.title}</span>
                  <span className="project-category">{project.category}</span>
                </span>
                <span className="project-meta">{project.assets.length} frames</span>
                <span className="project-action">
                  <ScanLine size={18} />
                </span>
              </article>
            );
          })}
        </div>

        <aside
          className="campaign-stage"
          style={{ "--project-accent": activeProject.accent }}
          aria-label={`${activeProject.title} preview`}
        >
          <div className="stage-header">
            <span>{activeProject.path}</span>
            <span>{activeProject.category}</span>
          </div>
          <div
            className="stage-artboard"
            data-cursor="project"
          >
            <img
              className="warp-media"
              src={activeProject.assets[0].src}
              alt={`${activeProject.title} primary campaign frame`}
              decoding="async"
            />
            <span className="stage-scanline" />
          </div>
          <div className="stage-filmstrip">
            {activeProject.assets.slice(1).map((asset, index) => (
              <span className="mini-frame" key={asset.src}>
                <img src={asset.src} alt={`${activeProject.title} preview ${index + 2}`} decoding="async" />
              </span>
            ))}
          </div>
          <p>{activeProject.focus}</p>
        </aside>
      </div>
    </section>
  );
}

function ExperienceMatrix({ experience }) {
  const [active, setActive] = useState(0);
  const selected = experience[active];

  useLayoutEffect(() => {
    gsap.fromTo(
      ".telemetry-chip",
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, stagger: 0.06, ease: "power3.out" },
    );
  }, [active]);

  return (
    <section className="section-shell">
      <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow">
            <Cpu size={14} />
            Professional Matrix
          </p>
          <h2 className="section-title">Experience Layer</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-bone/58">
          Accordion entries expose position details with floating hard-skill telemetry.
        </p>
      </div>

      <div className="matrix-grid">
        <div className="accordion-stack">
          {experience.map((item, index) => (
            <button
              key={`${item.company}-${item.title}`}
              className={`accordion-row ${active === index ? "is-open" : ""}`}
              onClick={() => setActive(index)}
              data-cursor="action"
            >
              <span className="font-mono text-[10px] text-bone/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-display text-3xl font-black uppercase sm:text-5xl">
                  {item.company}
                </span>
                <span className="mt-2 block font-mono text-[10px] uppercase tracking-telemetry text-bone/45">
                  {item.title}
                </span>
              </span>
              <ChevronRight className="accordion-arrow" size={22} />
            </button>
          ))}
        </div>

        <article className="matrix-detail">
          <div className="mb-8 flex items-center justify-between">
            <span className="eyebrow mb-0">
              <Braces size={14} />
              Active node
            </span>
            <Gauge className="text-volt" size={22} />
          </div>
          <h3 className="font-display text-[clamp(2.4rem,6vw,6.8rem)] font-black uppercase leading-[0.82]">
            {selected.title}
          </h3>
          <p className="mt-7 text-base leading-7 text-bone/70">{selected.detail}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {selected.skills.map((skill) => (
              <div className="telemetry-chip" key={skill}>
                <Sparkles size={14} />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function CvBuilds({ items }) {
  const [active, setActive] = useState(0);
  const selected = items[active];

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".build-card",
        { y: 46, opacity: 0, rotateX: -10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cv-builds",
            start: "top 76%",
          },
        },
      );
    });
    return () => context.revert();
  }, []);

  return (
    <section className="cv-builds">
      <div className="builds-head">
        <div>
          <p className="eyebrow">
            <Sparkles size={14} />
            Project Lab
          </p>
          <h2 className="section-title">AI Builds</h2>
        </div>
        <aside className="build-terminal">
          <span>ACTIVE_BUILD / {String(active + 1).padStart(2, "0")}</span>
          <strong>{selected.title}</strong>
          <p>{selected.detail}</p>
        </aside>
      </div>
      <div className="builds-grid">
        {items.map((item, index) => (
          <article
            className={`build-card ${active === index ? "is-active" : ""}`}
            key={item.title}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            tabIndex={0}
            data-cursor="project"
          >
            <span>{String(index + 1).padStart(2, "0")} / {item.label}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <div>
              {item.stack.map((tech) => (
                <small key={tech}>{tech}</small>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer({ profile }) {
  return (
    <footer className="px-4 pb-10 sm:px-8 lg:px-10">
      <div className="footer-band">
        <Layers3 size={22} />
        <span>{profile.role}</span>
        <span>{profile.name}</span>
      </div>
    </footer>
  );
}

export default function App() {
  const data = useMemo(() => appState, []);
  useLenisWarp();

  useLayoutEffect(() => {
    gsap.fromTo(
      "body",
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" },
    );
  }, []);

  return (
    <main>
      <ScrollHud />
      <CustomCursor />
      <HeroTerminal profile={data.profile} />
      <ProjectShowcase projects={data.projects} />
      <ExperienceMatrix experience={data.experience} />
      <CvBuilds items={data.cvProjects} />
      <Footer profile={data.profile} />
    </main>
  );
}
