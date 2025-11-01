import React, { useState } from 'react';

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Desarrollo Web",
      description: "Plataforma de comercio electrónico completa con React, Node.js y MongoDB. Incluye carrito de compras, pasarela de pagos y panel de administración.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      gradient: "from-purple-500 to-pink-500",
      link: "#"
    },
    {
      id: 2,
      title: "Dashboard de Análisis",
      category: "Data Science",
      description: "Dashboard interactivo para visualización de datos en tiempo real. Análisis predictivo con Python y visualizaciones dinámicas.",
      technologies: ["Python", "Pandas", "Plotly", "FastAPI"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      gradient: "from-cyan-500 to-blue-500",
      link: "#"
    },
    {
      id: 3,
      title: "Campaña Digital Creativa",
      category: "Marketing & Arte",
      description: "Campaña de marketing digital completa con diseño visual impactante. Incluye branding, contenido multimedia y estrategia de redes sociales.",
      technologies: ["Photoshop", "Illustrator", "After Effects", "Social Media"],
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      gradient: "from-pink-500 to-rose-500",
      link: "#"
    },
    {
      id: 4,
      title: "App Móvil Fitness",
      category: "Desarrollo Mobile",
      description: "Aplicación móvil para seguimiento de ejercicios y nutrición. Interfaz intuitiva con gamificación y seguimiento de progreso.",
      technologies: ["React Native", "Firebase", "Redux", "UI/UX"],
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      gradient: "from-green-500 to-emerald-500",
      link: "#"
    },
    {
      id: 5,
      title: "Sistema de Gestión",
      category: "Full Stack",
      description: "Sistema completo de gestión empresarial con módulos de inventario, ventas, CRM y reportes avanzados.",
      technologies: ["Vue.js", "Django", "PostgreSQL", "Docker"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      gradient: "from-indigo-500 to-purple-500",
      link: "#"
    },
    {
      id: 6,
      title: "Portfolio Interactivo",
      category: "Arte Digital",
      description: "Portfolio artístico con animaciones 3D, efectos visuales y experiencia inmersiva. Fusión perfecta de arte y código.",
      technologies: ["Three.js", "WebGL", "GSAP", "Creative Coding"],
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
      gradient: "from-yellow-500 to-orange-500",
      link: "#"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Proyectos</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg">
            Una selección de mis trabajos más destacados
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div className="relative overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project, idx) => (
                <div key={project.id} className="min-w-full px-4">
                  <div className="glass-strong rounded-2xl overflow-hidden hover-lift">
                    <div className="grid md:grid-cols-2 gap-0">
                      {/* Image Side */}
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`}></div>
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute top-4 left-4 px-4 py-2 rounded-full bg-gradient-to-r ${project.gradient} text-white text-sm font-semibold`}>
                          {project.category}
                        </div>
                      </div>

                      {/* Content Side */}
                      <div className="p-8 md:p-12 flex flex-col justify-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4 gradient-text-alt">
                          {project.title}
                        </h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-400 mb-3">TECNOLOGÍAS</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIdx) => (
                              <span 
                                key={techIdx}
                                className="glass px-3 py-1 rounded-full text-sm text-gray-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Button */}
                        <div>
                          <a 
                            href={project.link}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${project.gradient} text-white font-semibold hover:scale-105 transition-transform duration-300`}
                          >
                            Ver Proyecto
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 glass-strong p-4 rounded-full hover:glow-purple transition-all duration-300 z-10"
            aria-label="Previous project"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 glass-strong p-4 rounded-full hover:glow-purple transition-all duration-300 z-10"
            aria-label="Next project"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIndex 
                    ? 'w-12 h-3 bg-gradient-to-r from-purple-400 to-cyan-400' 
                    : 'w-3 h-3 bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>

          {/* Project Counter */}
          <div className="text-center mt-6">
            <span className="text-gray-400 font-medium">
              {currentIndex + 1} / {projects.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;
