import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="page hero">
      <h1>Hi, I'm <span className="highlight">Shaik Khaja Moinuddin</span></h1>
      <h2>CSE (AI & ML) Student & Developer</h2>
      <p>
        I build intelligent web applications, AI-powered tools, and interactive user interfaces
        using Python, React, and modern machine learning frameworks.
      </p>
      <div className="btn-group">
        <Link to="/projects" className="btn btn-primary">View My Projects</Link>
        <Link to="/contact" className="btn btn-outline">Contact Me</Link>
      </div>
    </section>
  );
}