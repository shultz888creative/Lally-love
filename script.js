document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-list a');

    // Toggle Mobile Menu
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');

        // Animate hamburger icon
        const icon = hamburger.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth Scroll for Anchor Links (Polyfill for older browsers if needed, but CSS scroll-behavior handles most)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(255,255,255,0.1)';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        }
    });

    // Scroll Animations using Intersection Observer
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .fade-up');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // 3D Tilt Effect for Cards and Buttons
    const tiltElements = document.querySelectorAll('.service-card, .btn-primary, button, input[type="submit"], input[type="button"], [class*="btn-"]');

    tiltElements.forEach(el => {
        // Mouse Move (Tilt)
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Adjust rotation sensitivity
            const rotateX = ((y - centerY) / centerY) * -20; // Increased for more drama
            const rotateY = ((x - centerX) / centerX) * 20;

            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        // Mouse Leave (Reset)
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });

        // Mouse Down (Press)
        el.addEventListener('mousedown', () => {
            el.style.transform = 'perspective(1000px) scale3d(0.95, 0.95, 0.95)';
        });

        // Mouse Up (Release)
        el.addEventListener('mouseup', () => {
            el.style.transform = 'perspective(1000px) scale3d(1.05, 1.05, 1.05)';
        });
    });

    // Kiss Animation for "Book" buttons
    const bookButtons = document.querySelectorAll('a, button, .btn-primary');

    bookButtons.forEach(btn => {
        // Check if it's a "Book" button (contains "Записаться" or is the specific contact link)
        if (btn.textContent.includes('Записаться') || btn.getAttribute('href') === 'contacts.html') {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Add animation class
                btn.classList.add('kiss-anim');

                // Wait for animation then navigate
                setTimeout(() => {
                    const href = btn.getAttribute('href');
                    if (href && href !== '#') {
                        window.location.href = href;
                    }
                }, 800); // Wait for animation to finish
            });
        }
    });
});

// Portfolio Filtering
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.service-card[data-category]');

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filter = button.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filter === 'all') {
                        item.style.display = 'flex';
                        item.classList.add('fade-up');
                    } else {
                        if (item.getAttribute('data-category') === filter) {
                            item.style.display = 'flex';
                            item.classList.add('fade-up');
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
});

// Star Rating for Reviews
document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.star-rating .star');
    let selectedRating = 0;

    if (stars.length > 0) {
        stars.forEach(star => {
            star.addEventListener('click', () => {
                selectedRating = star.getAttribute('data-value');

                // Update visual state
                stars.forEach(s => {
                    const starValue = s.getAttribute('data-value');
                    const icon = s.querySelector('i');

                    if (starValue <= selectedRating) {
                        s.classList.add('active');
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                    } else {
                        s.classList.remove('active');
                        icon.classList.add('far');
                        icon.classList.remove('fas');
                    }
                });
            });
        });

        // Review form submission
        const reviewForm = document.getElementById('reviewForm');
        if (reviewForm) {
            reviewForm.addEventListener('submit', (e) => {
                e.preventDefault();

                if (selectedRating === 0) {
                    alert('Пожалуйста, выберите оценку!');
                    return;
                }

                alert('Спасибо за ваш отзыв! Он будет опубликован после проверки.');
                reviewForm.reset();
                selectedRating = 0;

                // Reset stars
                stars.forEach(s => {
                    s.classList.remove('active');
                    const icon = s.querySelector('i');
                    icon.classList.add('far');
                    icon.classList.remove('fas');
                });
            });
        }
    }
});
