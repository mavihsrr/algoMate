#!/bin/zsh

# Start backend in background
echo "Starting FastAPI backend..."
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!

# Return to root directory
cd ..

# Start frontend
echo "Starting frontend..."
npm run dev

# When frontend is terminated, kill backend
kill $BACKEND_PID
