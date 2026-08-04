import './Resume.css'

export default function Resume() {
  return (
    <div className="page resume-page">
      <div className="resume-toolbar">
        <div>
          <p className="section-eyebrow">Career Compass</p>
          <h1>Resume<span>.</span></h1>
        </div>
        <a href="/resume.pdf" download className="btn-download">
          ↓ Download PDF
        </a>
      </div>

      <div className="pdf-embed-wrapper">
        <iframe
          src="/resume.pdf"
          title="Harshitha Dhulipala Resume"
          className="pdf-frame"
        />
        <div className="pdf-fallback">
          <p>PDF not loading?</p>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Open in new tab →</a>
        </div>
      </div>
    </div>
  )
}
