import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Trash2, Key, Check } from 'lucide-react';
import { getAIResponse, getCustomApiKey, setCustomApiKey } from "../utils/aiService";
import './AIChat.css';

const AIChat = () => {
  const [messages, setMessages] = useState([
    { role: 'model', text: '👋 Hello! I am your StudentGo AI Study Assistant. I can help you solve academic problems, summarize lecture notes, review formulas, and prepare for exams. What subject or concept would you like help with today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(getCustomApiKey());
  const [keySaved, setKeySaved] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    { text: "📝 Summarize Notes", prompt: "Can you help me summarize my study notes for this week?" },
    { text: "💡 Explain Concept", prompt: "Can you explain a difficult concept in simple terms?" },
    { text: "✏️ Practice Questions", prompt: "Please generate some practice questions for my upcoming exam." },
    { text: "📅 Study Plan", prompt: "Help me create a study plan for my subjects." }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e, customPrompt = null) => {
    if (e) e.preventDefault();
    const messageToSend = customPrompt || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMessage = { role: 'user', text: messageToSend };
    setMessages((prev) => [...prev, userMessage]);
    
    if (!customPrompt) setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(msg => ({ 
        role: msg.role === "user" ? "user" : "assistant",
        text: msg.text 
      }));
      const response = await getAIResponse(messageToSend, history);
      
      const botMessage = { role: 'model', text: response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: "I'm ready to assist you! Feel free to ask me any study, syllabus, or problem-solving question." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    setCustomApiKey(apiKeyInput.trim());
    setKeySaved(true);
    setTimeout(() => {
      setKeySaved(false);
      setShowKeyModal(false);
    }, 1200);
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: 'Hello! I am your StudentGo AI Study Assistant. How can I help you with your studies today?' }]);
  };

  return (
    <div className="ai-chat-container glass-panel animate-fade-in">
      <div className="chat-header">
        <div className="header-info">
          <Bot className="header-icon" />
          <div>
            <h3>AI Study Assistant</h3>
            <span style={{ fontSize: '0.75rem', color: '#1fd68a', fontWeight: '600' }}>● Active & Ready</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button 
            className="clear-btn" 
            onClick={() => setShowKeyModal(!showKeyModal)} 
            title="Custom Gemini API Key (Optional)"
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.6rem', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Key size={16} />
          </button>
          <button className="clear-btn" onClick={clearChat} title="Clear Chat">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Optional Custom API Key Bar */}
      {showKeyModal && (
        <form onSubmit={handleSaveKey} style={{ padding: '0.8rem 1.25rem', background: 'rgba(3, 13, 13, 0.95)', borderBottom: '1px solid rgba(31, 214, 138, 0.2)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input 
            type="password"
            placeholder="Optional Google Gemini API Key (AIzaSy...)"
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            style={{ flex: 1, padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
          />
          <button type="submit" className="login-action-btn" style={{ width: 'auto', padding: '0.4rem 1rem', margin: 0, fontSize: '0.85rem' }}>
            {keySaved ? <Check size={16} /> : "Save"}
          </button>
        </form>
      )}

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message-wrapper ${msg.role}`}>
            <div className="message-icon">
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className="message-bubble" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.65' }}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message-wrapper model">
            <div className="message-icon">
              <Bot size={16} />
            </div>
            <div className="message-bubble loading">
              <Loader2 className="animate-spin" size={16} />
              <span>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-prompts-container">
        {quickPrompts.map((item, idx) => (
          <button 
            key={idx} 
            className="quick-prompt-btn"
            onClick={(e) => handleSend(e, item.prompt)}
          >
            {item.text}
          </button>
        ))}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Ask anything about your university studies, code, or exams..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isLoading}
          className="send-btn"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default AIChat;
