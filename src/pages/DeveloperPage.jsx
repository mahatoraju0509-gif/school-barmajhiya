import { Link } from "react-router-dom";
import "./DeveloperPage.css";

export default function DeveloperPage() {
  return (
    <div className="dev-page">
      <div className="dev-page-header">
        <Link to="/" className="dev-back-link">Back to Home</Link>
        <h1>Raju Mahato</h1>
        <p className="dev-hero-tag">Nepal's Best and Top Individual App Developer</p>
      </div>

      <div className="dev-page-content">
        <section className="dev-bio-section">
          <h2>Sangharsha Dekhi Seva Samma</h2>
          <p>Raju Mahato is a student and software developer who builds free websites for schools across Nepal, driven by the memory of his mother Manju Mahato's struggle and dedication as a teacher.</p>
        </section>

        <section className="dev-press-section">
          <h2>Press Coverage</h2>
          <a href="https://www.newskoshi.com/2026/01/23/2792/" target="_blank" rel="noreferrer" className="dev-press-link">
            Read Featured Article on NewsKoshi.com
          </a>
        </section>

        <section className="dev-contact-section">
          <h2>Contact</h2>
          <div className="dev-contact-links">
            <a href="https://wa.me/8109036694264" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="mailto:mahatoraju0509@gmail.com">Email</a>
          </div>
        </section>
      </div>
    </div>
  );
}