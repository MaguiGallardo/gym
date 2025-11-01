import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Sobre Mí</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image/Visual */}
          <div className="relative animate-slide-in-left">
            <div className="glass-strong rounded-3xl p-8 hover-lift">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 flex items-center justify-center relative overflow-hidden">
                {/* Decorative code-like pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="text-xs font-mono text-white p-4 leading-relaxed">
                    {`const developer = {
  name: "Tu Nombre",
  passion: ["Arte", "Código"],
  skills: ["React", "Python"],
  creativity: Infinity
};

function createMagic() {
  return art + technology;
}`}
                  </div>
                </div>
                
                {/* Center icon/symbol */}
                <div className="relative z-10">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center glow-purple">
                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Text */}
          <div className="space-y-6 animate-slide-in-right">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 gradient-text-alt">
                Desarrollador & Creativo
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Soy un profesional apasionado por la intersección entre el arte y la tecnología. 
                Mi enfoque combina habilidades técnicas sólidas con una visión creativa única, 
                permitiéndome crear soluciones digitales que no solo funcionan perfectamente, 
                sino que también inspiran y cautivan.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Con experiencia en desarrollo web full-stack, análisis de datos y diseño visual, 
                transformo ideas complejas en experiencias digitales elegantes y funcionales.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-6 text-center hover-lift">
                <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                <div className="text-gray-400 text-sm">Años de Experiencia</div>
              </div>
              <div className="glass rounded-xl p-6 text-center hover-lift">
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-gray-400 text-sm">Proyectos Completados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
