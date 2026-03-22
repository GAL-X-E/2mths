// Floating Hearts background generation using modern SVGs
function createHearts() {
    const container = document.querySelector('.floating-hearts');
    const heartCount = 45;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        // Elegant translucent SVG Heart (Modern look, avoids emoji childishness)
        heart.innerHTML = `<svg viewBox="0 0 32 29.6" xmlns="http://www.w3.org/2000/svg"><path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" fill="rgba(255,42,95,0.3)"/></svg>`;
        heart.className = 'heart-blob';
        heart.style.left = Math.random() * 100 + 'vw';
        
        const duration = Math.random() * 8 + 10; // Slow, floaty, elegant movement (10-18s)
        heart.style.animation = `heartFloat ${duration}s ease-in infinite`;
        heart.style.animationDelay = `${Math.random() * 10}s`;
        
        const size = Math.random() * 30 + 15; // 15 to 45px
        heart.style.width = `${size}px`;
        container.appendChild(heart);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    createHearts();
});

// Book scroll logic
const pages = document.querySelectorAll('.page');
const numPages = pages.length;
const book = document.querySelector('.book');
const scrollHint = document.querySelector('.scroll-hint');

window.addEventListener('scroll', () => {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    let progress = 0;
    if (maxScroll > 0) {
        progress = window.scrollY / maxScroll;
    }
    
    // Fade out hint when interacting
    if (window.scrollY > 50 && scrollHint) {
        scrollHint.style.opacity = '0';
        scrollHint.style.transition = 'opacity 0.6s ease';
    } else if (scrollHint) {
        scrollHint.style.opacity = '1';
    }

    // Dynamic centering of the spine
    const firstPageEnd = 1 / numPages;
    let translateVal = 0;
    if (progress <= 0) {
        translateVal = 0;
    } else if (progress >= firstPageEnd) {
        translateVal = 50;
    } else {
        translateVal = (progress / firstPageEnd) * 50;
    }
    
    book.style.transform = `translateX(${translateVal}%)`;

    // 3D Rotations
    pages.forEach((page, index) => {
        const turnStart = index * (1 / numPages);
        const turnEnd = (index + 1) * (1 / numPages);
        
        let rotation = 0;
        
        if (progress <= turnStart) {
            rotation = 0;
        } else if (progress >= turnEnd) {
            rotation = -180;
        } else {
            const localProgress = (progress - turnStart) / (turnEnd - turnStart);
            rotation = -180 * localProgress;
        }
        
        page.style.transform = `rotateY(${rotation}deg)`;
        
        // Correcting overlapping meshes
        if (rotation < -90) {
            page.style.zIndex = index + 1;
        } else {
            page.style.zIndex = numPages - index;
        }
    });
});
