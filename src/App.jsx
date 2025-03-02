import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Product from "./components/Product";
import HeaderBottom from "../src/components/header/HeaderBottom"; // Import đúng component HeaderBottom
import EventList from "./components/news/EventList";

const App = () => {
  return (
    <Router>
      <div id="wrapper">
        <Header />
        <HeaderBottom />
        <Routes>
          <Route path="/news" element={<EventList />} /> 
          <Route path="/" element={<Product />} /> 
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
