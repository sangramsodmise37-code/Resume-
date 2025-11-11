// ===== PORTFOLIO DOWNLOAD MANAGER =====

// Import JSZip library (will be loaded via CDN)
// <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>

class PortfolioDownloadManager {
    constructor() {
        this.userInfo = {
            name: 'Your Name',
            title: 'Full Stack Developer',
            email: 'your.email@example.com',
            phone: '+1 (555) 123-4567',
            location: 'Your City, Your Country',
            description: 'I create beautiful, responsive websites and applications that provide excellent user experiences. Passionate about clean code and innovative solutions.',
            github: 'https://github.com/yourusername',
            linkedin: 'https://linkedin.com/in/yourprofile',
            twitter: 'https://twitter.com/yourhandle',
            website: 'https://yourwebsite.com'
        };
        this.skills = [
            { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js'] },
            { category: 'Backend', items: ['Node.js', 'Python', 'MongoDB', 'Express.js', 'PHP'] },
            { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Responsive Design', 'API Development'] }
        ];
        this.projects = [
            {
                name: 'E-Commerce Platform',
                description: 'A full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin panel.',
                image: 'https://via.placeholder.com/400x250/4285fa/ffffff?text=E-Commerce+App',
                liveUrl: '#',
                githubUrl: '#',
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe']
            },
            {
                name: 'Task Management System',
                description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
                image: 'https://via.placeholder.com/400x250/34a853/ffffff?text=Task+Manager',
                liveUrl: '#',
                githubUrl: '#',
                technologies: ['Vue.js', 'Firebase', 'Socket.io', 'CSS3']
            }
        ];
    }

    // Show customization modal
    showCustomizationModal() {
        const modal = this.createCustomizationModal();
        document.body.appendChild(modal);
        
        // Show modal with animation
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }

    // Create customization modal
    createCustomizationModal() {
        const modal = document.createElement('div');
        modal.className = 'download-modal';
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Customize Your Portfolio</h2>
                    <button class="modal-close" onclick="this.closest('.download-modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <form id="portfolioCustomizationForm">
                        <div class="form-section">
                            <h3>Personal Information</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="userName">Full Name *</label>
                                    <input type="text" id="userName" value="${this.userInfo.name}" required>
                                </div>
                                <div class="form-group">
                                    <label for="userTitle">Professional Title *</label>
                                    <input type="text" id="userTitle" value="${this.userInfo.title}" required>
                                </div>
                                <div class="form-group">
                                    <label for="userEmail">Email *</label>
                                    <input type="email" id="userEmail" value="${this.userInfo.email}" required>
                                </div>
                                <div class="form-group">
                                    <label for="userPhone">Phone</label>
                                    <input type="tel" id="userPhone" value="${this.userInfo.phone}">
                                </div>
                                <div class="form-group">
                                    <label for="userLocation">Location</label>
                                    <input type="text" id="userLocation" value="${this.userInfo.location}">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label for="userDescription">Professional Description</label>
                                <textarea id="userDescription" rows="3">${this.userInfo.description}</textarea>
                            </div>
                        </div>

                        <div class="form-section">
                            <h3>Social Links</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="userGithub">GitHub URL</label>
                                    <input type="url" id="userGithub" value="${this.userInfo.github}">
                                </div>
                                <div class="form-group">
                                    <label for="userLinkedin">LinkedIn URL</label>
                                    <input type="url" id="userLinkedin" value="${this.userInfo.linkedin}">
                                </div>
                                <div class="form-group">
                                    <label for="userTwitter">Twitter URL</label>
                                    <input type="url" id="userTwitter" value="${this.userInfo.twitter}">
                                </div>
                                <div class="form-group">
                                    <label for="userWebsite">Website URL</label>
                                    <input type="url" id="userWebsite" value="${this.userInfo.website}">
                                </div>
                            </div>
                        </div>

                        <div class="form-section">
                            <h3>Color Theme</h3>
                            <div class="color-themes">
                                <div class="theme-option" data-theme="blue">
                                    <div class="theme-preview">
                                        <span style="background: #4285fa;"></span>
                                        <span style="background: #34a853;"></span>
                                        <span style="background: #fbbc04;"></span>
                                    </div>
                                    <span>Blue (Default)</span>
                                </div>
                                <div class="theme-option" data-theme="purple">
                                    <div class="theme-preview">
                                        <span style="background: #9c27b0;"></span>
                                        <span style="background: #e91e63;"></span>
                                        <span style="background: #ff9800;"></span>
                                    </div>
                                    <span>Purple</span>
                                </div>
                                <div class="theme-option" data-theme="green">
                                    <div class="theme-preview">
                                        <span style="background: #4caf50;"></span>
                                        <span style="background: #2196f3;"></span>
                                        <span style="background: #ff5722;"></span>
                                    </div>
                                    <span>Green</span>
                                </div>
                                <div class="theme-option" data-theme="orange">
                                    <div class="theme-preview">
                                        <span style="background: #ff9800;"></span>
                                        <span style="background: #3f51b5;"></span>
                                        <span style="background: #e91e63;"></span>
                                    </div>
                                    <span>Orange</span>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
                
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="this.closest('.download-modal').remove()">
                        Cancel
                    </button>
                    <button type="button" class="btn btn-primary" onclick="portfolioDownloader.processDownload()">
                        <i class="fas fa-download"></i>
                        Download Portfolio
                    </button>
                </div>
            </div>
        `;

        // Add event listeners
        this.addModalEventListeners(modal);
        
        return modal;
    }

    // Add event listeners to modal
    addModalEventListeners(modal) {
        // Theme selection
        const themeOptions = modal.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', function() {
                themeOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
            });
        });

        // Select default theme
        modal.querySelector('.theme-option[data-theme="blue"]').classList.add('selected');

        // Close modal on backdrop click
        const backdrop = modal.querySelector('.modal-backdrop');
        backdrop.addEventListener('click', () => {
            modal.remove();
        });
    }

    // Process download with customizations
    async processDownload() {
        try {
            // Show loading state
            const downloadBtn = document.querySelector('.modal-footer .btn-primary');
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            downloadBtn.disabled = true;

            // Collect form data
            this.collectFormData();

            // Generate files
            const files = await this.generateFiles();

            // Create ZIP
            await this.createAndDownloadZip(files);

            // Show success message
            this.showSuccessMessage();

            // Close modal
            document.querySelector('.download-modal').remove();

        } catch (error) {
            console.error('Download error:', error);
            this.showErrorMessage('Failed to generate download. Please try again.');
        }
    }

    // Collect form data
    collectFormData() {
        const form = document.getElementById('portfolioCustomizationForm');
        const formData = new FormData(form);
        
        // Update user info
        this.userInfo.name = document.getElementById('userName').value || this.userInfo.name;
        this.userInfo.title = document.getElementById('userTitle').value || this.userInfo.title;
        this.userInfo.email = document.getElementById('userEmail').value || this.userInfo.email;
        this.userInfo.phone = document.getElementById('userPhone').value || this.userInfo.phone;
        this.userInfo.location = document.getElementById('userLocation').value || this.userInfo.location;
        this.userInfo.description = document.getElementById('userDescription').value || this.userInfo.description;
        this.userInfo.github = document.getElementById('userGithub').value || this.userInfo.github;
        this.userInfo.linkedin = document.getElementById('userLinkedin').value || this.userInfo.linkedin;
        this.userInfo.twitter = document.getElementById('userTwitter').value || this.userInfo.twitter;
        this.userInfo.website = document.getElementById('userWebsite').value || this.userInfo.website;

        // Get selected theme
        const selectedTheme = document.querySelector('.theme-option.selected').dataset.theme;
        this.selectedTheme = selectedTheme;
    }

    // Generate all files
    async generateFiles() {
        const files = {};

        // Generate HTML
        files['index.html'] = this.generateHTML();
        
        // Generate CSS
        files['style.css'] = this.generateCSS();
        
        // Generate JavaScript
        files['script.js'] = this.generateJS();
        
        // Generate README
        files['README.md'] = this.generateREADME();

        // Generate package.json
        files['package.json'] = this.generatePackageJSON();

        return files;
    }

    // Generate customized HTML
    generateHTML() {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.userInfo.name} - Portfolio</title>
    <meta name="description" content="${this.userInfo.description}">
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <a href="#home">Portfolio</a>
            </div>
            <ul class="nav-menu" id="nav-menu">
                <li class="nav-item"><a href="#home" class="nav-link">Home</a></li>
                <li class="nav-item"><a href="#about" class="nav-link">About</a></li>
                <li class="nav-item"><a href="#skills" class="nav-link">Skills</a></li>
                <li class="nav-item"><a href="#projects" class="nav-link">Projects</a></li>
                <li class="nav-item"><a href="#contact" class="nav-link">Contact</a></li>
            </ul>
            <div class="nav-toggle" id="nav-toggle">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="hero-container">
            <div class="hero-content">
                <h1 class="hero-title">
                    Hi, I'm <span class="highlight">${this.userInfo.name}</span>
                </h1>
                <h2 class="hero-subtitle">${this.userInfo.title}</h2>
                <p class="hero-description">${this.userInfo.description}</p>
                <div class="hero-buttons">
                    <a href="#projects" class="btn btn-primary">View My Work</a>
                    <a href="#contact" class="btn btn-outline">Get In Touch</a>
                </div>
            </div>
            <div class="hero-image">
                <div class="hero-img-container">
                    <img src="https://via.placeholder.com/400x400/4285fa/ffffff?text=${this.userInfo.name.split(' ').map(n => n[0]).join('')}" alt="${this.userInfo.name}">
                </div>
            </div>
        </div>
        <div class="scroll-indicator">
            <a href="#about"><i class="fas fa-chevron-down"></i></a>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">About Me</h2>
                <p class="section-subtitle">Get to know me better</p>
            </div>
            <div class="about-content">
                <div class="about-text">
                    <h3>Hello! I'm a passionate developer</h3>
                    <p>${this.userInfo.description}</p>
                    <p>My journey in tech started with a curiosity about how websites work, and it has evolved into a passion for creating seamless digital experiences. I'm always eager to learn new technologies and take on challenging projects.</p>
                    <div class="about-stats">
                        <div class="stat">
                            <h4>50+</h4>
                            <p>Projects Completed</p>
                        </div>
                        <div class="stat">
                            <h4>3+</h4>
                            <p>Years Experience</p>
                        </div>
                        <div class="stat">
                            <h4>25+</h4>
                            <p>Happy Clients</p>
                        </div>
                    </div>
                </div>
                <div class="about-image">
                    <img src="https://via.placeholder.com/500x600/667eea/ffffff?text=About+${this.userInfo.name.split(' ')[0]}" alt="About ${this.userInfo.name}">
                </div>
            </div>
        </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="skills">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">My Skills</h2>
                <p class="section-subtitle">Technologies I work with</p>
            </div>
            <div class="skills-grid">
                ${this.skills.map(category => `
                <div class="skill-category">
                    <h3>${category.category}</h3>
                    <div class="skill-items">
                        ${category.items.map(skill => `
                        <div class="skill-item">
                            <i class="fas fa-code"></i>
                            <span>${skill}</span>
                        </div>
                        `).join('')}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="projects">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">My Projects</h2>
                <p class="section-subtitle">Some of my recent work</p>
            </div>
            <div class="projects-grid">
                ${this.projects.map(project => `
                <div class="project-card">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.name}">
                        <div class="project-overlay">
                            <div class="project-links">
                                <a href="${project.liveUrl}" class="project-link" title="View Live">
                                    <i class="fas fa-external-link-alt"></i>
                                </a>
                                <a href="${project.githubUrl}" class="project-link" title="View Code">
                                    <i class="fab fa-github"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>${project.name}</h3>
                        <p>${project.description}</p>
                        <div class="project-tech">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Get In Touch</h2>
                <p class="section-subtitle">Let's work together</p>
            </div>
            <div class="contact-content">
                <div class="contact-info">
                    <h3>Let's discuss your project</h3>
                    <p>I'm always interested in new opportunities and exciting projects. Whether you have a project in mind or just want to chat, feel free to reach out!</p>
                    
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <h4>Email</h4>
                            <p>${this.userInfo.email}</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <h4>Phone</h4>
                            <p>${this.userInfo.phone}</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <h4>Location</h4>
                            <p>${this.userInfo.location}</p>
                        </div>
                    </div>

                    <div class="social-links">
                        <a href="${this.userInfo.linkedin}" class="social-link" title="LinkedIn">
                            <i class="fab fa-linkedin"></i>
                        </a>
                        <a href="${this.userInfo.github}" class="social-link" title="GitHub">
                            <i class="fab fa-github"></i>
                        </a>
                        <a href="${this.userInfo.twitter}" class="social-link" title="Twitter">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="${this.userInfo.website}" class="social-link" title="Website">
                            <i class="fas fa-globe"></i>
                        </a>
                    </div>
                </div>

                <div class="contact-form">
                    <form id="contactForm">
                        <div class="form-group">
                            <input type="text" id="name" name="name" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <input type="email" id="email" name="email" placeholder="Your Email" required>
                        </div>
                        <div class="form-group">
                            <input type="text" id="subject" name="subject" placeholder="Subject" required>
                        </div>
                        <div class="form-group">
                            <textarea id="message" name="message" rows="6" placeholder="Your Message" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary btn-full">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-text">
                    <p>&copy; 2024 ${this.userInfo.name}. All rights reserved.</p>
                    <p>Built with ❤️ using HTML, CSS, and JavaScript</p>
                </div>
                <div class="footer-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
    }

    // Generate CSS with theme
    async generateCSS() {
        const themeColors = {
            blue: {
                primary: '#4285fa',
                secondary: '#34a853',
                accent: '#fbbc04'
            },
            purple: {
                primary: '#9c27b0',
                secondary: '#e91e63',
                accent: '#ff9800'
            },
            green: {
                primary: '#4caf50',
                secondary: '#2196f3',
                accent: '#ff5722'
            },
            orange: {
                primary: '#ff9800',
                secondary: '#3f51b5',
                accent: '#e91e63'
            }
        };

        const colors = themeColors[this.selectedTheme || 'blue'];
        
        // Base CSS content
        const baseCSS = `/* ===== GENERATED PORTFOLIO CSS ===== */
/* Theme: ${this.selectedTheme || 'blue'} */

/* ===== GLOBAL STYLES ===== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: 'Poppins', sans-serif;
    line-height: 1.6;
    color: #333;
    overflow-x: hidden;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* ===== THEME COLORS ===== */
:root {
    --primary-color: ${colors.primary};
    --secondary-color: ${colors.secondary};
    --accent-color: ${colors.accent};
}

/* ===== NAVIGATION ===== */
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    z-index: 1000;
    transition: all 0.3s ease;
}

.navbar.scrolled {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
}

.nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
}

.nav-logo a {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--primary-color);
    text-decoration: none;
    transition: all 0.3s ease;
}

.nav-logo a:hover {
    transform: scale(1.05);
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-link {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    position: relative;
    transition: all 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
    color: var(--primary-color);
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary-color);
    transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-toggle {
    display: none;
    flex-direction: column;
    cursor: pointer;
    gap: 4px;
}

.nav-toggle .bar {
    width: 25px;
    height: 3px;
    background: #333;
    transition: all 0.3s ease;
}

/* ===== HERO SECTION ===== */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    color: white;
    position: relative;
    overflow: hidden;
}

.hero-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    position: relative;
    z-index: 1;
}

.hero-content {
    animation: slideInLeft 1s ease-out;
}

.hero-title {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    line-height: 1.1;
}

.highlight {
    background: linear-gradient(45deg, var(--accent-color), white);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.hero-subtitle {
    font-size: 1.5rem;
    color: #b8c6db;
    margin-bottom: 1.5rem;
    font-weight: 400;
}

.hero-description {
    font-size: 1.1rem;
    color: #e2e8f0;
    margin-bottom: 2.5rem;
    line-height: 1.7;
}

.hero-buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.hero-image {
    animation: slideInRight 1s ease-out;
    display: flex;
    justify-content: center;
    align-items: center;
}

.hero-img-container {
    position: relative;
    width: 350px;
    height: 350px;
    border-radius: 50%;
    overflow: hidden;
    border: 5px solid rgba(255, 255, 255, 0.2);
    animation: float 6s ease-in-out infinite;
}

.hero-img-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* ===== BUTTONS ===== */
.btn {
    display: inline-block;
    padding: 12px 30px;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s ease;
    border: 2px solid transparent;
    cursor: pointer;
    font-size: 1rem;
}

.btn-primary {
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    color: white;
    box-shadow: 0 4px 15px rgba(66, 133, 250, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(66, 133, 250, 0.4);
}

.btn-outline {
    background: transparent;
    color: white;
    border: 2px solid white;
}

.btn-outline:hover {
    background: white;
    color: var(--primary-color);
    transform: translateY(-2px);
}

/* ===== SECTIONS ===== */
.section-header {
    text-align: center;
    margin-bottom: 4rem;
}

.section-title {
    font-size: 2.5rem;
    color: #2c3e50;
    margin-bottom: 1rem;
    position: relative;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    border-radius: 2px;
}

.section-subtitle {
    font-size: 1.1rem;
    color: #7f8c8d;
}

/* ===== ABOUT SECTION ===== */
.about {
    padding: 100px 0;
    background: #f8f9fa;
}

.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.about-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin-top: 2rem;
}

.stat {
    text-align: center;
    padding: 1.5rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
}

.stat:hover {
    transform: translateY(-5px);
}

.stat h4 {
    font-size: 2rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

/* ===== SKILLS SECTION ===== */
.skills {
    padding: 100px 0;
    background: white;
}

.skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 3rem;
}

.skill-category {
    background: #f8f9fa;
    padding: 2.5rem;
    border-radius: 20px;
    text-align: center;
    transition: transform 0.3s ease;
    border: 2px solid transparent;
}

.skill-category:hover {
    transform: translateY(-10px);
    border-color: var(--primary-color);
    box-shadow: 0 20px 40px rgba(66, 133, 250, 0.1);
}

.skill-items {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 1.5rem;
}

.skill-item {
    background: white;
    padding: 1.5rem;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    text-align: center;
}

.skill-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.skill-item i {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
    display: block;
}

/* ===== PROJECTS SECTION ===== */
.projects {
    padding: 100px 0;
    background: #f8f9fa;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2.5rem;
}

.project-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.project-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
    border-color: var(--primary-color);
}

.project-image {
    position: relative;
    height: 250px;
    overflow: hidden;
}

.project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.project-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(66, 133, 250, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: all 0.3s ease;
}

.project-card:hover .project-overlay {
    opacity: 1;
}

.project-links {
    display: flex;
    gap: 1rem;
}

.project-link {
    width: 50px;
    height: 50px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-color);
    text-decoration: none;
    font-size: 1.2rem;
    transition: all 0.3s ease;
}

.project-content {
    padding: 2rem;
}

.tech-tag {
    background: #e3f2fd;
    color: #1976d2;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
}

/* ===== CONTACT SECTION ===== */
.contact {
    padding: 100px 0;
    background: white;
}

.contact-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 15px;
    transition: all 0.3s ease;
}

.contact-item:hover {
    background: #e3f2fd;
    transform: translateX(10px);
}

.contact-item i {
    font-size: 1.5rem;
    color: var(--primary-color);
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    border-radius: 50%;
}

.social-links {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
}

.social-link {
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    font-size: 1.2rem;
    transition: all 0.3s ease;
}

.social-link:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(66, 133, 250, 0.3);
}

/* ===== CONTACT FORM ===== */
.contact-form {
    background: #f8f9fa;
    padding: 2.5rem;
    border-radius: 20px;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 1rem 1.5rem;
    border: 2px solid #e9ecef;
    border-radius: 10px;
    font-size: 1rem;
    font-family: inherit;
    background: white;
    transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(66, 133, 250, 0.1);
}

/* ===== FOOTER ===== */
.footer {
    background: #2c3e50;
    color: white;
    padding: 2rem 0;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
}

.footer-links a {
    color: #bdc3c7;
    text-decoration: none;
    transition: color 0.3s ease;
}

.footer-links a:hover {
    color: var(--primary-color);
}

/* ===== ANIMATIONS ===== */
@keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-50px); }
    to { opacity: 1; transform: translateX(0); }
}

@keyframes slideInRight {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
}

@keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
}

/* ===== RESPONSIVE DESIGN ===== */
@media (max-width: 768px) {
    .nav-menu {
        position: fixed;
        left: -100%;
        top: 70px;
        flex-direction: column;
        background-color: rgba(255, 255, 255, 0.98);
        width: 100%;
        text-align: center;
        transition: 0.3s;
        box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
        padding: 2rem 0;
        gap: 0;
    }

    .nav-menu.active { left: 0; }
    .nav-menu li { margin: 1rem 0; }
    .nav-toggle { display: flex; }
    
    .hero-container {
        grid-template-columns: 1fr;
        gap: 2rem;
        text-align: center;
    }
    
    .hero-title { font-size: 2.5rem; }
    .about-content { grid-template-columns: 1fr; gap: 2rem; text-align: center; }
    .about-stats { grid-template-columns: 1fr; gap: 1rem; }
    .skills-grid { grid-template-columns: 1fr; gap: 2rem; }
    .projects-grid { grid-template-columns: 1fr; gap: 2rem; }
    .contact-content { grid-template-columns: 1fr; gap: 2rem; }
}

@media (max-width: 480px) {
    .hero-title { font-size: 2rem; }
    .section-title { font-size: 2rem; }
    .skill-items { grid-template-columns: 1fr 1fr; gap: 1rem; }
    .btn { width: 100%; max-width: 250px; }
}`;

        return baseCSS;
    }

    // Generate JavaScript
    generateJS() {
        return `// ===== PORTFOLIO JAVASCRIPT =====
// Generated for ${this.userInfo.name}'s Portfolio

// ===== GLOBAL VARIABLES =====
let currentSection = 'home';
let isScrolling = false;

// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const contactForm = document.getElementById('contactForm');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
    setupEventListeners();
    updateActiveNavLink();
});

// ===== MAIN INITIALIZATION FUNCTION =====
function initializePortfolio() {
    window.addEventListener('scroll', throttle(handleScroll, 10));
    window.addEventListener('resize', throttle(handleResize, 250));
    initializeScrollAnimations();
    console.log('${this.userInfo.name} Portfolio initialized successfully!');
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    navToggle.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });
    
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                smoothScrollTo(target);
            }
        });
    });
}

// ===== SCROLL HANDLING =====
function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    updateNavbarBackground(scrollTop);
    updateActiveNavLink();
}

function updateNavbarBackground(scrollTop) {
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    if (current !== currentSection) {
        currentSection = current;
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === \`#\${current}\`) {
                link.classList.add('active');
            }
        });
    }
}

// ===== MOBILE MENU FUNCTIONALITY =====
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== NAVIGATION LINK HANDLING =====
function handleNavLinkClick(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        smoothScrollTo(targetSection);
        closeMobileMenu();
    }
}

// ===== SMOOTH SCROLLING =====
function smoothScrollTo(target) {
    const targetPosition = target.offsetTop - 70;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;
    
    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

// Easing function for smooth scroll
function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                if (entry.target.classList.contains('stat')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.stat, .skill-item, .project-card, .contact-item');
    animateElements.forEach(el => observer.observe(el));
}

// ===== COUNTER ANIMATION =====
function animateCounter(element) {
    const counter = element.querySelector('h4');
    if (!counter || counter.classList.contains('animated')) return;
    
    const target = parseInt(counter.textContent);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        counter.textContent = Math.floor(current) + '+';
        
        if (current >= target) {
            counter.textContent = target + '+';
            counter.classList.add('animated');
            clearInterval(timer);
        }
    }, 16);
}

// ===== CONTACT FORM HANDLING =====
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formObject = {};
    
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    if (!validateContactForm(formObject)) {
        return;
    }
    
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission - replace with actual form handling
    setTimeout(() => {
        showMessage('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// ===== FORM VALIDATION =====
function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject || data.subject.trim().length < 5) {
        errors.push('Subject must be at least 5 characters long');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    if (errors.length > 0) {
        showMessage(errors.join('. '), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return emailRegex.test(email);
}

// ===== MESSAGE DISPLAY =====
function showMessage(text, type) {
    const existingMessages = document.querySelectorAll('.message-popup');
    existingMessages.forEach(msg => msg.remove());
    
    const message = document.createElement('div');
    message.className = \`message-popup \${type}\`;
    message.textContent = text;
    
    Object.assign(message.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '600',
        zIndex: '9999',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
    });
    
    if (type === 'success') {
        message.style.background = 'linear-gradient(45deg, #4caf50, #45a049)';
    } else {
        message.style.background = 'linear-gradient(45deg, #f44336, #d32f2f)';
    }
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        message.style.transform = 'translateX(400px)';
        setTimeout(() => message.remove(), 300);
    }, 5000);
}

// ===== RESIZE HANDLING =====
function handleResize() {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
    updateActiveNavLink();
}

// ===== UTILITY FUNCTIONS =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===== WELCOME MESSAGE =====
console.log('🚀 Welcome to ${this.userInfo.name}\'s Portfolio!');
console.log('📧 Contact: ${this.userInfo.email}');
console.log('🌐 Built with HTML, CSS, and JavaScript');`;
    }

    // Generate README
    generateREADME() {
        return `# ${this.userInfo.name} - Portfolio Website

A professional portfolio website for ${this.userInfo.name}, ${this.userInfo.title}.

## 🚀 About

This portfolio showcases my skills, projects, and professional experience in web development.

## 📧 Contact

- **Email**: ${this.userInfo.email}
- **Phone**: ${this.userInfo.phone}
- **Location**: ${this.userInfo.location}

## 🌐 Links

- **LinkedIn**: ${this.userInfo.linkedin}
- **GitHub**: ${this.userInfo.github}
- **Twitter**: ${this.userInfo.twitter}
- **Website**: ${this.userInfo.website}

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Font Awesome Icons
- Google Fonts

## 📁 Project Structure

- \`index.html\` - Main HTML file
- \`style.css\` - Stylesheet
- \`script.js\` - JavaScript functionality
- \`README.md\` - This file

## 🚀 Getting Started

1. Open \`index.html\` in your web browser
2. Customize the content as needed
3. Deploy to your hosting provider

## 📄 License

This project is open source and available under the MIT License.

---

Generated using Portfolio Template Generator
© 2024 ${this.userInfo.name}`;
    }

    // Generate package.json
    generatePackageJSON() {
        return JSON.stringify({
            "name": `${this.userInfo.name.toLowerCase().replace(/\s+/g, '-')}-portfolio`,
            "version": "1.0.0",
            "description": `Portfolio website for ${this.userInfo.name}`,
            "main": "index.html",
            "scripts": {
                "start": "live-server",
                "build": "echo 'No build process required'"
            },
            "author": this.userInfo.name,
            "license": "MIT",
            "devDependencies": {
                "live-server": "^1.2.2"
            }
        }, null, 2);
    }

    // Create and download ZIP file
    async createAndDownloadZip(files) {
        if (typeof JSZip === 'undefined') {
            throw new Error('JSZip library not loaded');
        }

        const zip = new JSZip();
        
        // Add files to ZIP
        Object.keys(files).forEach(filename => {
            zip.file(filename, files[filename]);
        });

        // Generate ZIP file
        const zipBlob = await zip.generateAsync({ type: 'blob' });

        // Download ZIP file
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.userInfo.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Show success message
    showSuccessMessage() {
        const message = document.createElement('div');
        message.className = 'download-success-message';
        message.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <h3>Portfolio Downloaded Successfully!</h3>
                <p>Your customized portfolio has been downloaded as a ZIP file.</p>
                <p>Extract the files and open <code>index.html</code> to view your portfolio.</p>
            </div>
        `;
        
        document.body.appendChild(message);

        // Auto remove after 5 seconds
        setTimeout(() => {
            message.remove();
        }, 5000);
    }

    // Show error message
    showErrorMessage(errorText) {
        const message = document.createElement('div');
        message.className = 'download-error-message';
        message.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Download Failed</h3>
                <p>${errorText}</p>
            </div>
        `;
        
        document.body.appendChild(message);

        setTimeout(() => {
            message.remove();
        }, 5000);
    }
}

// Initialize download manager
const portfolioDownloader = new PortfolioDownloadManager();
