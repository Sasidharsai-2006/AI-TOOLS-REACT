import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
// import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Tools from './components/Tools';
import TextGeneration from './tools/TextGeneration';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-logo">
            <i className="fas fa-brain"></i>
            <span>AI Tech Solutions</span>
          </div>
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p>Loading amazing AI solutions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={(
              <>
                <Hero />
                <About />
                {/* Services section removed as requested */}
                <Contact />
              </>
            )}
          />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/text-generation" element={<TextGeneration />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
