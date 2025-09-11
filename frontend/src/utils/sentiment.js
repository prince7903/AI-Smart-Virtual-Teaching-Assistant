// Sentiment analysis utility functions
export const getSentimentEmoji = (text) => {
  const lowerText = text.toLowerCase();
  
  // Positive sentiment keywords
  const positiveWords = [
    'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome',
    'love', 'like', 'happy', 'thanks', 'thank you', 'perfect', 'brilliant',
    'outstanding', 'superb', 'marvelous', 'terrific', 'fabulous', 'incredible'
  ];
  
  // Negative sentiment keywords
  const negativeWords = [
    'bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'sad', 'angry',
    'frustrated', 'annoyed', 'disappointed', 'upset', 'mad', 'furious',
    'disgusted', 'irritated', 'bothered', 'troubled', 'worried', 'concerned'
  ];
  
  // Confused/questioning keywords
  const confusedWords = [
    'confused', 'unclear', 'don\'t understand', 'what', 'how', 'why', 'when',
    'where', 'which', 'who', 'help', 'explain', 'clarify', 'lost', 'stuck'
  ];
  
  // Excited/enthusiastic keywords
  const excitedWords = [
    'excited', 'thrilled', 'pumped', 'eager', 'enthusiastic', 'wow', 'cool',
    'nice', 'sweet', 'awesome', 'amazing', 'incredible', 'fantastic'
  ];

  // Count sentiment indicators
  const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
  const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;
  const confusedCount = confusedWords.filter(word => lowerText.includes(word)).length;
  const excitedCount = excitedWords.filter(word => lowerText.includes(word)).length;
  
  // Check for question marks
  const hasQuestionMark = text.includes('?');
  
  // Determine sentiment based on counts and patterns
  if (excitedCount > 0 || (positiveCount > negativeCount && positiveCount > 0)) {
    return '😊'; // Happy/Positive
  } else if (negativeCount > positiveCount && negativeCount > 0) {
    return '😔'; // Sad/Negative
  } else if (confusedCount > 0 || hasQuestionMark) {
    return '🤔'; // Thinking/Confused
  } else if (lowerText.includes('angry') || lowerText.includes('mad') || lowerText.includes('furious')) {
    return '😡'; // Angry
  } else if (lowerText.includes('surprised') || lowerText.includes('wow') || lowerText.includes('omg')) {
    return '😮'; // Surprised
  } else {
    return '😐'; // Neutral
  }
};

export const getSentimentColor = (text) => {
  const emoji = getSentimentEmoji(text);
  
  switch (emoji) {
    case '😊':
      return '#10B981'; // Green
    case '😔':
      return '#EF4444'; // Red
    case '🤔':
      return '#F59E0B'; // Yellow
    case '😡':
      return '#DC2626'; // Dark Red
    case '😮':
      return '#8B5CF6'; // Purple
    case '😐':
    default:
      return '#6B7280'; // Gray
  }
};

export const getSentimentLabel = (text) => {
  const emoji = getSentimentEmoji(text);
  
  switch (emoji) {
    case '😊':
      return 'Positive';
    case '😔':
      return 'Negative';
    case '🤔':
      return 'Questioning';
    case '😡':
      return 'Frustrated';
    case '😮':
      return 'Surprised';
    case '😐':
    default:
      return 'Neutral';
  }
};