/* ===================================================
   John V Jsohy — Portfolio • script.js
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- PRELOADER ---------- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('hidden'), 1200);
    });

    /* ---------- CUSTOM CURSOR ---------- */
    const cursorGlow = document.getElementById('cursorGlow');
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');
    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursorDot.style.left = mx + 'px';
        cursorDot.style.top = my + 'px';
        cursorGlow.style.left = mx + 'px';
        cursorGlow.style.top = my + 'px';
    });

    function animateCursor() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        cursor.style.left = cx + 'px';
        cursor.style.top = cy + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .tag, .funfact-card, .gallery-item').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    /* ---------- THEME TOGGLE ---------- */
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    /* ---------- SCROLL PROGRESS ---------- */
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const st = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = (st / max * 100) + '%';
    });

    /* ---------- NAVBAR ---------- */
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const st = window.scrollY + 150;
        sections.forEach(sec => {
            const top = sec.offsetTop, h = sec.offsetHeight, id = sec.getAttribute('id');
            if (st >= top && st < top + h) {
                navLinks.forEach(l => l.classList.remove('active'));
                document.querySelector(`.nav-link[data-section="${id}"]`)?.classList.add('active');
            }
        });
    });

    /* ---------- PARTICLE CANVAS ---------- */
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 70;

    function resizeCanvas() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(108,92,231,${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        // Draw lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(108,92,231,${0.08 * (1 - dist / 120)})`;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* ---------- TYPED TEXT ---------- */
    const phrases = [
        'Founder & CEO of Pyraxis 🚀',
        'Global Digital Fest Champion 🏆',
        'District Rifle Shooting Winner 🎯',
        'AI/ML Certified — IIT Madras 🤖',
        'National Digital Fest Participant 🇮🇳',
        'Karate Competitor 🥋'
    ];
    const typedEl = document.getElementById('typed-text');
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function typeEffect() {
        const current = phrases[phraseIdx];
        typedEl.textContent = current.substring(0, charIdx);
        if (!deleting) {
            charIdx++;
            if (charIdx > current.length) { deleting = true; setTimeout(typeEffect, 2000); return; }
        } else {
            charIdx--;
            if (charIdx < 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; setTimeout(typeEffect, 500); return; }
        }
        setTimeout(typeEffect, deleting ? 30 : 80);
    }
    setTimeout(typeEffect, 1500);

    /* ---------- SCROLL REVEAL ---------- */
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => entry.target.classList.add('revealed'), parseInt(delay));
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObs.observe(el));

    /* ---------- COUNTER ANIMATION ---------- */
    const counters = document.querySelectorAll('.stat-number');
    let countersDone = false;
    const counterObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !countersDone) {
            countersDone = true;
            counters.forEach(c => {
                const target = +c.getAttribute('data-target');
                const dur = 2000, step = 30;
                let val = 0;
                const inc = target / (dur / step);
                const timer = setInterval(() => {
                    val += inc;
                    if (val >= target) { val = target; clearInterval(timer); }
                    c.textContent = Math.round(val);
                }, step);
            });
        }
    }, { threshold: 0.5 });
    if (counters.length) counterObs.observe(counters[0]);

    /* ---------- SKILL BARS ---------- */
    const skillBars = document.querySelectorAll('.skill-fill');
    const skillObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const w = entry.target.getAttribute('data-width');
                entry.target.style.width = w + '%';
            }
        });
    }, { threshold: 0.3 });
    skillBars.forEach(b => skillObs.observe(b));

    /* ---------- TAG STAGGER ---------- */
    const tags = document.querySelectorAll('.tag');
    const tagObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tagEls = entry.target.querySelectorAll('.tag');
                tagEls.forEach((t, i) => {
                    setTimeout(() => { t.style.opacity = '1'; t.style.transform = 'translateY(0)'; }, i * 60);
                });
            }
        });
    }, { threshold: 0.2 });
    const tagCloud = document.querySelector('.tag-cloud');
    if (tagCloud) {
        tags.forEach(t => { t.style.opacity = '0'; t.style.transform = 'translateY(20px)'; t.style.transition = 'all 0.4s ease'; });
        tagObs.observe(tagCloud);
    }

    /* ---------- SPOTLIGHT CARDS ---------- */
    document.querySelectorAll('.spotlight-card').forEach(card => {
        const spot = card.querySelector('.spotlight');
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            spot.style.left = (e.clientX - rect.left) + 'px';
            spot.style.top = (e.clientY - rect.top) + 'px';
        });
    });

    /* ---------- TEXT SCRAMBLE ---------- */
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.original = el.textContent;
            this.chars = '!<>-_\\/[]{}—=+*^?#________';
        }
        scramble() {
            const length = this.original.length;
            let iterations = 0;
            const interval = setInterval(() => {
                this.el.textContent = this.original.split('').map((ch, i) => {
                    if (i < iterations) return this.original[i];
                    return this.chars[Math.floor(Math.random() * this.chars.length)];
                }).join('');
                iterations += 1 / 2;
                if (iterations >= length) {
                    this.el.textContent = this.original;
                    clearInterval(interval);
                }
            }, 30);
        }
    }

    document.querySelectorAll('.text-scramble').forEach(el => {
        const ts = new TextScramble(el);
        el.addEventListener('mouseenter', () => ts.scramble());
    });

    /* ---------- MAGNETIC BUTTONS ---------- */
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    /* ---------- TESTIMONIAL SLIDER ---------- */
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testDots');
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    let testIdx = 0;

    if (cards.length) {
        // Create dots
        cards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('test-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.test-dot');

        function goToSlide(idx) {
            testIdx = idx;
            track.style.transform = `translateX(-${idx * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        }

        document.getElementById('testPrev').addEventListener('click', () => {
            goToSlide((testIdx - 1 + cards.length) % cards.length);
        });
        document.getElementById('testNext').addEventListener('click', () => {
            goToSlide((testIdx + 1) % cards.length);
        });

        // Auto-slide
        setInterval(() => goToSlide((testIdx + 1) % cards.length), 5000);
    }

    /* ---------- CONTACT FORM ---------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"] span');
            const origText = btn.textContent;
            btn.textContent = 'Sending...';

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            try {
                await fetch('https://formsubmit.co/ajax/johnvjoshy@gmail.com', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                btn.textContent = '✓ Message Sent!';
                contactForm.reset();
            } catch (error) {
                btn.textContent = '✗ Error! Try again';
            }
            
            setTimeout(() => { btn.textContent = origText; }, 3000);
        });
    }

    /* ---------- BACK TO TOP ---------- */
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- KONAMI CODE EASTER EGG ---------- */
    const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];
    let konamiIdx = 0;

    document.addEventListener('keydown', e => {
        if (e.key === konamiCode[konamiIdx]) {
            konamiIdx++;
            if (konamiIdx === konamiCode.length) {
                konamiIdx = 0;
                triggerEmojiRain();
            }
        } else {
            konamiIdx = 0;
        }
    });

    function triggerEmojiRain() {
        const container = document.getElementById('emojiRain');
        const emojis = ['🎉','🏆','⚽','🎨','👑','🌟','💛','🎓','✨','🚀','🔥','💎'];
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const drop = document.createElement('div');
                drop.classList.add('emoji-drop');
                drop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                drop.style.left = Math.random() * 100 + 'vw';
                drop.style.animationDuration = (2 + Math.random() * 2) + 's';
                drop.style.fontSize = (1.2 + Math.random() * 1.5) + 'rem';
                container.appendChild(drop);
                setTimeout(() => drop.remove(), 4000);
            }, i * 50);
        }
    }

    /* ---------- 3D TILT ON CARDS ---------- */
    document.querySelectorAll('.achievement-card, .glass-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* ---------- SMOOTH SCROLL FOR NAV LINKS ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
