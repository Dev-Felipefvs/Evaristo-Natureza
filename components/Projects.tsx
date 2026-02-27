
import React from 'react';
import { PROJECTS, COLORS } from '../constants';
import SectionLinks from './SectionLinks';
import { Page } from '../types';

interface ProjectsProps {
  onNavigate: (page: Page) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
  return (
    <div className="bg-zinc-50">
      {/* Hero Section based on About.tsx and user request */}
      <div className="relative h-[500px] w-full overflow-hidden mb-16">
          <div className="absolute inset-0">
              <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920" 
                  alt="Voluntários plantando mudas" 
                  className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-5xl">
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-lg">
                      <span className="whitespace-normal md:whitespace-nowrap">Transformando a paisagem</span><br />
                      <span className="bg-emerald-600 px-4 py-1 inline-block mt-2 transform -rotate-1 shadow-lg whitespace-normal md:whitespace-nowrap">e a vida da comunidade</span><br />
                      <span className="whitespace-normal md:whitespace-nowrap">através da preservação!</span>
                  </h1>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-16 reveal">
          <h1 className="text-4xl font-bold mb-4">Projetos em Ação</h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Nossas iniciativas são desenhadas para gerar impacto real e duradouro no ecossistema local.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-20">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-white rounded-[2rem] overflow-hidden shadow-sm border border-zinc-100 items-stretch reveal transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]`}
            >
              <div className="md:w-1/2 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full min-h-[400px] object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
                <span className={`text-sm font-bold uppercase tracking-widest ${COLORS.primary} mb-4`}>
                  {project.location}
                </span>
                <h2 className="text-3xl font-bold mb-6">{project.title}</h2>
                <p className="text-lg text-zinc-600 leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex space-x-4">
                  <div className="flex items-center text-sm text-zinc-500">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                    Projeto Ativo
                  </div>
                  <div className="flex items-center text-sm text-zinc-500">
                    <span className="w-2 h-2 bg-sky-500 rounded-full mr-2"></span>
                    Impacto Positivo
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <SectionLinks onNavigate={onNavigate} currentPage={Page.PROJECTS} />
    </div>
  );
};

export default Projects;
