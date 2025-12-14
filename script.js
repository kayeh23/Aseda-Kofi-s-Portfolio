document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');

    // Data structure for all project content (The core data)
    const projectData = {
        solar: {
            title: 'Solar Tracking System Prototype',
            content: `
                <p><strong>Achievement:</strong> Second Runner-up, Hack Stemaide Competition.</p>
                <p>A mechanical system built to automatically adjust solar panels to follow the sun’s path, ensuring perpendicular alignment to maximize energy capture. The goal is to minimize the cosine error, where energy loss increases with the angle between the sunlight and the panel.</p>
                <p><strong>Technology:</strong> Microcontroller (Arduino), Driving Motors, Sensors.</p>
                <div class="media-placeholder" style="height:200px; background:#ddd; text-align:center; padding-top:80px;">Image/Schematic Placeholder</div>
            `
        },
        nsuguard: {
            title: 'Nsuguard: Bio-remediation Software Solution',
            content: `
                <p><strong>Problem Solved:</strong> Combating catastrophic heavy metal and chemical pollution in Ghanaian rivers—like the Pra Basin—caused by illegal mining (Galamsey). The pollution renders the water unsafe due to elevated toxins like Lead, Cadmium, and Zinc.</p>
                <p><strong>Solution:</strong> Nsuguard applies <strong>Bio-remediation</strong>, using metal-resistant microorganisms to naturally detoxify the water.</p>
                <p><strong>Technology:</strong> The core innovation is a sophisticated <strong>Spatial Temporal Model</strong> built using Partial Differential Equations in Python. This model accurately predicts:</p>
                <ul>
                    <li>The precise concentration of heavy metals in the water over time.</li>
                    <li>The required bacterial biomass growth for successful cleanup.</li>
                    <li>The optimal deployment strategy for the microbial cultures, ensuring restoration adheres to <strong>WHO safety guidelines</strong>.</li>
                </ul>
                <p><strong>Video Presentation:</strong> <a href="https://youtu.be/H5TslBOXzlA?si=URW2jpJncdY4rlLQ" target="_blank">Watch the Stan's Technologies video on Nsuguard <i class="fab fa-youtube"></i></a></p>
            `
        },
        hult: {
            title: 'Hult Prize Innovation & Leadership',
            content: `
                <p><strong>Achievements:</strong> 1st Place (Campus), 2nd Place (National), Regional Summit Participant (Nairobi).</p>
                <p>Successfully led a team through three competitive stages, developing a viable social enterprise solution to a global Hult Prize challenge. This involved strategic planning, market research, financial modeling, and high-stakes pitching to secure advancement at each level.</p>
            `
        }
    };

    // --- Modal Handlers ---

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectKey = card.getAttribute('data-project');
            const data = projectData[projectKey];

            if (data) {
                modalTitle.textContent = data.title;
                modalBody.innerHTML = data.content;
                modal.style.display = 'block';
            }
        });
    });

    // Gallery handlers: open images/videos in the same modal
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const src = item.getAttribute('data-src');
            const type = item.getAttribute('data-type');
            const caption = item.getAttribute('data-caption');
            modalTitle.textContent = 'Gallery Preview';

            let contentHtml = '';
            if (type === 'image') {
                contentHtml = `<img src="${src}" alt="Preview" style="max-width:100%; height:auto; display:block; margin:0 auto;">`;
            } else if (type === 'video') {
                contentHtml = `<video controls style="width:100%; height:auto; display:block; margin:0 auto;"><source src="${src}" type="video/mp4">Your browser does not support the video tag.</video>`;
            }

            if (caption) {
                contentHtml += `<p class="modal-caption">${caption}</p>`;
            }

            modalBody.innerHTML = contentHtml;
            modal.style.display = 'block';
        });
    });

    // --- Slideshow functionality ---
    const slideshow = document.getElementById('slideshow');
    if (slideshow) {
        const slides = Array.from(document.querySelectorAll('.slide'));
        const prevBtn = slideshow.querySelector('.prev');
        const nextBtn = slideshow.querySelector('.next');
        const dotsContainer = document.getElementById('slide-dots');
        let current = 0;
        let autoplayInterval = null;

        function showSlide(idx) {
            if (slides.length === 0) return;
            slides.forEach((s, i) => {
                s.style.display = (i === idx) ? 'block' : 'none';
                // pause any videos not visible
                const v = s.querySelector('video'); if (v) v.pause();
            });
            // update dots
            Array.from(dotsContainer.children).forEach((d, i) => d.classList.toggle('active', i === idx));
            current = idx;
        }

        function nextSlide() { showSlide((current + 1) % slides.length); }
        function prevSlide() { showSlide((current - 1 + slides.length) % slides.length); }

        // build dots
        slides.forEach((_, i) => {
            const btn = document.createElement('button');
            btn.addEventListener('click', () => { showSlide(i); resetAutoplay(); });
            if (i === 0) btn.classList.add('active');
            dotsContainer.appendChild(btn);
        });

        prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
        nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });

        function startAutoplay() {
            if (autoplayInterval) return;
            autoplayInterval = setInterval(() => { nextSlide(); }, 3500);
        }
        function stopAutoplay() { if (autoplayInterval) { clearInterval(autoplayInterval); autoplayInterval = null; } }
        function resetAutoplay() { stopAutoplay(); startAutoplay(); }

        slideshow.addEventListener('mouseenter', stopAutoplay);
        slideshow.addEventListener('mouseleave', startAutoplay);

        // show first slide and start
        showSlide(0);
        startAutoplay();
    }

    // Close the modal when the user clicks on (x)
    closeButton.onclick = () => {
        modal.style.display = 'none';
    }

    // Close the modal when the user clicks anywhere outside of the modal
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
});