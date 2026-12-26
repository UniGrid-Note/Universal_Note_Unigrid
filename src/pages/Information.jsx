import React from 'react';
import { 
  Rocket, 
  ShieldCheck, 
  Target, 
  BookOpen, 
  Share2, 
  Users, 
  Sparkles, 
  GraduationCap 
} from 'lucide-react';
import sgLogo from '../assets/sg-logo.webp';
import './Information.css';

export default function Information() {
    const studentBenefits = [
        {
            icon: BookOpen,
            title: "Centralized Academic Archive",
            desc: "Say goodbye to scattered drive links and missing lecture slides. StudentGo organizes notes, lab reports, assignments, question banks, and syllabi by curriculum."
        },
        {
            icon: Users,
            title: "Peer-to-Peer Learning",
            desc: "Learn from top students across semesters and departments. Compare study methodologies, lecture takeaways, and exam preparation strategies."
        },
        {
            icon: Share2,
            title: "Open Knowledge Sharing",
            desc: "Effortlessly upload and preserve your own notes to build a permanent legacy that helps junior students and peers excel."
        },
        {
            icon: Sparkles,
            title: "Smart AI Study Assistance",
            desc: "Built-in intelligent AI tools assist with summarizing complex notes, explaining difficult lecture concepts, and preparing for exams."
        },
        {
            icon: GraduationCap,
            title: "Universal University Support",
            desc: "Designed to serve university students across disciplines—from Engineering and Computer Science to Business, Law, Pharmacy, and Arts."
        },
        {
            icon: ShieldCheck,
            title: "Student-Verified Resources",
            desc: "Community-driven content quality ensures you access accurate, exam-relevant, and syllabus-aligned academic materials."
        }
    ];

    const pillars = [
        {
            icon: Rocket,
            title: "The Vision",
            desc: "To democratize higher education learning by providing every university student with instant, free, and unrestricted access to quality study resources."
        },
        {
            icon: ShieldCheck,
            title: "Reliability & Permanence",
            desc: "A secure, continuous digital repository that safeguards valuable course notes, lab guides, and question papers for future generations."
        },
        {
            icon: Target,
            title: "Student Empowerment",
            desc: "Created for students, by students. StudentGo thrives on mutual collaboration, academic excellence, and community mentorship."
        }
    ];

    return (
        <div className="info-page animate-fade-in">
            {/* Hero Section: Just the floating pure SG logo word, no box wrapper */}
            <section className="info-hero container">
                <div className="hero-logo-container">
                    <img src={sgLogo} alt="StudentGo Logo" className="hero-pure-sg-logo animate-pure-float" />
                </div>
                <h1 className="hero-title">
                    Empowering <span className="text-gradient">University Students</span>
                </h1>
                <p className="hero-subtitle">
                    StudentGo is a comprehensive, student-friendly academic ecosystem built to democratize study materials, streamline note-sharing, and elevate exam preparation for university students worldwide.
                </p>
            </section>

            {/* Core Mission Pillars with generous top spacing */}
            <section className="mission-section container">
                <div className="info-section-header">
                    <h2 className="info-section-title">
                        Our <span className="text-gradient">Mission</span>
                    </h2>
                </div>
                <div className="mission-grid">
                    {pillars.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                            <div key={idx} className="mission-card glass-panel">
                                <Icon size={36} className="mission-icon" />
                                <h3>{pillar.title}</h3>
                                <p>{pillar.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            <div className="section-divider container"></div>

            {/* How University Students Benefit */}
            <section className="benefits-section container">
                <div className="info-section-header">
                    <h2 className="info-section-title">
                        Why Students <span className="text-gradient">Love StudentGo</span>
                    </h2>
                    <p className="info-section-subtitle">
                        Everything you need to boost your GPA, save study hours, and collaborate with your peers in one modern platform.
                    </p>
                </div>

                <div className="benefits-grid">
                    {studentBenefits.map((benefit, idx) => {
                        const Icon = benefit.icon;
                        return (
                            <div key={idx} className="benefit-card glass-panel animate-fade-in" style={{ animationDelay: `${idx * 80}ms` }}>
                                <div className="benefit-icon-wrapper">
                                    <Icon size={26} className="benefit-icon" />
                                </div>
                                <div className="benefit-body">
                                    <h3 className="benefit-title">{benefit.title}</h3>
                                    <p className="benefit-desc">{benefit.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
