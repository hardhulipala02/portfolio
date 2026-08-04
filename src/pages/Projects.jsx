import { useNavigate } from 'react-router-dom'
import RoadStrip from '../components/RoadStrip'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Project Alpha',
    tag: 'Full Stack',
    desc: 'A web app that does amazing things. Built with React, Node.js, and PostgreSQL.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
    color: '#c4622a',
  },
  {
    id: 2,
    title: 'Data Pipeline Tool',
    tag: 'Backend',
    desc: 'High-throughput data processing pipeline handling millions of events per day.',
    stack: ['Python', 'Kafka', 'AWS'],
    link: '#',
    color: '#3d6b4a',
  },
  {
    id: 3,
    title: 'Mobile App',
    tag: 'Mobile',
    desc: 'Cross-platform mobile app for tracking travel and adventures.',
    stack: ['React Native', 'Firebase'],
    link: '#',
    color: '#7a4e28',
  },
  {
    id: 4,
    title: 'ML Dashboard',
    tag: 'Data Science',
    desc: 'Interactive dashboard for visualizing model training metrics and predictions.',
    stack: ['Python', 'D3.js', 'FastAPI'],
    link: '#',
    color: '#2a6080',
  },
]

export default function Projects() {
  const navigate = useNavigate()

  return (
    <div className="projects-page">
      <RoadStrip />
      <div className="inner-page">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back<span className="back-long"> to Map</span>
      </button>

      <div className="projects-header">
        <div className="section-tag">What I Built</div>
        <h1>Projects</h1>
        <p className="projects-sub">A collection of things I've built, shipped, and learned from.</p>
      </div>

      <div className="projects-grid">
        {projects.map(p => (
          <div key={p.id} className="project-card" style={{ '--card-accent': p.color }}>
            <div className="project-top">
              <span className="project-tag">{p.tag}</span>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link-icon" aria-label="View project">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
            <h2 className="project-title">{p.title}</h2>
            <p className="project-desc">{p.desc}</p>
            <div className="project-stack">
              {p.stack.map(s => (
                <span key={s} className="project-chip">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  )
}
