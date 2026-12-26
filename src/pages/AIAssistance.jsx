import React from 'react';
import AIChat from '../components/AIChat';
import './AIAssistance.css';

export default function AIAssistance() {
    return (
        <div className="container ai-page-container">
            <div className="ai-header animate-fade-in">
                <h1 className="text-gradient">AI Study Companion</h1>
                <p className="subtitle">Enhance your learning with intelligent summaries, quick explanations, and instant answers.</p>
            </div>
            
            <div className="ai-chat-wrapper animate-fade-in delay-100">
                <AIChat />
            </div>
        </div>
    );
}
