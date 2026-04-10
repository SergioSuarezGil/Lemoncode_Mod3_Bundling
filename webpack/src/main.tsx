import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.scss';

const rootElement = document.getElementById('app');

if (!rootElement) {
  throw new Error('No se encontro el elemento #app');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
