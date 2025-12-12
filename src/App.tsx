
// src/App.tsx
import React from 'react';
import { BrowserRouter } from 'react-router-dom';  // HARUS IMPORT INI!
import AppRoutes from './routes';
import './index.css';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
