// Profiles page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Sample profile data
    const profilesData = [
        {
            id: 1,
            name: 'Emma Williams',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvZmlsZSUyMHBob3RvfGVufDB8fDB8fHww',
            measurements: {
                height: "5'11\"",
                bust: '32"',
                waist: '24"',
                hips: '34"',
                shoe: '9 US',
                dress: '2 US'
            },
            mediaslideId: 'emma-williams'
        },
        {
            id: 2,
            name: 'Sophia Martinez',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'9\"",
                bust: '34"',
                waist: '25"',
                hips: '35"',
                shoe: '8 US',
                dress: '4 US'
            },
            mediaslideId: 'sophia-martinez'
        },
        {
            id: 3,
            name: 'Olivia Johnson',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'10\"",
                bust: '33"',
                waist: '24.5"',
                hips: '34.5"',
                shoe: '8.5 US',
                dress: '2-4 US'
            },
            mediaslideId: 'olivia-johnson'
        },
        {
            id: 4,
            name: 'Isabella Davis',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'8\"",
                bust: '35"',
                waist: '26"',
                hips: '36"',
                shoe: '7.5 US',
                dress: '6 US'
            },
            mediaslideId: 'isabella-davis'
        },
        {
            id: 5,
            name: 'Mia Wilson',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'11.5\"",
                bust: '31"',
                waist: '23.5"',
                hips: '33.5"',
                shoe: '9.5 US',
                dress: '0 US'
            },
            mediaslideId: 'mia-wilson'
        },
        {
            id: 6,
            name: 'Charlotte Brown',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'7\"",
                bust: '36"',
                waist: '27"',
                hips: '37"',
                shoe: '7 US',
                dress: '8 US'
            },
            mediaslideId: 'charlotte-brown'
        },
        {
            id: 7,
            name: 'Amelia Jones',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1604072366595-e75dc92d6bdc?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D',
            measurements: {
                height: "5'9.5\"",
                bust: '32.5"',
                waist: '24.5"',
                hips: '34.5"',
                shoe: '8.5 US',
                dress: '4 US'
            },
            mediaslideId: 'amelia-jones'
        },
        {
            id: 8,
            name: 'Harper Miller',
            category: 'women',
            image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=600&fit=crop&crop=center',
            measurements: {
                height: "5'10.5\"",
                bust: '33.5"',
                waist: '25"',
                hips: '35"',
                shoe: '9 US',
                dress: '2-4 US'
            },
            mediaslideId: 'harper-miller'
        }
    ];

    // Load profiles into grid
    loadProfiles(profilesData);

    // Initialize filtering
    initializeFiltering();
});

function loadProfiles(profiles) {
    const profilesGrid = document.getElementById('profiles-grid');
    if (!profilesGrid) return;

    profilesGrid.innerHTML = '';

    profiles.forEach(profile => {
        const profileCard = createProfileCard(profile);
        profilesGrid.appendChild(profileCard);
    });
}

function createProfileCard(profile) {
    const card = document.createElement('div');
    card.className = 'profile-card group cursor-pointer';
    card.dataset.category = profile.category;
    card.dataset.profileId = profile.id;

    card.innerHTML = `
        <div class="relative overflow-hidden bg-gray-100 aspect-[3/4]">
            <img src="${profile.image}" alt="${profile.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        <div class="mt-4 text-center">
            <h4 class="text-lg font-medium">${profile.name}</h4>
            <p class="text-sm text-gray-600">${profile.category.charAt(0).toUpperCase() + profile.category.slice(1)} | ${profile.measurements.height}</p>
        </div>
    `;

    card.addEventListener('click', () => openProfileModal(profile));

    return card;
}

function openProfileModal(profile) {
    const modal = document.getElementById('profile-modal');
    const modalName = document.getElementById('modal-name');
    const modalDetails = document.getElementById('modal-details');
    const modalMeasurements = document.getElementById('modal-measurements');
    const mediaslideGallery = document.getElementById('mediaslide-gallery');

    if (!modal) return;

    // Set profile information
    modalName.textContent = profile.name;

    // Set details
    modalDetails.innerHTML = `
        <p><strong>Category:</strong> ${profile.category.charAt(0).toUpperCase() + profile.category.slice(1)}</p>
        <p><strong>Height:</strong> ${profile.measurements.height}</p>
    `;

    // Set measurements
    modalMeasurements.innerHTML = `
        <p><strong>Bust:</strong> ${profile.measurements.bust}</p>
        <p><strong>Waist:</strong> ${profile.measurements.waist}</p>
        <p><strong>Hips:</strong> ${profile.measurements.hips}</p>
        <p><strong>Shoe Size:</strong> ${profile.measurements.shoe}</p>
        <p><strong>Dress Size:</strong> ${profile.measurements.dress}</p>
    `;

    // Load MediaSlide gallery
    loadMediaSlideGallery(mediaslideGallery, profile.mediaslideId);

    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProfileModal() {
    const modal = document.getElementById('profile-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function initializeFiltering() {
    const filterButtons = document.querySelectorAll('button[data-filter]');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.dataset.filter || this.textContent.toLowerCase();

            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-black', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            this.classList.remove('bg-gray-100', 'text-gray-700');
            this.classList.add('bg-black', 'text-white');

            // Filter profiles
            const profileCards = document.querySelectorAll('.profile-card');
            profileCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function loadMediaSlideGallery(container, profileId) {
    if (!container) return;

    // MediaSlide integration placeholder
    // This will be replaced with actual MediaSlide API integration

    // Show loading state
    container.innerHTML = `
        <div class="w-full h-full flex items-center justify-center bg-gray-100">
            <div class="text-center">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
                <p class="text-gray-600">Loading gallery...</p>
            </div>
        </div>
    `;

    // Simulate MediaSlide loading
    setTimeout(() => {
        // Sample gallery images (will be replaced with MediaSlide content)
        const sampleImages = [
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvZmlsZSUyMHBob3RvfGVufDB8fDB8fHww',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3Dhttps://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&crop=center'
        ];

        // Create simple gallery (will be replaced with MediaSlide)
        container.innerHTML = `
            <div class="relative w-full h-full">
                <div id="gallery-main" class="w-full h-full">
                    <img src="${sampleImages[0]}" alt="Gallery Image" class="w-full h-full object-cover">
                </div>
                <div class="absolute bottom-4 left-4 right-4 flex space-x-2">
                    ${sampleImages.map((img, index) => `
                        <button onclick="changeGalleryImage('${img}')" class="flex-1 h-16 bg-gray-200 rounded overflow-hidden hover:opacity-80 transition-opacity">
                            <img src="${img}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover">
                        </button>
                    `).join('')}
                </div>
                <div class="absolute top-4 right-4">
                    <button onclick="toggleFullscreen()" class="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }, 1000);
}

function changeGalleryImage(imageSrc) {
    const galleryMain = document.getElementById('gallery-main');
    if (galleryMain) {
        galleryMain.innerHTML = `<img src="${imageSrc}" alt="Gallery Image" class="w-full h-full object-cover">`;
    }
}

function toggleFullscreen() {
    const gallery = document.getElementById('mediaslide-gallery');
    if (gallery) {
        if (!document.fullscreenElement) {
            gallery.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Make functions globally available
window.closeProfileModal = closeProfileModal;
window.changeGalleryImage = changeGalleryImage;
window.toggleFullscreen = toggleFullscreen;