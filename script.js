document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.querySelector('.custom-cursor');
    const outline = document.querySelector('.custom-cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        if (cursor && outline) {
            cursor.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;
            outline.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;
        }
    });

    // Cursor expansion on hover
    document.querySelectorAll('a, button, .project-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (outline) {
                outline.style.width = '60px';
                outline.style.height = '60px';
                outline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
        el.addEventListener('mouseleave', () => {
            if (outline) {
                outline.style.width = '30px';
                outline.style.height = '30px';
                outline.style.backgroundColor = 'transparent';
            }
        });
    });

    // Fade in animation for hero elements
    const elements = [
        document.querySelector('.logo'),
        document.querySelector('.nav-links'),
        document.querySelector('.cta-container')
    ];

    elements.forEach((el, index) => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 1s ease ${index * 0.2}s, transform 1s ease ${index * 0.2}s`;
            
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100);
        }
    });

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Reveal for Project Cards
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.8s ease-out';
        observer.observe(card);

        // Click event for modal
        card.addEventListener('click', () => {
            const projectName = card.querySelector('.project-name').innerText;
            const projectImage = card.querySelector('.project-image').style.backgroundImage.slice(5, -2).replace(/"/g, "");
            openModal(projectName, projectImage);
        });

    });

    // Education Video click
    const uafVideoTrigger = document.getElementById('uaf-video-trigger');
    if (uafVideoTrigger) {
        uafVideoTrigger.addEventListener('click', () => {
            openModal("UAF Life", "uaf_video.mp4", true);
        });
    }

    // Modal Logic
    const modal = document.getElementById('project-modal');
    const closeModal = document.querySelector('.close-modal');

    const projectDetails = {
        "Medical Management": {
            description: `
                <h4>Web Development</h4>
                <p>Built a responsive dashboard using modern web technologies to manage patient records and appointment scheduling efficiently.</p>
                <h4>Database</h4>
                <p>Designed a robust relational database schema to ensure data integrity and fast retrieval of medical history and inventory data.</p>
            `,
            tags: ["Web Dev", "Database"]
        },
        "AI Automation Bot": {
            description: `
                <h4>Artificial Intelligence</h4>
                <p>Implemented advanced automation scripts to handle repetitive tasks, improving workflow efficiency by 40%.</p>
                <h4>Python</h4>
                <p>Developed core logic using Python libraries for data processing and API integration.</p>
            `,
            tags: ["AI", "Python"]
        },
        "Data Analytics": {
            description: `
                <h4>SQL</h4>
                <p>Crafted complex queries to extract meaningful insights from large datasets, helping in strategic decision-making.</p>
                <h4>Firebase</h4>
                <p>Utilized Firebase for real-time data storage and synchronization across multiple user interfaces.</p>
            `,
            tags: ["SQL", "Firebase"]
        },
        "UAF Life": {
            description: `
                <h4>University of Agriculture, Faisalabad</h4>
                <p>A glimpse into the vibrant campus life and academic environment at one of Pakistan's premier institutions.</p>
                <h4>Education</h4>
                <p>Focused on excellence in research and innovation across all departments.</p>
            `,
            tags: ["University", "UAF"]
        },
        "Personal Portfolio": {
            description: `
                <h4>UI/UX Design</h4>
                <p>Focused on a minimalist and premium user experience, ensuring the design is both beautiful and functional.</p>
                <h4>Web</h4>
                <p>Hand-coded using semantic HTML5, CSS3, and modern JavaScript for optimal performance and SEO.</p>
            `,
            tags: ["UI/UX", "Web"]
        }
    };

    function openModal(name, mediaSrc, isVideo = false) {
        const details = projectDetails[name];
        if (details) {
            document.getElementById('modal-title').innerText = name;
            
            const modalImg = document.getElementById('modal-image');
            const modalVid = document.getElementById('modal-video');

            if (isVideo) {
                modalImg.style.display = 'none';
                modalVid.style.display = 'block';
                modalVid.querySelector('source').src = mediaSrc;
                modalVid.load();
                modalVid.play();
            } else {
                modalVid.style.display = 'none';
                modalVid.pause();
                modalImg.style.display = 'block';
                modalImg.src = mediaSrc;
            }

            document.getElementById('modal-description').innerHTML = details.description;
            
            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = '';
            details.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'tag';
                span.style.color = '#000';
                span.style.borderColor = '#000';
                span.innerText = tag;
                tagsContainer.appendChild(span);
            });

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }
    }

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('modal-video').pause();
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.getElementById('modal-video').pause();
        }
    });
});
