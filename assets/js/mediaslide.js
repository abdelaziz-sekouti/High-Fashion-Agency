// MediaSlide Integration Module
// This module handles the integration with MediaSlide galleries

class MediaSlideIntegration {
    constructor() {
        this.apiKey = null; // Will be set when credentials are provided
        this.baseUrl = 'https://api.mediaslide.com/v1';
        this.cache = new Map();
    }
    
    // Initialize MediaSlide with API credentials
    initialize(apiKey, agencyId) {
        this.apiKey = apiKey;
        this.agencyId = agencyId;
        console.log('MediaSlide integration initialized');
    }
    
    // Load gallery for a specific profile
    async loadProfileGallery(profileId, container) {
        if (!this.apiKey) {
            this.showPlaceholder(container, 'MediaSlide credentials not configured');
            return;
        }
        
        try {
            // Check cache first
            const cacheKey = `gallery_${profileId}`;
            if (this.cache.has(cacheKey)) {
                this.renderGallery(container, this.cache.get(cacheKey));
                return;
            }
            
            // Show loading state
            this.showLoadingState(container);
            
            // Fetch gallery data from MediaSlide API
            const galleryData = await this.fetchGalleryData(profileId);
            
            // Cache the data
            this.cache.set(cacheKey, galleryData);
            
            // Render the gallery
            this.renderGallery(container, galleryData);
            
        } catch (error) {
            console.error('Error loading MediaSlide gallery:', error);
            this.showError(container, 'Failed to load gallery');
        }
    }
    
    // Fetch gallery data from MediaSlide API
    async fetchGalleryData(profileId) {
        const url = `${this.baseUrl}/galleries/${profileId}`;
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    }
    
    // Render the gallery in the container
    renderGallery(container, galleryData) {
        if (!container || !galleryData) return;
        
        const { images, videos, settings } = galleryData;
        const media = [...(images || []), ...(videos || [])];
        
        if (media.length === 0) {
            this.showPlaceholder(container, 'No media available');
            return;
        }
        
        // Create MediaSlide gallery HTML
        container.innerHTML = this.createGalleryHTML(media, settings);
        
        // Initialize gallery interactions
        this.initializeGalleryInteractions(container, media);
    }
    
    // Create gallery HTML structure
    createGalleryHTML(media, settings = {}) {
        const { layout = 'grid', showThumbnails = true, allowFullscreen = true } = settings;
        
        return `
            <div class="mediaslide-gallery" data-layout="${layout}">
                <div class="gallery-main">
                    ${this.createMainMedia(media[0])}
                </div>
                ${showThumbnails && media.length > 1 ? this.createThumbnails(media) : ''}
                ${allowFullscreen ? this.createFullscreenButton() : ''}
                ${this.createNavigation(media)}
            </div>
        `;
    }
    
    // Create main media element
    createMainMedia(media) {
        if (media.type === 'video') {
            return `
                <video class="w-full h-full object-cover" controls autoplay muted>
                    <source src="${media.url}" type="${media.mime_type}">
                    Your browser does not support the video tag.
                </video>
            `;
        } else {
            return `
                <img src="${media.url}" alt="${media.alt || 'Gallery image'}" class="w-full h-full object-cover">
            `;
        }
    }
    
    // Create thumbnail navigation
    createThumbnails(media) {
        return `
            <div class="gallery-thumbnails flex space-x-2 p-4 bg-black/10">
                ${media.map((item, index) => `
                    <button 
                        onclick="mediaSlideIntegration.changeMedia(${index})" 
                        class="thumbnail-btn flex-1 h-20 bg-gray-200 rounded overflow-hidden hover:opacity-80 transition-opacity ${index === 0 ? 'ring-2 ring-black' : ''}"
                        data-index="${index}"
                    >
                        ${item.type === 'video' ? 
                            `<video class="w-full h-full object-cover"><source src="${item.thumbnail_url || item.url}" type="${item.mime_type}"></video>` :
                            `<img src="${item.thumbnail_url || item.url}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover">`
                        }
                    </button>
                `).join('')}
            </div>
        `;
    }
    
    // Create fullscreen button
    createFullscreenButton() {
        return `
            <button 
                onclick="mediaSlideIntegration.toggleFullscreen()" 
                class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors z-10"
            >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
                </svg>
            </button>
        `;
    }
    
    // Create navigation arrows
    createNavigation(media) {
        if (media.length <= 1) return '';
        
        return `
            <button 
                onclick="mediaSlideIntegration.previousMedia()" 
                class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors z-10"
            >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>
            <button 
                onclick="mediaSlideIntegration.nextMedia()" 
                class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors z-10"
            >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        `;
    }
    
    // Initialize gallery interactions
    initializeGalleryInteractions(container, media) {
        this.currentMedia = container;
        this.mediaList = media;
        this.currentIndex = 0;
        
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (container.style.display !== 'none') {
                if (e.key === 'ArrowLeft') this.previousMedia();
                if (e.key === 'ArrowRight') this.nextMedia();
                if (e.key === 'Escape') this.exitFullscreen();
            }
        });
        
        // Add touch/swipe support
        this.addTouchSupport(container);
    }
    
    // Change to specific media item
    changeMedia(index) {
        if (index < 0 || index >= this.mediaList.length) return;
        
        this.currentIndex = index;
        const media = this.mediaList[index];
        const mainContainer = this.currentMedia.querySelector('.gallery-main');
        
        if (mainContainer) {
            mainContainer.innerHTML = this.createMainMedia(media);
        }
        
        // Update thumbnail selection
        const thumbnails = this.currentMedia.querySelectorAll('.thumbnail-btn');
        thumbnails.forEach((thumb, i) => {
            if (i === index) {
                thumb.classList.add('ring-2', 'ring-black');
            } else {
                thumb.classList.remove('ring-2', 'ring-black');
            }
        });
    }
    
    // Navigate to previous media
    previousMedia() {
        const newIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.mediaList.length - 1;
        this.changeMedia(newIndex);
    }
    
    // Navigate to next media
    nextMedia() {
        const newIndex = this.currentIndex < this.mediaList.length - 1 ? this.currentIndex + 1 : 0;
        this.changeMedia(newIndex);
    }
    
    // Toggle fullscreen mode
    toggleFullscreen() {
        const gallery = this.currentMedia;
        
        if (!document.fullscreenElement) {
            gallery.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    // Exit fullscreen
    exitFullscreen() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    }
    
    // Add touch/swipe support
    addTouchSupport(container) {
        let startX = 0;
        let endX = 0;
        
        container.addEventListener('touchstart', (e) => {
            startX = e.changedTouches[0].screenX;
        });
        
        container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].screenX;
            this.handleSwipe(startX, endX);
        });
    }
    
    // Handle swipe gestures
    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.nextMedia(); // Swipe left, go to next
            } else {
                this.previousMedia(); // Swipe right, go to previous
            }
        }
    }
    
    // Show loading state
    showLoadingState(container) {
        container.innerHTML = `
            <div class="w-full h-full flex items-center justify-center bg-gray-100">
                <div class="text-center">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
                    <p class="text-gray-600">Loading MediaSlide gallery...</p>
                </div>
            </div>
        `;
    }
    
    // Show error state
    showError(container, message) {
        container.innerHTML = `
            <div class="w-full h-full flex items-center justify-center bg-gray-100">
                <div class="text-center">
                    <svg class="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p class="text-gray-600">${message}</p>
                </div>
            </div>
        `;
    }
    
    // Show placeholder when no credentials
    showPlaceholder(container, message) {
        container.innerHTML = `
            <div class="w-full h-full flex items-center justify-center bg-gray-100">
                <div class="text-center">
                    <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <p class="text-gray-600">${message}</p>
                    <p class="text-sm text-gray-500 mt-2">MediaSlide integration ready</p>
                </div>
            </div>
        `;
    }
}

// Create global instance
const mediaSlideIntegration = new MediaSlideIntegration();

// Make it globally available
window.mediaSlideIntegration = mediaSlideIntegration;

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MediaSlideIntegration;
}