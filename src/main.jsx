import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './App.css'; // Global styles for the app

// React 18+ way of rendering the application
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps identify potential issues in the app during development
  <React.StrictMode>
    <App /> {/* Main application component */}
  </React.StrictMode>,
);
