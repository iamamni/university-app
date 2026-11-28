import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { FilmsProvider } from './context/FilmsContext';
import { FavorisProvider } from './context/FavorisContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <FilmsProvider>
        <FavorisProvider>
          <App />
        </FavorisProvider>
      </FilmsProvider>
    </BrowserRouter>
  </React.StrictMode>
);