import { Link } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';
import './Home.css';
import heroImg from '../assets/hero.webp';

export default function Home() {
  return (
    <div className="home-page animate-fade-in">
      {/* ── Hero Showcase Section with Animated Moving Background Shapes ── */}
      <section className="sg-hero">
        
        {/* Animated Floating Geometric Shapes */}
        <div className="sg-shape sg-shape-diamond-1"></div>
        <div className="sg-shape sg-shape-diamond-2"></div>
        <div className="sg-shape sg-shape-triangle-right"></div>
        <div className="sg-shape sg-shape-triangle-left"></div>
        <div className="sg-shape sg-shape-glow-orb"></div>

        <div className="sg-hero-inner container">
          {/* Top Bar with Tagline and Authentication Buttons */}
          <div className="sg-hero-topbar">
            <p className="sg-tagline">SHARE THOUGHTS VIA NOTES!</p>
            <div className="sg-auth-btns">
              <Link to="/login" className="sg-btn sg-btn-outline">
                <LogIn size={15} /> LOGIN
              </Link>
              <Link to="/login" className="sg-btn sg-btn-filled">
                <UserPlus size={15} /> SIGN UP
              </Link>
            </div>
          </div>

          {/* Center Card with Student Writing Picture and Big Bold STUDENTGO Title */}
          <div className="sg-hero-card">
            <div className="sg-card-inner">
              <img src={heroImg} alt="Student writing notes" className="sg-hero-img" />
              <div className="sg-hero-overlay">
                <h1 className="sg-hero-title">
                  <span className="sg-white-text">STUDENT</span>
                  <span className="sg-green-text">GO</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
