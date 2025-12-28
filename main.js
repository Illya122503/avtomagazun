// Main JavaScript - AutoParts Polonne

// Navigation active link handling
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPage.includes(href) || (currentPage.endsWith('index.html') && href === '../index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const element = document.querySelector(href);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Mobile menu toggle (if needed for future mobile optimization)
function toggleMobileMenu() {
    const navbar = document.querySelector('.navbar-menu');
    if (navbar) {
        navbar.classList.toggle('active');
    }
}

// Product order tracking (simple simulation)
window.addEventListener('load', () => {
    // Check if there's any pending order notification
    const pendingOrder = sessionStorage.getItem('pendingOrder');
    if (pendingOrder) {
        if (window.DEBUG) console.log('Pending order:', pendingOrder);
        sessionStorage.removeItem('pendingOrder');
    }
});

// Analytics tracking (optional, for future implementation)
function trackEvent(category, action, label) {
    if (window.DEBUG) console.log(`Event: ${category} - ${action} - ${label}`);
    // This could be connected to Google Analytics or other tracking service
}

// Utility function for formatting currency
function formatPrice(price) {
    return price.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Utility function for phone number formatting
function formatPhone(phone) {
    return phone.replace(/(\d{2})(\d{3})(\d{3})(\d{2})(\d{2})/, '+$1 ($2) $3-$4-$5');
}

// Export functions for global use
window.AutoParts = {
    trackEvent,
    formatPrice,
    formatPhone,
    toggleMobileMenu
};
