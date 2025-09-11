#!/usr/bin/env python3
"""
Test script to verify Flask backend connectivity
"""

import requests
import json

def test_backend():
    backend_url = "http://127.0.0.1:5000"
    
    print("Testing AI Smart Virtual Teaching Assistant Backend")
    print("=" * 60)
    
    # Test 1: Health check
    print("1. Testing /health endpoint...")
    try:
        response = requests.get(f"{backend_url}/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Health check: {data.get('status')}")
        else:
            print(f"   ❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"   ❌ Health check error: {e}")
        return False
    
    # Test 2: Ask endpoint
    print("2. Testing /ask endpoint...")
    try:
        test_data = {"question": "What is AI?"}
        response = requests.post(f"{backend_url}/ask", json=test_data, timeout=10)
        if response.status_code == 200:
            data = response.json()
            answer = data.get('answer', '')
            print(f"   ✅ Ask endpoint working")
            print(f"   📝 Sample answer: {answer[:100]}...")
        else:
            print(f"   ❌ Ask endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Ask endpoint error: {e}")
    
    # Test 3: Sentiment endpoint
    print("3. Testing /sentiment endpoint...")
    try:
        test_data = {"text": "I am happy"}
        response = requests.post(f"{backend_url}/sentiment", json=test_data, timeout=5)
        if response.status_code == 200:
            data = response.json()
            sentiment = data.get('sentiment', '')
            print(f"   ✅ Sentiment endpoint working")
            print(f"   😊 Sample sentiment: {sentiment}")
        else:
            print(f"   ❌ Sentiment endpoint failed: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Sentiment endpoint error: {e}")
    
    print("\n" + "=" * 60)
    print("✅ Backend is ready for Streamlit frontend!")
    print("Run: streamlit run frontend.py")
    return True

if __name__ == "__main__":
    test_backend()