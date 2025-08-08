// frontend/src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Importa el provider
import { ConvexProvider, ConvexReactClient } from "convex/react";

//  URL del backend de Convex (usa la que te da convex.dev)
const convex = new ConvexReactClient("https://glorious-owl-770.convex.cloud"); // o tu URL de Convex

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConvexProvider client={convex}>
      <App />
    </ConvexProvider>
  </React.StrictMode>
);
