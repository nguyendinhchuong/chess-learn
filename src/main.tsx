import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { initAnalytics } from './lib/analytics';
import { initSounds } from './lib/sound';
import './styles/app.css';
import './styles/xiangqi.css';
import './styles/landing.css';
import './styles/chess-appearance.css';

initAnalytics();
initSounds();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
