// ========================================
// ANALOGSOUL — Main JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Reveal on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.portfolio-item, .package, .process-step').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // ========================================
    // Lightbox — Selected Work
    // ========================================
    const lightbox = document.getElementById('lightbox');
    const items = Array.from(document.querySelectorAll('.portfolio-grid .portfolio-item'));

    if (lightbox && items.length) {
        const lbImg = lightbox.querySelector('.lightbox-img');
        const lbTitle = lightbox.querySelector('.lightbox-caption-title');
        const lbMeta = lightbox.querySelector('.lightbox-caption-meta');
        const btnClose = lightbox.querySelector('.lightbox-close');
        const btnPrev = lightbox.querySelector('.lightbox-prev');
        const btnNext = lightbox.querySelector('.lightbox-next');
        const figure = lightbox.querySelector('.lightbox-figure');
        let currentIndex = 0;

        const show = (index) => {
            currentIndex = (index + items.length) % items.length;
            const item = items[currentIndex];
            const img = item.querySelector('img');
            const caption = item.dataset.caption || '';
            const meta = [item.dataset.location, item.dataset.camera, item.dataset.film]
                .filter(Boolean).join(' \u00b7 ');
            lbImg.src = img.src;
            lbImg.alt = img.alt || '';
            lbTitle.textContent = caption;
            lbMeta.textContent = meta;
        };

        const open = (index) => {
            show(index);
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
        };

        const close = () => {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
        };

        items.forEach((item, i) => {
            item.addEventListener('click', () => open(i));
        });

        btnClose.addEventListener('click', close);
        btnPrev.addEventListener('click', (e) => { e.stopPropagation(); show(currentIndex - 1); });
        btnNext.addEventListener('click', (e) => { e.stopPropagation(); show(currentIndex + 1); });

        // Clicking backdrop (but not the figure) closes
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) close();
        });
        figure.addEventListener('click', (e) => e.stopPropagation());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft') show(currentIndex - 1);
            else if (e.key === 'ArrowRight') show(currentIndex + 1);
        });

        // Basic touch swipe
        let touchStartX = 0;
        figure.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        figure.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(dx) > 50) show(currentIndex + (dx < 0 ? 1 : -1));
        }, { passive: true });
    }

    
    // Navbar background on scroll
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.background = 'linear-gradient(to bottom, rgba(10,10,10,0.9), transparent)';
            nav.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
});

// Add reveal animation styles
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
