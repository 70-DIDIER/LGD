
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Domains from './components/Domains';
import VisaServices from './components/VisaServices';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Team from './components/Team';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'team':
        return <Team />;
      case 'visa':
        return (
          <div className="pt-20">
            <VisaServices />
            <Contact />
          </div>
        );
      case 'about':
        return (
          <div className="pt-20">
            <About />
            <Domains />
            <Team />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-20">
            <Contact />
          </div>
        );
      default:
        return (
          <>
            <Hero setPage={setCurrentPage} />
            <section id="about" className="py-20 bg-accent">
              <About />
            </section>
            <section id="domains" className="py-20">
              <Domains />
            </section>
            <section id="visa" className="py-20 bg-secondary text-white">
              <VisaServices />
            </section>
            <section id="gallery" className="py-20 bg-white">
              <Gallery />
            </section>
            <section id="contact" className="py-20 bg-slate-100">
              <Contact />
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar setPage={setCurrentPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
};

export default App;
