document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Loader Logic ---
    let progress = 0;
    const bar = document.getElementById('progress-bar');
    const pct = document.getElementById('loader-percentage');
    const loader = document.getElementById('loader');

    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('slide-up');
                triggerReveals(); // Trigger first animations
            }, 500);
        }
        bar.style.width = progress + '%';
        pct.innerText = progress + '%';
    }, 150);

    // --- 2. Custom Cursor Logic (Linear Interpolation) ---
    const dot = document.getElementById('cursor-dot');
    const outline = document.getElementById('cursor-outline');
    let mouse = { x: 0, y: 0 };
    let outlinePos = { x: 0, y: 0 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
    });

    // Smooth trailing effect for the outline ring
    const renderCursor = () => {
        outlinePos.x += (mouse.x - outlinePos.x) * 0.15;
        outlinePos.y += (mouse.y - outlinePos.y) * 0.15;
        outline.style.transform = `translate(${outlinePos.x}px, ${outlinePos.y}px)`;
        requestAnimationFrame(renderCursor);
    };
    renderCursor();

    // Hover effect on interactables
    const interactables = document.querySelectorAll('button, img');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hover'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
    });

    // --- 3. Scroll Reveal Observer ---
    const triggerReveals = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        document.querySelectorAll('.reveal-wrapper').forEach(el => observer.observe(el));
    };

    // --- 4. Magnetic Button Logic ---
    const magneticBtn = document.querySelector('.magnetic');
    
    magneticBtn.addEventListener('mousemove', function(e) {
        const bound = this.getBoundingClientRect();
        const strength = this.dataset.strength || 20;
        
        // Calculate distance from center of button
        const x = ((e.clientX - bound.left) / bound.width) - 0.5;
        const y = ((e.clientY - bound.top) / bound.height) - 0.5;
        
        // Move button towards cursor
        this.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });

    magneticBtn.addEventListener('mouseleave', function() {
        this.style.transform = `translate(0px, 0px)`; // Reset
    });

// --- 5. Running "No" Button ---
    const btnNo = document.getElementById('btn-no');
    
    const dodgeButton = () => {
        // Make the button stick to the visible screen
        btnNo.style.position = 'fixed';
        
        // Calculate a safe random spot inside the screen bounds
        const safeWidth = window.innerWidth - btnNo.offsetWidth;
        const safeHeight = window.innerHeight - btnNo.offsetHeight;
        
        const x = Math.random() * safeWidth;
        const y = Math.random() * safeHeight;
        
        // Teleport the button
        btnNo.style.left = `${x}px`;
        btnNo.style.top = `${y}px`;
        
        // Remove any old transform effects so it doesn't get pushed off-screen
        btnNo.style.transform = 'none'; 
    };
    
    btnNo.addEventListener('mouseenter', dodgeButton);
    btnNo.addEventListener('touchstart', dodgeButton);
    // --- 6. The "Yes" Button Success Flow ---
    const btnYes = document.getElementById('btn-yes');
    const successMessage = document.getElementById('success-message');
    const mainContent = document.getElementById('main-content');

    btnYes.addEventListener('click', () => {
        mainContent.style.display = 'none';
        successMessage.classList.remove('hidden');
        successMessage.classList.add('visible');
        spawnHearts();
    });

    // --- 7. Advanced Confetti / Petals ---
    function spawnHearts() {
        const container = document.getElementById('confetti-container');
        const emojis = ['❤️', '✨', '🌸', '🥰'];
        
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
                heart.classList.add('heart');
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                
                // Add horizontal drift
                const drift = Math.random() > 0.5 ? 1 : -1;
                heart.style.transform = `translateX(${Math.random() * 50 * drift}px)`;
                
                container.appendChild(heart);
            }, i * 50); // Stagger the spawn
        }
    }
});
