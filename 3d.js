// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            
            // Start animations after preloader is gone
            document.querySelectorAll('.animate').forEach(element => {
                element.classList.add('fade-in-up');
            });
        }, 500);
    });

    // Theme Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
        
        // Update 3D background colors when theme changes
        updateParticleColors();
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        if (hamburger.classList.contains('active')) {
            // Transform hamburger to X
            document.querySelectorAll('.bar').forEach((bar, index) => {
                if (index === 0) {
                    bar.style.transform = 'translateY(8px) rotate(45deg)';
                } else if (index === 1) {
                    bar.style.opacity = '0';
                } else {
                    bar.style.transform = 'translateY(-8px) rotate(-45deg)';
                }
            });
        } else {
            // Reset hamburger
            document.querySelectorAll('.bar').forEach(bar => {
                bar.style.transform = '';
                bar.style.opacity = '1';
            });
        }
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.querySelectorAll('.bar').forEach(bar => {
                bar.style.transform = '';
                bar.style.opacity = '1';
            });
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Activate navigation links based on scroll position
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Skills Categories
    const categoryBtns = document.querySelectorAll('.category-btn');
    const skillsLists = document.querySelectorAll('.skills-list');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and lists
            categoryBtns.forEach(b => b.classList.remove('active'));
            skillsLists.forEach(list => list.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Show corresponding skills list
            const category = btn.getAttribute('data-category');
            document.getElementById(`${category}-skills`).classList.add('active');
            
            // Animate skills progress bars
            animateSkillBars();
        });
    });
    
    // Animate skill bars
    function animateSkillBars() {
        document.querySelectorAll('.skill-item').forEach(item => {
            const percentage = item.getAttribute('data-percentage');
            const progressBar = item.querySelector('.skill-progress');
            
            // Reset width
            progressBar.style.width = '0';
            
            // Animate to percentage
            setTimeout(() => {
                progressBar.style.width = `${percentage}%`;
            }, 100);
        });
    }
    
    // Initial animation for default category
    animateSkillBars();

    // Project Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Filter projects
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                card.style.display = 'none';
                
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    setTimeout(() => {
                        card.style.display = 'block';
                    }, 300);
                }
            });
        });
    });

    // Timeline Tabs
    const timelineTabs = document.querySelectorAll('.timeline-tab');
    const timelineContents = document.querySelectorAll('.timeline-content');
    
    timelineTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            timelineTabs.forEach(t => t.classList.remove('active'));
            timelineContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`${tabId}-timeline`).classList.add('active');
        });
    });

    // Testimonial Slider
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        // Remove active class from all slides and dots
        testimonialItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current slide and dot
        testimonialItems[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    if (prevArrow && nextArrow) {
        prevArrow.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + testimonialItems.length) % testimonialItems.length;
            showSlide(currentSlide);
        });
        
        nextArrow.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % testimonialItems.length;
            showSlide(currentSlide);
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialItems.length;
        showSlide(currentSlide);
    }, 5000);

    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            let isValid = true;
            const formFields = contactForm.querySelectorAll('input, textarea');
            
            formFields.forEach(field => {
                if (field.value.trim() === '') {
                    isValid = false;
                    field.style.borderColor = 'var(--error-color)';
                } else {
                    field.style.borderColor = 'var(--border-color)';
                }
            });
            
            if (isValid) {
                // Show success message (In a real app, you would send data to server)
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    }

    // Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Notification System
    function showNotification(message, type = 'success') {
        // Create notification element if it doesn't exist
        let notification = document.querySelector('.notification');
        
        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'notification';
            document.body.appendChild(notification);
        }
        
        // Set notification content and style
        notification.innerHTML = `
            <div class="notification-content ${type}">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        const notificationContent = notification.querySelector('.notification-content');
        notificationContent.style.backgroundColor = type === 'success' ? 'var(--success-color)' : 'var(--error-color)';
        notificationContent.style.color = 'white';
        notificationContent.style.padding = '15px 20px';
        notificationContent.style.borderRadius = '5px';
        notificationContent.style.margin = '10px';
        notificationContent.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
        notificationContent.style.display = 'flex';
        notificationContent.style.justifyContent = 'space-between';
        notificationContent.style.alignItems = 'center';
        
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '1000';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'transform 0.3s ease';
        
        // Show notification
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = 'white';
        closeBtn.style.fontSize = '20px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.marginLeft = '10px';
        
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }

    // Initialize 3D Background
    initThreeJsBackground();
});

// Three.js 3D Background
function initThreeJsBackground() {
    if (!window.THREE) {
        console.warn('Three.js not loaded');
        return;
    }
    
    const canvas = document.getElementById('bg-canvas');
    
    // Create scene
    const scene = new THREE.Scene();
    
    // Set up camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    
    // Set up renderer
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Create particle geometry
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 80;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Create particle material
    let particlesMaterial = createParticleMaterial();
    
    // Create particle system
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        // Update camera
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        
        // Update renderer
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
    
    // Mouse movement effect
    document.addEventListener('mousemove', animateParticles);
    
    let mouseX = 0;
    let mouseY = 0;
    
    function animateParticles(event) {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    }
    
    // Create the material with appropriate colors based on theme
    function createParticleMaterial() {
        const isDarkTheme = document.body.classList.contains('dark-theme');
        
        return new THREE.PointsMaterial({
            size: 0.005,
            color: isDarkTheme ? 0x6c63ff : 0x6c63ff,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending
        });
    }
    
    // Update particle colors when theme changes
    window.updateParticleColors = function() {
        scene.remove(particlesMesh);
        particlesMaterial = createParticleMaterial();
        const newParticlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(newParticlesMesh);
        particlesMesh = newParticlesMesh;
    };
    
    // Animation loop
    const clock = new THREE.Clock();
    
    function animate() {
        const elapsedTime = clock.getElapsedTime();
        
        // Rotate particles
        particlesMesh.rotation.x = elapsedTime * 0.05;
        particlesMesh.rotation.y = elapsedTime * 0.03;
        
        // Mouse movement effect
        if (mouseX && mouseY) {
            particlesMesh.rotation.x += mouseY * 0.05;
            particlesMesh.rotation.y += mouseX * 0.05;
        }
        
        // Render
        renderer.render(scene, camera);
        
        // Call animate recursively
        requestAnimationFrame(animate);
    }
    
    animate();
}

// AOS-like scroll animation
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.fade-in-element');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
});

// Add fade-in-element class to various elements for scroll animation
window.addEventListener('load', () => {
    const elementsToAnimate = [
        '.skill-item',
        '.project-card',
        '.timeline-item',
        '.benefit-card',
        '.testimonial-content',
        '.info-item',
        '.about-image',
        '.about-text'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.classList.add('fade-in-element');
            element.style.transitionDelay = `${index * 0.1}s`;
        });
    });
});