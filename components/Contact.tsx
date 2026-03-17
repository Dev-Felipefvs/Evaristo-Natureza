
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-24">
        
        {/* Section 1: Canal exclusivo para doadores (Image Left) */}
        <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
                <img 
                    src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800" 
                    alt="Canal doador" 
                    className="w-full h-64 md:h-80 object-cover rounded-[2rem] shadow-xl"
                />
            </div>
            <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold mb-6 text-zinc-900 font-montserrat">Canal exclusivo para doadores</h2>
                <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                    Se você já contribui com a nossa causa e precisa atualizar seus dados ou esclarecer qualquer dúvida sobre sua doação, fale diretamente com nossa equipe de atendimento. Estamos disponíveis em horário comercial pelo WhatsApp (82) 99999-9999 ou pelo e-mail: <a href="mailto:doador@ongevaristo.org" className="text-emerald-600 font-bold hover:underline">doador@ongevaristo.org →</a>.
                </p>
            </div>
        </div>

        {/* Section 2: Mobilização e voluntariado (Image Right) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="w-full md:w-1/2">
                <img 
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=800" 
                    alt="Voluntariado" 
                    className="w-full h-64 md:h-80 object-cover rounded-[2rem] shadow-xl"
                />
            </div>
            <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold mb-6 text-zinc-900 font-montserrat">Mobilização e voluntariado</h2>
                <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                    Quer fazer parte das nossas ações? Você pode se voluntariar, apoiar campanhas ou levar nossas palestras para sua escola ou comunidade. Acesse a plataforma Conexão Verde ou envie um e-mail para <a href="mailto:voluntariado@ongevaristo.org" className="text-emerald-600 font-bold hover:underline">voluntariado@ongevaristo.org →</a> e saiba como participar.
                </p>
            </div>
        </div>

        {/* Section 3: Informações gerais (Image Left) */}
        <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
                <img 
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" 
                    alt="Informações gerais" 
                    className="w-full h-64 md:h-80 object-cover rounded-[2rem] shadow-xl"
                />
            </div>
            <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold mb-6 text-zinc-900 font-montserrat">Informações gerais</h2>
                <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                    Reunimos as principais dúvidas em uma página exclusiva para facilitar seu acesso às informações. Caso não encontre o que procura, entre em contato pelo e-mail: <a href="mailto:contato@ongevaristo.org" className="text-emerald-600 font-bold hover:underline">contato@ongevaristo.org →</a>. Nossa equipe terá prazer em ajudar.
                </p>
            </div>
        </div>

        {/* Section 4: Como registrar uma denúncia ambiental? (Image Right) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="w-full md:w-1/2">
                <img 
                    src="https://images.unsplash.com/photo-1611273426761-53c8577a3c18?auto=format&fit=crop&q=80&w=800" 
                    alt="Denúncia ambiental" 
                    className="w-full h-64 md:h-80 object-cover rounded-[2rem] shadow-xl"
                />
            </div>
            <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold mb-6 text-zinc-900 font-montserrat">Como registrar uma denúncia ambiental?</h2>
                <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                    Presenciou alguma agressão ao meio ambiente? Embora não atuemos como órgão fiscalizador, orientamos você sobre como proceder nesses casos. Situações como maus-tratos a animais, desmatamento, queimadas ou descarte irregular de resíduos devem ser encaminhadas às autoridades responsáveis. <a href="#" className="text-emerald-600 font-bold hover:underline">Consulte nosso guia e saiba como agir corretamente.</a>
                </p>
            </div>
        </div>

        {/* Contact Form Section (Moved to bottom) */}
        <div className="pt-12 border-t border-zinc-200">
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-zinc-900 font-montserrat">Ainda tem dúvidas?</h2>
                <p className="text-zinc-600">Envie uma mensagem direta para nossa equipe.</p>
            </div>

            <div className="bg-zinc-50 p-10 md:p-14 rounded-[3rem] border border-zinc-100 max-w-3xl mx-auto shadow-lg">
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Assunto</label>
                            <select className="w-full bg-white border border-zinc-200 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-zinc-600">
                                <option>Dúvidas Gerais</option>
                                <option>Quero ser Voluntário</option>
                                <option>Parcerias</option>
                                <option>Imprensa</option>
                                <option>Outros</option>
                            </select>
                        </div>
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
