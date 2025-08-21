document.addEventListener('DOMContentLoaded', function () {
    // Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    }

    // Fix visibility for stats and testimonials
    gsap.utils.toArray('.stat-item, .testimonial-quote').forEach((item) => {
        gsap.fromTo(item,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Home content and image animation (simple)
    setTimeout(function () {
        const homeContent = document.querySelector('.home-content');
        const heroImage = document.querySelector('.hero-image .home-image');

        if (homeContent) {
            homeContent.style.opacity = '1';
            homeContent.style.transform = 'none';
        }

        if (heroImage) {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'none';
        }
    }, 100);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar scroll effect - FIXED to maintain white navbar
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Form submission handling with animation
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            gsap.to('.contact-form', {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                onComplete: function () {
                    alert('Thank you for your message! We will get back to you soon.');
                    contactForm.reset();
                }
            });
        });
    }

    // GSAP: Feature items animation
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.utils.toArray('.feature-item').forEach((item, index) => {
            gsap.fromTo(item,
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Contact form animation
        gsap.fromTo('.contact-form',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: '.contact-form',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });

        // Home main image parallax effect
        gsap.to('.hero-image .home-main-image', {
            y: -30,
            ease: 'none',
            scrollTrigger: {
                trigger: '#home',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });

        // Testimonial quotes animation
        gsap.utils.toArray('.testimonial-quote').forEach((quote, index) => {
            gsap.fromTo(quote,
                { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: index * 0.2,
                    scrollTrigger: {
                        trigger: quote,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Social proof stats animation
        gsap.utils.toArray('.social-proof-stats').forEach((stat, index) => {
            gsap.fromTo(stat,
                { opacity: 0, scale: 0.8 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: stat,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    // Hover animations for buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            gsap.to(this, { scale: 1.05, duration: 0.3 });
        });
        btn.addEventListener('mouseleave', function () {
            gsap.to(this, { scale: 1, duration: 0.3 });
        });
    });

    // Game card hover icon rotation
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('i');
            if (icon) {
                gsap.to(icon, {
                    rotation: 360,
                    duration: 0.6,
                    ease: 'power2.out'
                });
            }
        });
    });

    // Responsive menu animation
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function () {
            setTimeout(() => {
                if (navbarCollapse.classList.contains('show')) {
                    gsap.from('.navbar-nav .nav-item', {
                        opacity: 0,
                        y: -20,
                        duration: 0.3,
                        stagger: 0.1
                    });
                }
            }, 100);
        });
    }

    // Optimize home-main-image loading
    const homeImg = document.querySelector('.hero-image .home-main-image');
    if (homeImg) {
        homeImg.setAttribute('fetchpriority', 'high');
        homeImg.setAttribute('loading', 'eager');
        homeImg.addEventListener('load', function () {
            homeImg.classList.add('loaded');
            homeImg.style.background = 'none';
        });
    }

    // Enhanced feature cards animation
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.utils.toArray('.feature-card').forEach((card, index) => {
            gsap.fromTo(card,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Stats counter animation with more realistic numbers
        gsap.utils.toArray('.stat-number').forEach((stat) => {
            const endValue = stat.textContent;
            let numericValue = parseInt(endValue.replace(/[^\d]/g, ''));
            
            // Handle different number formats more realistically
            if (endValue.includes('₹') && endValue.includes('L')) {
                numericValue = numericValue * 100000; // Convert L to actual number for animation
            } else if (endValue.includes('K')) {
                numericValue = numericValue * 1000;
            }
            
            if (numericValue) {
                gsap.fromTo(stat, 
                    { textContent: 0 },
                    {
                        textContent: numericValue,
                        duration: 2.5,
                        ease: "power2.out",
                        snap: { textContent: 1 },
                        scrollTrigger: {
                            trigger: stat,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse'
                        },
                        onUpdate: function() {
                            const current = Math.floor(this.targets()[0].textContent);
                            if (endValue.includes('₹') && endValue.includes('L')) {
                                const inLakhs = Math.floor(current / 100000);
                                stat.textContent = '₹' + inLakhs + 'L+';
                            } else if (endValue.includes('K')) {
                                const inThousands = Math.floor(current / 1000);
                                stat.textContent = inThousands + 'K+';
                            } else if (endValue.includes('%')) {
                                stat.textContent = current + '%';
                            } else if (endValue.includes('+')) {
                                stat.textContent = current.toLocaleString() + '+';
                            } else {
                                stat.textContent = current.toLocaleString();
                            }
                        }
                    }
                );
            }
        });

        // Game cards enhanced animation
        gsap.utils.toArray('.game-card').forEach((card, index) => {
            gsap.fromTo(card,
                { opacity: 0, scale: 0.8, rotationY: 45 },
                {
                    opacity: 1,
                    scale: 1,
                    rotationY: 0,
                    duration: 0.8,
                    delay: index * 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    // Interactive hover effects for feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1.2,
                    rotation: 10,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            }
        });
        
        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            }
        });
    });
});
        
    

    // Interactive hover effects for feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1.2,
                    rotation: 10,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            }
        });
        
        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            }
        });
    });

    
        
        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.feature-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                });
            }
        });
    