import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Geometric decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-32 h-32 border-2 border-purple-400/30 rotate-45 animate-rotate-slow"></div>
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border-2 border-cyan-400/30 animate-pulse-glow"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Arte</span>
            <span className="text-white"> + </span>
            <span className="gradient-text-alt">Tecnología</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Desarrollador Full Stack & Artista Digital
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Fusionando creatividad con código para crear experiencias digitales únicas. 
            Especializado en desarrollo web, análisis de datos y diseño visual.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="#projects" 
              className="glass-strong px-8 py-4 rounded-full font-semibold hover:glow-purple transition-all duration-300 hover:scale-105"
            >
              Ver Proyectos
            </a>
            <a 
              href="#contact" 
              className="glass px-8 py-4 rounded-full font-semibold border-2 border-purple-400/50 hover:border-purple-400 transition-all duration-300 hover:scale-105"
            >
              Contactar
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
