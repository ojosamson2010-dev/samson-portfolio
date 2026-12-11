
import {
  ArrowRight,
  Mail,
  Menu,
  Code2,
  Database,
  Terminal,
  ExternalLink,
  X,
} from 'lucide-react'
import { useState } from 'react'
import './App.css'

const skills = [
  { name: 'React', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Jest', category: 'Testing' },
  { name: 'JavaScript', category: 'Language' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          samson<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's talk <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              SOFTWARE DEVELOPER
            </div>

            <p className="eyebrow">HELLO, I'M SAMSON OJO</p>

            <h1>
              Building digital
              <br />
              experiences with
              <br />
              <span>purpose.</span>
            </h1>

            <p className="hero-description">
              I build web applications and digital products with modern
              technologies, focusing on useful experiences, clean interfaces
              and reliable solutions.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore my work <ArrowRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                Get in touch
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:your-email@example.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="code-window">
              <div className="window-header">
                <div className="window-dots">
                  <span /><span /><span />
                </div>
                <span>developer.js</span>
              </div>

              <div className="code-content">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p className="indent">name: <span className="code-green">'Samson Ojo'</span>,</p>
                <p className="indent">role: <span className="code-green">'Software Developer'</span>,</p>
                <p className="indent">skills: [</p>
                <p className="indent double"><span className="code-green">'React'</span>,</p>
                <p className="indent double"><span className="code-green">'Node.js'</span>,</p>
                <p className="indent double"><span className="code-green">'PostgreSQL'</span></p>
                <p className="indent">],</p>
                <p className="indent">builds: <span className="code-green">'Useful products'</span></p>
                <p>{'}'}</p>
                <p className="code-comment">// Always learning. Always building.</p>
              </div>
            </div>

            <div className="floating-icon icon-one"><Code2 /></div>
            <div className="floating-icon icon-two"><Database /></div>
            <div className="floating-icon icon-three"><Terminal /></div>
          </div>
        </section>

        <section className="about section-container" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Turning ideas into <span>working products.</span></h2>
          </div>

          <div className="about-content">
            <p>
              I'm an independent software developer interested in building
              practical digital products. I enjoy working across frontend
              interfaces and backend systems to turn ideas into usable
              applications.
            </p>
            <p>
              My approach is centred on learning, problem-solving, writing
              maintainable code and continuously improving the products I build.
            </p>
          </div>
        </section>

        <section className="skills section-container" id="skills">
          <div className="section-heading">
            <p className="eyebrow">02 / MY TOOLKIT</p>
            <h2>Technologies I <span>work with.</span></h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span>{skill.category}</span>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section-container" id="projects">
          <div className="section-heading">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Things I've <span>built.</span></h2>
            <p className="section-description">
              A selection of my independent development work.
            </p>
          </div>

          <article className="project-card">
            <div className="project-preview">
              <div className="project-preview-top">
                <span className="preview-brand">DevBountry.</span>
                <span className="preview-label">PROJECT 001</span>
              </div>
              <div className="preview-center">
                <span>BUILD. SUBMIT. EARN.</span>
                <h3>DevBountry</h3>
                <p>Real-world software engineering challenges.</p>
                <div className="preview-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>PostgreSQL</span>
                </div>
              </div>
            </div>

            <div className="project-info">
              <p className="eyebrow">INDEPENDENT PROJECT</p>
              <h3>DevBountry</h3>
              <p>
                A platform concept designed to connect developers with
                practical software engineering tasks and bounty opportunities.
              </p>
              <div className="project-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>Tailwind CSS</span>
                <span>Jest</span>
                <span>PostgreSQL</span>
              </div>
              <a
                href="https://devbountry.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Visit live project <ExternalLink size={17} />
              </a>
            </div>
          </article>
        </section>

        <section className="contact section-container" id="contact">
          <p className="eyebrow">04 / GET IN TOUCH</p>
          <h2>Have an idea? <span>Let's build it.</span></h2>
          <p>
            I'm interested in connecting with people, exploring opportunities
            and building useful software.
          </p>
          <a href="mailto:your-email@example.com" className="primary-button">
            Send me an email <Mail size={18} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">samson<span>.</span></a>
        <p>Designed & built by Samson Ojo.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
