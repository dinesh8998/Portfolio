import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import FloatingNav from './components/FloatingNav';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';
import ParallaxBackground from './components/ParallaxBackground';

// Legacy components or placeholder if needed
// import Footer from './components/Footer';

function App() {
  return (
    <>
      <ParallaxBackground />
      <div className="scanlines" />

      <Header />
      <FloatingNav />

      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />

      {/* <Footer /> */}
      <Analytics />
    </>
  );
}

export default App;
