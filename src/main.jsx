import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import "bootstrap/dist/css/bootstrap.min.css";
import App from './App.jsx';
import CartProvider from './Context/PreviewCartContext/CartProvider.jsx';
import AppProvider from './Context/AppContext/AppProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AppProvider>
  </StrictMode>,
);
