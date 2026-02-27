import React from 'react';
import { Page } from '../types';

interface SectionLinksProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const SectionLinks: React.FC<SectionLinksProps> = ({ onNavigate, currentPage }) => {
  const allLinks = [
    { id: Page.PROJECTS, label: 'Veja nossos Projetos', icon: '🌱', color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800' },
    { id: Page.SHOP, label: 'Conheça nossa Loja Online', icon: '🛍️', color: 'bg-sky-50 hover:bg-sky-100 text-sky-800' },
    { id: Page.HELP, label: 'Saiba como Ajudar', icon: '🤝', color: 'bg-amber-50 hover:bg-amber-100 text-amber-800' },
  ];

  // Filter out the current page link to avoid redundancy
  const links = allLinks.filter(link => link.id !== currentPage);

  return (
    <div className="py-24 bg-white border-t border-zinc-100" data-header-style="white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 font-montserrat">Continue Navegando</h2>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`flex-1 max-w-md flex flex-col items-center justify-center p-8 rounded-[2rem] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${link.color} text-center group`}
            >
              <span className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-sm">{link.icon}</span>
              <span className="text-xl font-bold mb-2">{link.label}</span>
              <span className="text-sm font-semibold opacity-70 group-hover:opacity-100 transition-opacity flex items-center">
                Acessar agora 
                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionLinks;
