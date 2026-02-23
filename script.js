/* ================= CHAT SYSTEM ================= */

document.addEventListener("DOMContentLoaded", function () {

    const chatToggle = document.getElementById("chatToggle");
    const chatPanel = document.getElementById("chatPanel");
    const chatClose = document.getElementById("chatClose");
    const chatSend = document.getElementById("chatSend");
    const chatInput = document.getElementById("chatInput");
    const chatBody = document.getElementById("chatBody");

    if (!chatToggle) {
        console.error("Chat button not found. Check ID.");
        return;
    }

    /* -------- OPEN / CLOSE -------- */

    chatToggle.addEventListener("click", () => {
        chatPanel.classList.add("open");
        chatInput.focus();
    });

    chatClose.addEventListener("click", () => {
        chatPanel.classList.remove("open");
    });

    /* -------- MESSAGE UI -------- */

    function addMessage(text, type) {
        const msg = document.createElement("div");
        msg.classList.add("chat-message", type);
        msg.innerHTML = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    /* -------- RESPONSE ENGINE -------- */

    function getResponse(message) {
        const msg = message.toLowerCase().trim();

        if (/(who|name|introduce|about|background|yourself|hello|hi)/.test(msg)) {
            return `I'm ${PORTFOLIO_BRAIN.name}, a ${PORTFOLIO_BRAIN.role} based in ${PORTFOLIO_BRAIN.location}. 
            ${PORTFOLIO_BRAIN.intro}`;
        }

        if (/(skill|stack|technology|tech|language|framework|tools|typescript|react|backend|frontend|api)/.test(msg)) {
            return `Here is my technical stack:<br><br>• ${PORTFOLIO_BRAIN.skills.join("<br>• ")}`;
        }

        if (/(project|built|work|portfolio|ai|finsight|herbal|recent)/.test(msg)) {
            return PORTFOLIO_BRAIN.projects
                .map(p => `<b>${p.name}</b><br>${p.desc}`)
                .join("<br><br>");
        }

        if (/(education|college|degree|cgpa|study|research|paper|certification)/.test(msg)) {
            return `I'm pursuing B.Tech in Computer Science (2022–2026) with strong focus on software engineering and AI applications.`;
        }

        if (/(contact|email|phone|github|linkedin|reach|connect)/.test(msg)) {
            return `
            📩 Email: ${PORTFOLIO_BRAIN.contact.email}<br>
            📱 Phone: ${PORTFOLIO_BRAIN.contact.phone}<br>
            💻 GitHub: ${PORTFOLIO_BRAIN.contact.github}<br>
            🔗 LinkedIn: ${PORTFOLIO_BRAIN.contact.linkedin}
            `;
        }

        if (/(hire|available|job|role|position|full.?time|relocate)/.test(msg)) {
            return `I'm currently open to Full Stack Developer opportunities.`;
        }

        if (/(experience|years|mern|level)/.test(msg)) {
            return `I specialize in MERN stack development with hands-on project experience.`;
        }

        if (/(location|based|india|indore)/.test(msg)) {
            return `I'm based in ${PORTFOLIO_BRAIN.location}.`;
        }

        if (/(resume|cv|download)/.test(msg)) {
            return `You can download my resume from the footer section.`;
        }

        return `You can ask about Skills, Projects, Education, Contact or Availability.`;
    }

    /* -------- SEND MESSAGE -------- */

    function handleSend() {
        const q = chatInput.value.trim();
        if (!q) return;

        addMessage(q, "user");
        chatInput.value = "";

        setTimeout(() => {
            addMessage(getResponse(q), "bot");
        }, 300);
    }

    chatSend.addEventListener("click", handleSend);

    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSend();
        }
    });

});


// Minimalist Portfolio JavaScript
class MinimalistPortfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupGSAP();
        this.initLoader();
        this.initNavigation();
        this.initScrollAnimations();
        this.initCounters();
        this.initFormHandling();
        this.initSmoothScrolling();
        this.initResponsiveFeatures();
    }

    setupGSAP() {
        gsap.registerPlugin(ScrollTrigger);
        
        // Set global defaults
        gsap.defaults({
            duration: 0.8,
            ease: "power2.out"
        });
    }

    initLoader() {
        const loader = document.getElementById('loader');
        
        // Simple loading animation
        setTimeout(() => {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.5,
                onComplete: () => {
                    loader.style.display = 'none';
                    this.initPageAnimations();
                }
            });
        }, 2500);
    }

    initPageAnimations() {
        // Hero animations are handled by CSS
        // Initialize other page elements
        this.animateOnScroll();
    }

    initNavigation() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile menu toggle
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            this.animateHamburger(navToggle);
        });

        // Active link handling
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
                this.setActiveLink(link);
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                this.resetHamburger(navToggle);
            });
        });

        // Scroll spy for navigation
        this.initScrollSpy();

        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('.navigation');
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                nav.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }

    animateHamburger(toggle) {
        const lines = toggle.querySelectorAll('.hamburger-line');
        if (toggle.parentElement.querySelector('.nav-menu').classList.contains('active')) {
            gsap.to(lines[0], { rotation: 45, y: 6, duration: 0.3 });
            gsap.to(lines[1], { rotation: -45, y: -6, duration: 0.3 });
        } else {
            gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3 });
        }
    }

    resetHamburger(toggle) {
        const lines = toggle.querySelectorAll('.hamburger-line');
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3 });
    }

    scrollToSection(targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed nav
            
            gsap.to(window, {
                duration: 1.2,
                scrollTo: offsetTop,
                ease: "power2.inOut"
            });
        }
    }

    setActiveLink(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }

    initScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const observerOptions = {
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute('id');
                    const currentLink = document.querySelector(`[data-section="${currentId}"]`);
                    
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (currentLink) {
                        currentLink.classList.add('active');
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
    }

    animateOnScroll() {
        // Text blocks
        gsap.utils.toArray('.text-block').forEach((block, index) => {
            gsap.fromTo(block, {
                opacity: 0,
                y: 30
            }, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: block,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        // Expertise categories
        gsap.utils.toArray('.expertise-category').forEach((category, index) => {
            gsap.fromTo(category, {
                opacity: 0,
                y: 30
            }, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: category,
                    start: "top 80%"
                }
            });
        });

        // Stats
        gsap.utils.toArray('.stat-item').forEach((stat, index) => {
            gsap.fromTo(stat, {
                opacity: 0,
                y: 30
            }, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: stat,
                    start: "top 80%"
                }
            });
        });

        // About image
        gsap.fromTo('.about-image', {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.about-image',
                start: "top 80%"
            }
        });

        // Project items
        gsap.utils.toArray('.project-item').forEach((project, index) => {
            gsap.fromTo(project, {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: index * 0.2,
                scrollTrigger: {
                    trigger: project,
                    start: "top 80%"
                }
            });
        });

        // Contact form
        gsap.fromTo('.contact-form-wrapper', {
            opacity: 0,
            y: 30
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
                trigger: '.contact-form-wrapper',
                start: "top 80%"
            }
        });
    }

    initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = 2;
            
            gsap.to({ val: 0 }, {
                val: target,
                duration: duration,
                ease: "power2.out",
                onUpdate: function() {
                    counter.textContent = Math.round(this.targets()[0].val);
                }
            });
        };

        counters.forEach(counter => {
            ScrollTrigger.create({
                trigger: counter,
                start: "top 80%",
                onEnter: () => animateCounter(counter),
                once: true
            });
        });
    }

    initFormHandling() {
        const form = document.getElementById('contact-form');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form);
        });

        // Form input animations
        const inputs = form.querySelectorAll('.form-input, .form-textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input, {
                    borderColor: '#282828',
                    duration: 0.3
                });
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    gsap.to(input, {
                        borderColor: '#e5e5e5',
                        duration: 0.3
                    });
                }
            });
        });
    }

    handleFormSubmission(form) {
        const submitBtn = form.querySelector('.form-submit');
        const submitText = submitBtn.querySelector('.submit-text');
        const submitArrow = submitBtn.querySelector('.submit-arrow');
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitText.textContent = 'Sending...';
        
        // Animate arrow
        gsap.to(submitArrow, {
            x: 10,
            duration: 0.3,
            repeat: -1,
            yoyo: true
        });
        
        // Simulate form submission
        setTimeout(() => {
            submitText.textContent = 'Message Sent!';
            gsap.killTweensOf(submitArrow);
            gsap.set(submitArrow, { x: 0 });
            submitArrow.textContent = '✓';
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
                submitBtn.disabled = false;
                submitText.textContent = 'Send Message';
                submitArrow.textContent = '→';
            }, 3000);
        }, 2000);
    }

    initSmoothScrolling() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                if (targetId) {
                    this.scrollToSection(targetId);
                }
            });
        });
    }

    initResponsiveFeatures() {
        // Handle responsive behavior
        const handleResize = () => {
            // Update any size-dependent features
            ScrollTrigger.refresh();
        };

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(handleResize, 250);
        });

        // Touch device optimization
        if ('ontouchstart' in window) {
            document.body.classList.add('touch-device');
            
            // Optimize hover effects for touch devices
            const hoverElements = document.querySelectorAll('.floating-card, .cta-primary, .cta-secondary');
            hoverElements.forEach(element => {
                element.addEventListener('touchstart', () => {
                    element.style.transform = 'translateY(-2px)';
                });
                
                element.addEventListener('touchend', () => {
                    setTimeout(() => {
                        element.style.transform = '';
                    }, 150);
                });
            });
        }

        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.globalTimeline.timeScale(0.5);
            
            // Disable floating animations
            const floatingCards = document.querySelectorAll('.floating-card');
            floatingCards.forEach(card => {
                card.style.animation = 'none';
            });
        }
    }
}

// Initialize the portfolio
document.addEventListener('DOMContentLoaded', () => {
    new MinimalistPortfolio();
});

// Intersection Observer for subtle entrance animations
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements that should fade in
    const elements = document.querySelectorAll('.project-item, .stat-item, .text-block');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// Call after DOM is loaded
document.addEventListener('DOMContentLoaded', observeElements);

