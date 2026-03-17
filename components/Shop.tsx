
import React from 'react';
import { COLORS } from '../constants';

const Shop: React.FC = () => {
  const products = [
    {
      id: 1,
      name: "Camiseta Sustentável 'Salve o Gunga'",
      price: "R$ 89,90",
      description: "Feita com 100% algodão orgânico e tintas naturais.",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" // Camiseta branca mockup
    },
    {
      id: 2,
      name: "Garrafa Térmica Eco-Amiga",
      price: "R$ 65,00",
      description: "Reduza o plástico com estilo e durabilidade.",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800" // Garrafa térmica
    },
    {
      id: 3,
      name: "Kit Canudos de Bambu",
      price: "R$ 25,00",
      description: "Conjunto com 4 canudos e escovinha de limpeza.",
      image: "https://images.unsplash.com/photo-1611270418597-a6c77f4b7271?auto=format&fit=crop&q=80&w=800" // Canudos bambu (ou similar eco)
    },
    {
      id: 4,
      name: "Sacola de Pano 'Sentinelas'",
      price: "R$ 45,00",
      description: "Perfeita para feiras e passeios, substituindo sacolas plásticas.",
      image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&q=80&w=800" // Ecobag
    }
  ];

  return (
    <div className="bg-zinc-50">
      {/* Hero Section */}
      <div className="relative h-[500px] w-full overflow-hidden mb-16">
          <div className="absolute inset-0">
              <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1920" 
                  alt="Moda sustentável" 
                  className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="max-w-3xl pt-20">
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-lg">
                      Vista a causa e leve<br />
                      <span className="bg-emerald-600 px-4 py-1 inline-block mt-2 transform -rotate-1 shadow-lg">a preservação</span><br />
                      com você para todo lugar!
                  </h1>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-4 block">Parceria com a Loja MAREME</span>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 font-montserrat">
            A Mareme nasceu do mesmo propósito.
          </h1>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          
          {/* Coluna de Texto */}
          <div className="lg:w-1/2 space-y-6 text-lg text-zinc-600 leading-relaxed text-justify md:text-left">
            <p>
              A ONG Evaristo em Defesa da Natureza sempre teve uma missão clara: proteger a lagoa, o mar e as famílias que vivem deles.
            </p>
            <p>
              Mas para que ações ambientais aconteçam de forma contínua, é preciso estrutura, recursos e sustentabilidade financeira.
              <span className="block mt-4 text-xl font-bold text-emerald-800">Foi assim que nasceu a Loja Mareme.</span>
            </p>
            <p>
              A Mareme não é apenas uma marca de moda praia. Ela é uma extensão do nosso compromisso com o meio ambiente.
              Parte dos recursos gerados pela loja é destinada às ações ambientais, como:
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {['Limpeza da lagoa', 'Preservação da vida marinha', 'Apoio a pescadores locais', 'Conscientização ambiental'].map((item, i) => (
                <li key={i} className="flex items-center space-x-2 font-medium text-emerald-700">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4">
              Ao adquirir um produto Mareme, você não está apenas comprando uma peça — você está fortalecendo um projeto que protege o mar e quem depende dele.
              Porque acreditamos que é possível vestir propósito e gerar impacto real.
            </p>

          </div>

          {/* Coluna Visual (Imagens) */}
          <div className="lg:w-1/2 w-full relative h-[600px] flex items-center justify-center">
             {/* Background Card */}
             <div className="absolute w-[80%] h-[80%] bg-emerald-100/50 rounded-[3rem] transform rotate-6 top-10 right-0 z-0"></div>

             {/* Image 1: Laptop/Work (Ação Ambiental) */}
             <div className="absolute top-10 left-4 w-3/5 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform -rotate-3 z-20">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                  alt="Ação Ambiental" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/70 p-4 backdrop-blur-sm">
                   <p className="text-white font-bold text-center uppercase tracking-wider text-sm">Ação Ambiental</p>
                </div>
             </div>

             {/* Image 2: Mareme Style (Estilo Mareme) */}
             <div className="absolute bottom-10 right-4 w-3/5 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-3 z-10">
                <img 
                  src="https://images.unsplash.com/photo-1545959828-0cc974f0c456?auto=format&fit=crop&q=80&w=800" 
                  alt="Estilo Mareme" 
                  className="w-full h-full object-cover"
                />
                 <div className="absolute bottom-0 inset-x-0 bg-emerald-900/80 p-4 backdrop-blur-sm">
                   <p className="text-white font-bold text-center uppercase tracking-wider text-sm">Estilo Mareme</p>
                </div>
             </div>

             {/* Connection Icon */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-xl z-30">
                <span className="text-3xl">🤝</span>
             </div>
          </div>
        </div>

        {/* Seção Como Funciona (Slider) */}
        <div className="mb-24">
           <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-emerald-900 flex items-center justify-center gap-2">
                <span className="text-3xl"></span> Veja como sua compra ajuda a ONG
              </h3>
           </div>
           
           <div className="relative w-full overflow-hidden py-4 group space-y-3 md:space-y-8">
              <div className="absolute left-0 top-0 bottom-0 w-10 md:w-20 bg-gradient-to-r from-zinc-50 to-transparent z-10"></div>
              <div className="absolute right-0 top-0 bottom-0 w-10 md:w-20 bg-gradient-to-l from-zinc-50 to-transparent z-10"></div>

              {/* Fileira 1 */}
              <div className="flex gap-3 md:gap-6 animate-scroll-left w-max">
                 {[
                  'Mareme apoia quem vive do mar.',
                  'Ao comprar na Mareme, você contribui diretamente para ações de limpeza.',
                  'Parte do lucro é destinada a projetos ambientais.',
                  'Transparência nas iniciativas realizadas',
                  // Duplicado
                  'Mareme apoia quem vive do mar.',
                  'Ao comprar na Mareme, você contribui diretamente para ações de limpeza.',
                  'Parte do lucro é destinada a projetos ambientais.',
                  'Transparência nas iniciativas realizadas'
                ].map((item, idx) => (
                   <div key={`row1-${idx}`} className="bg-white border border-emerald-100 rounded-xl p-3 md:p-6 shadow-sm min-w-[200px] md:min-w-[320px] flex items-center gap-2 md:gap-4">
                      <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 md:w-6 md:h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-700 font-medium text-xs md:text-lg">{item}</span>
                   </div>
                ))}
              </div>

              {/* Fileira 2 */}
              <div className="flex gap-3 md:gap-6 animate-scroll-right w-max">
                 {[
                  'Você impulsiona impacto real.',
                  'Parte das vendas é revertida para ações ambientais',
                  'Impacto local e direto',
                  'Sua compra ajuda a manter ativa a ONG.',
                  // Duplicado
                  'Você impulsiona impacto real.',
                  'Parte das vendas é revertida para ações ambientais',
                  'Impacto local e direto',
                  'Sua compra ajuda a manter ativa a ONG.'
                ].map((item, idx) => (
                   <div key={`row2-${idx}`} className="bg-white border border-emerald-100 rounded-xl p-3 md:p-6 shadow-sm min-w-[200px] md:min-w-[320px] flex items-center gap-2 md:gap-4">
                      <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 md:w-6 md:h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-700 font-medium text-xs md:text-lg">{item}</span>
                   </div>
                ))}
              </div>

              {/* Fileira 3 */}
              <div className="flex gap-3 md:gap-6 animate-scroll-left w-max">
                 {[
                  'O mar inspira nossa marca.',
                  'Luxo com responsabilidade.',
                  'Embalagens zero plástico.',
                  'Moda que preserva a natureza.',
                  // Duplicado
                  'O mar inspira nossa marca.',
                  'Luxo com responsabilidade.',
                  'Embalagens zero plástico.',
                  'Moda que preserva a natureza.'
                ].map((item, idx) => (
                   <div key={`row3-${idx}`} className="bg-white border border-emerald-100 rounded-xl p-3 md:p-6 shadow-sm min-w-[200px] md:min-w-[320px] flex items-center gap-2 md:gap-4">
                      <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 md:w-6 md:h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-700 font-medium text-xs md:text-lg">{item}</span>
                   </div>
                ))}
              </div>

              {/* Fileira 4 */}
              <div className="flex gap-3 md:gap-6 animate-scroll-right w-max">
                 {[
                  'Apoio à comunidade local.',
                  'Produtos feitos com amor.',
                  'Sustentabilidade em cada detalhe.',
                  'Juntos somos mais fortes.',
                  // Duplicado
                  'Apoio à comunidade local.',
                  'Produtos feitos com amor.',
                  'Sustentabilidade em cada detalhe.',
                  'Juntos somos mais fortes.'
                ].map((item, idx) => (
                   <div key={`row4-${idx}`} className="bg-white border border-emerald-100 rounded-xl p-3 md:p-6 shadow-sm min-w-[200px] md:min-w-[320px] flex items-center gap-2 md:gap-4">
                      <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 md:w-6 md:h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-700 font-medium text-xs md:text-lg">{item}</span>
                   </div>
                ))}
              </div>
           </div>
           <style>{`
             @keyframes scroll-left {
               0% { transform: translateX(0); }
               100% { transform: translateX(-50%); }
             }
             @keyframes scroll-right {
               0% { transform: translateX(-50%); }
               100% { transform: translateX(0); }
             }
             .animate-scroll-left {
               animation: scroll-left 80s linear infinite;
             }
             .animate-scroll-right {
               animation: scroll-right 80s linear infinite;
             }
           `}</style>
        </div>

        {/* Frase de Destaque e CTA Principal */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <div className="relative inline-block py-4 px-8 mb-12">
            <span className="absolute top-0 left-0 text-6xl text-emerald-200 opacity-50 transform -translate-x-1/2 -translate-y-1/2">"</span>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-800 italic leading-snug relative z-10">
              "A Mareme financia ações. <br className="hidden md:block"/>
              <span className="text-emerald-700">A ONG executa transformação."</span>
            </h2>
            <span className="absolute bottom-0 right-0 text-6xl text-emerald-200 opacity-50 transform translate-x-1/2 translate-y-1/2">"</span>
          </div>

          <div>
            <button 
              className={`${COLORS.primaryBg} text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:bg-emerald-900 hover:scale-105 transition-all shadow-lg active:scale-95 group flex items-center justify-center mx-auto gap-3`}
              onClick={() => window.open('https://lojamareme.com.br', '_blank')}
            >
              <span>👉</span>
              <span>Conheça a Loja Mareme</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
            <p className="text-sm text-zinc-400 mt-4">Você será redirecionado para o site oficial da Mareme.</p>
          </div>
        </div>

        {/* Seção Catálogo Demonstrativo */}
        <div className="mb-20 pt-16 border-t border-zinc-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-zinc-900">Produtos que Transformam</h2>
            <p className="text-zinc-500 mt-2">Confira alguns itens da coleção que ajudam a financiar nossos projetos.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-zinc-100">
                <div className="relative h-64 overflow-hidden bg-zinc-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                     <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-zinc-900 shadow-sm">
                       {product.price}
                     </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-zinc-800 mb-2 leading-tight">{product.name}</h3>
                  <p className="text-sm text-zinc-500 mb-6 flex-grow leading-relaxed">
                    {product.description}
                  </p>
                  <button 
                    onClick={() => window.open('https://lojamareme.com.br', '_blank')}
                    className="w-full bg-white border-2 border-emerald-800 text-emerald-800 font-bold py-3 rounded-xl hover:bg-emerald-800 hover:text-white transition-colors active:scale-95"
                  >
                    Conhecer a Mareme
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Banner de Impacto (Rodapé da Seção - Ajustado conforme referência) */}
        <div className="bg-[#064E3B] rounded-[3rem] py-10 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between shadow-xl">
           
           <div className="text-center md:text-left mb-6 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Sua compra faz a diferença.</h2>
              <p className="text-white/90 text-sm md:text-base">Enviamos para todo o Brasil com embalagens zero plástico.</p>
           </div>
           
           <div className="flex items-center pl-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shadow-lg relative z-10 border border-white/50">
                 <span className="text-xl">📦</span>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shadow-lg relative z-20 -ml-4 border border-white/50">
                 <span className="text-xl">🌱</span>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shadow-lg relative z-30 -ml-4 border border-white/50">
                 <span className="text-xl">🛍️</span>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Shop;
