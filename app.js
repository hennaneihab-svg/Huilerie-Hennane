/* ==========================================================================
   Huilerie Hennane - Comportements Interactifs & Traduction (app.js)
   Gère le préchargeur, le menu mobile, le header collant,
   les animations au défilement, le suivi de navigation actif
   et le module de traduction dynamique Français/Arabe.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Gestion du Préchargeur (Preloader) ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            // Un petit délai pour s'assurer que l'animation du cercle est fluide
            setTimeout(() => {
                preloader.classList.add('fade-out');
                
                // Activer immédiatement les premiers éléments du Hero
                revealFirstItems();
            }, 800);
        });
        
        // Sécurité au cas où le "load" met trop de temps (ex: ressource bloquée)
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
                revealFirstItems();
            }
        }, 3000);
    }

    // --- 2. Menu Mobile hamburger ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.contains('open');
            
            navToggle.classList.toggle('active', !isOpen);
            navMenu.classList.toggle('open', !isOpen);
            navToggle.setAttribute('aria-expanded', !isOpen);
        });

        // Fermer le menu lors du clic sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Fermer le menu si on clique en dehors
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // --- 3. Sticky Navbar au Défilement ---
    const header = document.getElementById('main-header');
    
    const handleScrollHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Appel initial au cas où la page est rechargée déjà défilée

    // --- 4. Effet Parallaxe subtil sur le Hero Background ---
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            if (scrollPos < window.innerHeight) {
                // Déplacer doucement l'arrière-plan vers le bas et l'agrandir un peu
                heroBg.style.transform = `scale(${1.05 + scrollPos * 0.0001}) translateY(${scrollPos * 0.15}px)`;
            }
        });
    }

    // --- 5. Animations d'Apparition au Défilement (Scroll Reveal) ---
    const revealItems = document.querySelectorAll('.reveal-item');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.88; // Se déclenche quand l'élément est à 88% de la hauteur de l'écran
        
        revealItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            
            if (itemTop < triggerBottom) {
                item.classList.add('active');
            }
        });
    };

    // Fonction pour forcer l'affichage immédiat des éléments du Hero au chargement
    function revealFirstItems() {
        const heroItems = document.querySelectorAll('#accueil .reveal-item');
        heroItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('active');
            }, index * 100);
        });
        
        // Lancer également un premier scan pour les éléments visibles directement à l'écran
        revealOnScroll();
    }

    window.addEventListener('scroll', revealOnScroll);

    // --- 6. Suivi Actif des Liens de Navigation au Défilement ---
    const sections = document.querySelectorAll('section');
    
    const highlightNavLink = () => {
        let scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150; // offset pour l'en-tête collant
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavLink);
    
    // --- 7. Défilement fluide amélioré pour les ancres ---
    const smoothScroll = (e) => {
        const targetId = e.currentTarget.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };
    
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });

    // --- 8. Validation Visuelle du Formulaire ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            // Ajouter des classes de focus visuel personnalisé si nécessaire
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                if (input.value === '') {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    }

    // --- 9. Module de Traduction Dynamique (Français / Arabe) ---
function applyLanguage(lang) {
  const html = document.documentElement;
  const allTranslatable = document.querySelectorAll('[data-ar]');
  const langBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  if (lang === 'ar') {
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    allTranslatable.forEach(el => {
      if (!el.dataset.originalText) {
        el.dataset.originalText = el.textContent.trim();
      }
      el.textContent = el.dataset.ar;
    });
    if (langLabel) langLabel.textContent = 'Français';
  } else {
    html.setAttribute('lang', 'fr');
    html.setAttribute('dir', 'ltr');
    allTranslatable.forEach(el => {
      if (el.dataset.originalText) {
        el.textContent = el.dataset.originalText;
      }
    });
    if (langLabel) langLabel.textContent = 'عربي';
  }
}

const langToggleBtn = document.getElementById('lang-toggle');
let currentLang = 'fr';
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'ar' : 'fr';
    applyLanguage(currentLang);
  });
  applyLanguage(currentLang);
}
});
