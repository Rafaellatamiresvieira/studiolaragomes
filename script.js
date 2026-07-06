/**
 * Lara Gomes Studio - Landing Page Premium
 * JavaScript para interações e animações
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const backToTopBtn = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');

    // ============================================
    // Mobile Menu
    // ============================================

    /**
     * Toggle mobile menu state
     */
    function toggleMobileMenu() {
        const isActive = hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        hamburger.setAttribute('aria-expanded', isActive);
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    // Event listeners for mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ============================================
    // Header Scroll Effect
    // ============================================

    let lastScrollY = 0;
    let ticking = false;

    /**
     * Update header appearance based on scroll position
     */
    function updateHeaderOnScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollY = scrollY;
        ticking = false;
    }

    /**
     * Request animation frame for scroll handler
     */
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeaderOnScroll);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial check
    updateHeaderOnScroll();

    // ============================================
    // Smooth Scroll
    // ============================================

    /**
     * Handle smooth scroll to anchor
     * @param {Event} e - Click event
     */
    function handleSmoothScroll(e) {
        const href = this.getAttribute('href');

        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const headerHeight = header.classList.contains('scrolled')
                    ? header.offsetHeight
                    : 80;

                const targetPosition = targetElement.getBoundingClientRect().top
                    + window.scrollY
                    - headerHeight
                    - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update active nav link
                updateActiveNavLink(targetId);
            }
        }
    }

    // Add smooth scroll to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleSmoothScroll);
    });

    // ============================================
    // Active Navigation Link
    // ============================================

    /**
     * Update active navigation link based on scroll position
     */
    function updateActiveNavLinkOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const headerHeight = 100;
        const scrollPosition = window.scrollY + headerHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavLink(sectionId);
            }
        });
    }

    /**
     * Update active navigation link
     * @param {string} id - Section ID
     */
    function updateActiveNavLink(id) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', throttle(updateActiveNavLinkOnScroll, 100), { passive: true });

    // ============================================
    // Back to Top Button
    // ============================================

    /**
     * Handle back to top button visibility
     */
    function handleBackToTopVisibility() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    /**
     * Scroll to top of the page
     */
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    if (backToTopBtn) {
        window.addEventListener('scroll', throttle(handleBackToTopVisibility, 100), { passive: true });
        backToTopBtn.addEventListener('click', scrollToTop);
    }

    // ============================================
    // Intersection Observer for Animations
    // ============================================

    const animatedElements = document.querySelectorAll('.animate');

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing after animation
                // animationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });

    // ============================================
    // Card Interactions
    // ============================================

    const cards = document.querySelectorAll('.servico-card, .oferta-card, .diferencial-card, .avaliacao-card');

    cards.forEach(card => {
        // Add subtle scale effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ============================================
    // Lazy Loading Images
    // ============================================

    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px'
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });

    // ============================================
    // WhatsApp Button Click Tracking
    // ============================================

    const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Optional: Track WhatsApp clicks for analytics
            console.log('WhatsApp click tracked');
            // You can integrate with Google Analytics or other tracking here
        });
    });

    // ============================================
    // Form Interaction (if needed in future)
    // ============================================

    const inputs = document.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });

    // ============================================
    // Utility Functions
    // ============================================

    /**
     * Throttle function execution
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function} - Throttled function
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

    /**
     * Debounce function execution
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} - Debounced function
     */
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // ============================================
    // Page Load Animation
    // ============================================

    window.addEventListener('load', () => {
        document.body.classList.add('loaded');

        // Trigger initial animations for hero section
        const heroElements = document.querySelectorAll('.hero .animate');
        heroElements.forEach(el => {
            el.classList.add('visible');
        });
    });

    // ============================================
    // Preload Critical Images
    // ============================================

    function preloadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = src;
        });
    }

    // Preload hero background image
    const heroBg = document.querySelector('.hero-bg-image');
    if (heroBg) {
        preloadImage(heroBg.src);
    }

    // ============================================
    // Touch Device Detection
    // ============================================

    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }

    // ============================================
    // Resize Handler
    // ============================================

    const handleResize = debounce(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && nav.classList.contains('active')) {
            closeMobileMenu();
        }
    }, 250);

    window.addEventListener('resize', handleResize);

    // ============================================
    // Accessibility Enhancements
    // ============================================

    // Skip to main content (if implemented)
    const skipLink = document.querySelector('.skip-to-main');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const main = document.querySelector('main') || document.querySelector('#sobre');
            if (main) {
                main.focus();
                main.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Focus trap for mobile menu
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        element.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }

    // Apply focus trap to mobile nav
    if (nav) {
        trapFocus(nav);
    }

    // ============================================
    // Performance: Reduce Motion for Users Who Prefer It
    // ============================================

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Disable smooth scroll
        document.documentElement.style.scrollBehavior = 'auto';

        // Disable all animations
        document.querySelectorAll('.animate').forEach(el => {
            el.style.transition = 'none';
            el.classList.add('visible');
        });
    }

    // ============================================
    // Console Branding
    // ============================================

    console.log(
        '%c✨ Lara Gomes Studio',
        'font-family: Georgia, serif; font-size: 24px; color: #C9A962; font-weight: normal;'
    );
    console.log(
        '%cDesenvolvido com carinho para valorizar sua beleza.',
        'font-family: Arial, sans-serif; font-size: 12px; color: #888;'
    );

})();
