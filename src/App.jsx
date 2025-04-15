import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import HomePage from "./pages/HomePage";
import EventList from "./pages/news/EventList";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import NewsEvent1 from "./pages/news/NewsEvent1";
import NewsEvent2 from "./pages/news/NewsEvent2";
import NewsEvent3 from "./pages/news/NewsEvent3";
import NewsEvent4 from "./pages/news/NewsEvent4";
import NewsEvent5 from "./pages/news/NewsEvent5";
import NewsEvent6 from "./pages/news/NewsEvent6";
import NewsEvent7 from "./pages/news/NewsEvent7";
import NewsEvent8 from "./pages/news/NewsEvent8";
import NotFound from "./pages/NotFound/NotFound";
import Cart from "./pages/previewCart/Cart";
import Login from "./pages/Login";
import { ToastContainer } from "react-toastify";

import ProductListPage from "./pages/productListPage/ProductListPage";
import OrderHistory from "./pages/Checkout/OrderHistory";
import OrderDetail from "./pages/Checkout/OrderDetail";
import BrandPage from "./pages/BrandPage";
import FilterPage from "./pages/FilterPage";
import ResetPassword from "./pages/ResetPassword";
import Forgot from "./pages/Forgot";
import Signup from "./pages/Signup";

const App = () => {
  console.log("App loaded");
  return (
    <div id="wrapper">
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<EventList />} />
        <Route path="/news-event-1" element={<NewsEvent1 />} />
        <Route path="/news-event-2" element={<NewsEvent2 />} />
        <Route path="/news-event-3" element={<NewsEvent3 />} />
        <Route path="/news-event-4" element={<NewsEvent4 />} />
        <Route path="/news-event-5" element={<NewsEvent5 />} />
        <Route path="/news-event-6" element={<NewsEvent6 />} />
        <Route path="/news-event-7" element={<NewsEvent7 />} />
        <Route path="/news-event-8" element={<NewsEvent8 />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/orders/:orderID" element={<OrderDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:slug" element={<ProductListPage />} />
        <Route path="/forgot-password" element={<Forgot />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/brands" element={<BrandPage />} />
        <Route path="/filter" element={<FilterPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ToastContainer />
    </div>
  );
};

export default App;
