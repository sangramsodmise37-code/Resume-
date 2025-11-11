// ===== GLOBAL VARIABLES =====
let currentSection = 'home';
let isScrolling = false;

// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const contactForm = document.getElementById('contactForm');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
    setupEventListeners();
    updateActiveNavLink();
});

// ===== MAIN INITIALIZATION FUNCTION =====
function initializePortfolio() {
    // Add scroll event listener with throttling
    window.addEventListener('scroll', throttle(handleScroll, 10));
    
    // Add resize event listener
    window.addEventListener('resize', throttle(handleResize, 250));
    
    // Initialize intersection observer for scroll animations
    initializeScrollAnimations();
    
    // Preload images
    preloadImages();
    
    console.log('Portfolio initialized successfully!');
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Mobile menu toggle
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                smoothScrollTo(target);
            }
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyNavigation);
}

// ===== SCROLL HANDLING =====
function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Update navbar background on scroll
    updateNavbarBackground(scrollTop);
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
    
    // Trigger scroll animations
    triggerScrollAnimations();
}

function updateNavbarBackground(scrollTop) {
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    if (current !== currentSection) {
        currentSection = current;
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ===== MOBILE MENU FUNCTIONALITY =====
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== NAVIGATION LINK HANDLING =====
function handleNavLinkClick(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        smoothScrollTo(targetSection);
        closeMobileMenu();
    }
}

// ===== SMOOTH SCROLLING =====
function smoothScrollTo(target) {
    const targetPosition = target.offsetTop - 70; // Account for navbar height
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;
    
    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

// Easing function for smooth scroll
function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    // Use Intersection Observer for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special animations for different elements
                if (entry.target.classList.contains('stat')) {
                    animateCounter(entry.target);
                }
                
                if (entry.target.classList.contains('skill-item')) {
                    animateSkillItem(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.stat, .skill-item, .project-card, .contact-item');
    animateElements.forEach(el => observer.observe(el));
}

function triggerScrollAnimations() {
    // Additional scroll-triggered animations can be added here
}

// ===== COUNTER ANIMATION =====
function animateCounter(element) {
    const counter = element.querySelector('h4');
    if (!counter || counter.classList.contains('animated')) return;
    
    const target = parseInt(counter.textContent);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        counter.textContent = Math.floor(current) + '+';
        
        if (current >= target) {
            counter.textContent = target + '+';
            counter.classList.add('animated');
            clearInterval(timer);
        }
    }, 16);
}

// ===== SKILL ITEM ANIMATION =====
function animateSkillItem(element) {
    if (element.classList.contains('animated')) return;
    
    element.style.transform = 'translateY(20px)';
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.style.transition = 'all 0.6s ease';
        element.style.transform = 'translateY(0)';
        element.style.opacity = '1';
        element.classList.add('animated');
    }, Math.random() * 200); // Stagger animations
}

// ===== CONTACT FORM HANDLING =====
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formObject = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    // Validate form
    if (!validateContactForm(formObject)) {
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        showMessage('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// ===== FORM VALIDATION =====
function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject || data.subject.trim().length < 5) {
        errors.push('Subject must be at least 5 characters long');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    if (errors.length > 0) {
        showMessage(errors.join('. '), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== MESSAGE DISPLAY =====
function showMessage(text, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message-popup');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message-popup ${type}`;
    message.textContent = text;
    
    // Style the message
    Object.assign(message.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '600',
        zIndex: '9999',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
    });
    
    if (type === 'success') {
        message.style.background = 'linear-gradient(45deg, #4caf50, #45a049)';
    } else {
        message.style.background = 'linear-gradient(45deg, #f44336, #d32f2f)';
    }
    
    document.body.appendChild(message);
    
    // Animate in
    setTimeout(() => {
        message.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        message.style.transform = 'translateX(400px)';
        setTimeout(() => message.remove(), 300);
    }, 5000);
}

// ===== KEYBOARD NAVIGATION =====
function handleKeyNavigation(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
    
    // Arrow keys for section navigation (when not in form fields)
    if (!['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            navigateToNextSection();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            navigateToPreviousSection();
        }
    }
}

function navigateToNextSection() {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];
    const currentIndex = sectionIds.indexOf(currentSection);
    const nextIndex = (currentIndex + 1) % sectionIds.length;
    const nextSection = document.getElementById(sectionIds[nextIndex]);
    
    if (nextSection) {
        smoothScrollTo(nextSection);
    }
}

function navigateToPreviousSection() {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'contact'];
    const currentIndex = sectionIds.indexOf(currentSection);
    const prevIndex = currentIndex === 0 ? sectionIds.length - 1 : currentIndex - 1;
    const prevSection = document.getElementById(sectionIds[prevIndex]);
    
    if (prevSection) {
        smoothScrollTo(prevSection);
    }
}

// ===== RESIZE HANDLING =====
function handleResize() {
    // Close mobile menu on resize to larger screen
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
    
    // Recalculate scroll positions
    updateActiveNavLink();
}

// ===== IMAGE PRELOADING =====
function preloadImages() {
    const images = [
        'https://via.placeholder.com/400x400/4285fa/ffffff?text=Your+Photo',
        'https://via.placeholder.com/500x600/667eea/ffffff?text=About+Image',
        'https://via.placeholder.com/400x250/4285fa/ffffff?text=E-Commerce+App',
        'https://via.placeholder.com/400x250/34a853/ffffff?text=Task+Manager',
        'https://via.placeholder.com/400x250/fbbc04/ffffff?text=Weather+App',
        'https://via.placeholder.com/400x250/764ba2/ffffff?text=Blog+Platform'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ===== UTILITY FUNCTIONS =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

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

// ===== THEME SWITCHING (OPTIONAL FEATURE) =====
function initializeThemeSwitcher() {
    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Theme toggle button (if you add one to HTML)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
}

// ===== PROJECT FILTERING (OPTIONAL FEATURE) =====
function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ===== PERFORMANCE MONITORING =====
function monitorPerformance() {
    // Monitor loading time
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Portfolio loaded in ${Math.round(loadTime)}ms`);
    });
    
    // Monitor scroll performance
    let scrollCount = 0;
    window.addEventListener('scroll', function() {
        scrollCount++;
        if (scrollCount % 100 === 0) {
            console.log(`Scroll events handled: ${scrollCount}`);
        }
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Portfolio Error:', e.error);
    
    // Show user-friendly error message for critical errors
    if (e.error && e.error.message.includes('critical')) {
        showMessage('Something went wrong. Please refresh the page.', 'error');
    }
});

// ===== EXPORT FUNCTIONS FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        smoothScrollTo,
        validateContactForm,
        isValidEmail,
        throttle,
        debounce
    };
}

// ===== INITIALIZE ADDITIONAL FEATURES =====
// Uncomment these lines if you add the corresponding HTML elements
// initializeThemeSwitcher();
// initializeProjectFilters();
// monitorPerformance();
