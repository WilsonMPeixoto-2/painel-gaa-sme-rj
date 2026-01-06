/**
 * SME-RJ - Site Institucional Aprimorado
 * JavaScript Principal - Funcionalidades Interativas
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initThemeToggle();
    initBackToTop();
    initReadingProgress();
    initStickyHeader();
    initMobileMenu();
    initPrintButton();
    initSmoothScroll();
    initTOCHighlight();
});

/**
 * Alternância de Tema (Claro/Escuro)
 */
function initThemeToggle() {
    const toggleBtn = document.getElementById('toggleTheme');
    if (!toggleBtn) return;

    // Verificar preferência salva ou do sistema
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeButton(true);
    }

    toggleBtn.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            updateThemeButton(false);
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            updateThemeButton(true);
        }
    });

    function updateThemeButton(isDark) {
        toggleBtn.innerHTML = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    }
}

/**
 * Botão Voltar ao Topo
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    // Mostrar/ocultar botão baseado no scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Ação de clique
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Barra de Progresso de Leitura
 */
function initReadingProgress() {
    const progressBar = document.getElementById('readingProgress');
    if (!progressBar) return;

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = Math.min(progress, 100) + '%';
    });
}

/**
 * Header Sticky com Efeito de Scroll
 */
function initStickyHeader() {
    const header = document.getElementById('mainHeader');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Menu Mobile
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        
        // Atualizar texto do botão
        if (mainNav.classList.contains('active')) {
            menuToggle.innerHTML = '✕ Fechar';
        } else {
            menuToggle.innerHTML = '☰ Menu';
        }
    });

    // Fechar menu ao clicar em um link
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '☰ Menu';
        });
    });
}

/**
 * Botão de Impressão
 */
function initPrintButton() {
    const printBtn = document.getElementById('printPage');
    if (!printBtn) return;

    printBtn.addEventListener('click', function() {
        window.print();
    });
}

/**
 * Scroll Suave para Âncoras
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 120;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Destacar Item Ativo no Sumário (TOC)
 */
function initTOCHighlight() {
    const tocLinks = document.querySelectorAll('.sidebar-toc a');
    if (tocLinks.length === 0) return;

    const sections = [];
    
    tocLinks.forEach(function(link) {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const section = document.querySelector(href);
            if (section) {
                sections.push({
                    link: link,
                    section: section
                });
            }
        }
    });

    if (sections.length === 0) return;

    function highlightTOC() {
        const scrollPosition = window.scrollY + 150;

        let currentSection = sections[0];

        sections.forEach(function(item) {
            if (item.section.offsetTop <= scrollPosition) {
                currentSection = item;
            }
        });

        tocLinks.forEach(function(link) {
            link.classList.remove('active');
        });

        if (currentSection) {
            currentSection.link.classList.add('active');
        }
    }

    window.addEventListener('scroll', highlightTOC);
    highlightTOC(); // Executar na carga inicial
}

/**
 * Animação de Entrada dos Elementos
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.material-card, .element-card, .highlight-box');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeInUp');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    }
}

/**
 * Busca Interna (para implementação futura)
 */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
            return;
        }

        // Implementar lógica de busca aqui
        // Por enquanto, apenas um placeholder
        searchResults.innerHTML = '<p>Funcionalidade de busca em desenvolvimento.</p>';
        searchResults.style.display = 'block';
    });
}

/**
 * Utilitário: Debounce
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utilitário: Throttle
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}
