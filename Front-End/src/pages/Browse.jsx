import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft } from 'lucide-react';
import NoteCard from '../components/NoteCard';
import { courseData } from '../data/courses';
import './Browse.css';

export default function Browse() {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const selectedType = queryParams.get('type') || 'note';
    const selectedDept = queryParams.get('department') || 'CSE';

    // Get static curriculum for this dept/type
    const curriculum = (courseData[selectedDept] && courseData[selectedDept][selectedType]) || [];

    return (
        <div className="browse-page container animate-fade-in">
            {/* Back Navigation Bar */}
            <div className="browse-back-nav">
                <button 
                    onClick={() => navigate(-1)} 
                    className="browse-back-btn glass-panel"
                    title="Go back"
                >
                    <ArrowLeft size={18} />
                    <span>Back</span>
                </button>
            </div>

            <div className="browse-header">
                <div>
                    <h1>{selectedDept} {selectedType.charAt(0).toUpperCase() + selectedType.slice(1).replace('-', ' ')}s</h1>
                    <p>Official Curriculum & Student Resources</p>
                </div>
            </div>

            <div className="browse-content">
                {/* Official Curriculum Directory */}
                <div className="section-container">
                    <h2 className="section-title"><BookOpen size={20} className="text-gradient" /> {selectedDept} Curriculum Directory</h2>
                    <div className="browse-grid">
                        {curriculum.length > 0 ? (
                            curriculum.map((course, index) => (
                                <NoteCard 
                                    key={`curriculum-${index}`} 
                                    id={`curriculum-${index}`} 
                                    title={course} 
                                    isPlaceholder={true}
                                    dept={selectedDept}
                                />
                            ))
                        ) : (
                            <div className="no-results glass-panel w-full">
                                <h3>No Curriculum Found</h3>
                                <p>Check back later for updates to the {selectedDept} catalog.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
