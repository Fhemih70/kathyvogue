// Navbar Scroll Behavior
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Smooth Scroll for Navigation Links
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

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeUp');
        }
    });
}, observerOptions);

// Observe elements for animations
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.animate-fadeInLeft, .animate-fadeInRight, .animate-slideUp, .animate-fadeInUp');
    animateElements.forEach(el => observer.observe(el));
});

// Modal Functionality for Collections
function openModal(collectionName) {
    const modal = new bootstrap.Modal(document.getElementById('collectionModal'));
    const modalTitle = document.getElementById('collectionModalLabel');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');

    modalTitle.textContent = collectionName;

    // Set modal content based on collection
    const collections = {
        'Spring Elegance': {
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1983&q=80',
            description: 'A vibrant collection celebrating the freshness of spring with delicate fabrics and pastel hues. Each piece is designed to evoke the gentle beauty of blooming flowers and new beginnings.'
        },
        'Urban Chic': {
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1935&q=80',
            description: 'Modern, edgy designs perfect for the city dweller. Featuring sleek silhouettes, bold patterns, and versatile pieces that transition seamlessly from day to night.'
        },
        'Evening Glamour': {
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
            description: 'Sophisticated evening wear that commands attention. Intricate details, luxurious fabrics, and timeless elegance for those unforgettable nights.'
        }
    };

    if (collections[collectionName]) {
        modalImage.src = collections[collectionName].image;
        modalDescription.textContent = collections[collectionName].description;
    }

    modal.show();
}

// Form Validation and Submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const datetime = document.getElementById('datetime').value;
    const message = document.getElementById('message').value.trim();

    // Validation
    let isValid = true;
    let errors = [];

    if (!name) {
        isValid = false;
        errors.push('Full Name is required');
    }

    if (!email) {
        isValid = false;
        errors.push('Email Address is required');
    } else if (!isValidEmail(email)) {
        isValid = false;
        errors.push('Please enter a valid email address');
    }

    if (!isValid) {
        alert('Please correct the following errors:\n' + errors.join('\n'));
        return;
    }

    // Success message (in a real app, this would send data to a server)
    showToast('Thank you! We\'ll be in touch soon.', 'success');

    // Reset form
    this.reset();
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showToast(message, type) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'success' ? 'success' : 'danger'} position-fixed`;
    toast.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    toast.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
            <span>${message}</span>
            <button type="button" class="btn-close" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;

    document.body.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Carousel Autoplay
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('testimonialCarousel');
    if (carousel) {
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000, // 5 seconds
            pause: 'hover'
        });
    }
});

// Floating Button Scroll to Form
document.getElementById('floatingBtn').addEventListener('click', function() {
    const bookSection = document.getElementById('book');
    bookSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Back to Top Button (optional, can be added later if needed)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
