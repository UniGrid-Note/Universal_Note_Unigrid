import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  ArrowLeft,
  FileText, 
  FlaskConical, 
  ClipboardList, 
  Presentation, 
  HelpCircle, 
  BookOpen, 
  Upload, 
  Award, 
  Users,
  CheckCircle2
} from 'lucide-react';
import './Login.css';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const categories = [
    { name: 'Lecture Notes', icon: FileText, path: '/departments/note', desc: 'Handwritten class notes & summaries' },
    { name: 'Lab Reports', icon: FlaskConical, path: '/departments/lab-report', desc: 'Lab work, codes & experiments' },
    { name: 'Assignments', icon: ClipboardList, path: '/departments/assignment', desc: 'Solved tasks & questions' },
    { name: 'Presentations', icon: Presentation, path: '/departments/presentation', desc: 'Slide decks & speech guides' },
    { name: 'Question Bank', icon: HelpCircle, path: '/departments/question-bank', desc: 'Past mid & final exam papers' },
    { name: 'Syllabus', icon: BookOpen, path: '/departments/syllabus', desc: 'Official outlines & grade weights' },
    { name: 'Submit Note', icon: Upload, path: '/upload', desc: 'Contribute and share your notes' },
    { name: 'Credit Plan', icon: Award, path: '/departments/credit-plan', desc: 'Degree completion roadmaps' },
    { name: 'Teachers Info', icon: Users, path: '/teachers', desc: 'Faculty emails & consult hours' },
  ];

  return (
    <div className="login-page animate-fade-in">
      
      {/* ── Top Header / Brand Section showing StudentGo ── */}
      <div className="login-header-banner">
        <Link to="/" className="login-back-btn">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="brand-stage">
          {/* Only StudentGo title */}
          <div className="word-container">
            <span className="brand-word-white">STUDENT</span>
            <span className="brand-word-green">GO</span>
          </div>

          <p className="login-brand-tagline">
            SHARE THOUGHTS VIA NOTES!
          </p>
        </div>
      </div>

      {/* ── Main Container: Switch between Login Form and "What You Can Do" ── */}
      <div className="login-content-wrapper container">
        {!isLoggedIn ? (
          /* Authentication Card */
          <div className="auth-card-container">
            <div className="auth-card glass-panel">
              <div className="auth-card-header">
                <h2>Welcome Back</h2>
                <p>Log in with your university student email to access study tools and notes.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="auth-form">
                <div className="form-group">
                  <label htmlFor="login-email">Student Email</label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="student@stu.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="login-password">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="pw-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="login-action-btn">
                  Log In
                </button>
              </form>

              <div className="auth-card-footer">
                <p>
                  Don't have an account?{' '}
                  <span 
                    className="auth-link" 
                    onClick={() => {
                      setEmail('demo@stu.edu');
                      setPassword('demo1234');
                    }}
                  >
                    Quick fill Demo
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* ── "WHAT YOU CAN DO" SECTION (Shown After Login) ── */
          <div className="what-you-can-do-section animate-fade-in">
            <div className="welcome-banner glass-panel">
              <div className="banner-left">
                <CheckCircle2 size={32} className="success-icon" />
                <div>
                  <h3>Logged in as <span className="user-email">{email}</span></h3>
                  <p>Welcome to StudentGo! Explore all resources below.</p>
                </div>
              </div>
              <button 
                className="logout-pill-btn"
                onClick={() => setIsLoggedIn(false)}
              >
                Sign Out
              </button>
            </div>

            <div className="portal-header">
              <h2 className="portal-title">
                WHAT YOU CAN <span className="highlight-green">DO?</span>
              </h2>
              <p className="portal-subtitle">
                Select any academic category below to view and contribute resources.
              </p>
            </div>

            <div className="dashboard-categories-grid">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link 
                    to={cat.path} 
                    key={cat.name} 
                    className="dashboard-category-card glass-panel"
                  >
                    <div className="cat-icon-container">
                      <Icon size={28} />
                    </div>
                    <div className="cat-content">
                      <h4 className="cat-name">{cat.name}</h4>
                      <p className="cat-desc">{cat.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
