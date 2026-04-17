// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Animate skill bars on scroll
const skillBars = document.querySelectorAll('.skill-fill');

function animateSkillBars() {
    skillBars.forEach((bar, index) => {
        const barTop = bar.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (barTop < windowHeight - 50 && !bar.classList.contains('animated')) {
            setTimeout(() => {
                bar.style.width = bar.getAttribute('data-width');
                bar.classList.add('animated');
            }, index * 200); // Stagger animation
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Contact form submission with enhanced feedback
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (name && email && message) {
        // Create success message
        const successMsg = document.createElement('div');
        successMsg.textContent = 'Thank you for your message! I will get back to you soon.';
        successMsg.style.cssText = `
            background: linear-gradient(45deg, #27ae60, #2ecc71);
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            font-weight: bold;
            animation: slideIn 0.5s ease-out;
        `;

        contactForm.appendChild(successMsg);
        contactForm.reset();

        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.remove();
        }, 5000);
    } else {
        // Create error message
        const errorMsg = document.createElement('div');
        errorMsg.textContent = 'Please fill in all fields.';
        errorMsg.style.cssText = `
            background: linear-gradient(45deg, #e74c3c, #c0392b);
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            font-weight: bold;
            animation: slideIn 0.5s ease-out;
        `;

        contactForm.appendChild(errorMsg);

        // Remove error message after 3 seconds
        setTimeout(() => {
            errorMsg.remove();
        }, 3000);
    }
});

// Enhanced project card interactions
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02) rotateX(5deg)';
        this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
        this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    });
});

// Typing effect for the about section with enhanced styling
const aboutText = document.querySelector('.about-text p:first-child');
const originalText = aboutText.textContent;
aboutText.textContent = '';

let i = 0;
let typingSpeed = 50;

function typeWriter() {
    if (i < originalText.length) {
        aboutText.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Add cursor blink effect
        aboutText.style.borderRight = '2px solid #3498db';
        setInterval(() => {
            aboutText.style.borderRight = aboutText.style.borderRight ? '' : '2px solid #3498db';
        }, 500);
    }
}

// Start typing effect when about section is in view
function checkAboutSection() {
    const aboutSection = document.getElementById('about');
    const aboutTop = aboutSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (aboutTop < windowHeight - 100 && i === 0) {
        typeWriter();
    }
}

window.addEventListener('scroll', checkAboutSection);
window.addEventListener('load', checkAboutSection);

// Parallax effect for background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const body = document.body;
    body.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add CSS for slideIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    body.loaded .section {
        animation: fadeInUp 0.8s ease-out;
    }

    .section.animate {
        animation: fadeInUp 0.8s ease-out;
    }
`;
document.head.appendChild(style);