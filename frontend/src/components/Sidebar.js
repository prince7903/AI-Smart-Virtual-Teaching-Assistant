import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useChat } from '../hooks/useChat';

const subjects = [
  { id: 'dbms', name: 'Database Management', icon: '🗄️', color: 'bg-gradient-to-br from-blue-500 to-blue-600', description: 'SQL, NoSQL, Design' },
  { id: 'os', name: 'Operating Systems', icon: '💻', color: 'bg-gradient-to-br from-green-500 to-green-600', description: 'Processes, Memory, I/O' },
  { id: 'ai', name: 'Artificial Intelligence', icon: '🤖', color: 'bg-gradient-to-br from-purple-500 to-purple-600', description: 'Neural Networks, NLP' },
  { id: 'ml', name: 'Machine Learning', icon: '🧠', color: 'bg-gradient-to-br from-pink-500 to-pink-600', description: 'Algorithms, Deep Learning' },
  { id: 'ds', name: 'Data Structures', icon: '📊', color: 'bg-gradient-to-br from-yellow-500 to-yellow-600', description: 'Arrays, Trees, Graphs' },
  { id: 'algo', name: 'Algorithms', icon: '⚡', color: 'bg-gradient-to-br from-red-500 to-red-600', description: 'Sorting, Searching, DP' },
  { id: 'web', name: 'Web Development', icon: '🌐', color: 'bg-gradient-to-br from-indigo-500 to-indigo-600', description: 'Frontend, Backend, APIs' },
  { id: 'mobile', name: 'Mobile Development', icon: '📱', color: 'bg-gradient-to-br from-teal-500 to-teal-600', description: 'iOS, Android, React Native' },
];

const Sidebar = ({ onClose }) => {
  const { recentQuestions, currentSubject, setCurrentSubject, clearChat } = useChat();
  const [activeTab, setActiveTab] = useState('subjects');

  const handleSubjectSelect = (subject) => {
    setCurrentSubject(subject);
    onClose?.();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Navigation
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Tab switcher */}
        <div className="flex mt-4 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('subjects')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'subjects'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            Subjects
          </button>
          <button
            onClick={() => setActiveTab('recent')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'recent'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            Recent
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === 'subjects' ? (
          <div className="p-4 space-y-2">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
              Select Subject
            </h3>
            {subjects.map((subject) => (
              <motion.button
                key={subject.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSubjectSelect(subject)}
                className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 ${
                  currentSubject?.id === subject.id
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl ${subject.color} flex items-center justify-center text-white text-xl mr-4 shadow-lg`}>
                  {subject.icon}
                </div>
                <div className="text-left flex-1">
                  <div className="font-semibold text-sm">{subject.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {subject.description}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Recent Questions
              </h3>
              {recentQuestions.length > 0 && (
                <button
                  onClick={clearChat}
                  className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                >
                  Clear All
                </button>
              )}
            </div>
            
            {recentQuestions.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">💭</div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No recent questions yet
                </p>
                <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
                  Start a conversation to see your history
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentQuestions.slice(0, 10).map((question, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer transition-colors"
                  >
                    <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                      {question.length > 60 ? `${question.substring(0, 60)}...` : question}
                    </p>
                    <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="mr-2">🕒</span>
                      <span>Recently asked</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-lg">🧠</span>
            <p className="text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Smart Virtual Teaching Assistant
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">
              Created by Sugandh Kumar Prince
            </p>
            <div className="flex items-center justify-center space-x-3 text-xs">
              <a href="mailto:sugandhprince3964@gmail.com" className="text-blue-500 hover:text-blue-600 transition-colors">
                📧 Email
              </a>
              <a href="https://www.linkedin.com/in/sugandh-kumar-prince-9aab09253/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600 transition-colors">
                💼 LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;