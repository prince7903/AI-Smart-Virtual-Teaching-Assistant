import streamlit as st
import requests
from datetime import datetime

st.set_page_config(
    page_title="AI Smart Virtual Teaching Assistant",
    page_icon="🧠",
    layout="wide"
)

BACKEND_URL = "http://127.0.0.1:5000"

def check_backend():
    try:
        response = requests.get(f"{BACKEND_URL}/health", timeout=5)
        return response.status_code == 200 and response.json().get('status') == 'online'
    except:
        return False

def get_answer(question):
    try:
        response = requests.post(f"{BACKEND_URL}/ask", json={"question": question}, timeout=30)
        if response.status_code == 200:
            return response.json().get("answer", "No answer received")
        return f"Error: Status {response.status_code}"
    except requests.exceptions.ConnectionError:
        return "Cannot connect to backend. Please start Flask server."
    except requests.exceptions.Timeout:
        return "Request timed out. Please try again."
    except Exception as e:
        return f"Error: {str(e)}"

def get_sentiment(text):
    try:
        response = requests.post(f"{BACKEND_URL}/sentiment", json={"text": text}, timeout=10)
        if response.status_code == 200:
            return response.json().get("sentiment", "neutral")
        return "neutral"
    except:
        return "neutral"

def sentiment_emoji(sentiment):
    return {"happy": "🙂", "sad": "😟", "angry": "😡", "neutral": "😐"}.get(sentiment, "😐")

def main():
    st.title("🧠 AI Smart Virtual Teaching Assistant")
    st.markdown("Ask me anything about your studies!")
    
    # Initialize session state
    if "messages" not in st.session_state:
        st.session_state.messages = []
    if "backend_online" not in st.session_state:
        st.session_state.backend_online = check_backend()
    
    # Sidebar
    with st.sidebar:
        st.header("📚 Subjects")
        subjects = ["🤖 AI", "🧠 ML", "📊 DBMS", "💻 OS", "⚡ Algorithms"]
        selected = st.selectbox("Choose subject:", subjects)
        
        st.markdown("---")
        st.header("🔌 Status")
        
        if st.session_state.backend_online:
            st.success("🟢 Backend Online")
        else:
            st.error("🔴 Backend Offline")
        
        if st.button("🔄 Refresh"):
            st.session_state.backend_online = check_backend()
            st.rerun()
        
        if st.button("🗑️ Clear Chat"):
            st.session_state.messages = []
            st.rerun()
    
    # Main content
    if not st.session_state.backend_online:
        st.error("⚠️ Backend is offline. Please start the Flask server.")
        st.code("python app.py", language="bash")
        st.info("Make sure Flask runs on http://127.0.0.1:5000")
        return
    
    # Chat interface
    st.markdown("---")
    st.subheader(f"💬 Chat - {selected}")
    
    # Display messages
    for msg in st.session_state.messages:
        if msg["role"] == "user":
            with st.chat_message("user"):
                st.write(msg["content"])
                st.caption(f"⏰ {msg['timestamp']}")
        else:
            with st.chat_message("assistant"):
                emoji = msg.get("sentiment_emoji", "🤖")
                st.write(f"{emoji} {msg['content']}")
                st.caption(f"⏰ {msg['timestamp']}")
    
    # Input
    with st.form("chat_form", clear_on_submit=True):
        col1, col2 = st.columns([4, 1])
        with col1:
            user_input = st.text_input("Ask:", placeholder=f"Ask about {selected}...", label_visibility="collapsed")
        with col2:
            send = st.form_submit_button("Send 📤")
    
    # Process input
    if send and user_input.strip():
        timestamp = datetime.now().strftime("%H:%M:%S")
        
        # Add user message
        st.session_state.messages.append({
            "role": "user",
            "content": user_input,
            "timestamp": timestamp
        })
        
        # Get AI response
        with st.spinner("🤔 Thinking..."):
            answer = get_answer(user_input)
            sentiment = get_sentiment(answer)
            emoji = sentiment_emoji(sentiment)
            
            st.session_state.messages.append({
                "role": "assistant",
                "content": answer,
                "sentiment": sentiment,
                "sentiment_emoji": emoji,
                "timestamp": datetime.now().strftime("%H:%M:%S")
            })
        
        st.rerun()

if __name__ == "__main__":
    main()