// Evaristo Project - Static Site Logic

// --- Data ---

const NAV_ITEMS = [
    { id: 'home', label: 'Início' },
    { id: 'about', label: 'Sobre' },
    { id: 'projects', label: 'Projetos' },
    { id: 'shop', label: 'Loja' },
    { id: 'contact', label: 'Contato' }
];

const SLIDES = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920",
        title: "Natureza",
        subtitle: "Mutirões de limpeza que devolvem a pureza às nossas praias.",
        cta: "Ser Voluntário",
        target: "contact"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1920",
        title: "Comunidade",
        subtitle: "Educação ambiental transformando o futuro das novas gerações.",
        cta: "Nossos Projetos",
        target: "projects"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920",
        title: "Futuro",
        subtitle: "Tecnologia e ciência unidas para monitorar e proteger nossos ecossistemas.",
        cta: "Saiba Mais",
        target: "about"
    }
];

const IMPACT_CARDS = [
    { id: 1, title: "+5 Toneladas", subtitle: "de resíduos retirados", color: "bg-emerald-600" },
    { id: 2, title: "12 km", subtitle: "de praias monitoradas", color: "bg-sky-600" },
    { id: 3, title: "+5.000", subtitle: "alunos impactados", color: "bg-amber-500" },
    { id: 4, title: "300+", subtitle: "famílias beneficiadas", color: "bg-rose-500" },
    { id: 5, title: "50 anos", subtitle: "de legado preservado", color: "bg-indigo-600" },
    { id: 6, title: "100%", subtitle: "compromisso ambiental", color: "bg-teal-600" }
];

const AI_TIPS = [
    "Proteja os manguezais: eles são o berçário da vida marinha.",
    "Evite plásticos descartáveis: eles levam 400 anos para se decompor.",
    "O turismo sustentável respeita a cultura e a natureza local.",
    "Plante árvores nativas para proteger o solo e a água.",
    "Apoie o comércio local e a pesca artesanal sustentável."
];

const SHOP_MARQUEE_ROWS = [
    [
        'Mareme apoia quem vive do mar.',
        'Ao comprar na Mareme, você contribui diretamente para ações de limpeza.',
        'Parte do lucro é destinada a projetos ambientais.',
        'Transparência nas iniciativas realizadas'
    ],
    [
        'Você impulsiona impacto real.',
        'Parte das vendas é revertida para ações ambientais',
        'Impacto local e direto',
        'Sua compra ajuda a manter ativa a ONG.'
    ],
    [
        'O mar inspira nossa marca.',
        'Luxo com responsabilidade.',
        'Embalagens zero plástico.',
        'Moda que preserva a natureza.'
    ],
    [
        'Apoio à comunidade local.',
        'Produtos feitos com amor.',
        'Sustentabilidade em cada detalhe.',
        'Juntos somos mais fortes.'
    ]
];

const SHOP_PRODUCTS = [
    {
      id: 1,
      name: "Camiseta Sustentável 'Salve o Gunga'",
      price: "R$ 89,90",
      description: "Feita com 100% algodão orgânico e tintas naturais.",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "Garrafa Térmica Eco-Amiga",
      price: "R$ 65,00",
      description: "Reduza o plástico com estilo e durabilidade.",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Kit Canudos de Bambu",
      price: "R$ 25,00",
      description: "Conjunto com 4 canudos e escovinha de limpeza.",
      image: "https://images.unsplash.com/photo-1611270418597-a6c77f4b7271?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      name: "Sacola de Pano 'Sentinelas'",
      price: "R$ 45,00",
      description: "Perfeita para feiras e passeios, substituindo sacolas plásticas.",
      image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&q=80&w=800"
    }
];

// --- State ---
let currentSlide = 0;
let isPaused = false;
let slideInterval;
let currentTipIndex = 0;
let tipInterval;
let currentPage = 'home';

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroCarousel();
    initAITips();
    initImpactCards();
    initPartners();
    initShop();
    initScrollLogic();
    initMobileMenu();
    initReadMore();
    checkCookieConsent();
    
    // Start on Home
    navigateTo('home');
});

// --- Navigation ---
function initNavigation() {
    const desktopNav = document.getElementById('desktop-nav');
    const mobileNav = document.getElementById('mobile-nav-items');
    const footerLinks = document.getElementById('footer-links');

    NAV_ITEMS.forEach(item => {
        // Desktop
        const btn = document.createElement('button');
        btn.innerText = item.label;
        btn.className = `text-sm font-semibold transition-colors text-zinc-200 hover:text-emerald-400 nav-link`;
        btn.onclick = () => navigateTo(item.id);
        btn.dataset.page = item.id;
        desktopNav.appendChild(btn);

        // Mobile
        const mobBtn = document.createElement('button');
        mobBtn.innerText = item.label;
        mobBtn.className = `block w-full text-left px-4 py-4 rounded-xl text-base font-bold text-zinc-300 hover:bg-white/5 hover:text-emerald-400 mobile-nav-link`;
        mobBtn.onclick = () => {
            navigateTo(item.id);
            toggleMobileMenu(false);
        };
        mobBtn.dataset.page = item.id;
        mobileNav.appendChild(mobBtn);

        // Footer
        const footLi = document.createElement('li');
        const footBtn = document.createElement('button');
        footBtn.innerText = item.label;
        footBtn.className = "hover:text-emerald-400 transition-colors";
        footBtn.onclick = () => navigateTo(item.id);
        footLi.appendChild(footBtn);
        footerLinks.appendChild(footLi);
    });
}

function navigateTo(pageId) {
    currentPage = pageId;
    
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(el => el.classList.add('hidden'));
    
    // Show target page
    const target = document.getElementById(`page-${pageId}`);
    if (target) {
        target.classList.remove('hidden');
    } else {
        // Fallback to home if page doesn't exist
        document.getElementById('page-home').classList.remove('hidden');
    }

    // Update Header Style immediately
    updateHeaderStyle();

    // Scroll to top
    window.scrollTo(0, 0);

    // Update Active States in Nav
    document.querySelectorAll('.nav-link').forEach(el => {
        if (el.dataset.page === pageId) el.classList.add('text-emerald-400');
        else el.classList.remove('text-emerald-400');
    });
}

// --- Header Logic ---
function updateHeaderStyle() {
    const header = document.getElementById('main-header');
    
    // Logic: If on Home page, check scroll position relative to sections.
    // If NOT on Home page, always white background.
    
    let isTransparent = false;

    if (currentPage === 'home') {
        // Check sections under header
        const sections = document.querySelectorAll('[data-header-style]');
        const headerHeight = 100;
        let activeStyle = null;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= headerHeight && rect.bottom > headerHeight) {
                activeStyle = section.getAttribute('data-header-style');
            }
        });

        if (activeStyle === 'transparent') {
            isTransparent = true;
        } else if (activeStyle === 'white') {
            isTransparent = false;
        } else {
            // Default to transparent at very top of home (Hero)
            if (window.scrollY < 100) isTransparent = true;
        }
    } else {
        isTransparent = false;
    }

    if (isTransparent) {
        header.className = 'fixed top-0 w-full z-50 transition-all duration-300 bg-black/30 backdrop-blur-md border-b border-white/10';
        // Update nav text colors for transparent bg
        document.querySelectorAll('.nav-link').forEach(el => {
            el.classList.remove('text-zinc-600');
            el.classList.add('text-zinc-200');
        });
        document.getElementById('mobile-menu-btn').classList.remove('text-zinc-600');
        document.getElementById('mobile-menu-btn').classList.add('text-white');
    } else {
        header.className = 'fixed top-0 w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md shadow-md border-b border-zinc-100';
        // Update nav text colors for white bg
        document.querySelectorAll('.nav-link').forEach(el => {
            el.classList.remove('text-zinc-200');
            el.classList.add('text-zinc-600');
        });
        document.getElementById('mobile-menu-btn').classList.remove('text-white');
        document.getElementById('mobile-menu-btn').classList.add('text-zinc-600');
    }
}

function initScrollLogic() {
    const handleScroll = () => {
        updateHeaderStyle();
        
        // Scroll to Top Button
        const btn = document.getElementById('scroll-top-btn');
        if (window.scrollY > 300) {
            btn.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
        } else {
            btn.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
        }

        // Reveal Animation
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
}

// --- Hero Carousel ---
function initHeroCarousel() {
    const container = document.getElementById('hero-slides');
    const dotsContainer = document.getElementById('hero-dots');

    // Render Slides
    SLIDES.forEach((slide, index) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = `absolute inset-0 transition-opacity duration-1000 ease-in-out z-0 opacity-0 pointer-events-none slide-item`;
        slideDiv.id = `slide-${index}`;
        slideDiv.innerHTML = `
            <div class="absolute inset-0 bg-black/40 z-10"></div>
            <img src="${slide.image}" alt="${slide.title}" class="w-full h-full object-cover animate-ken-burns" />
            <div class="absolute inset-0 z-20 flex items-center justify-center">
                <div class="max-w-7xl mx-auto px-4 w-full">
                    <div class="max-w-3xl">
                        <h1 class="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-2xl font-montserrat transform translate-y-10 opacity-0 transition-all duration-700 delay-300 slide-content-title">
                            ${slide.title}
                        </h1>
                        <p class="text-xl md:text-2xl text-gray-100 mb-8 font-medium max-w-2xl drop-shadow-lg transform translate-y-10 opacity-0 transition-all duration-700 delay-500 slide-content-subtitle">
                            ${slide.subtitle}
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4 transform translate-y-10 opacity-0 transition-all duration-700 delay-700 slide-content-cta">
                            <button onclick="navigateTo('${slide.target}')" class="bg-emerald-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:scale-105 transition-all shadow-xl relative z-10 cursor-pointer">
                                ${slide.cta}
                            </button>
                            <button onclick="navigateTo('contact')" class="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-white/30 transition-all relative z-10 cursor-pointer text-white">
                                Fale Conosco
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(slideDiv);

        // Render Dots
        const dot = document.createElement('button');
        dot.className = `h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer w-3 md:w-4 bg-white/40 hover:bg-white/60 dot-item`;
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });

    // Controls
    document.getElementById('hero-prev-btn').onclick = prevSlide;
    document.getElementById('hero-next-btn').onclick = nextSlide;
    document.getElementById('hero-pause-btn').onclick = togglePause;

    // Start
    goToSlide(0);
    startSlideInterval();
}

function goToSlide(index) {
    // Update State
    currentSlide = index;

    // Update Slides
    const slides = document.querySelectorAll('.slide-item');
    slides.forEach((slide, idx) => {
        if (idx === index) {
            slide.classList.remove('opacity-0', 'pointer-events-none');
            slide.classList.add('opacity-100', 'pointer-events-auto');
            // Trigger content animations
            const title = slide.querySelector('.slide-content-title');
            const subtitle = slide.querySelector('.slide-content-subtitle');
            const cta = slide.querySelector('.slide-content-cta');
            
            setTimeout(() => {
                title.classList.remove('translate-y-10', 'opacity-0');
                subtitle.classList.remove('translate-y-10', 'opacity-0');
                cta.classList.remove('translate-y-10', 'opacity-0');
            }, 100);
        } else {
            slide.classList.add('opacity-0', 'pointer-events-none');
            slide.classList.remove('opacity-100', 'pointer-events-auto');
             // Reset content animations
             const title = slide.querySelector('.slide-content-title');
             const subtitle = slide.querySelector('.slide-content-subtitle');
             const cta = slide.querySelector('.slide-content-cta');
             title.classList.add('translate-y-10', 'opacity-0');
             subtitle.classList.add('translate-y-10', 'opacity-0');
             cta.classList.add('translate-y-10', 'opacity-0');
        }
    });

    // Update Dots
    const dots = document.querySelectorAll('.dot-item');
    dots.forEach((dot, idx) => {
        if (idx === index) {
            dot.className = 'h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer w-8 md:w-12 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]';
        } else {
            dot.className = 'h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer w-3 md:w-4 bg-white/40 hover:bg-white/60';
        }
    });
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= SLIDES.length) next = 0;
    goToSlide(next);
}

function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = SLIDES.length - 1;
    goToSlide(prev);
}

function startSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        if (!isPaused) nextSlide();
    }, 5000);
}

function togglePause() {
    isPaused = !isPaused;
    const icon = document.getElementById('hero-pause-btn').querySelector('svg');
    if (isPaused) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />';
    } else {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />';
    }
}

// --- AI Tips ---
function initAITips() {
    const textEl = document.getElementById('ai-tip-text');
    
    const updateTip = () => {
        textEl.style.opacity = '0';
        setTimeout(() => {
            textEl.innerText = `"${AI_TIPS[currentTipIndex]}"`;
            textEl.style.opacity = '1';
            currentTipIndex = (currentTipIndex + 1) % AI_TIPS.length;
        }, 500);
    };

    updateTip();
    setInterval(updateTip, 5000);
}

// --- Impact Cards ---
function initImpactCards() {
    const container = document.getElementById('impact-cards-container');
    IMPACT_CARDS.forEach(card => {
        const div = document.createElement('div');
        div.className = `impact-card-mobile ${card.color} text-white rounded-[2rem] p-8 md:p-6 lg:p-8 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] min-h-[200px] md:min-h-[180px] lg:min-h-[220px] flex flex-col justify-center items-center text-center shadow-2xl transform transition-all duration-700 ease-out hover:scale-105`;
        div.innerHTML = `
            <h3 class="text-4xl md:text-5xl font-black mb-2 font-montserrat drop-shadow-md">${card.title}</h3>
            <p class="text-lg md:text-xl font-medium opacity-90">${card.subtitle}</p>
        `;
        container.appendChild(div);
    });
}

// --- Partners ---
function initPartners() {
    const track = document.getElementById('partners-track');
    const partners = [1, 2, 3, 4, 5, 6];
    
    // Create 4 sets for smooth infinite loop
    for (let i = 0; i < 4; i++) {
        partners.forEach(p => {
            const div = document.createElement('div');
            div.className = "flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 cursor-pointer";
            div.innerHTML = `<img src="https://placehold.co/200x80/e5e7eb/1f2937?text=Parceiro+${p}" alt="Parceiro ${p}" class="h-12 md:h-16 w-auto object-contain mix-blend-multiply" />`;
            track.appendChild(div);
        });
    }
}

// --- Shop ---
function initShop() {
    // Marquee
    SHOP_MARQUEE_ROWS.forEach((rowItems, index) => {
        const container = document.getElementById(`shop-marquee-row-${index + 1}`);
        if (!container) return;
        
        // Duplicate items for infinite scroll effect
        const itemsToRender = [...rowItems, ...rowItems];
        
        itemsToRender.forEach(item => {
            const div = document.createElement('div');
            // Updated classes for smaller mobile cards
            div.className = "bg-white border border-emerald-100 rounded-xl p-3 md:p-6 shadow-sm min-w-[200px] md:min-w-[320px] flex items-center gap-2 md:gap-4";
            div.innerHTML = `
                <div class="w-8 h-8 md:w-12 md:h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 md:w-6 md:h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <span class="text-zinc-700 font-medium text-xs md:text-lg">${item}</span>
            `;
            container.appendChild(div);
        });
    });

    // Products
    const productsGrid = document.getElementById('shop-products-grid');
    if (productsGrid) {
        SHOP_PRODUCTS.forEach(product => {
            const div = document.createElement('div');
            div.className = "bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-zinc-100";
            div.innerHTML = `
                <div class="relative h-64 overflow-hidden bg-zinc-100">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div class="absolute top-4 right-4">
                        <span class="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-zinc-900 shadow-sm">
                            ${product.price}
                        </span>
                    </div>
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="font-bold text-lg text-zinc-800 mb-2 leading-tight">${product.name}</h3>
                    <p class="text-sm text-zinc-500 mb-6 flex-grow leading-relaxed">${product.description}</p>
                    <button onclick="window.open('https://lojamareme.com.br', '_blank')" class="w-full bg-white border-2 border-emerald-800 text-emerald-800 font-bold py-3 rounded-xl hover:bg-emerald-800 hover:text-white transition-colors active:scale-95 cursor-pointer">
                        Conhecer a Mareme
                    </button>
                </div>
            `;
            productsGrid.appendChild(div);
        });
    }
}

// --- Mobile Menu ---
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    btn.onclick = () => toggleMobileMenu();
}

function toggleMobileMenu(forceState) {
    const menu = document.getElementById('mobile-menu');
    const isHidden = menu.classList.contains('hidden');
    const shouldShow = forceState !== undefined ? forceState : isHidden;

    if (shouldShow) {
        menu.classList.remove('hidden');
    } else {
        menu.classList.add('hidden');
    }
}

// --- Read More ---
function initReadMore() {
    const btn = document.getElementById('about-read-more-btn');
    const content = document.getElementById('about-expandable');
    const icon = btn.querySelector('svg');
    const text = btn.querySelector('span');
    let isExpanded = false;

    btn.onclick = () => {
        isExpanded = !isExpanded;
        if (isExpanded) {
            content.classList.remove('max-h-0', 'opacity-0');
            content.classList.add('max-h-[500px]', 'opacity-100', 'mb-6');
            text.innerText = 'Ler Menos';
            icon.classList.add('rotate-180');
        } else {
            content.classList.add('max-h-0', 'opacity-0');
            content.classList.remove('max-h-[500px]', 'opacity-100', 'mb-6');
            text.innerText = 'Leia Mais';
            icon.classList.remove('rotate-180');
        }
    };
}

// --- Cookie Consent ---
function checkCookieConsent() {
    if (!localStorage.getItem('evaristo_cookie_consent')) {
        setTimeout(() => {
            document.getElementById('cookie-consent').classList.remove('hidden');
        }, 1500);
    }
}

function acceptCookies() {
    localStorage.setItem('evaristo_cookie_consent', 'true');
    document.getElementById('cookie-consent').classList.add('hidden');
}
