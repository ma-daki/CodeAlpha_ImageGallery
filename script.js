/**
 * Image Data
 * High-quality placeholder images from Unsplash.
 */
const images = [
    { id: 1, src: 'https://images.unsplash.com/photo-1470071131384-001b85755536?auto=format&fit=crop&w=800&q=80', title: 'Misty Mountains', category: 'nature' },
    { id: 2, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', title: 'Circuit Board', category: 'technology' },
    { id: 3, src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80', title: 'Corporate Glass', category: 'architecture' },
    { id: 4, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', title: 'Portrait Beauty', category: 'people' },
    { id: 5, src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80', title: 'Abstract Colors', category: 'abstract' },
    { id: 6, src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80', title: 'Deep Forest', category: 'nature' },
    { id: 7, src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80', title: 'Cyber Security', category: 'technology' },
    { id: 8, src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80', title: 'Urban Symmetry', category: 'architecture' },
    { id: 9, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80', title: 'Street Portrait', category: 'people' },
    { id: 10, src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80', title: 'Fluid Dynamics', category: 'abstract' },
    { id: 11, src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=800&q=80', title: 'Ocean Waves', category: 'nature' },
    { id: 12, src: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80', title: 'Financial Tech', category: 'technology' },
    { id: 13, src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80', title: 'Modern Interior', category: 'architecture' },
    { id: 14, src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80', title: 'Candid Smile', category: 'people' },
    { id: 15, src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80', title: 'Geometric Art', category: 'abstract' },
    { id: 16, src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', title: 'Alpine Peaks', category: 'nature' },
    { id: 17, src: 'https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&w=800&q=80', title: 'Skyscraper', category: 'architecture' },
    { id: 18, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80', title: 'Model Look', category: 'people' }
];

// --- DOM Elements ---
const galleryGrid = document.getElementById('gallery-grid');
const emptyState = document.getElementById('empty-state');
const filterBtns = document.querySelectorAll('.filter-btn');

// Lightbox Elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxLoader = document.getElementById('lightbox-loader');

// --- State ---
let currentFilter = 'all';
let filteredImages = [...images];
let currentLightboxIndex = 0;

// --- Initialization ---
function init() {
    renderGallery(filteredImages);
    setupFilters();
    setupLightboxEvents();
}

// --- Render Gallery ---
function renderGallery(imageArray) {
    // Clear current grid
    galleryGrid.innerHTML = '';
    
    if (imageArray.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');

    imageArray.forEach((img, index) => {
        // Create card element
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.index = index; // Store index for lightbox navigation
        
        // Build inner HTML
        item.innerHTML = `
            <img src="${img.src}" alt="${img.title}" loading="lazy">
            <div class="item-overlay">
                <h3 class="item-title">${img.title}</h3>
                <span class="item-category">${img.category}</span>
            </div>
        `;
        
        // Add click event for lightbox
        item.addEventListener('click', () => openLightbox(index));
        
        galleryGrid.appendChild(item);
    });

    // Initialize Intersection Observer for entrance animations
    setupScrollAnimations();
}

// --- Scroll Animations (Intersection Observer) ---
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                // Staggered delay based on index in viewport
                setTimeout(() => {
                    entry.target.classList.add('show');
                }, idx * 100); // 100ms stagger
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => observer.observe(item));
}

// --- Filtering Logic ---
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked
            e.target.classList.add('active');
            
            // Update filter state
            currentFilter = e.target.dataset.filter;
            
            // Filter array
            if (currentFilter === 'all') {
                filteredImages = [...images];
            } else {
                filteredImages = images.filter(img => img.category === currentFilter);
            }
            
            // Re-render
            renderGallery(filteredImages);
        });
    });
}

// --- Lightbox Logic ---
function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
    // Clear image src after transition to avoid flicker on next open
    setTimeout(() => {
        if (!lightbox.classList.contains('active')) {
            lightboxImg.src = '';
        }
    }, 400); 
}

function updateLightboxContent() {
    const imgData = filteredImages[currentLightboxIndex];
    
    // Show loader
    lightboxLoader.classList.remove('hidden');
    lightboxImg.style.opacity = '0';
    
    // Load new image
    const tempImg = new Image();
    tempImg.onload = () => {
        lightboxImg.src = imgData.src;
        lightboxImg.alt = imgData.title;
        lightboxTitle.textContent = imgData.title;
        lightboxCategory.textContent = imgData.category;
        
        lightboxLoader.classList.add('hidden');
        lightboxImg.style.opacity = '1';
    };
    tempImg.src = imgData.src;
    
    // Manage prev/next button states (optional: loop around or disable)
    // Here we implement loop around
}

function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
    updateLightboxContent();
}

function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
}

// --- Lightbox Event Listeners ---
function setupLightboxEvents() {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });
}

// --- Start the App ---
document.addEventListener('DOMContentLoaded', init);
