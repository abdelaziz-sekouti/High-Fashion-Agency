// Get Scouted page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const scoutedForm = document.getElementById('scouted-form');
    if (scoutedForm) {
        scoutedForm.addEventListener('submit', handleScoutedForm);
    }
    
    // File upload handling
    const fileInput = document.getElementById('photo-upload');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
    
    // Age validation
    const ageInput = document.getElementById('age');
    if (ageInput) {
        ageInput.addEventListener('input', validateAge);
    }
    
    // Category-specific field visibility
    const categorySelect = document.getElementById('category');
    if (categorySelect) {
        categorySelect.addEventListener('change', handleCategoryChange);
    }
});

function handleScoutedForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate form
    if (!validateForm(form)) {
        showMessage('form-message', 'Please fill in all required fields.', 'error');
        return;
    }
    
    // Validate age
    const age = parseInt(formData.get('age'));
    if (age < 14 || age > 35) {
        showMessage('form-message', 'Age must be between 14 and 35 years.', 'error');
        return;
    }
    
    // Validate email
    const email = formData.get('email');
    if (!isValidEmail(email)) {
        showMessage('form-message', 'Please enter a valid email address.', 'error');
        return;
    }
    
    // Validate phone
    const phone = formData.get('phone');
    if (!isValidPhone(phone)) {
        showMessage('form-message', 'Please enter a valid phone number.', 'error');
        return;
    }
    
    // Check if files are uploaded
    const fileInput = document.getElementById('photo-upload');
    if (!fileInput.files || fileInput.files.length < 3) {
        showMessage('form-message', 'Please upload at least 3 photos.', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    // Simulate form submission
    setTimeout(() => {
        // In a real application, this would send data to a server
        const submissionData = {
            personalInfo: {
                firstName: formData.get('first-name'),
                lastName: formData.get('last-name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                age: formData.get('age'),
                category: formData.get('category')
            },
            measurements: {
                height: formData.get('height'),
                bust: formData.get('bust'),
                waist: formData.get('waist'),
                hips: formData.get('hips'),
                shoeSize: formData.get('shoe-size'),
                dressSize: formData.get('dress-size')
            },
            experience: {
                level: formData.get('experience'),
                bio: formData.get('bio')
            },
            portfolio: {
                link: formData.get('portfolio-link'),
                files: Array.from(fileInput.files).map(file => file.name)
            }
        };
        
        console.log('Scouted form submitted:', submissionData);
        
        // Show success message
        showMessage('form-message', 'Thank you for your submission! Our scouting team will review your portfolio within 2-3 weeks. If we\'re interested in representing you, we will contact you via email or phone.', 'success');
        
        // Reset form
        form.reset();
        document.getElementById('uploaded-files').innerHTML = '';
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        
        // Track submission (analytics)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                'form_name': 'get_scouted',
                'category': formData.get('category'),
                'experience': formData.get('experience')
            });
        }
    }, 2000);
}

function handleFileUpload(e) {
    const files = Array.from(e.target.files);
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    
    if (!uploadedFilesContainer) return;
    
    uploadedFilesContainer.innerHTML = '';
    
    // Validate file count
    if (files.length > 10) {
        showMessage('form-message', 'Please upload a maximum of 10 photos.', 'error');
        e.target.value = '';
        return;
    }
    
    // Validate file types and sizes
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    let hasInvalidFile = false;
    
    files.forEach((file, index) => {
        if (!validTypes.includes(file.type)) {
            hasInvalidFile = true;
            return;
        }
        
        if (file.size > maxSize) {
            hasInvalidFile = true;
            return;
        }
        
        const fileDiv = document.createElement('div');
        fileDiv.className = 'flex items-center justify-between p-3 bg-gray-100 rounded-lg';
        fileDiv.innerHTML = `
            <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                    <span class="text-sm font-medium">${file.name}</span>
                    <span class="text-xs text-gray-500 block">(${formatFileSize(file.size)})</span>
                </div>
            </div>
            <button type="button" onclick="removeFile(${index})" class="text-red-500 hover:text-red-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        `;
        uploadedFilesContainer.appendChild(fileDiv);
    });
    
    if (hasInvalidFile) {
        showMessage('form-message', 'Please upload only valid image files (JPEG, PNG, WebP) under 10MB each.', 'error');
        e.target.value = '';
        uploadedFilesContainer.innerHTML = '';
    }
}

function validateAge(e) {
    const age = parseInt(e.target.value);
    if (age < 14 || age > 35) {
        e.target.classList.add('border-red-500');
    } else {
        e.target.classList.remove('border-red-500');
    }
}

function handleCategoryChange(e) {
    const category = e.target.value;
    const bustLabel = document.querySelector('label[for="bust"]');
    const dressSizeLabel = document.querySelector('label[for="dress-size"]');
    
    if (category === 'men') {
        if (bustLabel) bustLabel.textContent = 'Chest *';
        if (dressSizeLabel) dressSizeLabel.textContent = 'Suit Size *';
    } else {
        if (bustLabel) bustLabel.textContent = 'Bust *';
        if (dressSizeLabel) dressSizeLabel.textContent = 'Dress Size *';
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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