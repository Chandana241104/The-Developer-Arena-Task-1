// Form validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Reset previous error states
            clearErrors();
            
            // Validate form
            let isValid = true;
            
            // Name validation
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                showError('name', 'Name is required');
                isValid = false;
            }
            
            // Email validation
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Message validation
            const message = document.getElementById('message');
            if (!message.value.trim()) {
                showError('message', 'Message is required');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError('message', 'Message must be at least 10 characters');
                isValid = false;
            }
            
            // Phone validation (optional)
            const phone = document.getElementById('phone');
            if (phone.value.trim()) {
                const phoneRegex = /^[\d\s\-\(\)]+$/;
                if (!phoneRegex.test(phone.value)) {
                    showError('phone', 'Please enter a valid phone number');
                    isValid = false;
                }
            }
            
            // If form is valid, show success message
            if (isValid) {
                showSuccessMessage();
                contactForm.reset();
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
});

function validateField(field) {
    const id = field.id;
    const value = field.value.trim();
    
    switch(id) {
        case 'name':
            if (!value) {
                showError(id, 'Name is required');
            } else {
                clearFieldError(id);
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) {
                showError(id, 'Email is required');
            } else if (!emailRegex.test(value)) {
                showError(id, 'Please enter a valid email address');
            } else {
                clearFieldError(id);
            }
            break;
            
        case 'message':
            if (!value) {
                showError(id, 'Message is required');
            } else if (value.length < 10) {
                showError(id, 'Message must be at least 10 characters');
            } else {
                clearFieldError(id);
            }
            break;
            
        case 'phone':
            if (value) {
                const phoneRegex = /^[\d\s\-\(\)]+$/;
                if (!phoneRegex.test(value)) {
                    showError(id, 'Please enter a valid phone number');
                } else {
                    clearFieldError(id);
                }
            }
            break;
    }
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field && errorElement) {
        field.classList.add('error');
        errorElement.textContent = message;
        
        // Add error class to form group
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
        }
    }
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field && errorElement) {
        field.classList.remove('error');
        errorElement.textContent = '';
        
        // Remove error class from form group
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('error');
        }
    }
}

function clearErrors() {
    const errorFields = document.querySelectorAll('.error');
    errorFields.forEach(field => {
        field.classList.remove('error');
    });
    
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
        msg.textContent = '';
    });
    
    const formGroups = document.querySelectorAll('.form-group.error');
    formGroups.forEach(group => {
        group.classList.remove('error');
    });
}

function showSuccessMessage() {
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Thank you for your message! We\'ll get back to you soon.';
    successMessage.style.cssText = `
        background-color: #2e8b57;
        color: white;
        padding: 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        text-align: center;
    `;
    
    // Insert at top of form
    const contactForm = document.getElementById('contactForm');
    contactForm.insertBefore(successMessage, contactForm.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}