import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="page">
      <h2 className="section-title">Get In <span className="highlight">Touch</span></h2>
      <p style={{ color: '#cbd5e1' }}>Have a question or want to collaborate? Send me a message.</p>

      {submitted ? (
        <p style={{ color: '#38bdf8', marginTop: '1.5rem', fontWeight: 600 }}>
          Thanks for reaching out! Your message has been received.
        </p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="5" placeholder="Your Message" required />
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      )}
    </section>
  );
}