
import React from 'react';
import { COLORS } from '../constants';
import SectionLinks from './SectionLinks';
import { Page } from '../types';

interface HelpProps {
  onNavigate: (page: Page) => void;
}

const Help: React.FC<HelpProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[500px] w-full overflow-hidden mb-24">
          <div className="absolute inset-0">
              <img 
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=1920" 
                  alt="Voluntários trabalhando" 
                  className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-3xl pt-20">
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-lg">
                      Sua atitude transforma<br />
                      <span className="bg-emerald-600 px-4 py-1 inline-block mt-2 transform -rotate-1 shadow-lg">o futuro da natureza</span><br />
                      e das próximas gerações!
                  </h1>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12 -mt-[30px]">
          <h1 className="text-4xl font-bold mb-6">Como Você Pode Fazer a Diferença</h1>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            A proteção da natureza é um esforço coletivo. Existem diversas formas de você se juntar à nossa causa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {/* Donation */}
          <div className="bg-white border-2 border-zinc-100 p-8 rounded-[2.5rem] flex flex-col shadow-hover transition-all hover:-translate-y-2">
            <div className="text-4xl mb-6">💰</div>
            <h3 className="text-2xl font-bold mb-4">Doações</h3>
            <p className="text-zinc-600 mb-8 flex-grow text-sm leading-relaxed">
              Sua contribuição financeira financia equipamentos de monitoramento, mudas para reflorestamento e campanhas educativas.
            </p>
            <button className={`${COLORS.primaryBg} text-white w-full py-4 rounded-full font-bold hover:scale-105 transition-all text-sm`}>
              DOAR COM PIX
            </button>
          </div>

          {/* Volunteer */}
          <div className="bg-white border-2 border-emerald-100 p-8 rounded-[2.5rem] flex flex-col shadow-xl shadow-emerald-900/5 relative overflow-hidden hover:-translate-y-2 transition-transform">
            <div className="absolute top-0 right-0 bg-emerald-100 px-4 py-1 text-xs font-bold text-emerald-800 rounded-bl-xl">POPULAR</div>
            <div className="text-4xl mb-6">🤝</div>
            <h3 className="text-2xl font-bold mb-4">Voluntariado</h3>
            <p className="text-zinc-600 mb-8 flex-grow text-sm leading-relaxed">
              Doe seu tempo e suas habilidades. Participamos de mutirões de limpeza, monitoramento e oficinas de educação ambiental.
            </p>
            <button className={`${COLORS.primaryBg} text-white w-full py-4 rounded-full font-bold hover:scale-105 transition-all text-sm`}>
              QUERO SER VOLUNTÁRIO
            </button>
          </div>

          {/* Shop Mareme (New) */}
          <div className="bg-white border-2 border-sky-100 p-8 rounded-[2.5rem] flex flex-col shadow-hover transition-all hover:-translate-y-2">
            <div className="text-4xl mb-6">🛍️</div>
            <h3 className="text-2xl font-bold mb-4">Loja MAREME</h3>
            <p className="text-zinc-600 mb-8 flex-grow text-sm leading-relaxed">
              Compre produtos sustentáveis com propósito. Parte do lucro de cada peça é revertido diretamente para nossas ações.
            </p>
            <button 
              onClick={() => window.open('https://lojamareme.com.br', '_blank')}
              className="bg-sky-600 text-white w-full py-4 rounded-full font-bold hover:scale-105 transition-all text-sm"
            >
              VISITAR A LOJA
            </button>
          </div>

          {/* Partnerships */}
          <div className="bg-white border-2 border-zinc-100 p-8 rounded-[2.5rem] flex flex-col shadow-hover transition-all hover:-translate-y-2">
            <div className="text-4xl mb-6">🏢</div>
            <h3 className="text-2xl font-bold mb-4">Parcerias</h3>
            <p className="text-zinc-600 mb-8 flex-grow text-sm leading-relaxed">
              Para empresas que desejam exercer sua responsabilidade socioambiental através de projetos personalizados e patrocínios.
            </p>
            <button className="bg-zinc-900 text-white w-full py-4 rounded-full font-bold hover:scale-105 transition-all text-sm">
              SEJA UM PARCEIRO
            </button>
          </div>

          {/* Other Donations */}
          <div className="bg-white border-2 border-orange-100 p-8 rounded-[2.5rem] flex flex-col shadow-hover transition-all hover:-translate-y-2">
            <div className="text-4xl mb-6">🎁</div>
            <h3 className="text-2xl font-bold mb-4">Outros tipos de doações</h3>
            <p className="text-zinc-600 mb-8 flex-grow text-sm leading-relaxed">
              Aceitamos doações de terrenos, embarcações, espaços físicos, materiais usados, motores e outros itens que possam apoiar nossa causa.
            </p>
            <button className="bg-orange-600 text-white w-full py-4 rounded-full font-bold hover:scale-105 transition-all text-sm">
              FALAR COM A EQUIPE
            </button>
          </div>
        </div>

        <div className="mt-24 bg-amber-50 rounded-[3rem] p-12 md:p-20 text-center">
          <h2 className="text-3xl font-bold mb-6 text-amber-900">Transparência é Nosso Compromisso</h2>
          <p className="text-amber-800 max-w-2xl mx-auto mb-6">
            Acreditamos que a confiança é a base de qualquer transformação. Estamos finalizando a estruturação dos nossos primeiros relatórios de impacto, que em breve estarão disponíveis aqui para consulta pública.
          </p>
          <p className="text-amber-800/80 text-sm font-medium uppercase tracking-wider">
            EM BREVE: RELATÓRIOS DETALHADOS DE AÇÕES E RECURSOS
          </p>
        </div>
      </div>
      <SectionLinks onNavigate={onNavigate} currentPage={Page.HELP} />
    </div>
  );
};

export default Help;
