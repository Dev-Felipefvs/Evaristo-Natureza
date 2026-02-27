
import React, { useEffect, useState } from 'react';
import { Page } from '../types';
import { NAV_ITEMS, COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isHeaderTransparent?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage, isHeaderTransparent = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const footerRef = React.useRef<HTMLElement>(null);
  
  // Use the prop if provided, otherwise default to "scrolled" logic (white background)
  // Actually, the user wants:
  // White background (normal) when "white" (isHeaderTransparent=false)
  // Transparent background (glass) when "not white" (isHeaderTransparent=true)
  // So we use isHeaderTransparent directly.
  
  // Efeito para observar elementos com a classe 'reveal' e verificar cookies
  useEffect(() => {
    // Scroll to top on page change
    window.scrollTo(0, 0);

    // Observer para animações de scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    // Observer para o footer
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setIsFooterVisible(entry.isIntersecting);
      });
    }, { threshold: 0.1 });

    if (footerRef.current) {
      footerObserver.observe(footerRef.current);
    }

    // Pequeno delay para garantir que o DOM foi renderizado e iniciar observer
    setTimeout(() => {
      const elements = document.querySelectorAll('.reveal');
      elements.forEach(el => observer.observe(el));
    }, 100);

    // Lógica do Cookie Consent
    const cookieConsent = localStorage.getItem('evaristo_cookie_consent');
    if (!cookieConsent) {
      // Delay para a animação de entrada ficar suave
      setTimeout(() => setShowCookieConsent(true), 1500);
    }

    return () => {
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, [currentPage]);

  // Efeito para monitorar o scroll e mostrar o botão de voltar ao topo
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('evaristo_cookie_consent', 'true');
    setShowCookieConsent(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine styles based on isHeaderTransparent prop
  // If transparent: bg-black/30 backdrop-blur-md border-white/10 text-white/zinc-300
  // If not transparent (white): bg-white/90 backdrop-blur-md shadow-md border-zinc-100 text-zinc-600
  
  const headerClasses = isHeaderTransparent 
    ? 'bg-black/30 backdrop-blur-md border-b border-white/10' 
    : 'bg-white/90 backdrop-blur-md shadow-md border-b border-zinc-100';
    
  const logoTextClass = isHeaderTransparent ? 'text-zinc-300' : 'text-zinc-500';
  const navTextClass = (isActive: boolean) => {
    if (isActive) return isHeaderTransparent ? 'text-emerald-400' : 'text-emerald-600';
    return isHeaderTransparent ? 'text-zinc-200 hover:text-emerald-400' : 'text-zinc-600 hover:text-emerald-600';
  };
  const mobileMenuButtonClass = isHeaderTransparent ? 'text-white hover:text-emerald-400' : 'text-zinc-600 hover:text-emerald-800';
  const mobileMenuBgClass = isHeaderTransparent ? 'bg-zinc-900/95 backdrop-blur-xl border-zinc-800' : 'bg-white border-zinc-100';
  const mobileMenuItemClass = (isActive: boolean) => {
    if (isActive) return isHeaderTransparent ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-50 text-emerald-800';
    return isHeaderTransparent ? 'text-zinc-300 hover:bg-white/5 hover:text-emerald-400' : 'text-zinc-600 hover:bg-zinc-50 hover:text-emerald-800';
  };
  const mobileMenuBorderClass = isHeaderTransparent ? 'border-zinc-800' : 'border-zinc-100';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header / Nav */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${headerClasses}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => { setCurrentPage(Page.HOME); setIsMobileMenuOpen(false); }}
              style={{ opacity: 0, animation: 'fadeIn 0.5s ease-in-out 0.2s forwards' }}
            >
              <span className={`text-2xl font-bold ${COLORS.primary}`}>EVARISTO</span>
              <span className={`hidden sm:block md:hidden lg:block ml-2 font-light text-sm tracking-widest uppercase ${logoTextClass}`}>Em Defesa da Natureza</span>
            </div>
            
            {/* Desktop Nav (Visível apenas em Desktop Large - lg) */}
            <div className="hidden lg:flex lg:space-x-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-sm font-semibold transition-colors ${navTextClass(currentPage === item.id)}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA (Visível apenas em Desktop Large - lg) */}
            <button 
              onClick={() => setCurrentPage(Page.HELP)}
              className={`hidden lg:block ${COLORS.primaryBg} text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-900 transition-all shadow-lg hover:shadow-xl active:scale-95 whitespace-nowrap`}
            >
              DOAR AGORA
            </button>

            {/* Mobile/Tablet Menu Button (Visível em Mobile e Tablet) */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`${mobileMenuButtonClass} focus:outline-none p-2 transition-colors`}
                aria-label="Abrir menu"
              >
                {isMobileMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden border-t shadow-lg absolute w-full left-0 z-40 animate-fadeIn ${mobileMenuBgClass} ${mobileMenuBorderClass}`}>
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-4 rounded-xl text-base font-bold ${mobileMenuItemClass(currentPage === item.id)}`}
                >
                  {item.label}
                </button>
              ))}
              <div className={`pt-4 mt-2 border-t ${mobileMenuBorderClass}`}>
                <button 
                  onClick={() => {
                    setCurrentPage(Page.HELP);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full ${COLORS.primaryBg} text-white px-5 py-4 rounded-xl text-base font-bold hover:bg-emerald-900 transition-all shadow-lg active:scale-95`}
                >
                  DOAR AGORA
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer ref={footerRef} className="bg-zinc-900 text-zinc-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-white text-xl font-bold mb-4">Evaristo em Defesa da Natureza</h3>
              <p className="text-sm leading-relaxed mb-6">
                Dedicados à proteção integral do ecossistema da Praia do Gunga, Lagoa do Roteiro e Barra de São Miguel.
              </p>
              
              {/* Redes Sociais */}
              <div className="flex space-x-5">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#E1306C] transition-colors" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#1877F2] transition-colors" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#25D366] transition-colors" aria-label="WhatsApp">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map(item => (
                  <li key={item.id}>
                    <button onClick={() => setCurrentPage(item.id)} className="hover:text-emerald-400 transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Região de Atuação</h4>
              <ul className="space-y-2 text-sm">
                <li>Praia do Gunga, Alagoas</li>
                <li>Lagoa do Roteiro, Alagoas</li>
                <li>Barra de São Miguel, Alagoas</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-zinc-800 text-center text-xs text-zinc-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Evaristo em Defesa da Natureza. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setCurrentPage(Page.PRIVACY)} 
                className="hover:text-emerald-400 transition-colors"
              >
                Política de Privacidade
              </button>
              <button 
                onClick={() => setCurrentPage(Page.DONATION_POLICY)} 
                className="hover:text-emerald-400 transition-colors"
              >
                Política de Doação
              </button>
              <button 
                onClick={() => setCurrentPage(Page.TERMS)} 
                className="hover:text-emerald-400 transition-colors"
              >
                Termos de Uso
              </button>
              <button 
                onClick={() => setCurrentPage(Page.COOKIE_POLICY)} 
                className="hover:text-emerald-400 transition-colors"
              >
                Política de Cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 transition-opacity duration-300 ${isFooterVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        
        {/* Scroll to Top */}
        <button
          onClick={scrollToTop}
          className={`bg-zinc-900 text-white p-3 rounded-full shadow-lg hover:bg-black transition-all duration-300 transform ${
            showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
          }`}
          aria-label="Voltar ao topo"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/5582999999999" // Replace with actual number if known, or generic
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex items-center justify-end transition-all duration-300 transform ${
            showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
          }`}
        >
          <span className="mr-3 bg-white text-zinc-800 px-3 py-1 rounded-lg shadow-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Fale Conosco
          </span>
          <div className="bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:bg-[#20bd5a] transition-colors duration-300 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-8.683-2.031-.967-.272-.297-.471-.446-.646-.446-.175 0-.372.003-.568.003-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
            </svg>
          </div>
        </a>
      </div>

      {/* Cookie Consent Banner */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-[60] p-4 animate-fadeIn">
          <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur shadow-2xl border border-zinc-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 ring-1 ring-black/5">
            <div className="text-sm text-zinc-600 leading-relaxed">
              <span className="text-xl mr-2 align-middle">🍪</span>
              Utilizamos cookies para personalizar sua experiência e analisar nosso tráfego. Ao continuar navegando, você concorda com nossa
              <button onClick={() => setCurrentPage(Page.PRIVACY)} className="text-emerald-700 font-bold hover:underline ml-1">
                Política de Privacidade
              </button>.
            </div>
            <button
              onClick={handleAcceptCookies}
              className={`${COLORS.primaryBg} text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all active:scale-95 whitespace-nowrap w-full md:w-auto`}
            >
              Aceitar e Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
