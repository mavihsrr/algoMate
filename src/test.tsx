// Basic React component that just renders text
import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Hello, testing React rendering</h1>
      <p>If you can see this text, React is rendering correctly.</p>
    </div>
  );
}

// Create the root and render
const root = document.getElementById('root');
if (root) {
  createRoot(root).render(<App />);
} else {
  console.error("Root element not found!");
}
