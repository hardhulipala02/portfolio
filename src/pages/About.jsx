import './About.css'

const projects = [
  {
    title: 'AI Model Explorer',
    tag: 'AI / ML',
    desc: 'A web app for comparing outputs across multiple LLMs side by side. Built with React, FastAPI, and the Anthropic SDK.',
    tech: ['React', 'Python', 'FastAPI', 'Anthropic API'],
    link: '#',
    color: '#d4622a',
  },
  {
    title: 'React Dashboard',
    tag: 'Frontend',
    desc: 'Data visualization dashboard with real-time updates, custom chart components, and responsive design.',
    tech: ['React', 'D3.js', 'WebSockets', 'Tailwind'],
    link: '#',
    color: '#4a7c59',
  },
  {
    title: 'Python Backend API',
    tag: 'Backend',
    desc: 'REST API with auth, rate limiting, and PostgreSQL. Containerized with Docker and deployed on AWS.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    link: '#',
    color: '#8b6e45',
  },
  {
    title: 'AI Flashcard App',
    tag: 'AI / ML',
    desc: 'Upload any document and get auto-generated flashcards powered by Claude. Spaced repetition built in.',
    tech: ['Next.js', 'Claude API', 'Supabase'],
    link: '#',
    color: '#5c6bc0',
  },
]

const skills = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java'],
  Frameworks: ['React', 'Next.js', 'FastAPI', 'Node.js', 'Flask'],
  Tools: ['Git', 'Docker', 'AWS', 'PostgreSQL', 'Redis'],
  'AI / ML': ['Claude API', 'OpenAI', 'LangChain', 'Pandas', 'NumPy'],
}

export default function About() {
  return (
    <div className="page about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-avatar">
            <div className="avatar-placeholder">HD</div>
          </div>
          <div className="about-intro">
            <p className="section-eyebrow">About Me</p>
            <h1>Hey, I'm Harshitha<span>.</span></h1>
            <p className="about-bio">
              I'm a software engineer based in Austin, TX, building products at the intersection of
              great UX and smart technology. I love turning complex problems into clean, intuitive tools —
              especially when AI is involved.
            </p>
            <p className="about-bio">
              When I'm not coding, I'm probably road-tripping somewhere new, hunting for great coffee shops,
              or writing about what I find along the way.
            </p>
            <div className="about-tags">
              <span>📍 Austin, TX</span>
              <span>🎓 CS Graduate</span>
              <span>☕ Coffee Enthusiast</span>
              <span>🚗 Road Tripper</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section">
        <h2>Skills & Tools</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([cat, list]) => (
            <div key={cat} className="skill-group">
              <h3>{cat}</h3>
              <div className="skill-pills">
                {list.map(s => <span key={s} className="pill">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="projects-section" id="projects">
        <h2>Projects</h2>
        <p className="section-sub">Things I've built along the road</p>
        <div className="projects-grid">
          {projects.map(p => (
            <div key={p.title} className="project-card" style={{ '--accent-color': p.color }}>
              <div className="project-tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-tech">
                {p.tech.map(t => <span key={t}>{t}</span>)}
              </div>
              <a href={p.link} className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
