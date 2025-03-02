import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './layout/Header';
import Footer from './layout/Footer';
import "bootstrap/dist/css/bootstrap.min.css";
import HomePage from './pages/HomePage';

const App = () => {

  return (
    <>
      <div id="wrapper">
        <Header />
        <HomePage />
        <Footer />
      </div>
    </>
  )
}

export default App
