// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Scroll to register section
function scrollToRegister() {
    document.getElementById('register').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Form submission handling
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        certificate: document.getElementById('certificate').value
    };
    
    // Validate form
    if (!formData.fullName || !formData.email || !formData.phone || !formData.certificate) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Phone validation
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(formData.phone)) {
        alert('Please enter a valid phone number');
        return;
    }
    
    // Success message
    alert(`Thank you ${formData.fullName}! Your registration for ${getCertificateName(formData.certificate)} has been submitted successfully. We will contact you soon.`);
    
    // Reset form
    this.reset();
});

// Get certificate name for display
function getCertificateName(value) {
    const certificates = {
        'web-dev': 'Web Development',
        'digital-marketing': 'Digital Marketing',
        'data-analysis': 'Data Analysis'
    };
    return certificates[value] || value;
}

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(44, 62, 80, 0.95)';
    } else {
        header.style.background = '#2c3e50';
    }
});