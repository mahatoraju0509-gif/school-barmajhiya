import developerPhoto from "../assets/developer.jpg";
import "./DeveloperCredit.css";

export default function DeveloperCredit() {
  return (
    <section className="dev-credit-section">
      <div className="dev-credit-inner">
        <img src={developerPhoto} alt="Raju Mahato" className="dev-credit-photo" />
        <div className="dev-credit-info">
          <p className="dev-credit-label">Website Developed By</p>
          <h3>Raju Mahato</h3>
          <a href="https://nepalwebsitedeveloper.com" target="_blank" rel="noreferrer">
            nepalwebsitedeveloper.com
          </a>
        </div>
      </div>
    </section>
  );
}