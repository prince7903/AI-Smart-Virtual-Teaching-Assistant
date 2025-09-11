import React from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { getSentimentEmoji, getSentimentColor } from '../utils/sentiment';

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';
  const sentiment = getSentimentEmoji(message.text);
  const sentimentColor = getSentimentColor(message.text);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div className={`flex max-w-xs lg:max-w-md ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end space-x-2`}>
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm ${
            isUser 
              ? 'bg-primary-500 text-white' 
              : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
          }`}
        >
          {isUser ? '👤' : '🤖'}
        </motion.div>

        {/* Message bubble */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`relative px-4 py-3 rounded-2xl shadow-sm ${
              isUser
                ? `bg-primary-500 text-white ${isUser ? 'rounded-br-md' : ''}`
                : `bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 ${!isUser ? 'rounded-bl-md' : ''}`
            } ${message.isError ? 'border-red-300 dark:border-red-600' : ''}`}
            style={isUser ? {} : { borderLeftColor: sentimentColor }}
          >
            {/* Sentiment indicator for assistant messages */}
            {!isUser && (
              <div className="flex items-center mb-2">
                <span className="text-lg mr-2">{sentiment}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {message.subject}
                </span>
              </div>
            )}

            {/* Message content */}
            <div className={`${isUser ? 'text-white' : 'text-gray-900 dark:text-gray-100'}`}>
              {isUser ? (
                <p className="whitespace-pre-wrap break-words">{message.text}</p>
              ) : (
                <ReactMarkdown
                  className="prose prose-sm max-w-none dark:prose-invert"
                  components={{
                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                    code: ({ children }) => (
                      <code className="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded text-sm">
                        {children}
                      </code>
                    ),
                    pre: ({ children }) => (
                      <pre className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg overflow-x-auto text-sm">
                        {children}
                      </pre>
                    ),
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              )}
            </div>

            {/* Message actions for assistant messages */}
            {!isUser && !message.isError && (
              <div className="flex items-center justify-end mt-2 space-x-2">
                <button
                  onClick={() => navigator.clipboard.writeText(message.text)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded"
                  title="Copy message"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  className="text-gray-400 hover:text-green-500 p-1 rounded"
                  title="Good response"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                </button>
                <button
                  className="text-gray-400 hover:text-red-500 p-1 rounded"
                  title="Poor response"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v2a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
                  </svg>
                </button>
              </div>
            )}
          </motion.div>

          {/* Timestamp */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`text-xs text-gray-500 dark:text-gray-400 mt-1 ${
              isUser ? 'text-right' : 'text-left'
            }`}
          >
            {formatTime(message.timestamp)}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;