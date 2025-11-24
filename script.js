document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.scroll-animate');
    scrollElements.forEach(el => observer.observe(el));
});

// Lightbox Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let currentGroup = [];
let currentIndex = 0;

// Open Lightbox
const openLightbox = (index, group) => {
    currentGroup = group;
    currentIndex = index;
    updateLightboxImage();
    lightbox.style.display = 'flex';
};

// Update Image
const updateLightboxImage = () => {
    const img = currentGroup[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
};

// Navigate
const showNext = () => {
    currentIndex = (currentIndex + 1) % currentGroup.length;
    updateLightboxImage();
};

const showPrev = () => {
    currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
    updateLightboxImage();
};

// Attach events to all images in galleries
const attachLightboxEvents = () => {
    // Find all containers that act as galleries
    const galleries = document.querySelectorAll('.mini-gallery, .photo-grid');

    galleries.forEach(gallery => {
        const images = Array.from(gallery.querySelectorAll('img'));
        images.forEach((img, index) => {
            img.addEventListener('click', () => {
                openLightbox(index, images);
            });
        });
    });
};

// Initial attach
attachLightboxEvents();

// Event Listeners
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });

    // Navigation Buttons
    if (nextBtn) nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    const handleSwipe = () => {
        if (touchEndX < touchStartX - 50) {
            showNext(); // Swipe Left -> Next
        }
        if (touchEndX > touchStartX + 50) {
            showPrev(); // Swipe Right -> Prev
        }
    };
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.style.display !== 'flex') return;

    if (e.key === 'Escape') {
        lightbox.style.display = 'none';
    } else if (e.key === 'ArrowRight') {
        showNext();
    } else if (e.key === 'ArrowLeft') {
        showPrev();
    }
});
