// ===================================
// Menu Mobile Toggle
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Fermer le menu lors du clic sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ===================================
// Smooth Scroll pour les boutons héros
// ===================================
const btnPrimary = document.querySelector('.btn-primary');
const btnSecondary = document.querySelector('.btn-secondary');

if (btnPrimary) {
    btnPrimary.addEventListener('click', () => {
        document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    });
}

if (btnSecondary) {
    btnSecondary.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
}

// ===================================
// Animation des chiffres du Dashboard
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observer pour déclencher l'animation au scroll
const dashboardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.dashboard-number');
            numbers.forEach(number => {
                const target = parseInt(number.getAttribute('data-target'));
                animateCounter(number, target);
            });
            dashboardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const dashboardSection = document.querySelector('.dashboard-section');
if (dashboardSection) {
    dashboardObserver.observe(dashboardSection);
}

// ===================================
// Animations au scroll pour les sections
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('slide-up');
            sectionObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer les cartes de services
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    sectionObserver.observe(card);
});

// Observer les cartes du dashboard
const dashboardCards = document.querySelectorAll('.dashboard-card');
dashboardCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    sectionObserver.observe(card);
});

// Observer la section à propos
const aboutContent = document.querySelector('.about-content');
const valuesContainer = document.querySelector('.values-container');
if (aboutContent) sectionObserver.observe(aboutContent);
if (valuesContainer) sectionObserver.observe(valuesContainer);

// ===================================
// Header avec effet de scroll
// ===================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.padding = '0.8rem 0';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.padding = '1.2rem 0';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Gestion du formulaire de contact
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            nom: formData.get('nom'),
            email: formData.get('email'),
            societe: formData.get('societe'),
            message: formData.get('message')
        };
        
        console.log('Données du formulaire:', data);
        
        // Simulation d'envoi réussi
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message envoyé !';
        submitBtn.style.backgroundColor = '#4CAF50';
        submitBtn.style.borderColor = '#4CAF50';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.borderColor = '';
            contactForm.reset();
        }, 3000);
        
        // Afficher une notification
        showNotification('Votre message a été envoyé avec succès !');
    });
}

// ===================================
// Système de notification
// ===================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #FFD700;
        color: #1E1E2F;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Ajouter les animations de notification au CSS dynamiquement
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Effet parallaxe sur la section héros
// ===================================
const heroSection = document.querySelector('.hero-section');
const waveBackground = document.querySelector('.wave-background');

if (heroSection && waveBackground) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        
        if (scrolled < heroHeight) {
            waveBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ===================================
// Animation des valeurs au survol
// ===================================
const valueItems = document.querySelectorAll('.value-item');

valueItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const bullet = item.querySelector('.value-bullet');
        const text = item.querySelector('.value-text');
        
        bullet.style.transform = 'scale(1.5)';
        bullet.style.boxShadow = '0 0 15px rgba(255, 215, 0, 0.6)';
        text.style.color = '#FFD700';
        text.style.transform = 'translateX(5px)';
    });
    
    item.addEventListener('mouseleave', () => {
        const bullet = item.querySelector('.value-bullet');
        const text = item.querySelector('.value-text');
        
        bullet.style.transform = 'scale(1)';
        bullet.style.boxShadow = 'none';
        text.style.color = '';
        text.style.transform = 'translateX(0)';
    });
});

// Ajouter les transitions aux éléments
valueItems.forEach(item => {
    const bullet = item.querySelector('.value-bullet');
    const text = item.querySelector('.value-text');
    
    if (bullet) {
        bullet.style.transition = 'all 0.3s ease';
    }
    if (text) {
        text.style.transition = 'all 0.3s ease';
    }
});

// ===================================
// Effet de particules au survol du logo
// ===================================
const logo = document.querySelector('.logo');

if (logo) {
    logo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const footerLogo = document.querySelector('.footer-logo');

if (footerLogo) {
    footerLogo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===================================
// Amélioration du CTA Button avec effet ripple
// ===================================
const allButtons = document.querySelectorAll('.cta-button, .btn-primary, .btn-secondary, .btn-submit');

allButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
            animation: rippleEffect 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Animation ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===================================
// Initialisation
// ===================================
console.log('%cTransLogix Website Loaded Successfully! 🚚', 'color: #FFD700; font-size: 16px; font-weight: bold;');
console.log('%cVersion 1.0 - © 2025 TransLogix', 'color: #DADADA; font-size: 12px;');
