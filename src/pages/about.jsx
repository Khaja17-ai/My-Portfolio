export default function About() {
  const skills = ['Python', 'JavaScript', 'React', 'Next.js', 'Streamlit', 'Git & GitHub', 'Machine Learning', 'Data Structures'];

  return (
    <section id="about" className="page">
      <h2 className="section-title">About <span className="highlight">Me</span></h2>
      <p style={{ color: '#cbd5e1', maxWidth: '700px', marginBottom: '2rem' }}>
        I am pursuing a Bachelor's degree in Computer Science and Engineering with a specialization
        in Artificial Intelligence and Machine Learning. I enjoy turning complex problems into clean,
        usable software—from AI-driven PDF Q&A agents to browser extensions with computer vision.
      </p>

      <h3 style={{ marginBottom: '1rem' }}>Skills & Technologies</h3>
      <div className="tags">
        {skills.map((skill) => (
          <span key={skill} className="tag" style={{ fontSize: '0.95rem', padding: '0.4rem 0.9rem' }}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}