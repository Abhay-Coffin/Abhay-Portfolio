import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Terminal, Code2, Layers3, Database, Cpu, ExternalLink, Copy, Check,
  Download, MapPin, ChevronRight, Command, Zap, Search, CornerDownLeft,
  FolderGit2, UserRound, Send
} from "lucide-react";
import { profile, projects, skills, journey, focusAreas } from "./data";

const navigation = [
  { label: "Work", id: "work", icon: FolderGit2 },
  { label: "Expertise", id: "expertise", icon: Code2 },
  { label: "About", id: "about", icon: UserRound },
  { label: "Contact", id: "contact", icon: Send }
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}


function Header({ onOpenCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleOutsideClick = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 680) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header" id="top" ref={headerRef}>
      <a
        className="wordmark"
        href="#top"
        aria-label="Portfolio home"
        onClick={closeMenu}
      >
        <span className="wordmark-icon">
          {profile.initials || "YN"}
        </span>

        <span>
          PORTFOLIO
          <span className="wordmark-sub">
            {" "} / SOFTWARE ENGINEER
          </span>
        </span>
      </a>

      <div className="header-actions">
        <nav
          id="primary-navigation"
          className={
            menuOpen
              ? "navigation navigation-open"
              : "navigation"
          }
          aria-label="Main navigation"
        >
          {navigation.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Let's connect
            <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          className="header-command"
          onClick={() => {
            closeMenu();
            onOpenCommand();
          }}
          aria-label="Open command menu"
        >
          <Command size={14} />
          <span>COMMAND</span>
          <kbd>⌘ K</kbd>
        </button>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen((value) => !value)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-haspopup="true"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}


function Eyebrow({ children }) { return <div className="eyebrow"><span/> {children}</div>; }

function Hero({ onOpenTerminal }) {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return <section className="hero section" id="top">
    <div className="hero-grid">
      <div className="hero-content">
        <div className="availability"><span className="availability-dot"/>{profile.status}</div>
        <Eyebrow>HELLO WORLD — I'M {profile.name.toUpperCase()}</Eyebrow>
        <h1>{profile.intro}<br/><span>{profile.highlight}</span></h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-buttons">
          <a className="button button-bright" href="#work">Explore selected work <ArrowUpRight size={16}/></a>
          <a className="button button-outline" href={profile.resume} target="_blank" rel="noreferrer"><Download size={15}/> View resume</a>
        </div>
        <div className="hero-secondary-actions">
          <button className="terminal-launch" onClick={onOpenTerminal}><Terminal size={14}/> Explore my terminal <span>↗</span></button>
          <span className="terminal-launch-note">A tiny command-line introduction</span>
        </div>
        <div className="hero-foot">
          <span><MapPin size={14}/>{profile.location}</span><i/>
          <button onClick={copyEmail} className="copy-email">{copied ? <Check size={13}/> : <Copy size={13}/>} {copied ? "Copied" : "Copy email"}</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-topline"><span>FIG. 001 — DEVELOPER PROFILE</span><span>AVAILABLE / 2026</span></div>
        <div className="visual-grid">
          <div className="visual-cross cross-a"/><div className="visual-cross cross-b"/>
          <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/>
          <div className="visual-core"><div className="core-inner"><span className="core-bracket">{"{ }"}</span><span>BUILD<br/>THINGS<br/>THAT MATTER.</span></div></div>
          <div className="float-tag tag-react"><span className="tag-dot violet-dot"/> REACT / UI</div>
          <div className="float-tag tag-node"><span className="tag-dot blue-dot"/> NODE / API</div>
          <div className="visual-coordinates">30° 44' N<br/>76° 47' E</div>
          <div className="visual-index">01<br/><span>— 03</span></div>
        </div>
        <div className="visual-bottomline"><span>CREATIVE ENGINEERING</span><span className="visual-status"><i/> SYSTEM ONLINE</span></div>
      </div>
    </div>
    <a href="#work" className="scroll-line"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
  </section>;
}

function Marquee() {
  const items = ["REACT", "JAVASCRIPT", "NODE.JS", "MONGODB", "SOCKET.IO", "REST APIS", "WEBRTC"];
  return <div className="marquee" aria-label="Technologies"><div className="marquee-track">{[...items, ...items].map((item, i) => <span key={i}>{item}<b>✳</b></span>)}</div></div>;
}

function ProjectVisual({ project }) {
  return <div className={`project-art art-${project.accent}`}>
    <div className="art-noise"/>
    <div className="art-top"><span>CASE STUDY / {project.id}</span><span>0{project.id} — 03</span></div>
    {project.id === "01" && <div className="dashboard-mock">
      <div className="mock-sidebar"><i/><i/><i/><i/></div><div className="mock-main"><div className="mock-head"><b>Telemetry overview</b><span>● LIVE</span></div><div className="mock-stats"><i/><i/><i/></div><div className="mock-chart"><div className="chart-line"/></div><div className="mock-bottom"><i/><i/></div></div>
    </div>}
    {project.id === "02" && <div className="collab-mock"><div className="collab-window"><div className="window-head"><i/><i/><i/><span>workspace / sprint-board</span></div><div className="kanban"><div><b>TO DO</b><i/><i/></div><div><b>IN PROGRESS</b><i/><i/></div><div><b>DONE</b><i/></div></div><div className="avatar-stack"><i>A</i><i>J</i><i>+</i></div></div></div>}
    {project.id === "03" && <div className="audio-mock"><div className="audio-orbit"><i/><i/><i/><span>YOU</span></div><div className="audio-wave">{Array.from({length:25},(_,i)=><i key={i} style={{height:`${12+((i*17)%40)}px`}}/>)}</div><span className="audio-caption">SPATIAL AUDIO / ACTIVE</span></div>}
    <div className="art-bottom"><span>{project.category.toUpperCase()}</span><span>↗</span></div>
  </div>;
}

function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Full-stack", "Realtime"];
  const filtered = useMemo(() => projects.filter(p => filter === "All" || p.category.toLowerCase().includes(filter.toLowerCase())), [filter]);
  return <section className="section work-section" id="work">
    <div className="section-head"><div><Eyebrow>01 / SELECTED WORK</Eyebrow><h2>Proof of work<span className="heading-period">.</span></h2></div><p>Not just what I know — what I've put into practice. A few projects that show how I approach real product problems.</p></div>
    <div className="filter-row"><span>PROJECT ARCHIVE <b>({filtered.length.toString().padStart(2,"0")})</b></span><div>{filters.map(f=><button key={f} className={filter===f?"filter-active":""} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{f}</button>)}</div></div>
    <div className="project-list">{filtered.map(p=><article className="project-row" key={p.id}>
      <button className="project-visual-button" onClick={() => onOpenProject(p)} aria-label={`Open ${p.name} case study`}><ProjectVisual project={p}/><span className="visual-open-label">VIEW CASE STUDY <ArrowUpRight size={13}/></span></button>
      <div className="project-copy"><div className="project-meta"><span>PROJECT / {p.id}</span><span>{p.category}</span></div><h3>{p.name}</h3><h4>{p.subtitle}</h4><p className="project-description">{p.description}</p>
        <div className="problem-box"><span>THE PROBLEM SPACE</span><p>{p.challenge}</p></div>
        <ul className="build-list">{p.build.map(item=><li key={item}><ChevronRight size={13}/>{item}</li>)}</ul>
        <div className="tech-list">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
        <div className="project-actions">{p.github && (
  <a
    href={p.github}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`View ${p.name} repository on GitHub`}
  >
    <Github size={15} />
    Repository
    <ArrowUpRight size={13} />
  </a>
)}{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live preview <ExternalLink size={13}/></a>}<button onClick={() => onOpenProject(p)}>Case study <ArrowRight size={13}/></button></div>
      </div>
    </article>)}</div>
  </section>;
}

function Expertise() {
  const icons = [<Code2/>,<Terminal/>,<Layers3/>];
  return <section className="section expertise-section" id="expertise">
    <div className="section-head"><div><Eyebrow>02 / HOW I THINK</Eyebrow><h2>Engineering, with<br/>the bigger picture<span className="heading-period">.</span></h2></div><p>I like understanding the whole system — the interface a person touches, the API behind it, and the data that keeps it working.</p></div>
    <div className="focus-grid">{focusAreas.map((f,i)=><article className="focus-card" key={f.id}><div className="focus-top"><span>{f.id} / CAPABILITY</span><span className="focus-icon">{icons[i]}</span></div><h3>{f.title}</h3><p>{f.detail}</p><div className="focus-tools">{f.tools}</div></article>)}</div>
  </section>;
}

function Skills() {
  const icons = [<Code2/>,<Terminal/>,<Database/>,<Cpu/>];
  return <section className="section skills-section" id="skills">
    <div className="section-head"><div><Eyebrow>03 / TECH STACK</Eyebrow><h2>My tools of trade<span className="heading-period">.</span></h2></div><p>Tools I've used while building projects. I keep expanding this list through practice and real implementation.</p></div>
    <div className="stack-grid">{skills.map((s,i)=><article className="stack-card" key={s.title}><div className="stack-card-head"><span>{icons[i]}</span><small>0{i+1}</small></div><h3>{s.title}</h3><div className="stack-items">{s.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
  </section>;
}

function About() {
  return <section className="section about-section" id="about">
    <div className="about-left"><Eyebrow>04 / A LITTLE ABOUT ME</Eyebrow><h2>Early in my career.<br/><span>Serious about my craft.</span></h2></div>
    <div className="about-right"><p className="about-lead">I'm a Computer Science graduate who believes the fastest way to grow as an engineer is to build, break, debug, and build again.</p><p>I enjoy the intersection of frontend detail and backend logic. Working on full-stack and real-time projects has helped me understand how individual pieces connect into a working product — and how important reliability, clear code, and user experience are.</p><p>I'm looking for a team where I can contribute, learn from experienced engineers, and take ownership of meaningful work.</p>
      <div className="timeline">{journey.map((j,i)=><div className="timeline-item" key={j.title}><div className="timeline-date">{j.date}</div><div className="timeline-marker"><i/></div><div><span className="timeline-type">{j.type}</span><h3>{j.title}</h3><h4>{j.place}</h4><p>{j.detail}</p></div></div>)}</div>
    </div>
  </section>;
}

function Contact() {
  return <section className="section contact-section" id="contact">
    <div className="contact-shell"><div className="contact-orbit"/><div className="contact-main"><Eyebrow>05 / YOUR MOVE</Eyebrow><h2>Let's make<br/><span>something matter.</span></h2><p>Have an opportunity, a project, or just want to talk about building great software? My inbox is open.</p><a className="button button-bright" href={`mailto:${profile.email}?subject=Let's%20connect`}>Start a conversation <ArrowUpRight size={16}/></a></div><div className="contact-side"><span>DIRECT LINE</span><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={14}/></a><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div><span className="contact-location"><MapPin size={13}/>{profile.location} · Open to opportunities</span></div></div>
  </section>;
}

function Footer() {
  return <footer className="footer"><a className="wordmark" href="#top"><span className="wordmark-icon">{profile.initials || "YN"}</span><span>PORTFOLIO<span className="wordmark-sub"> / BACK TO TOP ↑</span></span></a><span>DESIGNED & BUILT WITH INTENTION.</span><span>© {new Date().getFullYear()} {profile.name}</span></footer>;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }}/></div>;
}

function CommandPalette({ open, onClose, onOpenTerminal, onOpenProject }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const actions = useMemo(() => [
    ...navigation.map(item => ({ label: `Go to ${item.label}`, detail: `Navigate to ${item.label.toLowerCase()} section`, icon: item.icon, run: () => scrollToSection(item.id) })),
    { label: "Open developer terminal", detail: "Explore the portfolio using commands", icon: Terminal, run: onOpenTerminal },
    ...projects.map(project => ({ label: `Open ${project.name} case study`, detail: project.subtitle, icon: FolderGit2, run: () => onOpenProject(project) })),
    { label: "Send an email", detail: profile.email, icon: Mail, run: () => { window.location.href = `mailto:${profile.email}`; } }
  ], [onOpenTerminal, onOpenProject]);
  const filtered = actions.filter(item => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    if (!open) { setQuery(""); setActive(0); return; }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);
  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (!open) return;
    const handleKey = event => {
      if (event.key === "ArrowDown") { event.preventDefault(); setActive(value => Math.min(value + 1, filtered.length - 1)); }
      if (event.key === "ArrowUp") { event.preventDefault(); setActive(value => Math.max(value - 1, 0)); }
      if (event.key === "Enter" && filtered[active]) { event.preventDefault(); filtered[active].run(); onClose(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, active, onClose]);
  if (!open) return null;
  return <div className="overlay command-overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="command-panel" role="dialog" aria-modal="true" aria-label="Command menu">
      <div className="command-search"><Search size={18}/><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} placeholder="What would you like to explore?" aria-label="Search commands"/><kbd>ESC</kbd></div>
      <div className="command-results"><div className="command-group-label">QUICK ACTIONS</div>
        {filtered.length ? filtered.map((item,index)=>{const Icon=item.icon;return <button key={item.label} className={`command-result ${index===active?"command-result-active":""}`} onMouseEnter={()=>setActive(index)} onClick={()=>{item.run();onClose();}}><span className="command-result-icon"><Icon size={16}/></span><span className="command-result-copy"><b>{item.label}</b><small>{item.detail}</small></span><CornerDownLeft size={14} className="command-enter"/></button>;}) : <div className="command-empty">No matching commands. Try “projects” or “terminal”.</div>}
      </div>
      <div className="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span><span><kbd>ESC</kbd> Close</span></div>
    </section>
  </div>;
}

function DeveloperTerminal({ open, onClose }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([{ type: "output", text: "Welcome to the portfolio terminal." }, { type: "output", text: 'Type "help" to see the available commands.' }]);
  const inputRef = useRef(null);
  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 50); }, [open]);
  const runCommand = value => {
    const clean = value.trim().toLowerCase();
    if (!clean) return;
    const outputs = {
      help: "Available: about · projects · skills · contact · clear · whoami",
      whoami: `${profile.name} — ${profile.role}. ${profile.location}.`,
      about: profile.summary,
      projects: projects.map(project => `${project.name} — ${project.subtitle}`).join("\n"),
      skills: skills.map(group => `${group.title}: ${group.items.join(", ")}`).join("\n"),
      contact: `Email: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`
    };
    if (clean === "clear") { setHistory([]); setCommand(""); return; }
    setHistory(items => [...items, { type: "command", text: value }, { type: "output", text: outputs[clean] || `Command not found: ${clean}. Type "help" for available commands.` }]);
    setCommand("");
  };
  if (!open) return null;
  return <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="terminal-panel" role="dialog" aria-modal="true" aria-label="Interactive developer terminal">
      <div className="terminal-titlebar"><div className="terminal-lights"><i/><i/><i/></div><span><Terminal size={13}/> portfolio — interactive shell</span><button onClick={onClose} aria-label="Close terminal"><X size={17}/></button></div>
      <div className="terminal-body"><div className="terminal-welcome"><span className="terminal-prompt">{profile.initials || "YN"}@portfolio:~$</span><p>Curious minds welcome. Explore my work, tools and background.</p></div>
        <div className="terminal-history" aria-live="polite">{history.map((item,index)=><div className={`terminal-line terminal-${item.type}`} key={`${index}-${item.text}`}><span>{item.type === "command" ? "$" : item.type === "output" ? "›" : ""}</span><pre>{item.text}</pre></div>)}</div>
        <form className="terminal-input-row" onSubmit={event=>{event.preventDefault();runCommand(command);}}><span>$</span><input ref={inputRef} value={command} onChange={event=>setCommand(event.target.value)} placeholder="Type a command..." autoComplete="off"/><button type="submit" aria-label="Run command"><ArrowUpRight size={16}/></button></form>
      </div>
      <div className="terminal-footer"><span><i/> SESSION ACTIVE</span><span>TRY: help / projects / skills</span></div>
    </section>
  </div>;
}


function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="overlay project-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        className={`project-modal project-modal-${project.accent}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal-top">
          <div className="modal-top-left">
            <span className="modal-live-dot" />
            <span>PROJECT ARCHIVE / {project.id}</span>
          </div>

          <span className="modal-top-label">DETAILED CASE STUDY</span>

          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={19} />
          </button>
        </div>

        <div className="project-modal-layout">
          <div className="project-modal-main">
            <div className="project-modal-art">
              <ProjectVisual project={project} />
            </div>

            <div className="project-modal-content">
              <div className="modal-eyebrow">
                <span>SELECTED PROJECT</span>
                <span>{project.category}</span>
              </div>

              <h2 id="project-modal-title">{project.name}</h2>

              <h3 className="modal-subtitle">{project.subtitle}</h3>

              <p className="modal-description">
                {project.description}
              </p>

              <div className="modal-section-block">
                <div className="modal-section-heading">
                  <span>01</span>
                  <h4>The challenge</h4>
                </div>

                <p>{project.challenge}</p>
              </div>

              <div className="modal-section-block">
                <div className="modal-section-heading">
                  <span>02</span>
                  <h4>Implementation & features</h4>
                </div>

                <ul className="modal-feature-list">
                  {project.build.map((item, index) => (
                    <li key={item}>
                      <span className="modal-feature-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section-block">
                <div className="modal-section-heading">
                  <span>03</span>
                  <h4>Technology stack</h4>
                </div>

                <div className="modal-tech-grid">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="modal-bottom-actions">
                {project.github && (
  <a
    className="button button-bright"
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Github size={15} />
    View repository
    <ArrowUpRight size={14} />
  </a>
)}

                {project.live && (
                  <a
                    className="button button-outline"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live preview
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <aside className="project-modal-sidebar">
            <div className="modal-sidebar-heading">
              <span>PROJECT INFORMATION</span>
              <span>↗</span>
            </div>

            <div className="modal-info-item">
              <span>PROJECT NAME</span>
              <strong>{project.name}</strong>
            </div>

            <div className="modal-info-item">
              <span>PROJECT TYPE</span>
              <strong>{project.category}</strong>
            </div>

            <div className="modal-info-item">
              <span>TECHNOLOGIES</span>
              <strong>{project.stack.length} technologies</strong>
            </div>

            <div className="modal-info-item">
              <span>FEATURE AREAS</span>
              <strong>{project.build.length} key areas</strong>
            </div>

            <div className="modal-sidebar-note">
              <span className="modal-note-icon">✳</span>
              <p>
                Built through practical implementation, iteration,
                debugging and continuous improvement.
              </p>
            </div>

            <div className="modal-sidebar-footer">
              <span>CASE STUDY</span>
              <span>0{project.id} / 03</span>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}


function CommandHint({ onOpen }) {
  return <button className="command-hint" onClick={onOpen}><Command size={12}/> OPEN COMMAND MENU <span>·</span><kbd>CTRL K</kbd></button>;
}

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const openTerminal = () => setTerminalOpen(true);
  const closeCommand = () => setCommandOpen(false);
  const closeProject = () => setSelectedProject(null);
  useEffect(() => {
    const handleGlobalKeys = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setCommandOpen(value => !value); }
      if (event.key === "Escape") { setCommandOpen(false); setTerminalOpen(false); setSelectedProject(null); }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, []);
  useEffect(() => {
    const nodes = document.querySelectorAll(".section, .project-row, .focus-card, .stack-card");
    if (!("IntersectionObserver" in window)) { nodes.forEach(node => node.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach(node => { node.classList.add("reveal-on-scroll"); observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  return <>
    <div className="grain"/><ScrollProgress/>
    <Header onOpenCommand={() => setCommandOpen(true)}/>
    <main><Hero onOpenTerminal={openTerminal}/><Marquee/><Projects onOpenProject={setSelectedProject}/><Expertise/><Skills/><About/><Contact/></main>
    <Footer/><CommandHint onOpen={() => setCommandOpen(true)}/>
    <CommandPalette open={commandOpen} onClose={closeCommand} onOpenTerminal={openTerminal} onOpenProject={setSelectedProject}/>
    <DeveloperTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)}/>
    <ProjectModal project={selectedProject} onClose={closeProject}/>
  </>;
}
