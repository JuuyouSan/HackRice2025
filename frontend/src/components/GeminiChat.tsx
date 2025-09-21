import React, { useState, useRef, useEffect } from 'react';
import { type FoodItem } from '../types';
import './GeminiChat.css';

interface GeminiChatProps {
  pantryItems: FoodItem[];
}

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const GeminiChat: React.FC<GeminiChatProps> = ({ pantryItems }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Prepare pantry context
      const pantryContext = pantryItems.length > 0 
        ? `\n\nCurrent pantry items:\n${pantryItems.map(item => `- ${item.name}: ${item.quantity} ${item.unit}`).join('\n')}`
        : '\n\nPantry is currently empty.';

      const response = await fetch('http://localhost:5001/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputText.trim() + pantryContext,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from Gemini');
      }

      const data = await response.json();
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: data.response || data.error || 'Sorry, I couldn\'t process your request.',
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      
      // More specific error handling
      let errorMessage = 'Sorry, I\'m having trouble connecting to the AI service. Please try again later.';
      
      if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Cannot connect to the backend server. Please make sure the backend is running on port 5001.';
      } else if (error.message.includes('Failed to get response from Gemini')) {
        errorMessage = 'The backend server responded with an error. Please check if your Gemini API key is configured correctly.';
      }
      
      const errorResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: errorMessage,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="gemini-chat">
      <div className="chat-header">
        <h3>Pantry Assistant</h3>
        <button className="clear-btn" onClick={clearChat} title="Clear chat">
          🗑️
        </button>
      </div>
      
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <p>👋 Hi! I'm your Pantry Assistant powered by Gemini AI.</p>
            <p>Ask me about:</p>
            <ul>
              <li>Recipe suggestions based on your pantry</li>
              <li>Meal planning ideas</li>
              <li>Nutritional information</li>
              <li>Cooking tips and techniques</li>
            </ul>
            <p>I can see your current pantry items and help you make the most of them!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}
            >
              <div className="message-content">
                {message.text}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me about recipes, meal planning, or cooking tips..."
          disabled={isLoading}
          rows={3}
        />
        <button 
          onClick={sendMessage}
          disabled={!inputText.trim() || isLoading}
          className="send-btn"
        >
          {isLoading ? '⏳' : '📤'}
        </button>
      </div>
    </div>
  );
};

export default GeminiChat;
