import { Link, useLocation } from 'react-router-dom';
import { Upload, Search, Bot, Menu, Info } from 'lucide-react';
import sgLogoImg from '../assets/sg-logo.webp';
import './Navbar.css';

export default function Navbar({ onSearchClick, onMenuClick }) {
  const location = useLocation();

  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-content">
        <Link 
          to="/" 
          className="navbar-logo-hover-group"
          onClick={() => { if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          {/* Logo container showing ONLY SG initially, sliding/expanding to reveal STUDENTGO on cursor hover */}
          <div className="sg-logo-badge">
            <img src={sgLogoImg} alt="SG Logo" className="sg-badge-icon" />
          </div>
          <span className="sg-hover-text">
            <span className="text-white-part">STUDENT</span>
            <span className="text-green-part">GO</span>
          </span>
        </Link>

        <div className="navbar-links">
          <Link to="/upload" className={`nav-link ${location.pathname === '/upload' ? 'active' : ''}`} title="Upload Materials">
            <Upload size={22} />
          </Link>
          <button 
            className="nav-link search-trigger-btn" 
            onClick={onSearchClick} 
            title="Search Everything"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <Search size={22} />
          </button>
          <Link to="/ai-assistance" className={`nav-link ${location.pathname === '/ai-assistance' ? 'active' : ''}`} title="AI Help">
             <Bot size={22} />
          </Link>
          <Link to="/information" className={`nav-link ${location.pathname === '/information' ? 'active' : ''}`} title="App Info">
             <Info size={22} />
          </Link>
          <button 
            className="nav-link menu-trigger-btn" 
            onClick={onMenuClick} 
            title="Open Menu"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
             <Menu size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
}
