export default function Projects() {
  const projectList = [
    {
      title: 'PDF Q&A AI Agent',
      description: 'An AI-powered web app built with Python and Streamlit that summarizes uploaded PDFs and generates important study questions.',
      tech: ['Python', 'Streamlit', 'AI/NLP'],
      github: 'https://github.com/'
    },
    {
      title: 'Gesture Control Extension',
      description: 'A browser extension using MediaPipe hand-tracking to let users control web pages with hand gestures.',
      tech: ['JavaScript', 'MediaPipe', 'Chrome API'],
      github: 'https://github.com/vexoriteai/vex-ai'
    }
  ];

  return (
    <section id="projects" className="page">
      <h2 className="section-title">My <span className="highlight">Projects</span></h2>
      <div className="grid">
        {projectList.map((project, index) => (
          <div key={index} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'inline-block', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}