# VirtuTA: AI-enabled Virtual Teaching Assistant
# Docker Configuration
# 
# Author: Sugandh Kumar Prince
# Email: sugandhprince3964@gmail.com
# LinkedIn: https://www.linkedin.com/in/sugandh-kumar-prince-9aab09253/

FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Install system dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        gcc \
        g++ \
        curl \
        git \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create necessary directories
RUN mkdir -p uploads secrets logs

# Set permissions
RUN chmod +x app.py streamlit_app.py

# Expose ports
EXPOSE 5000 8501

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:5000/api/health || exit 1

# Default command (can be overridden)
CMD ["python", "app.py"]