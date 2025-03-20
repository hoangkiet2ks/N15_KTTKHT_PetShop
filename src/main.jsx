import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";
// import CartProvider from "./Context/PreviewCartContext/CartProvider.jsx";
import AppProvider from "./Context/AppContext/AppProvider.jsx";
import ProductProvider from "./Context/PreviewCartContext/ProductProvider.jsx";
import { CartProvider } from "./Context/PreviewCartContext/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProvider>
      <CartProvider>
        <ProductProvider>
          <App />
        </ProductProvider>
      </CartProvider>
    </AppProvider>
  </StrictMode>
);
