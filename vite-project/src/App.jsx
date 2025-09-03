import React from 'react';
import Navbar from './components/navbar/nav';
import HeroSection from './components/hero/hero';
import Products from './components/products/product';
import AboutUs from './components/aboutUs/about';
import Contact from './components/contactUs/contact';
import Footer from './components/footer/footer';
import WelcomeModal from './components/welcome/welcome';
import Inquiry from './components/Inquiry/inquiry';
import './App.css';

function App() {
  return (
    <div className="App">
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        body {
          font-family: 'Inter', sans-serif;
          background-color: #f4f4f4;
        }
        `}
      </style>
      <WelcomeModal />

      <Navbar />
      <main>
        <HeroSection />
        <Products/>
        <AboutUs />
        <Contact />
        <Inquiry/>
      </main>
      <Footer /> 
    </div>
  );
}

export default App;

