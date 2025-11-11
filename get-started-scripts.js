// ===== GLOBAL VARIABLES =====
let isScrolled = false;
let currentTab = 'all';
let animationObserver = null;

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeTemplateSwitch();
    initializeStatsAnimation();
    initializeScrollAnimations();
    initializeFormHandlers();
    setupMobileMenu();
});

// ===== NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100 && !isScrolled) {
            navbar.classList.add('scrolled');
            isScrolled = true;
        } else if (window.scrollY <= 100 && isScrolled) {
            navbar.classList.remove('scrolled');
            isScrolled = false;
        }
    });
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
    }
    
    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// ===== SCROLL EFFECTS =====
function initializeScrollEffects() {
    // Smooth scrolling for internal links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroBackground = document.querySelector('.hero-background');
        
        if (hero && heroBackground) {
            const rate = scrolled * -0.5;
            heroBackground.style.transform = `translateY(${rate}px)`;
        }
        
        // Animate floating shapes
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const rate = scrolled * -0.3 * (index + 1);
            shape.style.transform = `translateY(${rate}px)`;
        });
    });
}

// ===== TEMPLATE SWITCHING =====
function initializeTemplateSwitch() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const templatePreviews = document.querySelectorAll('.template-preview');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabValue = button.dataset.tab || 'all';
            switchTemplate(tabValue);
            
            // Update active button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
}

function switchTemplate(tabValue) {
    const templatePreviews = document.querySelectorAll('.template-preview');
    currentTab = tabValue;
    
    templatePreviews.forEach(preview => {
        const templateType = preview.dataset.type;
        
        if (tabValue === 'all' || templateType === tabValue) {
            preview.style.display = 'block';
            preview.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            preview.style.display = 'none';
        }
    });
}

// ===== STATS COUNTER ANIMATION =====
function initializeStatsAnimation() {
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.7 });
    
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
}

function animateCounter(element) {
    const targetValue = parseInt(element.textContent);
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smoother animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(targetValue * easeOut);
        
        element.textContent = currentValue + (element.dataset.suffix || '+');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = targetValue + (element.dataset.suffix || '+');
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    if ('IntersectionObserver' in window) {
        animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Add staggered animation for cards
                    if (entry.target.classList.contains('feature-card') || 
                        entry.target.classList.contains('template-preview')) {
                        const delay = Array.from(entry.target.parentElement.children)
                            .indexOf(entry.target) * 100;
                        entry.target.style.animationDelay = `${delay}ms`;
                    }
                    
                    animationObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll(
            '.feature-card, .template-preview, .demo-content, .section-header'
        );
        
        animateElements.forEach(element => {
            animationObserver.observe(element);
        });
    }
}

// ===== FORM HANDLERS =====
function initializeFormHandlers() {
    // Newsletter subscription (if exists)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Contact form (if exists)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Download buttons
    const downloadButtons = document.querySelectorAll('.btn-download, .download-btn');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', handleDownload);
    });
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (isValidEmail(email)) {
        showNotification('Thank you for subscribing!', 'success');
        e.target.reset();
    } else {
        showNotification('Please enter a valid email address.', 'error');
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    // Simulate form submission
    showNotification('Message sent successfully!', 'success');
    e.target.reset();
}

function handleDownload(e) {
    e.preventDefault();
    const templateType = e.target.dataset.template || 'default';
    
    showNotification(`Downloading ${templateType} template...`, 'info');
    
    // Simulate download
    setTimeout(() => {
        showNotification('Download completed!', 'success');
    }, 2000);
    
    // Track download event
    if (typeof gtag !== 'undefined') {
        gtag('event', 'download', {
            'event_category': 'engagement',
            'event_label': templateType
        });
    }
}

// ===== UTILITY FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    const autoRemoveTimer = setTimeout(() => removeNotification(notification), 5000);
    
    // Manual close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemoveTimer);
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// ===== PERFORMANCE OPTIMIZATIONS =====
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
    };
}

function debounce(func, delay) {
    let debounceTimer;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => func.apply(context, args), delay);
    };
}

// ===== LAZY LOADING =====
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// ===== TEMPLATE PREVIEW FUNCTIONALITY =====
function initializeTemplatePreview() {
    const previewButtons = document.querySelectorAll('.preview-btn');
    
    previewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templateType = btn.dataset.template;
            openTemplatePreview(templateType);
        });
    });
}

function openTemplatePreview(templateType) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'template-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${templateType.charAt(0).toUpperCase() + templateType.slice(1)} Template Preview</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <iframe src="portfolio.html?template=${templateType}" frameborder="0"></iframe>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary download-template" data-template="${templateType}">
                    <i class="fas fa-download"></i> Download Template
                </button>
                <button class="btn btn-outline customize-template" data-template="${templateType}">
                    <i class="fas fa-edit"></i> Customize
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => modal.classList.add('show'), 100);
    
    // Close handlers
    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    
    [overlay, closeBtn].forEach(element => {
        element.addEventListener('click', () => closeTemplateModal(modal));
    });
    
    // Template action handlers
    const downloadBtn = modal.querySelector('.download-template');
    const customizeBtn = modal.querySelector('.customize-template');
    
    downloadBtn.addEventListener('click', () => {
        handleDownload({ target: downloadBtn });
        closeTemplateModal(modal);
    });
    
    customizeBtn.addEventListener('click', () => {
        window.location.href = `portfolio.html?template=${templateType}&mode=edit`;
    });
}

function closeTemplateModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// ===== KEYBOARD NAVIGATION =====
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Close modal with Escape key
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.template-modal.show');
            if (activeModal) {
                closeTemplateModal(activeModal);
            }
        }
        
        // Navigate templates with arrow keys
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const activeTab = document.querySelector('.tab-button.active');
            if (activeTab) {
                const tabs = Array.from(document.querySelectorAll('.tab-button'));
                const currentIndex = tabs.indexOf(activeTab);
                let nextIndex;
                
                if (e.key === 'ArrowLeft') {
                    nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
                } else {
                    nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
                }
                
                tabs[nextIndex].click();
            }
        }
    });
}

// ===== ANALYTICS AND TRACKING =====
function trackUserInteraction(action, category, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

function initializeAnalytics() {
    // Track button clicks
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.textContent.trim();
            trackUserInteraction('click', 'button', action);
        });
    });
    
    // Track template views
    const templateCards = document.querySelectorAll('.template-preview');
    templateCards.forEach(card => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const templateType = card.dataset.type;
                    trackUserInteraction('view', 'template', templateType);
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.7 });
        
        observer.observe(card);
    });
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
function initializeAccessibility() {
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-to-content';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Improve focus management
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusable = Array.from(document.querySelectorAll(focusableElements));
            const index = focusable.indexOf(document.activeElement);
            
            if (e.shiftKey) {
                if (index === 0) {
                    focusable[focusable.length - 1].focus();
                    e.preventDefault();
                }
            } else {
                if (index === focusable.length - 1) {
                    focusable[0].focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Log error to analytics if available
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
            'description': e.error.toString(),
            'fatal': false
        });
    }
});

// ===== INITIALIZE ALL FEATURES =====
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    initializeNavigation();
    initializeScrollEffects();
    initializeTemplateSwitch();
    initializeStatsAnimation();
    initializeScrollAnimations();
    initializeFormHandlers();
    
    // Enhanced features
    initializeLazyLoading();
    initializeTemplatePreview();
    initializeKeyboardNavigation();
    initializeAccessibility();
    
    // Analytics (if enabled)
    if (typeof gtag !== 'undefined') {
        initializeAnalytics();
    }
    
    // Performance optimizations
    const throttledScroll = throttle(() => {
        // Throttled scroll events
    }, 16); // ~60fps
    
    window.addEventListener('scroll', throttledScroll);
    
    // Mobile menu setup
    setupMobileMenu();
});

// ===== CSS FOR NOTIFICATIONS =====
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transform: translateX(400px);
    transition: transform 0.3s ease, opacity 0.3s ease;
    opacity: 0;
    z-index: 10000;
    min-width: 300px;
    border-left: 4px solid #4285fa;
}

.notification.show {
    transform: translateX(0);
    opacity: 1;
}

.notification-success { border-left-color: #34a853; }
.notification-error { border-left-color: #ea4335; }
.notification-warning { border-left-color: #fbbc04; }

.notification-content {
    display: flex;
    align-items: center;
    padding: 16px;
    gap: 12px;
}

.notification-close {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    color: #666;
    margin-left: auto;
}

.skip-to-content {
    position: absolute;
    left: -10000px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
}

.skip-to-content:focus {
    position: fixed;
    top: 10px;
    left: 10px;
    width: auto;
    height: auto;
    padding: 10px 15px;
    background: #4285fa;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    z-index: 10000;
}

.template-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    opacity: 0;
    transform: scale(0.9);
    transition: all 0.3s ease;
}

.template-modal.show {
    opacity: 1;
    transform: scale(1);
}

.modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
}

.modal-content {
    position: relative;
    width: 90%;
    max-width: 1000px;
    height: 90%;
    margin: 5% auto;
    background: white;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.modal-header {
    padding: 20px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-body {
    flex: 1;
    overflow: hidden;
}

.modal-body iframe {
    width: 100%;
    height: 100%;
}

.modal-footer {
    padding: 20px;
    border-top: 1px solid #eee;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
}

.modal-close {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #666;
}
`;

// Add notification styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
