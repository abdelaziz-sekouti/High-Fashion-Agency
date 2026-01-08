// Main JavaScript for High Fashion Agency Website
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add scroll effect to navigation
    let lastScroll = 0;
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (nav) {
            if (currentScroll <= 0) {
                nav.classList.remove('shadow-lg');
            } else if (currentScroll > lastScroll) {
                nav.classList.add('shadow-lg');
            }
        }
        
        lastScroll = currentScroll;
    });
    
    // Image lazy loading
    const images = document.querySelectorAll('img[data-src]');
    const imageOptions = {
        threshold: 0,
        rootMargin: '0px 0px 50px 0px'
    };
    
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    }, imageOptions);
    
    images.forEach(img => imageObserver.observe(img));
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .cursor-pointer');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Form validation helper
    window.validateForm = function(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('border-red-500');
                isValid = false;
            } else {
                input.classList.remove('border-red-500');
            }
        });
        
        return isValid;
    };
    
    // Show message helper
    window.showMessage = function(messageId, message, type) {
        const messageContainer = document.getElementById(messageId);
        if (messageContainer) {
            const messageDiv = messageContainer.querySelector('div');
            messageDiv.textContent = message;
            messageDiv.className = `p-4 rounded-lg ${type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`;
            messageContainer.classList.remove('hidden');
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                messageContainer.classList.add('hidden');
            }, 5000);
        }
    };
    
    // Initialize page-specific features
    initializePageFeatures();
});

function initializePageFeatures() {
    // Check if we're on the profiles page
    if (window.location.pathname.includes('profiles.html')) {
        initializeProfilesPage();
    }
    
    // Check if we're on the contact page
    if (window.location.pathname.includes('contact.html')) {
        initializeContactPage();
    }
    
    // Check if we're on the get-scouted page
    if (window.location.pathname.includes('get-scouted.html')) {
        initializeScoutedPage();
    }
}

function initializeProfilesPage() {
    // Profile filtering
    const filterButtons = document.querySelectorAll('button[data-filter]');
    const profileCards = document.querySelectorAll('.profile-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-black', 'text-white');
                btn.classList.add('bg-gray-100', 'text-gray-700');
            });
            this.classList.remove('bg-gray-100', 'text-gray-700');
            this.classList.add('bg-black', 'text-white');
            
            // Filter profiles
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

function initializeContactPage() {
    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Simulate form submission
                const submitButton = this.querySelector('button[type="submit"]');
                submitButton.disabled = true;
                submitButton.textContent = 'Sending...';
                
                setTimeout(() => {
                    showMessage('form-message', 'Thank you for your message. We will get back to you soon!', 'success');
                    this.reset();
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }, 2000);
            }
        });
    }
}

function initializeScoutedPage() {
    // File upload handling
    const fileInput = document.getElementById('photo-upload');
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    
    if (fileInput && uploadedFilesContainer) {
        fileInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            uploadedFilesContainer.innerHTML = '';
            
            files.forEach((file, index) => {
                const fileDiv = document.createElement('div');
                fileDiv.className = 'flex items-center justify-between p-3 bg-gray-100 rounded-lg';
                fileDiv.innerHTML = `
                    <span class="text-sm">${file.name}</span>
                    <button type="button" onclick="removeFile(${index})" class="text-red-500 hover:text-red-700">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                `;
                uploadedFilesContainer.appendChild(fileDiv);
            });
        });
    }
    
    // Form handling
    const scoutedForm = document.getElementById('scouted-form');
    if (scoutedForm) {
        scoutedForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                const submitButton = this.querySelector('button[type="submit"]');
                submitButton.disabled = true;
                submitButton.textContent = 'Submitting...';
                
                setTimeout(() => {
                    showMessage('form-message', 'Thank you for your submission! We will review your portfolio and get back to you within 2-3 weeks.', 'success');
                    this.reset();
                    uploadedFilesContainer.innerHTML = '';
                    submitButton.disabled = false;
                    submitButton.textContent = 'Submit Application';
                }, 2000);
            }
        });
    }
}

// Helper function to remove uploaded files
window.removeFile = function(index) {
    const fileInput = document.getElementById('photo-upload');
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    
    if (fileInput && uploadedFilesContainer) {
        const dt = new DataTransfer();
        const files = Array.from(fileInput.files);
        
        files.forEach((file, i) => {
            if (i !== index) {
                dt.items.add(file);
            }
        });
        
        fileInput.files = dt.files;
        
        // Re-render the uploaded files
        const event = new Event('change', { bubbles: true });
        fileInput.dispatchEvent(event);
    }
};