from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AIAssistant:
    def get_answer(self, question):
        q = question.lower()
        if "ai" in q or "artificial intelligence" in q:
            return "AI is a branch of computer science that creates intelligent machines capable of performing tasks requiring human intelligence."
        elif "machine learning" in q or "ml" in q:
            return "Machine Learning is a subset of AI that enables computers to learn from data without explicit programming."
        elif "database" in q or "dbms" in q:
            return "DBMS is software that manages databases, ensuring data integrity, security, and efficient access."
        elif "operating system" in q or "os" in q:
            return "An Operating System manages computer hardware and software resources, providing services for programs."
        elif "algorithm" in q:
            return "An algorithm is a step-by-step procedure to solve problems or perform tasks in computer science."
        else:
            return f"Thank you for asking: '{question}'. I can help with AI, ML, DBMS, OS, and Algorithms topics."

ai_assistant = AIAssistant()

@app.route('/health')
def health():
    return jsonify({'status': 'online', 'timestamp': datetime.now().isoformat()})

@app.route('/ask', methods=['POST'])
def ask():
    try:
        data = request.get_json()
        if not data or 'question' not in data:
            return jsonify({'error': 'Question required'}), 400
        
        question = data['question'].strip()
        if not question:
            return jsonify({'error': 'Question cannot be empty'}), 400
        
        answer = ai_assistant.get_answer(question)
        return jsonify({
            'question': question,
            'answer': answer,
            'timestamp': datetime.now().isoformat(),
            'status': 'success'
        })
    except Exception as e:
        logger.error(f"Error: {e}")
        return jsonify({'error': 'Server error', 'status': 'error'}), 500

@app.route('/sentiment', methods=['POST'])
def sentiment():
    try:
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({'error': 'Text required'}), 400
        
        text = data['text'].lower().strip()
        if not text:
            return jsonify({'error': 'Text cannot be empty'}), 400
        
        positive = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'love', 'like', 'happy', 'awesome']
        negative = ['bad', 'terrible', 'awful', 'hate', 'sad', 'frustrated', 'difficult', 'wrong']
        angry = ['angry', 'furious', 'mad', 'rage']
        
        if any(word in text for word in angry):
            sentiment_result = 'angry'
        elif any(word in text for word in positive):
            sentiment_result = 'happy'
        elif any(word in text for word in negative):
            sentiment_result = 'sad'
        else:
            sentiment_result = 'neutral'
        
        return jsonify({
            'text': data['text'],
            'sentiment': sentiment_result,
            'timestamp': datetime.now().isoformat(),
            'status': 'success'
        })
    except Exception as e:
        logger.error(f"Error: {e}")
        return jsonify({'error': 'Server error', 'status': 'error'}), 500

@app.route('/')
def home():
    return jsonify({
        'message': 'AI Smart Virtual Teaching Assistant Backend',
        'status': 'running',
        'endpoints': ['/health', '/ask', '/sentiment']
    })

if __name__ == '__main__':
    print("Starting AI Smart Virtual Teaching Assistant Backend...")
    print("Server: http://127.0.0.1:5000")
    print("Health: http://127.0.0.1:5000/health")
    app.run(debug=True, host='127.0.0.1', port=5000)