import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Menu, X, ExternalLink, Download, Code2, Cpu, Layers3, Award,
  BriefcaseBusiness, GraduationCap, Sparkles, Globe2, Instagram,
  Facebook, MessageCircle, Terminal, BrainCircuit, ChevronDown
} from 'lucide-react'
import './style.css'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } }
}
const stagger = { visible: { transition: { staggerChildren: .12 } } }

const projects = [
  {
    number: '01',
    name: 'Canopus Research 2.0',
    type: 'INDEPENDENT AI RESEARCH',
    description: 'An independently engineered language-model research system. Building the foundations for a from-scratch model through data governance, tokenizer engineering, Transformer architecture and model-core development.',
    tags: ['Python', 'PyTorch', 'Transformers', 'NLP', 'Byte-level BPE'],
    logo: '/images/canopus-star-logo.png',
    detail: 'The current foundation includes a governed corpus-readiness pipeline, duplicate and sensitive-data checks, train/validation/test split manifests, an independently built byte-level BPE tokenizer, and a decoder-only Transformer core implemented with PyTorch. The architecture work covers RMSNorm, RoPE, grouped-query attention and SwiGLU. This is foundational engineering—not a claim that a fully trained large language model is already complete.',
    tone: 'blue',
    status: 'IN DEVELOPMENT'
  },
  {
    number: '02',
    name: 'Canopus 1.0',
    type: 'AI / MACHINE LEARNING',
    description: 'An earlier independent AI/ML research project and the starting point for the Canopus research direction that evolved into the new 2.0 architecture.',
    tags: ['Python', 'AI/ML', 'Model Research'],
    logo: '/images/canopus-star-logo.png',
    detail: 'The first Canopus project represents the earlier stage of independent AI experimentation and technical research. It established the direction that led to Canopus Research 2.0, where the work was reorganized around a new architecture and a more rigorous engineering foundation.',
    tone: 'sage',
    status: 'RESEARCH PROJECT'
  },
  {
    number: '03',
    name: 'Kinbo',
    type: 'E-COMMERCE PLATFORM',
    description: 'An e-commerce website project for a startup, designed around online product discovery, customer accounts, cart and checkout flows, product management and administrative workflows.',
    tags: ['E-commerce', 'Web Development', 'UI/UX'],
    logo: '/images/kinbo-logo.png',
    detail: 'A startup e-commerce website developed for Kinbo. The project is centered on a complete online-shopping experience, including product discovery, customer-facing shopping flows, cart and checkout, and the management workflows needed to operate an online store. The project does not currently have a public live URL.',
    tone: 'sand',
    status: 'STARTUP PROJECT'
  },
  {
    number: '04',
    name: 'Social Media Platform',
    type: 'PERSONAL WEB PROJECT',
    description: 'A social-platform concept focused on bringing people together through a web experience. Project details and implementation stack can be expanded as development progresses.',
    tags: ['Web Application', 'Frontend', 'Backend'],
    logo: '/images/social-platform-mark.svg',
    detail: 'A personal social-media web application concept focused on user profiles, content sharing and interaction in a connected online space. It is presented as an independent web project; no public deployment is currently available.',
    tone: 'rose',
    status: 'PERSONAL PROJECT'
  }
]

const certificates = [
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    detail: 'Certificate of Completion',
    image: '/images/anthropic-claude-code-certificate.webp'
  },
  {
    title: 'ASSET Skills Competition 2025',
    issuer: 'Mangrove Institute of Science and Technology',
    detail: 'Champion · 27 February 2025',
    image: '/images/asset-skills-champion.webp'
  },
  {
    title: 'ASSET Web Development Skills Competition 2025',
    issuer: 'Mangrove Institute of Science and Technology',
    detail: 'Web Development Champion · 27 February 2025',
    image: '/images/asset-web-development-champion.webp'
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCert, setActiveCert] = useState(null)
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Toolkit', '#skills'], ['Awards', '#awards'], ['Contact', '#contact']]
  const whatsapp = 'https://wa.me/8801408027735'
  const github = 'https://github.com/Fuad507'
  const facebook = 'https://www.facebook.com/share/1N4obsKWRy/'

  return <div className="site-shell">
    <div className="grain" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Nafees Fuad home"><span>NF</span><i>.</i></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">LET'S TALK <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p className="eyebrow" variants={fadeUp}><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="eyebrow-line"/></motion.p>
            <motion.h1 variants={fadeUp}>BUILDING<br/><span>WHAT'S</span><br/>NEXT<span className="period">.</span></motion.h1>
            <motion.div className="hero-bottom" variants={fadeUp}>
              <p className="hero-intro">Hello, I'm <strong>Nafees Fuad</strong> — a web developer and AI engineer shaping thoughtful digital experiences and exploring intelligent systems.</p>
              <a href="#projects" className="round-link" aria-label="Explore projects"><ArrowDown size={22}/></a>
            </motion.div>
            <motion.div className="hero-meta" variants={fadeUp}>
              <span><MapPin size={14}/> KHULNA, BANGLADESH</span>
              <span>WEB DEVELOPER <b>×</b> AI ENGINEER</span>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-visual">
          <div className="visual-label label-top">PORTFOLIO / 2027</div>
          <div className="portrait-halo"/>
          <img className="portrait" src="/images/nafees-fuad.png" alt="Portrait of Nafees Fuad"/>
          <div className="portrait-caption"><span>NAFEES<br/>FUAD</span><span className="caption-mark">NF.</span></div>
          <div className="vertical-note">CREATIVE DEVELOPMENT · INDEPENDENT RESEARCH</div>
          <div className="visual-label label-bottom">SCROLL TO EXPLORE ↓</div>
        </div>
        <div className="hero-index">01 <span>/ 06</span></div>
      </section>

      <section className="intro-strip" id="about">
        <div className="strip-label">01 / PROFILE</div>
        <div className="strip-content">
          <p className="section-kicker">A LITTLE INTRODUCTION</p>
          <h2>Curiosity drives the code.<br/><em>Purpose shapes the product.</em></h2>
          <p className="body-large">A dedicated and versatile Full Stack Web Developer and AI/ML practitioner with hands-on experience developing web applications for individual clients and building independent technology projects. Passionate about solving practical problems through clean, user-focused software, continuous technical growth, and thoughtful engineering.</p>
          <div className="about-facts">
            <div><strong>2025</strong><span>DEVELOPMENT JOURNEY</span></div>
            <div><strong>02</strong><span>AI RESEARCH VERSIONS</span></div>
            <div><strong>03</strong><span>CERTIFICATES & AWARDS</span></div>
          </div>
        </div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-heading">
          <div><p className="section-kicker">02 / EXPERIENCE</p><h2>Work that<br/><em>moves things forward.</em></h2></div>
          <p className="heading-note">Practical development, independent thinking, and a focus on useful outcomes.</p>
        </div>
        <div className="timeline">
          <div className="timeline-date">2025 — NOW</div>
          <div className="timeline-main">
            <div className="timeline-title"><h3>Independent Web Developer</h3><span className="pill">CLIENT WORK</span></div>
            <p>Developing web solutions for individual clients, including e-commerce websites. Working across frontend interfaces and backend application development, with attention to usability, responsive layouts, and practical business requirements.</p>
            <div className="mini-tags"><span>Client Projects</span><span>E-commerce</span><span>Full Stack</span><span>UI Implementation</span></div>
          </div>
        </div>
        <div className="timeline">
          <div className="timeline-date">ONGOING</div>
          <div className="timeline-main">
            <div className="timeline-title"><h3>Independent AI Research</h3><span className="pill">CANOPUS RESEARCH</span></div>
            <p>Researching and engineering independent language-model foundations, including data preparation, tokenizer development, Transformer architecture and model-core implementation.</p>
            <div className="mini-tags"><span>Python</span><span>PyTorch</span><span>NLP</span><span>Model Architecture</span></div>
          </div>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="section-heading">
          <div><p className="section-kicker">03 / SELECTED WORK</p><h2>Ideas made<br/><em>tangible.</em></h2></div>
          <p className="heading-note">A selection of development and research projects. Some are private or in active development, so public demos are not currently available.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, i) => {
            return <motion.article className={`project-card ${project.tone}`} key={project.number}
              initial={{opacity:0, y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true, amount:.18}}
              transition={{duration:.55, delay:i*.07}}>
              <div className="project-top"><span>PROJECT / {project.number}</span><span className="project-status">{project.status}</span></div>
              <div className={`project-icon project-logo ${project.name.startsWith('Canopus') ? 'canopus-logo' : ''}`}><img src={project.logo} alt={`${project.name} logo`}/></div>
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-desc">{project.description}</p><p className="project-detail">{project.detail}</p>
              <div className="project-tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
              <div className="project-foot"><span>NAFEES FUAD</span><span className="project-arrow"><ArrowUpRight size={19}/></span></div>
            </motion.article>
          })}
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="section-heading">
          <div><p className="section-kicker">04 / TOOLKIT</p><h2>Tools of the<br/><em>trade.</em></h2></div>
          <p className="heading-note">A growing technical toolkit across software engineering, web experiences, and applied AI.</p>
        </div>
        <div className="skill-groups">
          <div className="skill-group"><div className="skill-icon"><Code2/></div><div><h3>Programming languages</h3><div className="skill-list"><span>Python</span><span>Java</span><span>JavaScript</span></div></div></div>
          <div className="skill-group"><div className="skill-icon"><Layers3/></div><div><h3>Frameworks & web</h3><div className="skill-list"><span>Django</span><span>FastAPI</span><span>React</span><span>Tailwind CSS</span><span>Bootstrap</span><span>HTML5</span><span>CSS3</span></div></div></div>
          <div className="skill-group"><div className="skill-icon"><BrainCircuit/></div><div><h3>AI & machine learning</h3><div className="skill-list"><span>PyTorch</span><span>Machine Learning</span><span>Deep Learning</span><span>Neural Networks</span><span>NLP</span><span>Transformer Architecture</span><span>Language Models</span><span>BPE Tokenization</span><span>Data Processing</span></div></div></div>
          <div className="skill-group"><div className="skill-icon"><Sparkles/></div><div><h3>Design & workflow</h3><div className="skill-list"><span>UI Design</span><span>UX Design</span><span>Responsive Design</span><span>Git</span><span>GitHub</span><span>Claude Code</span></div></div></div>
        </div>
      </section>

      <section className="education section-pad" id="education">
        <div className="section-heading">
          <div><p className="section-kicker">05 / EDUCATION</p><h2>Learning is<br/><em>the long game.</em></h2></div>
        </div>
        <div className="education-grid">
          <article><GraduationCap/><span className="edu-year">ONGOING</span><h3>Diploma in Computer Science & Technology</h3><p>Mangrove Institute of Science and Technology</p></article>
          <article><GraduationCap/><span className="edu-year">2023</span><h3>Secondary School Certificate</h3><p>Government Model Secondary School, Khulna</p><strong className="gpa">GPA 3.40</strong></article>
        </div>
      </section>

      <section className="awards section-pad" id="awards">
        <div className="section-heading">
          <div><p className="section-kicker">06 / RECOGNITION</p><h2>Milestones<br/><em>worth keeping.</em></h2></div>
          <p className="heading-note">Certificates and achievements that mark learning, effort, and technical performance.</p>
        </div>
        <div className="cert-grid">
          {certificates.map((cert, i)=><button className="cert-card" key={cert.title} onClick={()=>setActiveCert(cert)}>
            <div className="cert-image"><img src={cert.image} alt={`${cert.title} certificate`}/><span><ExternalLink size={16}/></span></div>
            <div className="cert-meta"><span>0{i+1} / CERTIFICATE</span><Award size={17}/></div>
            <h3>{cert.title}</h3><p>{cert.issuer}</p><small>{cert.detail}</small>
          </button>)}
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-top"><p className="section-kicker">LET'S BUILD SOMETHING</p><span>KHULNA, BANGLADESH · UTC+6</span></div>
        <h2>Have an idea?<br/><em>Let's make it real.</em></h2>
        <a className="email-link" href="mailto:fuadbgmi@gmail.com">fuadbgmi@gmail.com <ArrowUpRight/></a>
        <div className="contact-bottom">
          <div className="contact-links">
            <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle/> WhatsApp <ArrowUpRight/></a>
            <a href={github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a>
            <a href={facebook} target="_blank" rel="noreferrer"><Facebook/> Facebook <ArrowUpRight/></a>
            <a href="mailto:fuadbgmi@gmail.com"><Mail/> Email <ArrowUpRight/></a>
          </div>
          <a className="cv-button" href="/Nafees-Fuad-CV.pdf" download><Download size={17}/> DOWNLOAD MY CV <ArrowUpRight size={16}/></a>
        </div>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span>NF</span><i>.</i></a><p>DESIGNED & BUILT WITH INTENTION BY NAFEES FUAD</p><a href="#home">BACK TO TOP ↑</a><span>© 2027</span></footer>

    {activeCert && <div className="modal" onClick={()=>setActiveCert(null)}><button className="modal-close" onClick={()=>setActiveCert(null)} aria-label="Close certificate"><X/></button><div className="modal-content" onClick={e=>e.stopPropagation()}><img src={activeCert.image} alt={activeCert.title}/><h3>{activeCert.title}</h3><p>{activeCert.issuer} · {activeCert.detail}</p></div></div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
