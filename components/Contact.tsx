
import React, { useState } from 'react';
import { COLORS } from '../constants';
import SectionLinks from './SectionLinks';
import { Page } from '../types';

interface ContactProps {
  onNavigate: (page: Page) => void;
}

const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[500px] w-full overflow-hidden mb-16">
          <div className="absolute inset-0">
              <img 
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1920" 
                  alt="Equipe reunida" 
                  className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-3xl pt-20">
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-lg">
                      Queremos ouvir você<br />
                      <span className="bg-emerald-600 px-4 py-1 inline-block mt-2 transform -rotate-1 shadow-lg">e construir juntos</span><br />
                      novas soluções!
                  </h1>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h1 className="text-4xl font-bold mb-8">Vamos Conversar?</h1>
            <p className="text-lg text-zinc-600 mb-12 leading-relaxed">
              Dúvidas, sugestões ou apenas quer conhecer mais sobre nosso trabalho? Nossa equipe está pronta para te ouvir.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-100 p-4 rounded-2xl mr-6">📍</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Localização</h4>
                  <p className="text-zinc-600">Rua Principal, s/n - Vila do Gunga<br/>Roteiro, AL - Brasil</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-sky-100 p-4 rounded-2xl mr-6">✉️</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">E-mail</h4>
                  <p className="text-zinc-600">contato@ong-evaristo.org</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-amber-100 p-4 rounded-2xl mr-6">📱</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Redes Sociais</h4>
                  <p className="text-zinc-600">@ongevaristo.natureza</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-50 p-10 md:p-14 rounded-[3rem] border border-zinc-100">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white text-3xl mb-6">✓</div>
                <h3 className="text-2xl font-bold mb-2">Mensagem Enviada!</h3>
                <p className="text-zinc-600">Obrigado pelo contato. Responderemos em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Nome Completo</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full bg-white border border-zinc-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">E-mail</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full bg-white border border-zinc-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="email@exemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Mensagem</label>
                  <textarea 
                    required 
                    rows={4} 
                    className="w-full bg-white border border-zinc-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Como podemos ajudar?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className={`${COLORS.primaryBg} text-white w-full py-5 rounded-full font-bold text-lg hover:shadow-xl transition-all active:scale-95`}
                >
                  ENVIAR MENSAGEM
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <SectionLinks onNavigate={onNavigate} currentPage={Page.CONTACT} />
    </div>
  );
};

export default Contact;
