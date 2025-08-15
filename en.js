// Initialize AOS
        AOS.init({
            duration: 800,
            once: true,
        });

        // Initialize Lenis for smooth scrolling
        const lenis = new Lenis();
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Make anchor links work with Lenis
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                lenis.scrollTo(this.getAttribute('href'))
            });
        });

        // Initialize Typed.js
        var typed = new Typed('#typed-text', {
            strings: ['AI/ML Developer.', 'Python Coder.', 'Data Analyst.'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            smartBackspace: true
        });

        // Custom Cursor Logic
        const cursorDot = document.querySelector(".cursor-dot");
        const cursorOutline = document.querySelector(".cursor-outline");
        window.addEventListener("mousemove", function (e) {
            const posX = e.clientX;
            const posY = e.clientY;
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
        });
        
        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseover', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.backgroundColor = 'rgba(88, 166, 255, 0.2)';
            });
            el.addEventListener('mouseout', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });

        // Initialize TagCloud
        const texts = [
            'Python', 'Java', 'SQL', 'MySQL', 'scikit-learn',
            'TensorFlow', 'Keras', 'CNNs', 'NLTK', 'spaCy',
            'OpenCV', 'Git', 'Docker', 'REST APIs', 'PyTesseract',
            'SpeechRecognition', 'pyttsx3'
        ];
        const tagCloud = TagCloud('#tagcloud-container', texts, {
            radius: Math.min(500, window.innerWidth / 2, 350),
            maxSpeed: 'fast',
            initSpeed: 'fast',
            direction: 135,
            keep: true,
        });
        // Change color of tags
        const cloudContainer = document.querySelector('#tagcloud-container');
        cloudContainer.style.color = '#58A6FF';
