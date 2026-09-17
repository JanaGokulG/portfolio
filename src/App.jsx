import React, { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import ParticleDust from './components/ParticleDust';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Service Worker & Cache Clearance on initial load
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (let registration of registrations) {
          registration.unregister();
        }
      });
    }

    if ('caches' in window) {
      caches.keys().then((names) => {
        for (let name of names) {
          caches.delete(name);
        }
      });
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* APP PRELOADER */}
      <div id="loader" className={!loading ? 'hidden' : ''}>
        <div className="loader-text">Loading Portfolio</div>
        <div className="loader-bar">
          <div className="loader-fill"></div>
        </div>
      </div>

      <CustomCursor />
      <ParticleDust />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollProgress />
    </>
  );
}
