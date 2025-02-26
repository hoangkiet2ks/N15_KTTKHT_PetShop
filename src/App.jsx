import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './layout/Header';
import Footer from './layout/Footer';



const App = () => {

  return (
    <>
      <div id="wrapper">
        <Header />
        <Footer />
      </div>
    </>
  )
}

export default App
