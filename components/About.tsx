
import React, { useEffect, useRef } from 'react';
import SectionLinks from './SectionLinks';
import { Page } from '../types';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const historySectionRef = useRef<HTMLDivElement>(null);
  const historyTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScrollHistory = () => {
      if (!historySectionRef.current || !historyTrackRef.current) return;

      const parent = historySectionRef.current;
      const track = historyTrackRef.current;
      const rect = parent.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Se a seção ainda não chegou ou já passou, não faz cálculos pesados
      // Mas precisamos garantir que ela fique no lugar certo se passarmos rápido
      
      const scrollableDistance = parent.offsetHeight - windowHeight;
      const scrolled = -rect.top;

      let progress = scrolled / scrollableDistance;
      progress = Math.max(0, Math.min(1, progress));

      // No mobile, talvez queiramos manter o scroll nativo horizontal ou ajustar o comportamento
      // Aqui vamos aplicar a lógica de transform para garantir a narrativa
      if (window.innerWidth < 1024) return;

      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      
      // Subtrai a largura da tela para parar exatamente no fim do último slide
      const maxTranslate = trackWidth - viewportWidth;

      if (maxTranslate > 0) {
        track.style.transform = `translateX(-${progress * maxTranslate}px)`;
      }
    };

    window.addEventListener('scroll', handleScrollHistory);
    // Chama uma vez para inicializar
    handleScrollHistory();
    
    return () => window.removeEventListener('scroll', handleScrollHistory);
  }, []);

  const historySlides = [
    {
      id: 1,
      year: "O Início",
      title: "O Legado de Seu Evaristo",
      text: "A história da nossa organização se confunde com a vida de Seu Evaristo, um homem simples que entendeu antes de muitos que a natureza não é um recurso infinito, mas um parente que precisa de cuidado.",
      image: "https://images.unsplash.com/photo-1552083375-1447ce886485?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      year: "Década de 90",
      title: "O Guardião Solitário",
      text: "Durante décadas, ele percorreu as falésias da Praia do Gunga a pé, recolhendo lixo trazido pela maré e plantando mudas de coqueiro e vegetação nativa para segurar a terra. Chamavam-no de 'O Guardião'.",
      image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      year: "2018",
      title: "A União Faz a Força",
      text: "Preocupados com o avanço do turismo desordenado e a erosão acelerada, um grupo de biólogos e moradores locais decidiu oficializar esse legado. Nascia assim a ONG, profissionalizando o monitoramento sem perder a alma comunitária.",
      image: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      year: "Hoje",
      title: "Uma Rede de Proteção",
      text: "De um trabalho solitário, nos tornamos uma rede de proteção que hoje abraça não só as falésias, mas também os manguezais da Lagoa do Roteiro e os recifes da Barra de São Miguel.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="bg-white">
        {/* Hero Section based on print */}
        <div className="relative h-[500px] w-full overflow-hidden">
            <div className="absolute inset-0">
                <img 
                    src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1920" 
                    alt="Criança na natureza" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
            </div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                <div className="max-w-3xl pt-20">
                    <h1 className="text-4xl md:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-lg">
                        Protegendo a vida das<br />
                        <span className="bg-emerald-600 px-4 py-1 inline-block mt-2 transform -rotate-1 shadow-lg">praias</span><br />
                        dos ecossistemas costeiros
                    </h1>
                </div>
            </div>
        </div>

        {/* Content Section: Missão e Visão */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="flex flex-col lg:flex-row gap-16 mb-20">
                <div className="lg:w-1/3">
                    <h2 className="text-4xl font-black text-zinc-900 leading-tight">
                        ONG Evaristo:<br />
                        o que fazemos?
                    </h2>
                </div>
                <div className="lg:w-2/3">
                    <p className="text-lg text-zinc-500 leading-relaxed font-medium">
                        Somos um ecossistema de preservação ambiental que atua com a força de voluntários, cientistas e comunidade local. Unidos na missão de proteger a Praia do Gunga, Lagoa do Roteiro e Barra de São Miguel, transformando a consciência ambiental em ação prática e mensurável para superar a degradação ambiental.
                    </p>
                </div>
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visão Card - Blue/Sky (Secondary Color) */}
                <div className="bg-sky-700 rounded-[2rem] p-12 text-white shadow-xl hover:translate-y-[-5px] transition-transform duration-300">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 border-2 border-white/30 rounded-full bg-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h3 className="text-3xl font-bold font-montserrat">Visão</h3>
                    </div>
                    <p className="text-sky-50 leading-relaxed font-medium text-lg">
                        Transformar a relação entre turismo e natureza, garantindo que as belezas naturais de Alagoas sejam um patrimônio eterno, onde o desenvolvimento econômico caminha de mãos dadas com a conservação antes que seja tarde demais.
                    </p>
                </div>

                {/* Missão Card - Emerald (Primary Color) */}
                <div className="bg-emerald-800 bg-gradient-to-br from-emerald-800 to-emerald-600 rounded-[2rem] p-12 text-white shadow-xl hover:translate-y-[-5px] transition-transform duration-300">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 border-2 border-white/30 rounded-full bg-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                            </svg>
                        </div>
                        <h3 className="text-3xl font-bold font-montserrat">Missão</h3>
                    </div>
                    <p className="text-emerald-50 leading-relaxed font-medium text-lg">
                        Desenvolver, em parceria com as comunidades, soluções inovadoras, sustentáveis e escaláveis para recuperar áreas degradadas, educar novas gerações e monitorar a saúde dos nossos ecossistemas costeiros de forma mensurável em uma geração.
                    </p>
                </div>
            </div>
        </div>

        {/* Nossa História Section - Horizontal Scroll Storytelling - ONE CARD AT A TIME */}
        <section 
            ref={historySectionRef} 
            className="relative h-auto lg:h-[500vh] bg-zinc-50 border-t border-zinc-100"
        >
            <div className="relative lg:sticky top-0 h-auto lg:h-screen lg:overflow-hidden flex flex-col justify-center">
                <div className="lg:absolute top-10 left-0 w-full text-center z-10 px-4 pt-10 lg:pt-0">
                     <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-2 block">Trajetória</span>
                     <h2 className="text-4xl font-black text-zinc-900 font-montserrat">Nossa História</h2>
                     <p className="text-zinc-400 text-sm mt-2 animate-pulse hidden lg:block">Role para baixo para navegar no tempo ↓</p>
                     <p className="text-zinc-400 text-sm mt-2 animate-pulse lg:hidden">Deslize para o lado →</p>
                </div>

                {/* Container flex com width máximo para acomodar os slides em tela cheia */}
                <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory">
                    <div 
                        ref={historyTrackRef} 
                        className="flex items-center w-max h-full pt-8 pb-20 lg:pt-20 lg:pb-0 px-4 lg:px-0 gap-4 lg:gap-0"
                    >
                    {historySlides.map((slide, index) => (
                        // Wrapper de largura da tela (w-screen) para garantir 1 por vez
                        <div 
                            key={slide.id} 
                            className="w-[calc(100vw-2rem)] lg:w-screen h-auto lg:h-[70vh] flex items-center justify-center flex-shrink-0 snap-center"
                        >
                            {/* O Card em si */}
                            <div className="w-full md:w-[80vw] lg:w-[70vw] bg-white rounded-[2rem] lg:rounded-[3rem] p-6 lg:p-16 shadow-2xl border border-zinc-100 flex flex-col lg:flex-row gap-6 lg:gap-10 items-center relative overflow-hidden group">
                                
                                {/* Number Background */}
                                <span className="absolute -right-4 -top-4 text-[120px] lg:text-[250px] font-black text-zinc-50 z-0 pointer-events-none select-none font-montserrat leading-none">
                                    {index + 1}
                                </span>

                                <div className="relative w-full lg:w-1/2 aspect-video lg:aspect-[4/3] rounded-2xl lg:rounded-3xl overflow-hidden z-10 shadow-lg">
                                    <img 
                                        src={slide.image} 
                                        alt={slide.title} 
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                                    />
                                    <div className="absolute top-4 left-4 lg:top-6 lg:left-6 bg-emerald-600 text-white text-xs lg:text-sm font-bold px-3 py-1 lg:px-4 lg:py-2 rounded-full shadow-lg">
                                        {slide.year}
                                    </div>
                                </div>
                                
                                <div className="w-full lg:w-1/2 z-10 flex flex-col justify-center">
                                    <h3 className="text-2xl lg:text-5xl font-bold text-zinc-800 mb-3 lg:mb-6 font-montserrat leading-tight">
                                        {slide.title}
                                    </h3>
                                    <p className="text-zinc-600 text-base lg:text-xl leading-relaxed font-medium">
                                        {slide.text}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {/* Final Spacer */}
                    <div className="w-[5vw]"></div>
                </div>
                </div>
            </div>
        </section>

        {/* Nova Seção de Impacto (Baseada no Print) */}
        <div className="relative w-full">
            {/* Banner com Imagem Escura */}
            <div className="relative h-[450px] w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920" 
                        alt="Impacto Social e Ambiental" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/80"></div>
                </div>
                
                <div className="relative z-10 text-center max-w-6xl px-4">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight font-montserrat drop-shadow-2xl">
                        Como estamos interrompendo<br />
                        <span className="text-emerald-400">o ciclo de degradação ambiental?</span>
                    </h2>
                </div>
            </div>

            {/* Conteúdo Abaixo */}
            <div className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-16 items-start">
                        <div className="md:w-5/12">
                            <h3 className="text-3xl md:text-4xl font-black text-zinc-900 leading-tight font-montserrat">
                                Tornando a conservação acessível a todos!
                            </h3>
                        </div>
                        <div className="md:w-7/12 space-y-8 text-lg text-zinc-600 leading-relaxed font-medium">
                            <p>
                                Por meio de programas e tecnologias sociais escaláveis e de alto impacto, capazes de gerar resultados de longo prazo como os projetos <strong>Sentinelas do Gunga, Eco-Roteiro Vivo e Recifes da Barra</strong>, temos alcançado milhares de pessoas e famílias todos os anos.
                            </p>
                            <p>
                                Nossas ações têm transformado a história de comunidades inteiras, por meio de uma revolução que impacta profundamente pilares como educação ambiental, geração de renda sustentável e proteção da biodiversidade local.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Parceiros Section */}
        <div className="py-24 bg-zinc-50 border-t border-zinc-200 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-2 block">Apoio</span>
                <h2 className="text-3xl md:text-4xl font-black text-zinc-900 font-montserrat">
                    Nossos Parceiros
                </h2>
                <p className="text-zinc-500 mt-4 max-w-2xl mx-auto">
                    Instituições e empresas que acreditam e apoiam nossa causa.
                </p>
            </div>

            {/* Infinite Scroll Slider */}
            <div className="relative w-full overflow-hidden group">
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-zinc-50 to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-zinc-50 to-transparent z-10"></div>

                <div className="flex w-max animate-scroll gap-12 md:gap-24 items-center">
                    {/* Original Set */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={`p-${i}`} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer">
                            <img src={`https://placehold.co/200x80/e5e7eb/1f2937?text=Parceiro+${i}`} alt={`Parceiro ${i}`} className="h-12 md:h-16 w-auto object-contain mix-blend-multiply" />
                        </div>
                    ))}
                    {/* Duplicate Set for Loop */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={`p-dup-${i}`} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer">
                            <img src={`https://placehold.co/200x80/e5e7eb/1f2937?text=Parceiro+${i}`} alt={`Parceiro ${i}`} className="h-12 md:h-16 w-auto object-contain mix-blend-multiply" />
                        </div>
                    ))}
                     {/* Triplicate Set for Loop smoothness on wide screens */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={`p-trip-${i}`} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer">
                            <img src={`https://placehold.co/200x80/e5e7eb/1f2937?text=Parceiro+${i}`} alt={`Parceiro ${i}`} className="h-12 md:h-16 w-auto object-contain mix-blend-multiply" />
                        </div>
                    ))}
                     {/* Quadruplicate Set for Loop smoothness on ultra wide screens */}
                     {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={`p-quad-${i}`} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer">
                            <img src={`https://placehold.co/200x80/e5e7eb/1f2937?text=Parceiro+${i}`} alt={`Parceiro ${i}`} className="h-12 md:h-16 w-auto object-contain mix-blend-multiply" />
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <SectionLinks onNavigate={onNavigate} currentPage={Page.ABOUT} />
    </div>
  );
};

export default About;
