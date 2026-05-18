import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-brand-primary/20">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <ConsultationForm />
      <Footer />
    </div>
  );
}

export default App;
