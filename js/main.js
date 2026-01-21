/**
 * Daniel Villanueva - Personal Website
 * Main JavaScript file
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const themeToggle = document.getElementById('theme-toggle');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const contactForm = document.getElementById('contact-form');
    const header = document.querySelector('.header');

    // ============================================
    // Theme Management
    // ============================================
    const ThemeManager = {
        STORAGE_KEY: 'theme-preference',

        init() {
            // Check for saved preference or system preference
            const savedTheme = localStorage.getItem(this.STORAGE_KEY);
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

            if (savedTheme) {
                this.setTheme(savedTheme);
            } else if (systemPrefersDark) {
                this.setTheme('dark');
            }

            // Listen for system theme changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(this.STORAGE_KEY)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });

            // Toggle button event
            themeToggle?.addEventListener('click', () => this.toggle());
        },

        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(this.STORAGE_KEY, theme);
        },

        toggle() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
        }
    };

    // ============================================
    // Mobile Navigation
    // ============================================
    const MobileNav = {
        init() {
            navToggle?.addEventListener('click', () => this.toggle());

            // Close menu when clicking a link
            navLinks.forEach(link => {
                link.addEventListener('click', () => this.close());
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') this.close();
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navMenu?.contains(e.target) && !navToggle?.contains(e.target)) {
                    this.close();
                }
            });
        },

        toggle() {
            navToggle?.classList.toggle('active');
            navMenu?.classList.toggle('active');
            document.body.style.overflow = navMenu?.classList.contains('active') ? 'hidden' : '';
        },

        close() {
            navToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // ============================================
    // Header Scroll Effects
    // ============================================
    const HeaderEffects = {
        lastScrollY: 0,
        ticking: false,

        init() {
            window.addEventListener('scroll', () => this.onScroll(), { passive: true });
        },

        onScroll() {
            this.lastScrollY = window.scrollY;

            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.update();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        },

        update() {
            // Add shadow when scrolled
            if (this.lastScrollY > 10) {
                header?.classList.add('scrolled');
            } else {
                header?.classList.remove('scrolled');
            }
        }
    };

    // ============================================
    // Smooth Scroll
    // ============================================
    const SmoothScroll = {
        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const href = anchor.getAttribute('href');
                    if (href === '#') return;

                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }
    };

    // ============================================
    // Active Section Highlighting
    // ============================================
    const ActiveSection = {
        sections: [],

        init() {
            this.sections = document.querySelectorAll('section[id]');

            const options = {
                rootMargin: '-20% 0px -80% 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.setActive(entry.target.id);
                    }
                });
            }, options);

            this.sections.forEach(section => observer.observe(section));
        },

        setActive(id) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    // ============================================
    // Contact Form
    // ============================================
    const ContactForm = {
        init() {
            contactForm?.addEventListener('submit', (e) => this.handleSubmit(e));
        },

        async handleSubmit(e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            try {
                // Here you would typically send the data to a backend service
                // For now, we'll simulate a successful submission
                await this.simulateSubmission(data);

                this.showMessage('Mensaje enviado correctamente. Te contactare pronto!', 'success');
                contactForm.reset();
            } catch (error) {
                this.showMessage('Hubo un error al enviar el mensaje. Por favor intenta de nuevo.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        },

        simulateSubmission(data) {
            // Simulate network request
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    console.log('Form data:', data);
                    // For demo purposes, always resolve
                    resolve();
                }, 1500);
            });
        },

        showMessage(message, type) {
            // Remove existing message
            const existingMessage = document.querySelector('.form-message');
            existingMessage?.remove();

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = `form-message form-message--${type}`;
            messageEl.textContent = message;
            messageEl.style.cssText = `
                padding: 1rem;
                margin-top: 1rem;
                border-radius: 8px;
                font-size: 0.875rem;
                background: ${type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)'};
                color: ${type === 'success' ? '#16a34a' : '#dc2626'};
                border: 1px solid ${type === 'success' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
            `;

            contactForm.appendChild(messageEl);

            // Auto-remove after 5 seconds
            setTimeout(() => messageEl.remove(), 5000);
        }
    };

    // ============================================
    // Intersection Observer Animations
    // ============================================
    const ScrollAnimations = {
        init() {
            const animatedElements = document.querySelectorAll(
                '.expertise__card, .post-card, .project-card, .about__content, .stat'
            );

            const options = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            animatedElements.forEach((el, index) => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
                observer.observe(el);
            });
        }
    };

    // Add CSS for animated elements
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        .header.scrolled {
            box-shadow: var(--shadow-md);
        }

        .nav__link.active {
            color: var(--color-text);
        }

        .nav__link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // Substack Feed Integration
    // ============================================
    const SubstackFeed = {
        SUBSTACK_URL: 'danielvmv.substack.com',
        CORS_PROXY: 'https://api.allorigins.win/raw?url=',
        MAX_POSTS: 3,
        container: null,

        async init() {
            this.container = document.getElementById('substack-posts');
            if (!this.container) return;

            this.showLoading();

            try {
                const posts = await this.fetchPosts();
                if (posts.length > 0) {
                    this.renderPosts(posts);
                } else {
                    this.showEmpty();
                }
            } catch (error) {
                console.error('Error fetching Substack posts:', error);
                this.showFallback();
            }
        },

        async fetchPosts() {
            const feedUrl = `https://${this.SUBSTACK_URL}/feed`;
            const proxyUrl = `${this.CORS_PROXY}${encodeURIComponent(feedUrl)}`;

            const response = await fetch(proxyUrl);
            if (!response.ok) throw new Error('Failed to fetch RSS feed');

            const xmlText = await response.text();
            return this.parseRSS(xmlText);
        },

        parseRSS(xmlText) {
            const parser = new DOMParser();
            const xml = parser.parseFromString(xmlText, 'text/xml');

            // Check for parse errors
            const parseError = xml.querySelector('parsererror');
            if (parseError) throw new Error('Invalid RSS feed');

            const items = xml.querySelectorAll('item');
            const posts = [];

            items.forEach((item, index) => {
                if (index >= this.MAX_POSTS) return;

                const title = item.querySelector('title')?.textContent || 'Sin titulo';
                const link = item.querySelector('link')?.textContent || `https://${this.SUBSTACK_URL}`;
                const pubDate = item.querySelector('pubDate')?.textContent;
                const description = item.querySelector('description')?.textContent || '';

                // Extract text from HTML description
                const excerpt = this.extractExcerpt(description);

                // Format date
                const date = pubDate ? this.formatDate(new Date(pubDate)) : '';

                posts.push({ title, link, date, excerpt });
            });

            return posts;
        },

        extractExcerpt(html) {
            // Create temporary element to parse HTML
            const temp = document.createElement('div');
            temp.innerHTML = html;

            // Get text content and limit length
            let text = temp.textContent || temp.innerText || '';
            text = text.trim().replace(/\s+/g, ' ');

            // Limit to ~150 characters
            if (text.length > 150) {
                text = text.substring(0, 150).trim() + '...';
            }

            return text;
        },

        formatDate(date) {
            if (isNaN(date.getTime())) return '';

            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return date.toLocaleDateString('es-ES', options);
        },

        showLoading() {
            this.container.innerHTML = `
                <article class="post-card post-card--loading">
                    <div class="post-card__skeleton"></div>
                    <div class="post-card__skeleton post-card__skeleton--title"></div>
                    <div class="post-card__skeleton post-card__skeleton--text"></div>
                    <div class="post-card__skeleton post-card__skeleton--text"></div>
                </article>
            `;
        },

        renderPosts(posts) {
            this.container.innerHTML = posts.map(post => `
                <article class="post-card">
                    <span class="post-card__date">${post.date}</span>
                    <h3 class="post-card__title">${this.escapeHtml(post.title)}</h3>
                    <p class="post-card__excerpt">${this.escapeHtml(post.excerpt)}</p>
                    <a href="${post.link}" class="post-card__link" target="_blank" rel="noopener">
                        Leer mas
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </article>
            `).join('');
        },

        showEmpty() {
            this.container.innerHTML = `
                <article class="post-card post-card--empty">
                    <div class="post-card__icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1m2 13a2 2 0 0 1-2-2V7m2 13a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2m-4-3H9M7 16h6M7 12h10"/>
                        </svg>
                    </div>
                    <h3 class="post-card__title">Proximamente</h3>
                    <p class="post-card__excerpt">
                        Estoy preparando contenido sobre Conversational AI,
                        producto y tecnologia. Suscribete para no perderte nada.
                    </p>
                    <a href="https://${this.SUBSTACK_URL}" class="post-card__link" target="_blank" rel="noopener">
                        Suscribirse a Substack
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </article>
            `;
        },

        showFallback() {
            this.container.innerHTML = `
                <article class="post-card">
                    <span class="post-card__date">Substack</span>
                    <h3 class="post-card__title">Mis articulos en Substack</h3>
                    <p class="post-card__excerpt">
                        Visita mi Substack para leer mis publicaciones sobre
                        Conversational AI, producto y tecnologia.
                    </p>
                    <a href="https://${this.SUBSTACK_URL}" class="post-card__link" target="_blank" rel="noopener">
                        Visitar Substack
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </article>
            `;
        },

        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
    };

    // ============================================
    // Initialize Everything
    // ============================================
    function init() {
        ThemeManager.init();
        MobileNav.init();
        HeaderEffects.init();
        SmoothScroll.init();
        ActiveSection.init();
        ContactForm.init();
        ScrollAnimations.init();
        SubstackFeed.init();

        console.log('Daniel Villanueva - Personal Website initialized');
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

// ============================================
// Easter Egg - Console Greeting
// ============================================
Object.defineProperty(window, 'hola', {
    get: function() {
        console.log('%c Hola! ',
            'background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;'
        );
        console.log('%cMe alegra que explores la consola.',
            'color: #7c3aed; font-size: 14px; margin-top: 8px;'
        );
        console.log(`%c
La Conversational AI no es solo tecnologia,
es el arte de disenar dialogos que conectan.

Cada mensaje es una oportunidad de entender,
cada respuesta una chance de generar valor.

El futuro de la comunicacion no es hablar MAS,
es hablar MEJOR.

- Daniel
        `, 'color: #666; font-size: 12px; line-height: 1.6;');
        console.log('%cPD: Escribe "secreto" para mas...',
            'color: #888; font-size: 11px; font-style: italic;'
        );
        return '👋';
    }
});

Object.defineProperty(window, 'secreto', {
    get: function() {
        console.log('%c🤖 El verdadero secreto del Conversational AI:',
            'font-size: 16px; font-weight: bold; color: #2563eb;'
        );
        console.log(`%c
No es el NLP, ni los LLMs, ni la tecnologia.

Es entender que detras de cada "usuario"
hay una persona con una necesidad real.

Los mejores chatbots no son los mas inteligentes,
son los que hacen sentir escuchado al otro.

Disenar conversaciones es disenar empatia.
        `, 'color: #666; font-size: 12px; line-height: 1.8;');
        console.log('%c¿Hablamos? → danielvmv.substack.com',
            'background: #f0f0f0; padding: 8px 12px; border-radius: 4px; color: #333;'
        );
        return '🎯';
    }
});
