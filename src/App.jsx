<<<<<<< HEAD
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './layout/Header';
import Footer from './layout/Footer';
import "bootstrap/dist/css/bootstrap.min.css";
import HomePage from './pages/HomePage';
=======
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Product from "./components/Product";
import HeaderBottom from "../src/components/header/HeaderBottom"; // Import đúng component HeaderBottom
import EventList from "./components/news/EventList";
>>>>>>> a780dbf991cd7968f1cf08e22b7ef3d08f03ba4b

const App = () => {
  return (
    <Router>
      <div id="wrapper">
        <Header />
<<<<<<< HEAD
        <HomePage />
=======
        <HeaderBottom />
        <Routes>
          <Route path="/news" element={<EventList />} /> 
          <Route path="/" element={<Product />} /> 
        </Routes>
>>>>>>> a780dbf991cd7968f1cf08e22b7ef3d08f03ba4b
        <Footer />
      </div>
    </Router>
  );
};

export default App;
