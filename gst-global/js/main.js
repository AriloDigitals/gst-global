/* ============================================================
   GOD SOLDIERS TEAM GLOBAL — Main JavaScript
   ============================================================ */

let mouseX = 0, mouseY = 0;

/* --- Mobile Menu Toggle --- */
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('active');
}

/* --- On Load --- */
window.onload = function () {
    try {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    } catch (e) {
        console.warn('AOS failed to initialize:', e);
    }

    initParticles();
    animateParticles();
    initMagneticButtons();
    initCounters();
    initSwiper();
    initMissionsScroll();
};

/* --- Statistics Counter Logic --- */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                counters.forEach(c => {
                    c.innerText = '0';
                    const target = +c.getAttribute('data-target');
                    const speed = target / 60;
                    const update = () => {
                        const cur = +c.innerText;
                        if (cur < target) {
                            c.innerText = Math.ceil(cur + speed);
                            setTimeout(update, 30);
                        } else {
                            c.innerText = target;
                        }
                    };
                    update();
                });
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);
}

/* --- Testimonials Swiper --- */
function initSwiper() {
    try {
        new Swiper('.testimonials-swiper', {
            loop: true,
            speed: 800,
            autoplay: { delay: 6000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            grabCursor: true,
        });
    } catch (e) {
        console.warn('Swiper failed to initialize:', e);
    }
}

/* --- Missions Horizontal Strip --- */
function scrollMissions(dir) {
    const strip = document.getElementById('missionsStrip');
    if (!strip) return;
    const card = strip.querySelector('.mission-card');
    const step = card ? card.offsetWidth + 24 : 300;
    strip.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
}

function initMissionsScroll() {
    const strip = document.getElementById('missionsStrip');
    if (!strip) return;
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const rect = strip.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const delta = window.scrollY - lastScroll;
            strip.scrollLeft += delta * 0.8;
        }
        lastScroll = window.scrollY;
    });
}

/* --- Magnetic Buttons --- */
function initMagneticButtons() {
    if (window.innerWidth < 768) return;

    const btns = document.querySelectorAll('.btn-magnetic');
    btns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });
}

/* --- Particles System --- */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.color = Math.random() > 0.85 ? '#FFD700' : '#555';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
            const force = (150 - dist) / 150;
            this.x -= (dx / dist) * force * 4;
            this.y -= (dy / dist) * force * 4;
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const particleCount = window.innerWidth < 768 ? 60 : 100;
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}

/* --- Cursor & Mouse Coordinates --- */
const dot = document.querySelector('.cursor-dot');
const outline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
    outline.animate({
        left: `${mouseX}px`,
        top: `${mouseY}px`
    }, { duration: 500, fill: "forwards" });

    if (e.target.closest('a, button, .mission-card, .faq-item, .belief-item, .leader-row, .blog-card')) {
        outline.style.width = '65px';
        outline.style.height = '65px';
        outline.style.background = 'rgba(255,215,0,0.15)';
        outline.style.borderColor = 'transparent';
    } else {
        outline.style.width = '45px';
        outline.style.height = '45px';
        outline.style.background = 'transparent';
        outline.style.borderColor = 'var(--gold)';
    }
});

/* --- Modal Functions --- */
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openPage(t, b) {
    document.getElementById('modalBody').innerHTML = `
        <h2 style="color:var(--gold); font-family:Cinzel; margin-bottom:var(--space-md); font-size:var(--text-2xl);">${t}</h2>
        <p style="color:#ccc; line-height:1.8; font-size:var(--text-base);">${b}</p>
    `;
    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openGallery(n) {
    openPage(n + " Gallery", `
        <div style="height:350px; background:linear-gradient(135deg, #1a1a1a, #0a0a0a); display:flex; align-items:center; justify-content:center; border-radius:15px; border:1px solid var(--border); color:#666;">
            <div style="text-align:center;">
                <i class="fas fa-images" style="font-size:3rem; margin-bottom:var(--space-md); color:var(--gold); opacity:0.5;"></i>
                <p>Gallery content coming soon</p>
            </div>
        </div>
    `);
}

/* --- Scroll Progress & Nav --- */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / height) * 100;
    progress.style.width = scrolled + "%";

    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

/* --- Close Modal on Outside Click --- */
document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) {
        closeModal();
    }
});

/* --- Escape Key Closes Modal & Menu --- */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        document.getElementById('mobileMenu').classList.remove('active');
    }
});
