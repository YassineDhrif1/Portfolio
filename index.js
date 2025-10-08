// Data for the portfolio projects
        const projects = [
            { id: 1, title: 'E-commerce Website', category: 'web-dev', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+1', description: 'A fully functional e-commerce platform with a modern and responsive design.', liveLink: '#', githubLink: '#' },
            { id: 2, title: 'Mobile App UI Kit', category: 'ui-ux', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+2', description: 'A comprehensive UI/UX kit for a social media mobile application.', liveLink: '#', githubLink: '#' },
            { id: 3, title: 'Chat Application', category: 'web-dev', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+3', description: 'A real-time chat application built with WebSocket technology.', liveLink: '#', githubLink: '#' },
            { id: 4, title: 'Photography Portfolio', category: 'ui-ux', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+4', description: 'A clean and elegant portfolio website for a professional photographer.', liveLink: '#', githubLink: '#' },
            { id: 5, title: 'Task Manager App', category: 'mobile', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+5', description: 'A simple and intuitive task manager mobile application.', liveLink: '#', githubLink: '#' },
            { id: 6, title: 'Data Visualization Dashboard', category: 'web-dev', image: 'https://placehold.co/600x400/1E252D/38B2AC?text=Project+6', description: 'An interactive dashboard for visualizing complex datasets.', liveLink: '#', githubLink: '#' }
        ];

        // Get DOM elements
        const navbar = document.getElementById('navbar');
        const themeToggle = document.getElementById('theme-toggle');
        const desktopThemeToggle = document.getElementById('desktop-theme-toggle');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('nav-links');
        const portfolioContainer = document.getElementById('portfolio-container');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const modal = document.getElementById('project-modal');
        const modalCloseBtn = document.querySelector('.modal-close-btn');

        // Function to render projects
        function renderProjects(category = 'all') {
            portfolioContainer.innerHTML = '';
            const filteredProjects = category === 'all' ? projects : projects.filter(p => p.category === category);

            filteredProjects.forEach(project => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card p-6 rounded-lg shadow-lg cursor-pointer transition-all duration-300 transform hover:scale-105';
                projectCard.dataset.id = project.id;
                projectCard.innerHTML = `
                    <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover rounded-md mb-4">
                    <h3 class="text-xl font-bold mb-2 text-accent-color">${project.title}</h3>
                    <p class="text-secondary-accent">${project.description}</p>
                `;
                portfolioContainer.appendChild(projectCard);
            });
        }

        // Function to open modal with project data
        function openModal(project) {
            document.getElementById('modal-title').textContent = project.title;
            document.getElementById('modal-category').textContent = `Category: ${project.category}`;
            document.getElementById('modal-image').src = project.image;
            document.getElementById('modal-description').textContent = project.description;
            document.getElementById('modal-live-link').href = project.liveLink;
            document.getElementById('modal-github-link').href = project.githubLink;
            modal.classList.add('is-open');
        }

        // Event listeners
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
                navbar.classList.remove('navbar-initial');
            } else {
                navbar.classList.add('navbar-initial');
                navbar.classList.remove('navbar-scrolled');
            }
        });

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            themeToggle.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
        });

        desktopThemeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            desktopThemeToggle.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
        });

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('is-open');
        });

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to the clicked button
                btn.classList.add('active');
                renderProjects(btn.dataset.filter);
            });
        });

        // Use event delegation for project cards
        portfolioContainer.addEventListener('click', (e) => {
            const projectCard = e.target.closest('.project-card');
            if (projectCard) {
                const projectId = parseInt(projectCard.dataset.id);
                const project = projects.find(p => p.id === projectId);
                if (project) {
                    openModal(project);
                }
            }
        });

        modalCloseBtn.addEventListener('click', () => {
            modal.classList.remove('is-open');
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('is-open');
            }
        });

        // Initialize projects on page load
        document.addEventListener('DOMContentLoaded', () => {
            renderProjects();
        });

        // Scroll Animation Observer
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animated-section').forEach(section => {
            observer.observe(section);
        });
        document.querySelectorAll('.hero-title, .hero-subtitle').forEach(element => {
            observer.observe(element);
        });

        // Canvas Bubble Background
        const canvas = document.getElementById('bubbles-canvas');
        const ctx = canvas.getContext('2d');
        let bubbles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            bubbles = [];
            for (let i = 0; i < 50; i++) {
                bubbles.push(new Bubble());
            }
        }

        class Bubble {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.radius = Math.random() * 5 + 1;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.color = `rgba(56, 178, 172, ${Math.random() * 0.3 + 0.1})`;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
        }
        
        function animateBubbles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            bubbles.forEach(bubble => {
                bubble.update();
                bubble.draw();
            });
            requestAnimationFrame(animateBubbles);
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateBubbles();

const downloadCvBtn = document.getElementById('download-cv-btn');
downloadCvBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = this.href;
    link.download = this.download;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});