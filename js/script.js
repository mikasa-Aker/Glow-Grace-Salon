// Mobile Hamburger Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Smooth Scrolling for Nav Links
// Smooth Scrolling for Nav Links (only for in-page anchors starting with #)
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {  // Only prevent default and scroll for in-page links
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
        // Close mobile menu after clicking (for all links)
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Subtle Animation on Scroll (e.g., fade-in for sections)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Optional: WhatsApp Button (Extra Feature)
const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/14165551234'; // Replace with real number
whatsappBtn.innerHTML = '💬 Chat on WhatsApp';
whatsappBtn.style.position = 'fixed';
whatsappBtn.style.bottom = '20px';
whatsappBtn.style.right = '20px';
whatsappBtn.style.backgroundColor = '#25d366';
whatsappBtn.style.color = '#fff';
whatsappBtn.style.padding = '1rem';
whatsappBtn.style.borderRadius = '50px';
whatsappBtn.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
whatsappBtn.style.zIndex = '1000';
whatsappBtn.style.display = 'none'; // Show on scroll
document.body.appendChild(whatsappBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        whatsappBtn.style.display = 'block';
    } else {
        whatsappBtn.style.display = 'none';
    }
});