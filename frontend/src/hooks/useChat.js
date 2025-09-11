import React, { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [recentQuestions, setRecentQuestions] = useState([]);
  const [currentSubject, setCurrentSubject] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((message) => {
    setMessages(prev => [...prev, message]);
    
    // Add to recent questions if it's a user message
    if (message.sender === 'user') {
      setRecentQuestions(prev => {
        const updated = [message.text, ...prev.filter(q => q !== message.text)];
        return updated.slice(0, 20); // Keep only last 20 questions
      });
    }
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setRecentQuestions([]);
  }, []);

  const clearRecentQuestions = useCallback(() => {
    setRecentQuestions([]);
  }, []);

  const value = {
    messages,
    recentQuestions,
    currentSubject,
    isTyping,
    addMessage,
    clearChat,
    clearRecentQuestions,
    setCurrentSubject,
    setIsTyping,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};