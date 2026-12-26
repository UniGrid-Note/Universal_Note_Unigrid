import { Link } from 'react-router-dom';
import './Footer.css';
import sgLogoImg from '../assets/sg-logo.webp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <Link 
          to="/" 
          className="footer-logo-hover-group"
          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <div className="sg-footer-badge">
            <img src={sgLogoImg} alt="SG Logo" className="sg-footer-icon" />
          </div>
          <span className="sg-footer-hover-text">
            <span className="text-white-part">STUDENT</span>
            <span className="text-green-part">GO</span>
          </span>
        </Link>
      </div>
      
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p className="footer-copy">
            All rights reserved by <span className="highlight-sg">StudentGo</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
