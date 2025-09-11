import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex justify-start mb-4"
    >
      <div className="flex items-end space-x-2">
        {/* Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm">
          🤖
        </div>

        {/* Typing bubble */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">AI is typing</span>
            <div className="typing-indicator">
              <div className="typing-dot bg-gray-400 dark:bg-gray-500"></div>
              <div className="typing-dot bg-gray-400 dark:bg-gray-500"></div>
              <div className="typing-dot bg-gray-400 dark:bg-gray-500"></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;