/**
 * MEIJIN ENERGY - Corporate Website Scripts
 * Features: Language Switch, Navigation, Hero Slider, Form Handling
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initLanguageSwitch();
    initNavigation();
    initHeroSlider();
    initScrollEffects();
    initContactForm();
});

/**
 * Language Switch Module
 * Supports: Japanese (ja), English (en), Chinese (zh)
 */
function initLanguageSwitch() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const defaultLang = localStorage.getItem('meijin-lang') || 'ja';
    
    // Set initial language
    setLanguage(defaultLang);
    
    // Language button click handlers
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            setLanguage(lang);
            localStorage.setItem('meijin-lang', lang);
        });
    });
    
    function setLanguage(lang) {
        // Update button states
        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        // Update all translatable elements
        const translatableElements = document.querySelectorAll('[data-lang-' + lang + ']');
        translatableElements.forEach(el => {
            const text = el.getAttribute('data-lang-' + lang);
            if (text) {
                el.textContent = text;
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update select options
        updateSelectOptions(lang);
    }
    
    function updateSelectOptions(lang) {
        const selects = document.querySelectorAll('select');
        selects.forEach(select => {
            const options = select.querySelectorAll('option');
            options.forEach(option => {
                const text = option.getAttribute('data-lang-' + lang);
                if (text) {
                    option.textContent = text;
                }
            });
        });
    }
}

/**
 * Navigation Module
 * Handles: Mobile menu, scroll effects, active states
 */
function initNavigation() {
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('mobile-open');
            document.body.style.overflow = nav.classList.contains('mobile-open') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (nav.classList.contains('mobile-open')) {
                menuToggle.classList.remove('active');
                nav.classList.remove('mobile-open');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Header scroll effect
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Active navigation state based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollY = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Hero Slider Module
 * Auto-rotate between Energy and Real Estate slides
 */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const navButtons = document.querySelectorAll('.hero-nav-btn');
    let currentSlide = 0;
    let autoSlideInterval;
    
    if (slides.length === 0) return;
    
    // Navigation button click handlers
    navButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            goToSlide(index);
            resetAutoSlide();
        });
    });
    
    // Auto slide every 6 seconds
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            goToSlide(currentSlide);
        }, 6000);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    function goToSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        navButtons.forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }
    
    // Initialize auto slide
    startAutoSlide();
    
    // Pause on hover
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });
        heroSection.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }
}

/**
 * Scroll Effects Module
 * Handles: Fade-in animations, parallax effects
 */
function initScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add fade-in class and observe elements
    const animatedElements = document.querySelectorAll(
        '.business-card, .ceo-message, .company-info, .philosophy, .sdg-card, .news-item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Particles effect for hero section
    createParticles();
}

/**
 * Create particle effect for energy hero slide
 */
function createParticles() {
    const particlesContainer = document.getElementById('particles1');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(34, 211, 238, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: -${Math.random() * 10}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // Add keyframes for particle animation
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleSheet);
}

/**
 * Contact Form Module
 * Handles: Validation, submission
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!validateForm(data)) {
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '送信中...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual endpoint)
        setTimeout(() => {
            // Success message based on current language
            const lang = document.documentElement.lang || 'ja';
            const messages = {
                ja: 'お問い合わせありがとうございます。担当者より折り返しご連絡いたします。',
                en: 'Thank you for your inquiry. We will contact you shortly.',
                zh: '感谢您的咨询。我们会尽快与您联系。'
            };
            
            alert(messages[lang] || messages.ja);
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    function validateForm(data) {
        const lang = document.documentElement.lang || 'ja';
        
        const errorMessages = {
            ja: {
                name: 'お名前を入力してください',
                email: '正しいメールアドレスを入力してください',
                message: 'お問い合わせ内容を入力してください'
            },
            en: {
                name: 'Please enter your name',
                email: 'Please enter a valid email address',
                message: 'Please enter your message'
            },
            zh: {
                name: '请输入您的姓名',
                email: '请输入有效的邮箱地址',
                message: '请输入咨询内容'
            }
        };
        
        const errors = errorMessages[lang] || errorMessages.ja;
        
        if (!data.name || data.name.trim() === '') {
            alert(errors.name);
            return false;
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            alert(errors.email);
            return false;
        }
        
        if (!data.message || data.message.trim() === '') {
            alert(errors.message);
            return false;
        }
        
        return true;
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
