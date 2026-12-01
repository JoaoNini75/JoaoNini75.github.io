import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  {
    title: 'Formal Verification of Programs Equivalence',
    link: "https://github.com/JoaoNini75/MasterThesis",
    kind: "Master's Thesis",
    summary: 'A transpiler and analysis tool exploring program equivalence through AST-level transformations.',
    tech: ['OCaml', 'Python', 'JavaScript', 'HTML', 'CSS', 'ASTs'],
    details: [
      'Developed bip2ml, a transpiler that transforms BipLang into OCaml.',
      'Applied AST-level transformations to support equivalence-based program proofs.',
      'Built a local web app to visualize input and output ASTs and analyze the transformation pipeline.'
    ]
  },
  {
    title: 'Campus Management Application',
    link: "",
    kind: "Bachelor's Final Project",
    summary: 'A full-stack application designed to support daily campus life, with a strong focus on backend design and resilience.',
    tech: ['Java', 'Flutter', 'Google Cloud Platform'],
    details: [
      'The first project where (my 4 colleagues and) I decided everything: we defined the features, created the design, implemented, and tested the application.',
      'Focused on back-end design, database definition, and server implementation.',
      'The server was the most resilient out of 14 teams during load testing.'
    ]
  },
  {
    title: 'PicastloSocial',
    link: "https://github.com/JoaoNini75/PicastloSocial",
    kind: 'University Group Project',
    summary: 'A layered, microservices-based social network connecting a Kotlin/Spring backend with a React/Redux frontend.',
    tech: ['Spring', 'Kotlin', 'H2', 'React', 'Redux', 'TypeScript', 'OpenAPI 3.0'],
    details: [
      'Worked on a layered, microservices-based social network.',
      'Contributed to backend and frontend development, and their integration.',
      'The system included OpenAPI 3.0 documentation and was built by a team of 3.'
    ]
  }
]

const experience = [
  {
    company: 'Opensoft',
    role: 'Software Engineer',
    dates: 'January 2026 - Present',
    logo: 'https://opensoft.pt/wp-content/uploads/2024/08/logo-square-transparent.png',
    summary: 'Working on modernizing and maintaining enterprise applications across backend and frontend technologies.',
    details: [
      'Migrated legacy applications and developed new ones using modern technologies such as React, Kotlin, and Java.',
      'Monitoring of multiple Java applications with Splunk and batch jobs with Control-M, identifying and resolving issues.',
      'Analysis and resolution of user-reported production incidents.'
    ]
  },
  {
    company: 'Fidelidade',
    role: 'Software Engineer (Summer Intern)',
    dates: 'July 2024 - August 2024',
    logo: `${import.meta.env.BASE_URL}favicon_fidelidade.ico`,
    summary: 'Worked on OutSystems applications and performance analysis.',
    details: [
      'Completed OutSystems training and resolved application issues.',
      'Designed and began developing a new version of an existing OutSystems application.',
      'Created and presented a performance analysis report covering several websites and webpages using Dynatrace.'
    ]
  }
]

const skills = {
  Backend: ['Java', "Spring Boot", 'Kotlin', 'Python', 'OCaml'],
  Frontend: ['React', 'TypeScript', 'JavaScript', 'Redux', 'HTML'],
  Databases: ['Oracle', "DB2", 'H2'],
  Tools: ['Git', 'Maven', 'Splunk', 'Control-M', "Gradle", "Gemini CLI"],
  Other: ['JUnit 5', "Mockito", 'OpenAPI 3.0', "Formal Verification", "Transpilers", "AST Transformations"]
}

const certifications = [
  ['Public Speaking Skills Workshop', 'Magma Studio · November 2025', "https://www.linkedin.com/in/jo%C3%A3o-nini-8941b1234/overlay/Certifications/553749234/treasury/?profileId=ACoAADpn0rAB4_0dMkAyK99XC0PhptR3h1nV_bY"],
  ['Critical Thinking & Problem Solving', 'Santander Open Academy · June 2025', "https://www.linkedin.com/in/jo%C3%A3o-nini-8941b1234/overlay/Certifications/224355237/treasury/?profileId=ACoAADpn0rAB4_0dMkAyK99XC0PhptR3h1nV_bY"],
  ['Negotiation', 'Santander Open Academy · June 2025', "https://www.linkedin.com/in/jo%C3%A3o-nini-8941b1234/overlay/Certifications/831278172/treasury/?profileId=ACoAADpn0rAB4_0dMkAyK99XC0PhptR3h1nV_bY"],
  ['Escola das Finanças', 'Magma Studio · March 2025', "https://www.linkedin.com/in/jo%C3%A3o-nini-8941b1234/overlay/Certifications/558850703/treasury/?profileId=ACoAADpn0rAB4_0dMkAyK99XC0PhptR3h1nV_bY"]
]

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.3S18 0 15 2a13 13 0 0 0-6 0C6 0 4.8.3 4.8.3A5 5 0 0 0 4.7 4a5.4 5.4 0 0 0-1.5 3.5c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 9 18v4"/><path d="M9 18c-4.5 2-5-2-7-2"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z"/>
  }
  return <svg {...common}>{paths[name]}</svg>
}

function App() {
  const [dark, setDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [open, setOpen] = useState({ about: false, experience: { 0: true }, projects: {}, skills: false })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to homepage">
            <img src="/favicon.svg" alt=""/>
            <span>João Nini</span>
          </button>

          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            <span></span><span></span><span></span>
          </button>

          <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {['about', 'experience', 'projects', 'skills', 'contact'].map((item) => (
              <button key={item} onClick={() => scrollTo(item)}>{item === 'skills' ? 'Skills & Education' : item[0].toUpperCase() + item.slice(1)}</button>
            ))}
            <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={`Switch to ${dark ? 'light' : 'dark'} mode`}>
              <Icon name={dark ? 'sun' : 'moon'} size={17} />
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer · Lisbon, Portugal</p>
            <h1>João Nini</h1>
            <p className="hero-lead">Full-stack software engineer with a focus on backend systems, APIs and reliable software.</p>
            <p className="hero-secondary">Currently building and modernizing applications with Java, Spring, Kotlin and React.</p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo('experience')}>Discover my journey<Icon name="arrow" size={16} /></button>
              <a className="button secondary" href="./CV-JoaoNini.pdf" download>Download CV <Icon name="download" size={16} /></a>
            </div>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/joao-nini-8941b1234" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
              <a href="https://github.com/JoaoNini75" target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>
              <a href="mailto:nini7500@gmail.com"><Icon name="mail" /> Email</a>
            </div>
          </div>
        </section>

        <section id="about" className="section content-section">
          <SectionHeading title="About Me" />
          <div className="section-body narrow">
            <p className="lead">I'm a software engineer based in Lisbon with a Master's in Computer Science and experience building full-stack applications, with a particular interest in Java and backend development.</p>
            {open.about && (
              <div className="expanded-copy">
                <p>I enjoy working across the stack, from designing APIs and backend systems to building the interfaces that consume them, and their integration. My experience includes production software, university projects and a master's thesis that explored program equivalence through transpilation and AST transformations.</p>
                <p>Outside of software, I love listening to music, enjoy a good gaming session, and have a passion for cars and motorsport.</p>
              </div>
            )}
            <ExpandButton open={open.about} onClick={() => setOpen({ ...open, about: !open.about })} />
          </div>
        </section>

        <section id="experience" className="section content-section">
          <SectionHeading title="Experience" />
          <div className="section-body">
            <div className="timeline">
              {experience.map((item, index) => (
                <article className={`experience-item ${open.experience[index] ? 'expanded' : ''}`} key={item.company}>
                  <div className="timeline-dot"></div>
                  <div className="experience-card">
                    <div className="org-row">
                      <div className="logo-wrap"><img src={item.logo} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.classList.add('logo-fallback') }} /><span>{item.company.slice(0, 1)}</span></div>
                      <div className="org-copy"><h3>{item.company}</h3><p>{item.role}</p></div>
                      <time>{item.dates}</time>
                    </div>
                    <p className="summary">{item.summary}</p>
                    {open.experience[index] && <ul className="detail-list">{item.details.map((d) => <li key={d}>{d}</li>)}</ul>}
                    <ExpandButton open={open.experience[index]} onClick={() => setOpen({ ...open, experience: { ...open.experience, [index]: !open.experience[index] } })} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section content-section">
          <SectionHeading title="Projects" />
          <div className="section-body">
            <p className="section-intro">Some of my most interesting projects</p>
            <div className="project-list">
              {projects.map((project, index) => (
                <article className={`project-card ${open.projects[index] ? 'expanded' : ''}`} key={project.title}>
                  <div className="project-topline"><span>{project.kind}</span></div>
                  <h3>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p>{project.summary}</p>
                  <div className="tags">{project.tech.map((t) => <span key={t}>{t}</span>)}</div>
                  {open.projects[index] && <div className="project-details"><h4>What I worked on</h4><ul>{project.details.map((d) => <li key={d}>{d}</li>)}</ul></div>}
                  <ExpandButton open={open.projects[index]} label={open.projects[index] ? 'Show less' : 'Explore project'} onClick={() => setOpen({ ...open, projects: { ...open.projects, [index]: !open.projects[index] } })} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section content-section">
          <SectionHeading title="Education, Skills & More" />
          <div className="section-body skills-section">

            {/* Education + Languages */}
            <div className="education-languages-row">

              <div className="education-panel subsection">
                <h3>Education</h3>

                <div className="org-row education-row">
                  <div className="logo-wrap nova-logo">
                    <img
                      src="https://www.fct.unl.pt/sites/default/files/favicon_3.ico"
                      alt=""
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.parentElement.classList.add('logo-fallback')
                      }}
                    />
                    <span>N</span>
                  </div>

                  <div className="org-copy">
                    <h4>Faculdade de Ciências e Tecnologia, Universidade Nova de Lisboa</h4>
                    <p>Integrated MSc in Computer Science</p>
                  </div>
                </div>

                <div className="education-meta">
                  <span>Completed December 2025</span>
                  <span>BSc: 14/20 · MSc: 15/20</span>
                </div>

                <div className="thesis">
                  <strong>Master's thesis</strong>
                  <span>Formal Verification of Programs Equivalence · 18/20</span>
                </div>
              </div>

              <div className="languages-panel subsection">
                <h3>Languages</h3>

                <div className="language-list">
                  <div className="language-row"><span>Portuguese</span><strong>Native</strong></div>
                  <div className="language-row"><span>English</span><strong>C1</strong></div>
                  <div className="language-row"><span>Spanish</span><strong>A2</strong></div>
                  <div className="language-row"><span>French</span><strong>A1</strong></div>
                </div>
              </div>

            </div>


            {/* Skills */}
            <div className="skills-panel subsection">
              <h3>Skills</h3>

              <div className="skill-groups">
                {Object.entries(skills).map(([group, values]) => (
                  <div className="skill-group" key={group}>
                    <h4>{group}</h4>

                    <div className="tags">
                      {values.map((v) => (
                        <span key={v}>{v}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>


            {/* Certifications */}
            <div className="certifications subsection">
              <div className="cert-header">
                <h3>Certifications & Courses</h3>

                <button
                  onClick={() => setOpen({ ...open, skills: !open.skills })}
                >
                  {open.skills ? 'Show less' : 'View all'}
                  <Icon name="chevron" size={15} />
                </button>
              </div>

              <div className={`cert-list ${open.skills ? 'show-all' : ''}`}>
                {(open.skills
                  ? certifications
                  : certifications.slice(0, 3)
                ).map(([title, meta, link]) => (
                  <div className="cert" key={title}>
                    <a href={link} target="_blank" rel="noreferrer">
                      <strong>{title}</strong>
                    </a>
                    <span>{meta}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        <section id="contact" className="section content-section contact-section">
          <SectionHeading title="Contact" />
          <div className="contact-body">
            <div>
              <p className="lead">Interested in working together or just want to talk software?</p>
              <p className="contact-copy">You can find me on LinkedIn and GitHub, or simply send me a good old-fashioned email.</p>
            </div>
            <div className="contact-actions">
              <a className="button primary" href="mailto:nini7500@gmail.com"><Icon name="mail" size={16} /> Get in touch</a>
              <a className="button secondary" href="./CV-JoaoNini.pdf" download><Icon name="download" size={16} /> Download CV</a>
            </div>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/joao-nini-8941b1234" target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" size={15} /></a>
              <a href="https://github.com/JoaoNini75" target="_blank" rel="noreferrer">GitHub <Icon name="arrow" size={15} /></a>
              <a href="mailto:nini7500@gmail.com">nini7500@gmail.com <Icon name="arrow" size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><span>© {new Date().getFullYear()} João Nini</span></footer>
    </div>
  )
}

function SectionHeading({ number, title }) {
  return <div className="section-heading"><span>{number}</span><h2>{title}</h2></div>
}

function ExpandButton({ open, onClick, label }) {
  return <button className="expand-button" onClick={onClick} aria-expanded={open}>{label || (open ? 'Show less' : 'Read more')} <Icon name="chevron" size={14} /></button>
}

createRoot(document.getElementById('root')).render(<App />)
