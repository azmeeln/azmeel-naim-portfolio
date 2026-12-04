import { useEffect, useMemo, useRef, useState } from 'react';
import {
  profile, stats, skillGroups, projects, experience, education,
  activities, achievements, certificates, gallery,
} from './data/portfolio.js';

const A = '/assets';

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    arrow: <><path d="M5 19 19 5"/><path d="M8 5h11v11"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    github: <><path d="M9 19c-4 1.2-4-2-5-2.5M14 21v-3.1c0-.9.1-1.6-.4-2.2 3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19 4.6 5.2 5.2 0 0 0 18.9 1S17.7.6 15 2.5a13.4 13.4 0 0 0-7 0C5.3.6 4.1 1 4.1 1A5.2 5.2 0 0 0 4 4.6a5.6 5.6 0 0 0-1.4 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.5 1.1-.4 2.2V21"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-7h3a2 2 0 0 1 2 2v5"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M20.5 14.2A8.7 8.7 0 0 1 9.8 3.5 8.8 8.8 0 1 0 20.5 14.2Z"/>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z"/></>,
  };
  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}

function SectionHeading({ eyebrow, title, text, number }) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker"><span>{number}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Modal({ title, kicker, onClose, children, wide = false }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={`modal-panel ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-topline"><span>{kicker || 'AZMEEL / PORTFOLIO'}</span><button className="icon-button" onClick={onClose} aria-label="Close dialog"><Icon name="close" /></button></div>
        <h3>{title}</h3>
        <div className="modal-content">{children}</div>
      </section>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');
  const rainRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'experience', 'journey', 'certificates', 'gallery', 'contact'];
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const move = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const canvas = rainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const CHARS = '01';
    const FONT = 16;
    let drops = [];
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      const aboutEl = document.getElementById('about');
      const aboutBottom = aboutEl ? aboutEl.getBoundingClientRect().bottom + window.scrollY : window.innerHeight;
      h = Math.max(window.innerHeight, aboutBottom);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = FONT * 1.8;
      const cols = Math.ceil(w / gap);
      const rowH = FONT * 30;
      const rows = Math.max(1, Math.ceil(h / rowH));
      drops = [];
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          drops.push({ x: c * gap, y: r * rowH + Math.random() * rowH });
        }
      }
    };

    const draw = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.055)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.font = FONT + 'px "DM Mono", monospace';
      ctx.fillStyle = '#6fd1ff';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        const char = CHARS[(Math.random() * CHARS.length) | 0];
        d.y += FONT;
        if (d.y > h) d.y = -Math.random() * FONT * 30;
        ctx.fillText(char, d.x, d.y);
      }
    };

    resize();
    draw();
    let interval = 0;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      interval = setInterval(draw, 50);
    }
    window.addEventListener('resize', resize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const openModal = (value) => setModal(value);
  const nav = [
    ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
    ['experience', 'Experience'], ['journey', 'Journey'], ['certificates', 'Certificates'], ['gallery', 'Gallery'], ['contact', 'Contact'],
  ];

  const handleContact = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'website visitor'}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    setFormNotice('Opening your email application with the message details.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const socials = useMemo(() => {
    const items = [
      { label: 'GitHub', href: profile.github, icon: 'github' },
      { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
      { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
    ];
    if (profile.instagram) items.splice(2, 0, { label: 'Instagram', href: profile.instagram, icon: 'instagram' });
    return items;
  }, []);

  return (
    <div className="site-shell">
      <div className="bg-layer" aria-hidden="true">
        <img className="bg-plexus" src={`${A}/images/background.avif`} alt="" />
        <canvas className="bg-rain" ref={rainRef} />
        <div className="bg-veil" />
      </div>
      <div className="scroll-progress"><span style={{ width: `${progress}%` }} /></div>
      <div className="cursor-halo" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Azmeel Naim home"><span className="brand-mark"><svg className="brand-logo" viewBox="0 0 40 40" aria-hidden="true"><rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#0c2036" stroke="#2f86e0" strokeWidth="1.5" /><path d="M20 8 L29.5 32 L10.5 32 Z" fill="#8fd0ff" /><path d="M20 14.8 L22.6 21.4 L17.4 21.4 Z" fill="#0c2036" /></svg></span><span className="brand-name">AZMEEL<span>NAIM</span></span></a>
        <nav className={`nav-pill ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
          {nav.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow-pill reveal"><span className="status-dot" /> AI & TECHNOLOGY PRACTITIONER <span className="pill-divider" /> MALAYSIA</div>
              <p className="hero-pretitle reveal delay-1">Hello, I’m</p>
              <h1 className="reveal delay-1">Azmeel <span>Naim.</span></h1>
              <div className="hero-line reveal delay-2"><span className="hero-line-mark" /> Curious by nature. Practical by design.</div>
              <p className="hero-description reveal delay-2">Exploring the space between <strong>artificial intelligence</strong>, practical technology and the systems that make it all work.</p>
              <div className="hero-actions reveal delay-3">
                <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" /></a>
                <button className="button button-ghost" onClick={() => openModal({ type: 'resume' })}>View resume <Icon name="download" /></button>
              </div>
              <div className="hero-socials reveal delay-3">
                {socials.map((item) => <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={item.label}><Icon name={item.icon} /></a>)}
                <span className="social-caption">Find me around the web</span>
              </div>
            </div>
            <div className="hero-visual reveal delay-2">
              <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
              <div className="hero-image-frame"><img src={`${A}/images/azmeel-profile.png`} alt="Professional portrait of Azmeel Naim" /></div>
              <div className="hero-photo-index"><span>PROFILE / 001</span><span>AI · SYSTEMS · NETWORKS</span></div>
              <div className="float-card float-card-top"><span className="float-icon"><Icon name="spark" /></span><span><strong>Always learning</strong><small>Curiosity in motion</small></span></div>
              <div className="float-card float-card-bottom"><span className="float-icon blue"><Icon name="code" /></span><span><strong>Build. Test. Learn.</strong><small>From ideas to experiments</small></span></div>
              <div className="visual-corner corner-tl" /><div className="visual-corner corner-br" />
            </div>
          </div>
          <div className="hero-bottom reveal delay-3"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 09</span></div>
        </section>

        <section className="stats-strip section-wrap reveal" aria-label="At a glance">
          {stats.map((item, i) => <div className="stat-item" key={item.label}><span className="stat-index">0{i + 1}</span><strong>{item.value}</strong><small>{item.label}</small></div>)}
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="A practical mindset, with curiosity at the core." text="A quick introduction to the person behind the projects, experiments and experiences." />
          <div className="about-grid">
            <div className="about-note reveal"><div className="note-label">01 / THE SHORT VERSION</div><h3>Technology has always been the common thread.</h3><p>{profile.summary}</p><div className="note-signature">Azmeel Naim <span>— Malaysia</span></div></div>
            <div className="about-details reveal delay-1"><p>{profile.extendedAbout}</p><div className="about-facts"><div><span>EDUCATION</span><strong>B.IT (Hons), Artificial Intelligence</strong><small>Universiti Malaysia Kelantan</small></div><div><span>FOUNDATION</span><strong>Computer Systems & Networking</strong><small>Vocational diploma background</small></div><div><span>INTERESTS</span><strong>AI · Systems · Data · Innovation</strong><small>Learning through practical work</small></div></div><a className="text-link" href="#journey">Explore my journey <Icon name="arrow" /></a></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading number="02" eyebrow="WHAT I WORK WITH" title="A toolkit built across disciplines." text="A mix of AI foundations, programming, data tools and hands-on systems knowledge." />
          <div className="skills-grid">
            {skillGroups.map((group, index) => <article className="skill-card reveal" key={group.title} style={{ '--delay': `${index * 65}ms` }}><div className="skill-card-top"><span className="skill-count">0{index + 1}</span><span className="skill-spark"><Icon name="spark" /></span></div><h3>{group.title}</h3><p>{group.intro}</p><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}
          </div>
          <div className="proficiency-note reveal"><span className="note-dot" /> Self-assessed proficiency: Intermediate in programming, AI/ML and systems/networking; basic working knowledge in web development and data analytics.</div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title="Projects, research & experiments." text="A selection of academic work and technical explorations. Open a project for its context and supporting documents." />
          <div className="projects-grid">
            {projects.map((project, index) => <button className={`project-card project-${index + 1} reveal`} key={project.id} onClick={() => openModal({ type: 'project', item: project })}>
              <div className="project-image"><img src={project.image} alt="" loading="lazy" /><span className="project-open"><Icon name="arrow" /></span><span className="project-number">{project.number}</span></div>
              <div className="project-card-body"><div className="project-category">{project.category}</div><h3>{project.name}</h3><p>{project.short}</p><div className="project-tags">{project.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            </button>)}
          </div>
          <div className="projects-footer reveal"><span>More work can be added as projects are documented.</span><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <Icon name="arrow" /></a></div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading number="04" eyebrow="WHERE I’VE CONTRIBUTED" title="Experience beyond the classroom." text="Professional roles, practical responsibilities and the experiences that shaped how I work." />
          <div className="experience-layout">
            <div className="experience-rail"><span>CAREER TIMELINE</span><div className="rail-line" /><span>2018 — 2026</span></div>
            <div className="experience-list">
              {experience.map((item, index) => <article className="experience-card reveal" key={`${item.organisation}-${item.period}`}>
                <div className="experience-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="experience-main"><div className="experience-meta"><span>{item.type}</span><time>{item.period}</time></div><h3>{item.role}</h3><h4>{item.organisation}</h4><p>{item.description}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  {item.gallery && <div className="experience-mini-gallery">{item.gallery.map((src) => <button key={src} onClick={() => openModal({ type: 'image', item: { image: src, title: 'IRATA SEARAC · Selected event work' } })}><img src={src} alt="SEARAC event and design work" loading="lazy" /></button>)}</div>}
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="journey">
          <SectionHeading number="05" eyebrow="EDUCATION & MILESTONES" title="The journey so far." text="From computer systems and networking to artificial intelligence, with practical experiences along the way." />
          <div className="journey-grid">
            <div className="education-column"><div className="subsection-label">ACADEMIC PATH</div>
              {education.map((item, index) => <article className="education-card reveal" key={item.organisation}><div className="education-year">{item.period}</div><div className="education-mark">0{index + 1}</div><h3>{item.title}</h3><h4>{item.organisation}</h4><div className="education-focus">{item.focus}</div><div className="education-result">{item.result}</div><p>{item.note}</p></article>)}
            </div>
            <div className="milestones-column"><div className="subsection-label">SELECTED MILESTONES</div><div className="achievement-grid">{achievements.map((item, index) => <div className="achievement-card reveal" key={item.label}><span>0{index + 1}</span><strong>{item.value}</strong><b>{item.label}</b><p>{item.detail}</p></div>)}</div>
              <div className="activity-stack">{activities.map((item, index) => <article className="activity-card reveal" key={item.title}><img src={item.image} alt="" loading="lazy"/><div className="activity-copy"><span>{item.subtitle}</span><h3>{item.title}</h3><p>{item.body}</p>{item.link && <a href={item.link} target="_blank" rel="noreferrer" className="text-link">{item.linkLabel} <Icon name="arrow" /></a>}</div></article>)}</div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="certificates">
          <SectionHeading number="06" eyebrow="CONTINUOUS LEARNING" title="Certificates & learning milestones." text="Open a certificate to view the document and, where available, follow its verification link." />
          <div className="cert-grid">
            {certificates.map((cert, index) => <button className="cert-card reveal" key={cert.title} onClick={() => openModal({ type: 'certificate', item: cert })}><div className="cert-thumb"><img src={cert.image} alt={`${cert.title} certificate`} loading="lazy"/><span className="cert-view">View certificate <Icon name="arrow" /></span></div><div className="cert-info"><span>{cert.issuer} · {cert.date}</span><h3>{cert.title}</h3></div></button>)}
          </div>
          <div className="credential-note reveal"><span className="note-dot" /> IBM course certificates include Credly verification links. Additional courses listed in the resume can be added when their certificate files are available.</div>
        </section>

        <section className="section-wrap section-block" id="gallery">
          <SectionHeading number="07" eyebrow="MOMENTS & MILESTONES" title="A little beyond the screen." text="Professional events, international exposure, university sports and the people along the way." />
          <div className="gallery-grid">
            {gallery.map((item, index) => <button className={`gallery-card gallery-${index + 1} reveal`} key={item.title} onClick={() => openModal({ type: 'image', item })}><img src={item.image} alt={item.title} loading="lazy"/><span className="gallery-shade"/><span className="gallery-caption"><small>{item.category}</small><strong>{item.title}</strong><em>{item.subtitle}</em></span><span className="gallery-arrow"><Icon name="arrow" /></span></button>)}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-orb" />
          <SectionHeading number="08" eyebrow="LET’S CONNECT" title="Have an idea worth exploring?" text="For professional enquiries, collaborations or a conversation about technology, feel free to reach out." />
          <div className="contact-grid">
            <div className="contact-copy reveal"><span className="contact-label">PREFERRED CONTACT</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Icon name="arrow" /></a><p>I’m easiest to reach by email. You can also find my work and professional profile through the links below.</p><div className="contact-socials">{socials.map((item) => <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Icon name={item.icon}/><span>{item.label}</span><Icon name="arrow" /></a>)}</div></div>
            <form className="contact-form reveal delay-1" onSubmit={handleContact}><div className="form-heading"><span>DROP A MESSAGE</span><small>Opens your email application</small></div><label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="How should I address you?" /></label><label>Your email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></label><label>Message<textarea required rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about it..." /></label><button className="button button-primary" type="submit">Prepare email <Icon name="arrow" /></button>{formNotice && <small className="form-notice">{formNotice}</small>}</form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark"><svg className="brand-logo" viewBox="0 0 40 40" aria-hidden="true"><rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#0c2036" stroke="#2f86e0" strokeWidth="1.5" /><path d="M20 8 L29.5 32 L10.5 32 Z" fill="#8fd0ff" /><path d="M20 14.8 L22.6 21.4 L17.4 21.4 Z" fill="#0c2036" /></svg></span><span className="brand-name">AZMEEL<span>NAIM</span></span></a><span>Designed with curiosity. Built with intention.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Azmeel Naim Bin Shahrul Nezam</small></footer>

      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={closeMenu} />}
{showTop && <button className="back-to-top-floating" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>}

      {modal?.type === 'project' && <Modal title={modal.item.name} kicker={modal.item.category} onClose={() => setModal(null)} wide><div className="project-modal-grid"><img className="modal-project-image" src={modal.item.image} alt=""/><div><p className="modal-lead">{modal.item.description}</p><div className="project-tags modal-tags">{modal.item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><ul className="modal-detail-list">{modal.item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>{modal.item.documents.length > 0 && <div className="modal-actions">{modal.item.documents.map((doc) => <a key={doc.href} className="button button-primary" href={doc.href} target="_blank" rel="noreferrer">{doc.label} <Icon name="arrow" /></a>)}</div>}</div></div></Modal>}
      {modal?.type === 'certificate' && <Modal title={modal.item.title} kicker={modal.item.issuer} onClose={() => setModal(null)} wide><div className="certificate-modal"><img src={modal.item.image} alt={`${modal.item.title} certificate`}/><div className="certificate-actions"><span>{modal.item.date}</span>{modal.item.pdf && <a className="button button-primary" href={modal.item.pdf} target="_blank" rel="noreferrer">Open PDF <Icon name="arrow" /></a>}{modal.item.verify && <a className="button button-ghost" href={modal.item.verify} target="_blank" rel="noreferrer">Verify on Credly <Icon name="arrow" /></a>}</div></div></Modal>}
      {modal?.type === 'image' && <Modal title={modal.item.title} kicker={modal.item.subtitle || modal.item.category || 'SELECTED PHOTO'} onClose={() => setModal(null)} wide><div className="image-modal"><img src={modal.item.image} alt={modal.item.title}/>{modal.item.subtitle && <p>{modal.item.subtitle}</p>}</div></Modal>}
      {modal?.type === 'resume' && <Modal title="Resume / Curriculum Vitae" kicker="PUBLIC-SAFE PDF COPY" onClose={() => setModal(null)} wide><div className="resume-toolbar"><span>Personal contact details and referee details have been removed from this public copy.</span><a className="button button-primary" href={`${A}/documents/Azmeel-Naim-Public-Resume.pdf`} download>Download PDF <Icon name="download" /></a></div><iframe className="resume-frame" title="Azmeel Naim public resume" src={`${A}/documents/Azmeel-Naim-Public-Resume.pdf#toolbar=1&navpanes=0`} /></Modal>}
    </div>
  );
}

export default App;
