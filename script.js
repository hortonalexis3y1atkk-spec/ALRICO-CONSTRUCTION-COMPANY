/* =========================================
   Alrico Construction v2 - JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    // -- Year --
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // -- Navbar scroll --
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    // -- Mobile menu --
    const menuBtn = document.getElementById('menu-btn');
    const overlay = document.getElementById('mobile-overlay');

    if (menuBtn && overlay) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
        });

        overlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // -- Scroll animations --
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) e.target.classList.add('visible');
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.anim-scroll').forEach(el => io.observe(el));

    // -- Smooth scroll --
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const id = this.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                const offset = navbar.offsetHeight + 10;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // -- Contact form --
    const form = document.getElementById('alrico-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.submit-btn');
            const original = btn.textContent;

            btn.textContent = 'Submitting...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.textContent = '✓ Inquiry Received';
                btn.style.background = '#3a7d44';
                btn.style.borderColor = '#3a7d44';

                setTimeout(() => {
                    form.reset();
                    btn.textContent = original;
                    btn.disabled = false;
                    btn.style.opacity = '';
                    btn.style.background = '';
                    btn.style.borderColor = '';
                }, 3000);
            }, 1500);
        });
    }
});
