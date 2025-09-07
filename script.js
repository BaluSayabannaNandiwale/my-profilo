// Enhanced smooth scrolling and animations
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initScrollAnimations();
    initNavigation();
    initAIAvatar();
    initSkillCards();
    initProjectCards();
    initThemeToggle();
    initParallaxEffects();
    initMouseTracker();
    initAdvancedAnimations();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Create dynamic background
    createFloatingElements();
    initMatrixEffect();
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// AI Avatar functionality
function initAIAvatar() {
    const avatar = document.getElementById('aiAvatar');
    const message = document.getElementById('avatarMessage');
    
    const messages = [
        "Hi, I'm Balu, a Data Scientist passionate about AI & ML! 🚀",
        "Let's explore my journey in the world of Artificial Intelligence! 🤖",
        "Discover my projects in GenAI, NLP, and Computer Vision! 💡",
        "Ready to build the future with data and AI? Let's connect! 🌟"
    ];
    
    let messageIndex = 0;
    
    avatar.addEventListener('click', function() {
        messageIndex = (messageIndex + 1) % messages.length;
        message.textContent = messages[messageIndex];
        
        // Add animation effect
        message.style.animation = 'none';
        setTimeout(() => {
            message.style.animation = 'fadeInUp 0.5s ease-out';
        }, 10);
    });
    
    // Auto-cycle messages
    setInterval(() => {
        if (!avatar.matches(':hover')) {
            messageIndex = (messageIndex + 1) % messages.length;
            message.textContent = messages[messageIndex];
        }
    }, 5000);
}

// Theme Toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        themeIcon.className = 'fas fa-sun';
    }
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('light-theme');
        
        // Update icon
        if (body.classList.contains('light-theme')) {
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('portfolio-theme', 'dark');
        }
        
        // Add animation effect
        themeToggle.style.animation = 'none';
        setTimeout(() => {
            themeToggle.style.animation = 'themeFloat 3s ease-in-out infinite';
        }, 10);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.skill-card, .project-card, .cert-card, .timeline-item, .about-content'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Skill cards hover effects
function initSkillCards() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add pulse animation to skill tags
            const tags = this.querySelectorAll('.skill-tag');
            tags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.animation = 'pulse 0.6s ease-out';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const tags = this.querySelectorAll('.skill-tag');
            tags.forEach(tag => {
                tag.style.animation = '';
            });
        });
    });
}

// Project cards flip effect
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            // Toggle expanded state
            this.classList.toggle('expanded');
            
            // Add flip animation
            this.style.transform = 'rotateY(10deg) translateY(-10px)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 300);
        });
    });
}

// Particle effects for background
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: rgba(0, 212, 255, 0.5);
        border-radius: 50%;
        animation: float ${Math.random() * 10 + 5}s infinite linear;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
    `;
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            createParticle(container);
        }
    }, (Math.random() * 10 + 5) * 1000);
}

// Initialize enhanced particles
createParticles();
createAdvancedParticles();

// Typing effect for hero subtitle (removed - using static text)
// Initialize typing effect (removed)
window.addEventListener('load', function() {
    // Static subtitle - no typing animation
});

// Cube interaction
document.addEventListener('DOMContentLoaded', function() {
    const cube = document.querySelector('.cube');
    let isMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;
    let rotationX = 0;
    let rotationY = 0;
    
    if (cube) {
        cube.addEventListener('mousedown', function(e) {
            isMouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        document.addEventListener('mouseup', function() {
            isMouseDown = false;
        });
        
        document.addEventListener('mousemove', function(e) {
            if (isMouseDown) {
                const deltaX = e.clientX - mouseX;
                const deltaY = e.clientY - mouseY;
                
                rotationY += deltaX * 0.5;
                rotationX -= deltaY * 0.5;
                
                cube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
                
                mouseX = e.clientX;
                mouseY = e.clientY;
            }
        });
    }
});

// Add CSS animations
const additionalStyles = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 1; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    .skill-card:hover .skill-tag {
        animation: pulse 0.6s ease-out;
    }
    
    .project-card.expanded {
        transform: scale(1.02) translateY(-10px);
        box-shadow: 0 25px 50px rgba(0, 212, 255, 0.3);
    }
    
    .loaded {
        animation: pageLoad 1s ease-out;
    }
    
    @keyframes pageLoad {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .nav-link.active {
        background: var(--gradient-primary);
        box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length) {
        if (konamiCode.every((code, index) => code === konamiSequence[index])) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 2s ease-in-out infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 10000);
        }
    }
});

// Add rainbow animation for easter egg
const rainbowCSS = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = rainbowCSS;
document.head.appendChild(rainbowStyle);

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(updateActiveNav, 100));

// Lazy loading for better performance
function lazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoad();

// Contact form handling (if added later)
function handleContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Handle form submission
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
}

// Initialize contact form
handleContactForm();

// Add smooth reveal animations for timeline items
function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInLeft 0.8s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        timelineObserver.observe(item);
    });
}

// Add slide animation
const timelineCSS = `
    @keyframes slideInLeft {
        from {
            transform: translateX(-50px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

const timelineStyle = document.createElement('style');
timelineStyle.textContent = timelineCSS;
document.head.appendChild(timelineStyle);

// Initialize timeline animations
initTimelineAnimations();

// Advanced Animation Systems
function initAdvancedAnimations() {
    // Morphing background shapes
    createMorphingShapes();
    
    // Interactive hover effects
    initInteractiveHovers();
    
    // Scroll-triggered animations
    initScrollTriggers();
    
    // Dynamic lighting effects
    initLightingEffects();
}

// Create morphing background shapes
function createMorphingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'morphing-shapes';
    shapesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
        overflow: hidden;
    `;
    
    document.body.appendChild(shapesContainer);
    
    for (let i = 0; i < 8; i++) {
        createMorphingShape(shapesContainer, i);
    }
}

function createMorphingShape(container, index) {
    const shape = document.createElement('div');
    const size = Math.random() * 300 + 100;
    const colors = ['#00d4ff', '#b537ff', '#00ffff', '#ff6b6b', '#4ecdc4', '#45b7d1'];
    
    shape.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, ${colors[index % colors.length]}15 0%, transparent 70%);
        border-radius: 50%;
        filter: blur(40px);
        animation: morphFloat ${8 + Math.random() * 4}s ease-in-out infinite alternate;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        transform: translate(-50%, -50%);
    `;
    
    container.appendChild(shape);
}

// Enhanced mouse tracker
function initMouseTracker() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, #00d4ff80 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: all 0.1s ease;
        mix-blend-mode: screen;
    `;
    
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Enhanced cursor interactions
    const interactiveElements = document.querySelectorAll('button, .nav-link, .project-card, .skill-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursor.style.background = 'radial-gradient(circle, #b537ff80 0%, transparent 70%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'radial-gradient(circle, #00d4ff80 0%, transparent 70%)';
        });
    });
}

// Parallax effects
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        const cubeContainer = document.querySelector('.cube-container');
        if (cubeContainer) {
            cubeContainer.style.transform = `translateY(${rate * 0.3}px) rotateX(${scrolled * 0.1}deg)`;
        }
        
        const backgroundEffects = document.querySelector('.background-effects');
        if (backgroundEffects) {
            backgroundEffects.style.transform = `translateY(${rate * 0.2}px)`;
        }
    });
}



// Matrix effect
function initMatrixEffect() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -3;
        opacity: 0.1;
    `;
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = '01AIMLPYTHONDATASCIENCE';
    const matrixArray = matrix.split('');
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00d4ff';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 50);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Floating elements
function createFloatingElements() {
    const container = document.createElement('div');
    container.className = 'floating-elements';
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
    `;
    
    document.body.appendChild(container);
    
    const symbols = ['⚡', '🤖', '💡', '🚀', '🔬', '📊', '🧠', '💻', '🔥', '⭐'];
    
    for (let i = 0; i < 15; i++) {
        createFloatingElement(container, symbols[i % symbols.length]);
    }
}

function createFloatingElement(container, symbol) {
    const element = document.createElement('div');
    element.textContent = symbol;
    element.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 20 + 15}px;
        color: #00d4ff;
        opacity: 0.3;
        animation: floatAround ${15 + Math.random() * 10}s ease-in-out infinite;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        filter: drop-shadow(0 0 10px #00d4ff);
    `;
    
    container.appendChild(element);
}

// Interactive hover effects
function initInteractiveHovers() {
    const cards = document.querySelectorAll('.skill-card, .project-card, .cert-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Scroll triggers
function initScrollTriggers() {
    const sections = document.querySelectorAll('.section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
                triggerSectionAnimations(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

function triggerSectionAnimations(section) {
    const elements = section.querySelectorAll('.skill-card, .project-card, .timeline-item, .cert-card');
    
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.animation = `slideInScale 0.8s ease-out ${index * 0.1}s both`;
        }, index * 100);
    });
}

// Lighting effects
function initLightingEffects() {
    const hero = document.querySelector('.hero-section');
    
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            
            hero.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)`;
        });
    }
}

// Advanced particle system
function createAdvancedParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 2;
            this.speedY = (Math.random() - 0.5) * 2;
            this.color = `hsl(${190 + Math.random() * 60}, 100%, 50%)`;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}