import Lenis from "lenis";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  TerminalSquare
} from "lucide-react";
import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { contact, projects, skills, stats, timeline } from "./data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.08 });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

function Header({ onTerminal }) {
  const links = ["about", "skills", "experience", "projects", "contact"];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-ink/55 px-4 py-3 shadow-soft backdrop-blur-2xl">
        <a href="#hero" className="flex items-center gap-2 font-display text-sm font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan text-ink">SK</span>
          Saklain Kazi
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link}`} className="rounded-full px-4 py-2 text-sm capitalize text-white/68 transition hover:bg-white/10 hover:text-white">
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open developer terminal"
            onClick={onTerminal}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-cyan/70 hover:text-cyan"
          >
            <TerminalSquare size={18} />
          </button>
          <a href="#contact" className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-cyan sm:inline-flex">
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  );
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-cyan" style={{ scaleX }} />;
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-8 text-white/62 md:text-lg">{children}</p>}
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative grid min-h-screen place-items-center overflow-hidden px-5 pt-24">
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="absolute left-1/2 top-1/2 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/72 backdrop-blur">
            <Sparkles size={16} className="text-cyan" />
            AI, data, and web products with launch-page polish
          </div>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] text-white md:text-7xl lg:text-8xl">
            Saklain Kazi
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-white/76 md:text-2xl">
            Software Developer | AI Enthusiast | Data Analyst
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/58 md:text-lg">
            I build practical AI assistants, data dashboards, and web apps that turn complex workflows into clean, usable products.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 font-semibold text-ink transition hover:bg-white">
              View Projects <ArrowDown size={18} />
            </a>
            <a href="/Saklain_Kazi_Resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
              Download Resume <Download size={18} />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-cyan/60 hover:bg-cyan/10">
              Contact Me <Mail size={18} />
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 1 }} className="relative h-[24rem] md:h-[34rem]">
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orb" />
            <div className="hero-ring hero-ring-one" />
            <div className="hero-ring hero-ring-two" />
            <div className="hero-particle hero-particle-one" />
            <div className="hero-particle hero-particle-two" />
            <div className="hero-particle hero-particle-three" />
          </div>
          <div className="pointer-events-none absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-2xl">
            <p className="text-sm text-white/58">Current focus</p>
            <p className="mt-1 text-lg font-semibold text-white">AI-powered legal preparation assistant</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-pad">
      <SectionTitle eyebrow="About" title="Developer focused on useful, impressive products">
        Saklain combines software development, AI workflows, and data analytics to build projects that are both technically credible and easy to understand.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <motion.div key={stat.label} {...fadeUp} className="glass-panel p-6 text-center">
            <p className="text-4xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-sm text-white/58">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const allSkills = useMemo(() => skills.flatMap((group) => group.items), []);
  const [active, setActive] = useState(allSkills[0]);

  return (
    <section id="skills" className="section-pad bg-white/[0.025]">
      <SectionTitle eyebrow="Skills" title="A connected skill ecosystem">
        Skills are mapped to real projects, so the stack reads like proof instead of a checklist.
      </SectionTitle>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div {...fadeUp} className="glass-panel p-5">
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white/44">{group.category}</h3>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => setActive(item)}
                      onMouseEnter={() => setActive(item)}
                      className={`skill-node ${active.name === item.name ? "skill-node-active" : ""}`}
                    >
                      <Code2 size={16} />
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="glass-panel relative overflow-hidden p-6">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan/15 blur-3xl" />
          <p className="text-sm uppercase tracking-[0.25em] text-cyan">Selected Skill</p>
          <h3 className="mt-3 text-4xl font-semibold text-white">{active.name}</h3>
          <p className="mt-3 text-white/60">Experience level: <span className="text-white">{active.level}</span></p>
          <div className="mt-6 space-y-3">
            {active.projects.map((project) => (
              <div key={project} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white/72">
                {project}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Experience() {
  const railRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".timeline-card", {
        xPercent: 25,
        opacity: 0,
        stagger: 0.12,
        scrollTrigger: {
          trigger: railRef.current,
          start: "top 72%",
          end: "bottom 40%",
          scrub: 1
        }
      });
    }, railRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section-pad overflow-hidden">
      <SectionTitle eyebrow="Experience" title="A timeline built around applied learning" />
      <div ref={railRef} className="mx-auto max-w-7xl overflow-x-auto pb-5">
        <div className="flex min-w-[920px] gap-4">
          {timeline.map((item, index) => (
            <div key={item} className="timeline-card glass-panel min-h-48 flex-1 p-5">
              <p className="text-sm text-cyan">0{index + 1}</p>
              <h3 className="mt-5 text-xl font-semibold text-white">{item}</h3>
              <p className="mt-4 text-sm leading-6 text-white/52">Milestone connected to hands-on software, analytics, and AI product work.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoPreview({ project }) {
  const steps = ["Input", "Process", "Analyze", "Output"];
  return (
    <div className={`demo-preview accent-${project.accent}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-rose" />
          <span className="h-3 w-3 rounded-full bg-lime" />
          <span className="h-3 w-3 rounded-full bg-cyan" />
        </div>
        <p className="text-xs text-white/42">Live product simulation</p>
      </div>
      <div className="grid gap-4 p-4 md:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={step} className="demo-step" style={{ animationDelay: `${index * 0.45}s` }}>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink/70 p-4">
          <p className="mb-3 text-sm text-white/48">{project.type}</p>
          <div className="space-y-2">
            <div className="h-3 w-11/12 rounded-full bg-white/15" />
            <div className="h-3 w-8/12 rounded-full bg-white/10" />
            <div className="mt-5 h-24 rounded-xl border border-cyan/20 bg-cyan/10 p-3">
              <div className="data-flow" />
              <p className="mt-5 text-sm leading-6 text-white/72">{project.demo}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedLawyer() {
  const steps = [
    "Case details appear",
    "AI analyzes facts and timeline",
    "Relevant laws are highlighted",
    "Judge questions are predicted",
    "Preparation script is generated"
  ];

  return (
    <section className="section-pad bg-white/[0.025]">
      <SectionTitle eyebrow="Flagship Project" title="AI-Powered Personalized Lawyer Assistant">
        A scroll-driven product story that shows the assistant turning raw case notes into court preparation.
      </SectionTitle>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...fadeUp} className="glass-panel sticky top-28 h-fit p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan">Legal-tech workflow</p>
          <h3 className="mt-4 text-3xl font-semibold text-white">From case notes to courtroom readiness.</h3>
          <p className="mt-4 leading-7 text-white/58">
            The animation is designed to feel futuristic while still communicating practical recruiter value: inputs, reasoning, outputs, and product thinking.
          </p>
        </motion.div>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div key={step} {...fadeUp} className="glass-panel p-5">
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cyan text-sm font-bold text-ink">{index + 1}</span>
                <div>
                  <h4 className="text-xl font-semibold text-white">{step}</h4>
                  <p className="mt-2 text-sm leading-6 text-white/54">
                    {index === 0 && "A structured case card captures dispute type, people involved, timeline, and evidence."}
                    {index === 1 && "Signals flow through an AI-style reasoning panel that classifies urgency, legal domain, and next steps."}
                    {index === 2 && "Legal references are highlighted in context so the user can see why each section matters."}
                    {index === 3 && "Likely judge questions appear as preparation prompts with short recommended answers."}
                    {index === 4 && "The assistant generates a concise preparation script that can be reviewed before a hearing."}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(projects.map((project) => project.type))];
  const visible = filter === "All" ? projects : projects.filter((project) => project.type === filter);

  return (
    <section id="projects" className="section-pad">
      <SectionTitle eyebrow="Projects" title="Cinematic showcases for real software work">
        Each project is framed like a product demo, with the problem, stack, features, and simulated workflow visible at a glance.
      </SectionTitle>
      <div className="mx-auto mb-10 flex max-w-7xl gap-2 overflow-x-auto">
        {filters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`filter-pill ${filter === item ? "filter-pill-active" : ""}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="mx-auto space-y-8 max-w-7xl">
        {visible.map((project) => (
          <motion.article key={project.title} {...fadeUp} className="project-showcase">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan">{project.type}</p>
              <h3 className="mt-4 text-3xl font-semibold text-white md:text-5xl">{project.title}</h3>
              <p className="mt-5 leading-8 text-white/60">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/62">{tech}</span>
                ))}
              </div>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature} className="rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white/62">{feature}</div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
                  <Github size={16} /> GitHub
                </a>
                <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white">
                  Live Demo
                </a>
              </div>
            </div>
            <DemoPreview project={project} />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function TerminalModal({ open, onClose }) {
  const [lines, setLines] = useState(["Saklain terminal ready. Type 'help' to begin."]);
  const [input, setInput] = useState("");
  const commands = {
    help: "Commands: whoami, skills, projects, experience, contact, resume",
    whoami: "Saklain Kazi - Software Developer | AI Enthusiast | Data Analyst",
    skills: "Python, JavaScript, SQL, HTML, CSS, Node.js, MongoDB, Streamlit, ML, Looker Studio, QGIS",
    projects: projects.map((project) => project.title).join(" | "),
    experience: timeline.join(" | "),
    contact: `Email: ${contact.email} | GitHub: ${contact.github} | LinkedIn: ${contact.linkedin}`,
    resume: "Resume download: /Saklain_Kazi_Resume.pdf"
  };

  if (!open) return null;

  const runCommand = (event) => {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    setLines((current) => [...current, `> ${command}`, commands[command] || `Unknown command: ${command}`]);
    setInput("");
  };

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur" onClick={onClose}>
      <div className="w-full max-w-3xl rounded-2xl border border-cyan/25 bg-[#03070d] shadow-glow" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <p className="font-mono text-sm text-cyan">developer-console</p>
          <button onClick={onClose} className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/62">Close</button>
        </div>
        <div className="h-80 overflow-y-auto p-4 font-mono text-sm leading-7 text-white/72">
          {lines.map((line, index) => <p key={`${line}-${index}`}>{line}</p>)}
        </div>
        <form onSubmit={runCommand} className="border-t border-white/10 p-4">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoFocus
            className="w-full bg-transparent font-mono text-white outline-none"
            placeholder="type a command..."
          />
        </form>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad bg-white/[0.025]">
      <SectionTitle eyebrow="Contact" title="Ready to build something useful and polished?" />
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div {...fadeUp} className="glass-panel p-6">
          <h3 className="text-2xl font-semibold text-white">Contact details</h3>
          <div className="mt-6 space-y-3">
            <a href={`mailto:${contact.email}`} className="contact-link"><Mail size={18} /> {contact.email}</a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="contact-link"><Github size={18} /> GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="contact-link"><Linkedin size={18} /> LinkedIn</a>
          </div>
        </motion.div>
        <motion.form {...fadeUp} className="glass-panel grid gap-4 p-6">
          <input className="form-field" placeholder="Name" />
          <input className="form-field" placeholder="Email" type="email" />
          <textarea className="form-field min-h-36 resize-none" placeholder="Message" />
          <button type="button" className="inline-flex w-fit items-center gap-2 rounded-full bg-cyan px-5 py-3 font-semibold text-ink transition hover:bg-white">
            Send Message <Send size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  useLenis();

  return (
    <div className="min-h-screen bg-ink font-display text-mist">
      <ProgressBar />
      <Header onTerminal={() => setTerminalOpen(true)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedLawyer />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-white/42">
        Built as a premium interactive portfolio for Saklain Kazi.
      </footer>
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
