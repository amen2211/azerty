// Particle Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Accordion Functionality
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isOpen = content.style.maxHeight;

            // Close all accordions
            document.querySelectorAll('.accordion-content').forEach(item => {
                item.style.maxHeight = null;
            });

            // Open clicked accordion
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

// Counter Animation for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.number');

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;

        const updateCounter = () => {
            const current = +counter.innerText;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });
}

// Form Validation and Submission
function initContactForm() {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.email || !data.message) {
            alert('يرجى ملء جميع الحقول');
            return;
        }

        if (!isValidEmail(data.email)) {
            alert('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }

        // Simulate form submission
        alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
        form.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Intersection Observer for Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.policy-article, .card, .accordion-item').forEach(el => {
        observer.observe(el);
    });

    // Trigger counter animation when about section is visible
    const aboutSection = document.querySelector('.about');
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    aboutObserver.observe(aboutSection);
}

// Add CSS for animation-in class
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initAccordion();
    initContactForm();
    initSmoothScroll();
    initScrollAnimations();
    registerServiceWorker();
});

// Register Service Worker for PWA
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Prevent right-click (basic protection)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    alert('الفحص محظور - Inspection blocked');
});

// Prevent certain keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Block common inspection shortcuts
    if (e.ctrlKey && (e.key === 'u' || e.key === 's' || e.key === 'a' || e.key === 'c')) {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    if (e.key === 'F12') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block Ctrl+Shift+I (Inspect)
    if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block Ctrl+Shift+C (Inspect element)
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block Ctrl+Shift+K (Console in some browsers)
    if (e.ctrlKey && e.shiftKey && e.key === 'K') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block F11 (Fullscreen, can be used to access dev tools)
    if (e.key === 'F11') {
        e.preventDefault();
        alert('الفحص محظور - Inspection blocked');
    }
    // Block zoom shortcuts
    if (e.ctrlKey && (e.key === '=' || e.key === '+' || e.key === 'Add')) {
        e.preventDefault();
        alert('التكبير محظور - Zoom blocked');
    }
    if (e.ctrlKey && (e.key === '-' || e.key === 'Subtract')) {
        e.preventDefault();
        alert('التصغير محظور - Zoom blocked');
    }
    if (e.ctrlKey && e.key === '0') {
        e.preventDefault();
        alert('إعادة تعيين التكبير محظورة - Reset zoom blocked');
    }
});