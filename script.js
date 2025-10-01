// Responsive Navbar Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.onclick = () => {
    navLinks.classList.toggle('show');
};

// Smooth Scroll for Navbar
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        navLinks.classList.remove('show');
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        const target = document.querySelector(this.getAttribute('href'));
        window.scrollTo({
            top: target.offsetTop - 60,
            behavior: 'smooth'
        });
    });
});

// Simple Contact Form Handler (Demo Only)
document.getElementById('contactForm').onsubmit = function(e) {
    e.preventDefault();
    document.getElementById('formMessage').textContent = "Thank you! Your message has been sent.";
    this.reset();
};