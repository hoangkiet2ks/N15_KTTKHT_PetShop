import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import HomePage from "./pages/HomePage";
import EventList from "./components/news/EventList";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import NewsEvent1 from "./components/news/NewsEvent1";
import NotFound from "./pages/NotFound/NotFound";
import Cart from "./components/previewCart/Cart";
import Login from "./components/login/Login";
import { ToastContainer } from "react-toastify";

import ProductListPage from "./components/productListPage/ProductListPage";
import OrderHistory from "./pages/Checkout/OrderHistory";
import OrderDetail from "./pages/Checkout/OrderDetail";
import BrandPage from "./pages/BrandPage";
import FilterPage from "./pages/FilterPage";

const App = () => {
  console.log("App loaded");
  return (
    <Router>
      <div id="wrapper">
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<EventList />} />
          <Route path="/news-event-1" element={<NewsEvent1 />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/orders/:orderID" element={<OrderDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/products/:slug" element={<ProductListPage />} />
          <Route path="/brands" element={<BrandPage />} />
          <Route path="/all" element={<FilterPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ToastContainer />
      </div>
    </Router>
  );
};

export default App;
