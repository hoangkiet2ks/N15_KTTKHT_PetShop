import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './layout/Header';
import Footer from './layout/Footer';
import Product from './components/Product';
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {

  return (
    <>
      <div id="wrapper">
        <Header />
        <Product />
        <Footer />
      </div>
    </>
  )
}

export default App
