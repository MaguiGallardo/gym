import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import ProjectCarousel from '../components/ProjectCarousel';
import Contact from '../components/Contact';

const Portfolio = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="text-2xl font-bold gradient-text">
              Portfolio
            </a>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-300">
                Sobre Mí
              </a>
              <a href="#skills" className="text-gray-300 hover:text-white transition-colors duration-300">
                Habilidades
              </a>
              <a href="#projects" className="text-gray-300 hover:text-white transition-colors duration-300">
                Proyectos
              </a>
              <a 
                href="#contact" 
                className="glass px-6 py-2 rounded-full hover:glass-strong transition-all duration-300 hover:glow-purple"
              >
                Contacto
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden glass p-2 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectCarousel />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="glass-strong py-8 px-4 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 Portfolio. Diseñado con{' '}
              <span className="text-pink-400">♥</span> y{' '}
              <span className="gradient-text">código</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Términos
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 glass-strong p-4 rounded-full hover:glow-purple transition-all duration-300 hover:scale-110 z-40"
        aria-label="Scroll to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
};

export default Portfolio;
