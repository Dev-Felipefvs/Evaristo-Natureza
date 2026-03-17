
import React, { useEffect, useState, useCallback, useRef } from 'react';
import SectionLinks from './SectionLinks';
import { Page } from '../types';
import { COLORS } from '../constants';
import { getEnvironmentalTip } from '../services/gemini';

interface HomeProps {
  onNavigate: (page: Page) => void;
  setHeaderTransparent?: (transparent: boolean) => void;
}

// Componente auxiliar para animar os números
const CountUp = ({ target, isVisible }: { target: string, isVisible: boolean }) => {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    // Regex para separar prefixo (ex: +), número e sufixo (ex: k)
    const match = target.match(/(\D*)(\d+)(\D*)/);
    
    if (!match) {
      setDisplay(target);
      return;
    }

    const prefix = match[1] || "";
    const value = parseInt(match[2], 10);
    const suffix = match[3] || "";

    // Se não estiver visível, mostra 0 (com formatação)
    if (!isVisible) {
      setDisplay(`${prefix}0${suffix}`);
      return;
    }

    let startTime: number | null = null;
    const duration = 2000; // 2 segundos de animação

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (Cubic Ease Out) para um movimento mais natural
      const ease = 1 - Math.pow(1 - progress, 3);
      
      const current = Math.floor(value * ease);
      setDisplay(`${prefix}${current}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [target, isVisible]);

  return <>{display}</>;
};

const Home: React.FC<HomeProps> = ({ onNavigate, setHeaderTransparent }) => {
  const [tip, setTip] = useState<string>('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showMoreAbout, setShowMoreAbout] = useState(false); // Estado para o botão Leia Mais
  
  // Refs para as seções de scroll
  const impactRef = useRef<HTMLDivElement>(null);
  
  // Refs Galeria 1 (Direita -> Esquerda)
  const gallerySectionRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  // Refs Galeria 2 (Direita -> Esquerda - Agora igual a primeira)
  const reverseGallerySectionRef = useRef<HTMLDivElement>(null);
  const reverseGalleryTrackRef = useRef<HTMLDivElement>(null);

  const [visibleItems, setVisibleItems] = useState<number>(0);

  // Effect to handle header transparency based on sections
  useEffect(() => {
    if (!setHeaderTransparent) return;

    const handleScrollHeader = () => {
      const sections = document.querySelectorAll('[data-header-style]');
      const headerHeight = 100; // Approximate header height + buffer
      
      let activeStyle = null;

      // Find the section currently under the header
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // Check if the section covers the header area (top edge is above or at header bottom, bottom edge is below header bottom)
        if (rect.top <= headerHeight && rect.bottom > headerHeight) {
          activeStyle = section.getAttribute('data-header-style');
        }
      });

      // If we found an active section, apply its style
      if (activeStyle) {
        setHeaderTransparent(activeStyle === 'transparent');
      } else {
        // Fallback: if we are at the very top, check the first section
        // Or if no section matches (gaps?), default to transparent (safe for hero) or keep current?
        // Usually the first section (Hero) starts at 0.
        // If scroll is 0, rect.top is 0. 0 <= 100 is true.
        // So the loop should catch it.
      }
    };

    window.addEventListener('scroll', handleScrollHeader);
    // Initial check
    handleScrollHeader();

    return () => {
      window.removeEventListener('scroll', handleScrollHeader);
      // Reset to false (white) when unmounting Home
      setHeaderTransparent(false);
    };
  }, [setHeaderTransparent]);

  const slides = [
    {
      image: "https://i.pinimg.com/736x/e1/d6/81/e1d6815b3f7412d635da8bd1426e417f.jpg",
      title: "Preservar é a nossa maior missão",
      subtitle: "Cuidando da Praia do Gunga e suas falésias para as gerações futuras.",
      cta: "Nossos Projetos",
      target: Page.PROJECTS
    },
    {
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1920",
      title: "Proteção aos Manguezais",
      subtitle: "Preservando a Lagoa do Roteiro, o berçário da vida marinha.",
      cta: "Como Ajudar",
      target: Page.HELP
    },
    {
      image: "https://i.pinimg.com/736x/c4/48/d9/c448d97ebef3943cc83aff8b9c5aedee.jpg",
      title: "Mãos à Obra pela Natureza",
      subtitle: "Mutirões de limpeza que devolvem a pureza às nossas praias.",
      cta: "Ser Voluntário",
      target: Page.HELP
    },
    {
      image: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1920",
      title: "Sustentabilidade e Comunidade",
      subtitle: "Apoiando o pescador local e a economia circular da Barra de São Miguel.",
      cta: "Loja Online",
      target: Page.SHOP
    }
  ];

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", alt: "Praia Preservada" },
    { src: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=800", alt: "Tartaruga Marinha" },
    { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800", alt: "Natureza Viva" },
    { src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800", alt: "Recifes de Coral" },
    { src: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?auto=format&fit=crop&q=80&w=800", alt: "Voluntários em Ação" },
    { src: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800", alt: "Manguezal" },
    { src: "https://images.unsplash.com/photo-1501854140884-074bf6b24363?auto=format&fit=crop&q=80&w=800", alt: "Falésias" },
    { src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800", alt: "Cultura Local" },
    { src: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800", alt: "Águas Limpas" },
    { src: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800", alt: "Floresta Nativa" }
  ];

  const galleryImages2 = [
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800", alt: "Sinfonia da Natureza" },
    { src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&q=80&w=800", alt: "Vida Marinha" },
    { src: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=800", alt: "Fauna Costeira" },
    { src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&q=80&w=800", alt: "Ondas e Rochas" },
    { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800", alt: "Pôr do Sol" },
    { src: "https://images.unsplash.com/photo-1501436513145-30f24e19fcc8?auto=format&fit=crop&q=80&w=800", alt: "Barco de Pesca" },
    { src: "https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800", alt: "Corais" },
    { src: "https://images.unsplash.com/photo-1468245856972-a0333f3f8293?auto=format&fit=crop&q=80&w=800", alt: "Exploração" },
    { src: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800", alt: "Águas Cristalinas" },
    { src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&q=80&w=800", alt: "Preservação" }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    // Carrega a primeira dica
    getEnvironmentalTip().then(setTip);

    // Rotação do carrossel
    let slideInterval: NodeJS.Timeout;
    let tipInterval: NodeJS.Timeout;

    if (!isPaused) {
      slideInterval = setInterval(nextSlide, 6000);
      
      // Rotação das dicas (a cada 8 segundos) - Só roda se não estiver pausado
      tipInterval = setInterval(() => {
          getEnvironmentalTip().then(setTip);
      }, 8000);
    }

    return () => {
        if (slideInterval) clearInterval(slideInterval);
        if (tipInterval) clearInterval(tipInterval);
    };
  }, [nextSlide, isPaused]);

  // Efeito para o Scrollytelling (Impacto)
  useEffect(() => {
    let cleanup: (() => void) | undefined;

    const initScrollLogic = () => {
      const isMobile = window.innerWidth < 768;

      if (isMobile) {
        // Lógica Mobile: IntersectionObserver para cada card
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const id = parseInt(entry.target.getAttribute('data-id') || '0');
              setVisibleItems(prev => Math.max(prev, id));
            }
          });
        }, { threshold: 0.2 }); // 20% visível para ativar

        const cards = document.querySelectorAll('.impact-card-mobile');
        cards.forEach(card => observer.observe(card));

        return () => observer.disconnect();
      } else {
        // Lógica Desktop: Scrollytelling baseado na posição do container sticky
        const handleScrollImpact = () => {
          if (!impactRef.current) return;
          const rect = impactRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          const scrollDistance = impactRef.current.offsetHeight - windowHeight;
          const scrollTop = -rect.top;

          let progress = scrollTop / scrollDistance;
          progress = Math.max(0, Math.min(1, progress));

          if (progress > 0.8) setVisibleItems(5);
          else if (progress > 0.6) setVisibleItems(4);
          else if (progress > 0.45) setVisibleItems(3);
          else if (progress > 0.3) setVisibleItems(2);
          else if (progress > 0.15) setVisibleItems(1);
          else setVisibleItems(0);
        };

        window.addEventListener('scroll', handleScrollImpact);
        handleScrollImpact(); // Chama na montagem para garantir estado correto
        return () => window.removeEventListener('scroll', handleScrollImpact);
      }
    };

    cleanup = initScrollLogic();

    const handleResize = () => {
      if (cleanup) cleanup();
      cleanup = initScrollLogic();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      if (cleanup) cleanup();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Efeito para a Galeria Horizontal 1 (Normal: Move Left)
  useEffect(() => {
    const handleScrollGallery = () => {
      // Desabilita lógica de scroll transform no mobile e tablet (mantém scroll nativo horizontal)
      if (window.innerWidth < 1024) {
        if (galleryTrackRef.current) galleryTrackRef.current.style.transform = 'none';
        return;
      }

      if (!gallerySectionRef.current || !galleryTrackRef.current) return;

      const parent = gallerySectionRef.current;
      const track = galleryTrackRef.current;
      const rect = parent.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Distância total que o container pai permite rolar
      const scrollableDistance = parent.offsetHeight - windowHeight;
      const scrolled = -rect.top;

      let progress = scrolled / scrollableDistance;
      progress = Math.max(0, Math.min(1, progress));

      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const maxTranslate = trackWidth - viewportWidth;

      if (maxTranslate > 0) {
        track.style.transform = `translateX(-${progress * maxTranslate}px)`;
      }
    };

    window.addEventListener('scroll', handleScrollGallery);
    // Chama uma vez para inicializar
    handleScrollGallery(); 
    return () => window.removeEventListener('scroll', handleScrollGallery);
  }, []);

  // Efeito para a Galeria Horizontal 2 (Agora igual a primeira: Move Left)
  useEffect(() => {
    const handleScrollReverseGallery = () => {
      // Desabilita lógica de scroll transform no mobile e tablet
      if (window.innerWidth < 1024) {
        if (reverseGalleryTrackRef.current) reverseGalleryTrackRef.current.style.transform = 'none';
        return;
      }

      if (!reverseGallerySectionRef.current || !reverseGalleryTrackRef.current) return;

      const parent = reverseGallerySectionRef.current;
      const track = reverseGalleryTrackRef.current;
      const rect = parent.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const scrollableDistance = parent.offsetHeight - windowHeight;
      const scrolled = -rect.top;

      let progress = scrolled / scrollableDistance;
      progress = Math.max(0, Math.min(1, progress));

      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const maxTranslate = trackWidth - viewportWidth;

      // Logica padrão: 0 -> -maxTranslate (Igual a de cima)
      if (maxTranslate > 0) {
        track.style.transform = `translateX(-${progress * maxTranslate}px)`;
      }
    };

    window.addEventListener('scroll', handleScrollReverseGallery);
    handleScrollReverseGallery();
    return () => window.removeEventListener('scroll', handleScrollReverseGallery);
  }, []);

  const impactCards = [
    {
      id: 1,
      number: "+250",
      label: "Toneladas",
      desc: "De lixo retiradas das praias.",
      color: "bg-[#e95d73]" // Pink
    },
    {
      id: 2,
      number: "+12k",
      label: "Mudas",
      desc: "De mangue e restinga plantadas.",
      color: "bg-[#fbb034]" // Yellow/Orange
    },
    {
      id: 3,
      number: "3",
      label: "Municípios",
      desc: "Atendidos pela vigilância.",
      color: "bg-[#ff7e00]" // Deep Orange
    },
    {
      id: 4,
      number: "45",
      label: "Escolas",
      desc: "No programa Eco-Educar.",
      color: "bg-[#e36e5e]" // Salmon/Terra-cotta
    },
    {
      id: 5,
      number: "+80k",
      label: "Pessoas",
      desc: "Impactadas pelas campanhas.",
      color: "bg-[#3b59e9]" // Blue
    }
  ];

  const donationCards = [
    {
      title: "PROTEJA UMA FALÉSIA",
      price: "2",
      description: "Com apenas R$ 60 por mês, você financia o monitoramento de 1km de falésias contra a erosão e o descarte de lixo.",
      buttonColor: "bg-[#5D5FEF]", // Purple/Blue
      image: "https://guiaviajarmelhor.com.br/wp-content/uploads/2015/06/Praia-do-Gunga-Falesias-Alagoas.jpg"
    },
    {
      title: "RECUPERE O MANGUE",
      price: "4",
      description: "Com apenas R$ 120 por mês, você garante o plantio e cuidado de 20 mudas nativas nos berçários da Lagoa do Roteiro.",
      buttonColor: "bg-[#F2994A]", // Orange
      image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Semporna_Sabah_Mangroves-between-Kg-Bubul-and-Kg-Air-Sri-Jaya-01.jpg"
    },
    {
      title: "EDUQUE UMA CRIANÇA",
      price: "6",
      description: "Com apenas R$ 180 por mês, você viabiliza o material didático e transporte para oficinas de educação ambiental em escolas locais.",
      buttonColor: "bg-[#EB5757]", // Coral
      image: "https://blog-leiturinha-novo.s3.us-east-1.amazonaws.com/production/uploads/2022/03/iStock-671254628-1.jpg"
    }
  ];

  // Parceiros com placeholders para logotipos
  const partners = [
    { name: "Instituto Araucária", logo: "https://placehold.co/200x80/eef2ff/4f46e5?text=Araucaria" },
    { name: "Ocean Viva", logo: "https://placehold.co/200x80/ecfdf5/059669?text=Ocean+Viva" },
    { name: "Prefeitura Roteiro", logo: "https://placehold.co/200x80/fff7ed/ea580c?text=Pref.+Roteiro" },
    { name: "Gunga Beach", logo: "https://placehold.co/200x80/f0f9ff/0284c7?text=Gunga+Beach" },
    { name: "Assoc. Pescadores", logo: "https://placehold.co/200x80/fef2f2/dc2626?text=Pescadores" },
    { name: "UFAL", logo: "https://placehold.co/200x80/fafafa/525252?text=UFAL" }
  ];

  return (
    <div>
      {/* Hero Carousel Section */}
      <section className="relative h-[85vh] md:h-[70vh] flex items-center overflow-hidden bg-black" data-header-style="transparent">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out z-0 ${
                isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div className="absolute inset-0">
                <img 
                  src={slide.image} 
                  alt={slide.title} 
                  className="w-full h-full object-cover"
                  style={{ 
                    transform: isActive ? 'scale(1)' : 'scale(1.1)', 
                    transition: 'transform 6s ease-out' 
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
              </div>
              
              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pb-24 md:pb-0 text-white">
                <div className={`transition-all duration-1000 delay-300 transform ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight max-w-3xl">
                    {slide.title.split(' ').map((word, i) => (
                      i === slide.title.split(' ').length - 1 ? <span key={i} className="text-emerald-400"> {word}</span> : word + ' '
                    ))}
                  </h1>
                  <p className="text-base sm:text-lg md:text-2xl mb-6 md:mb-10 max-w-2xl font-light opacity-90">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(slide.target);
                      }}
                      className={`${COLORS.primaryBg} px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:scale-105 transition-all shadow-xl relative z-10 cursor-pointer`}
                    >
                      {slide.cta}
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(Page.CONTACT);
                      }}
                      className="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-white/30 transition-all relative z-10 cursor-pointer"
                    >
                      Fale Conosco
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Controls */}
        <div className="absolute bottom-4 md:bottom-10 left-0 right-0 z-30 pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between pointer-events-auto">
            <div className="flex space-x-2 md:space-x-3">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide ? 'w-8 md:w-12 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]' : 'w-3 md:w-4 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex space-x-3 md:space-x-4">
              <button 
                onClick={() => setIsPaused(!isPaused)}
                className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 transition-all group backdrop-blur-sm cursor-pointer"
                aria-label={isPaused ? "Reproduzir" : "Pausar"}
              >
                {isPaused ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </button>
              <button 
                onClick={prevSlide}
                className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 transition-all group backdrop-blur-sm cursor-pointer"
                aria-label="Anterior"
              >
                <span className="text-white text-lg md:text-xl group-hover:-translate-x-1 transition-transform">←</span>
              </button>
              <button 
                onClick={nextSlide}
                className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 transition-all group backdrop-blur-sm cursor-pointer"
                aria-label="Próximo"
              >
                <span className="text-white text-lg md:text-xl group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tip Section */}
      {tip && (
        <div className="bg-emerald-50 py-6 border-y border-emerald-100" data-header-style="white">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-3 italic text-emerald-800">
            <span className="text-2xl">💚</span>
            <p className="text-center font-medium transition-opacity duration-500">"{tip}"</p>
          </div>
        </div>
      )}

      {/* Who We Are Section */}
      <section className="py-24 bg-white overflow-hidden reveal" data-header-style="white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <h2 className={`text-4xl font-bold mb-8 ${COLORS.primary}`}>Quem Somos</h2>
              <p className="text-xl text-zinc-800 leading-relaxed mb-6 font-semibold">
                Dedicados à preservação da Praia do Gunga, Lagoa do Roteiro e Barra de São Miguel.
              </p>
              <p className="text-lg text-zinc-600 leading-relaxed mb-6">
                A ONG <strong>Evaristo em Defesa da Natureza</strong> nasceu da necessidade urgente de proteger um dos ecossistemas mais vibrantes e sensíveis do litoral sul de Alagoas.
              </p>
              
              {/* Expandable Text */}
              <div className={`transition-all duration-700 ease-in-out overflow-hidden ${showMoreAbout ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-lg text-zinc-600 leading-relaxed mb-6">
                    Fundada pela união de pescadores locais e cientistas ambientais, nossa organização carrega o nome de <strong>Seu Evaristo</strong>, um líder comunitário que dedicou 50 anos à proteção das falésias. Hoje, honramos seu legado implementando tecnologias de monitoramento e programas de educação que já impactaram mais de 5.000 estudantes.
                </p>
                <p className="text-lg text-zinc-600 leading-relaxed">
                    Nossa equipe atua diariamente no campo, garantindo que o desenvolvimento turístico da região respeite os limites da natureza, preservando a biodiversidade única dos manguezais e recifes de coral.
                </p>
              </div>

              {/* Leia Mais Button */}
              <button 
                onClick={() => setShowMoreAbout(!showMoreAbout)}
                className="text-emerald-700 font-bold hover:text-emerald-500 mb-8 flex items-center gap-2 transition-colors cursor-pointer group"
              >
                {showMoreAbout ? 'Ler Menos' : 'Leia Mais'}
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-5 w-5 transform transition-transform duration-300 ${showMoreAbout ? 'rotate-180' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <p className="text-lg text-zinc-600 leading-relaxed mb-8">
                Nosso trabalho é pautado na ciência, na educação e no engajamento comunitário, garantindo que as belezas naturais permaneçam intocadas para as próximas gerações.
              </p>
              <div className="flex flex-col sm:flex-row gap-8">
                <button 
                  onClick={() => onNavigate(Page.ABOUT)}
                  className={`${COLORS.primaryBg} text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-all shadow-md`}
                >
                  Saiba Mais Sobre Nós
                </button>
                <button 
                  onClick={() => onNavigate(Page.PROJECTS)}
                  className="text-emerald-800 font-bold hover:text-emerald-600 transition-all flex items-center gap-2"
                >
                  Ver Projetos <span className="text-xl">→</span>
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://evaristonatureza.com.br/assets/img/trabalho-voluntarioUPS.jpg" 
                alt="Preservação Ambiental em Ação" 
                className="rounded-[2.5rem] shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-700 w-full h-auto object-cover min-h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT SCROLLYTELLING SECTION */}
      <section 
        className="relative md:h-[400vh] h-auto bg-black py-20 md:py-0" 
        id="impact-scroll-section"
        ref={impactRef}
        data-header-style="transparent"
      >
        <div className="md:sticky md:top-0 md:h-screen w-full overflow-hidden flex flex-col items-center justify-center relative h-auto">
          
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
               src="https://evaristonatureza.com.br/assets/img/priaia%20(3).jpg" 
               alt="Impacto Background" 
               className="w-full h-full object-cover" 
             />
             <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 w-full flex flex-col items-center justify-center h-full py-10 md:py-0">
            
            {/* Title */}
            <div className="text-center mb-10 md:mb-12 md:mt-24 lg:mt-0 transform transition-all duration-700">
               <h2 className="text-4xl md:text-6xl font-black text-white font-montserrat mb-4 drop-shadow-lg leading-tight">
                  Onde existir vida, levaremos proteção
               </h2>
               <p className="text-lg md:text-xl text-gray-200 drop-shadow-md">
                  Resultados reais de quem luta pela natureza
               </p>
            </div>

            <div className="flex flex-wrap justify-center content-center gap-6 md:gap-6 w-full px-4 md:px-0">
               {impactCards.map((card) => {
                 const isVisible = visibleItems >= card.id;
                 return (
                   <div 
                      key={card.id}
                      data-id={card.id}
                      className={`
                        impact-card-mobile
                        ${card.color} text-white rounded-[2rem] p-8 md:p-6 lg:p-8 
                        w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] 
                        min-h-[200px] md:min-h-[180px] lg:min-h-[220px] flex flex-col justify-center items-center text-center
                        shadow-2xl transform transition-all duration-700 ease-out
                        ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-90'}
                      `}
                   >
                     <span className="block text-5xl md:text-6xl font-black font-montserrat mb-2">
                       <CountUp target={card.number} isVisible={isVisible} />
                     </span>
                     <span className="block text-lg md:text-lg font-bold uppercase tracking-wide mb-2">{card.label}</span>
                     <p className="text-sm md:text-sm font-medium opacity-90 leading-tight max-w-[80%]">{card.desc}</p>
                   </div>
                 );
               })}
            </div>
            
            <div className="mt-12 text-white/50 text-sm font-medium animate-bounce md:absolute md:bottom-8 hidden md:block">
              Role para ver mais ↓
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="py-16 bg-white border-t border-zinc-100 reveal overflow-hidden" data-header-style="white">
        <div className="max-w-7xl mx-auto px-4 text-center mb-10">
          <h3 className="text-2xl font-bold text-zinc-400 uppercase tracking-widest">Quem Apoia Nossa Causa</h3>
        </div>
        <div className="relative w-full">
          {/* Gradient masks */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div 
            className="flex items-center space-x-16 w-max animate-scroll"
            style={{ animation: 'scroll 30s linear infinite' }} // Inline style for standard css keyframe usage if global CSS is present or defined
          >
            {[...partners, ...partners].map((p, i) => (
              <img 
                key={i}
                src={p.logo} 
                alt={p.name} 
                className="h-16 md:h-20 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Donation Campaign Section (New based on image) */}
      <section className="py-20 md:py-24 bg-white reveal" data-header-style="white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-zinc-900 mb-4">Doe e ajude a proteger o paraíso</h2>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto font-medium">
              Cada contribuição fortalece a preservação da biodiversidade no litoral sul de Alagoas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {donationCards.map((card, idx) => (
              <div 
                key={idx} 
                id={`donation-card-${idx + 1}`} /* ID para customização individual no CSS */
                className={`relative rounded-[2.5rem] overflow-hidden aspect-[3/5] md:aspect-[3/4] group shadow-2xl ${
                  idx === 2 ? 'md:col-span-2 md:w-[calc(50%-1rem)] md:mx-auto lg:col-span-1 lg:w-auto lg:mx-0' : ''
                }`}
              >
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 donation-card-overlay p-8 flex flex-col justify-end text-white">
                  <h3 className="text-2xl font-black mb-1">{card.title}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 mb-3">CONTRIBUA COM MENOS DE</p>
                  
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-5xl font-black">R$ {card.price}</span>
                    <span className="text-xl font-bold opacity-80">/dia</span>
                  </div>

                  <p className="text-sm leading-snug mb-8 opacity-90 font-medium">
                    {card.description}
                  </p>

                  <button 
                    onClick={() => onNavigate(Page.HELP)}
                    className={`w-full py-4 rounded-xl font-black text-white ${card.buttonColor} hover:brightness-110 transition-all active:scale-95 shadow-lg tracking-widest text-sm`}
                  >
                    DOE AGORA
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: Horizontal Gallery Scroll (Right -> Left) */}
      {/* Mobile: Normal container with horizontal swipe. Desktop: Sticky 400vh container with scroll transform */}
      <section ref={gallerySectionRef} className="relative lg:h-[400vh] h-auto bg-zinc-950" data-header-style="transparent">
        <div className="lg:sticky lg:top-0 lg:h-screen relative h-auto py-20 lg:py-0 overflow-hidden flex flex-col justify-center">
          <div className="relative mb-8 lg:absolute lg:top-10 lg:mb-0 w-full text-center z-10 pointer-events-none">
            <h2 className="text-white/30 text-xl tracking-[0.2em] font-light">Sem ninguém, o meio ambiente sofre...</h2>
          </div>

          <div 
            ref={galleryTrackRef}
            className="flex items-center gap-4 lg:gap-8 px-4 lg:px-20 w-full lg:w-max overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none touch-pan-x no-scrollbar"
          >
            {galleryImages.map((img, idx) => (
              <div 
                key={idx} 
                className="relative overflow-hidden rounded-2xl shadow-2xl flex-shrink-0 group snap-center"
                // Responsivo: Altura fixa/vw no mobile, altura 50vh no desktop
                // Tailwind usado para largura para não bugar no mobile
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="h-[400px] w-[85vw] md:w-[60vw] lg:w-auto lg:h-[50vh] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-medium">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Mobile indicator */}
          <div className="lg:hidden text-center mt-4 text-white/30 text-xs animate-pulse">
            Deslize para o lado →
          </div>
        </div>
      </section>

      {/* SECTION 2: Horizontal Gallery Scroll (Left -> Right) */}
      <section ref={reverseGallerySectionRef} className="relative lg:h-[400vh] h-auto bg-zinc-950 border-t border-zinc-900" data-header-style="transparent">
        <div className="lg:sticky lg:top-0 lg:h-screen relative h-auto py-20 lg:py-0 overflow-hidden flex flex-col justify-center">
          <div className="relative mb-8 lg:absolute lg:top-10 lg:mb-0 w-full text-center z-10 pointer-events-none">
            <h2 className="text-emerald-500/50 text-xl tracking-[0.2em] font-light px-4">Mas eu e você somos a solução. Contribua e permita-nos continuar com esse trabalho!</h2>
          </div>

          <div 
            ref={reverseGalleryTrackRef}
            className="flex items-center gap-4 lg:gap-8 px-4 lg:px-20 w-full lg:w-max overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none touch-pan-x no-scrollbar"
          >
            {galleryImages2.map((img, idx) => (
              <div 
                key={idx} 
                className="relative overflow-hidden rounded-2xl shadow-2xl flex-shrink-0 group snap-center"
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="h-[400px] w-[85vw] md:w-[60vw] lg:w-auto lg:h-[50vh] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-medium">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>

           <div className="absolute bottom-10 w-full text-center z-10 pointer-events-none hidden lg:block">
             <span className="text-white/40 text-sm animate-pulse">Obrigado por sua visita</span>
           </div>
           
           {/* Mobile indicator */}
           <div className="lg:hidden text-center mt-4 text-white/30 text-xs animate-pulse">
            Deslize para o lado →
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className={`${COLORS.primaryBg} py-20 text-white reveal`} data-header-style="white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ajude-nos a manter este paraíso vivo.</h2>
          <p className="text-xl mb-10 opacity-90">Sua contribuição é fundamental para continuarmos nossos projetos de conservação.</p>
          <button 
            onClick={() => onNavigate(Page.HELP)}
            className="bg-white text-emerald-900 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all active:scale-95"
          >
            QUERO AJUDAR
          </button>
        </div>
      </section>

      <SectionLinks onNavigate={onNavigate} currentPage={Page.HOME} />
    </div>
  );
};

export default Home;
