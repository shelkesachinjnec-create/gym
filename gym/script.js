// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Firebase Configuration
// Replace with your Firebase config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Initialize EmailJS
// Replace with your EmailJS public key
emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");

// Loader
window.addEventListener('load', function() {
    setTimeout(() => {
        document.querySelector('.loader-wrapper').classList.add('hidden');
    }, 1500);
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Active link highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Generate QR Codes (Static for demo)
document.addEventListener('DOMContentLoaded', function() {
    // Gym QR
    const gymQRContainer = document.getElementById('gymQR');
    gymQRContainer.innerHTML = '<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=sunhealth@okhdfcbank&pn=Sun%20Health%20Club" alt="Gym QR Code" style="width: 200px; height: 200px; border-radius: 10px;">';
    
    // Riya Sound QR
    const riyaQRContainer = document.getElementById('riyaQR');
    riyaQRContainer.innerHTML = '<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=riyasound@okicici&pn=Riya%20Sound" alt="Riya Sound QR Code" style="width: 200px; height: 200px; border-radius: 10px;">';
});

// Handle Form Submission
document.getElementById('inquiryForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');
    
    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        contactNumber: document.getElementById('contactNumber').value,
        email: document.getElementById('email').value,
        interest: document.getElementById('interest').value,
        eventDetails: document.getElementById('eventDetails').value,
        preferredDate: document.getElementById('preferredDate').value,
        timestamp: new Date().toISOString(),
        status: 'unread'
    };
    
    try {
        // 1. Save to Firebase Firestore (for admin panel)
        const docRef = await db.collection('inquiries').add(formData);
        
        // 2. Send Email using EmailJS
        const emailParams = {
            to_email: 'admin@sunhealthclub.com', // Change to your email
            from_name: formData.fullName,
            from_email: formData.email,
            phone: formData.contactNumber,
            interest: formData.interest,
            details: formData.eventDetails,
            date: formData.preferredDate,
            reply_to: formData.email
        };
        
        await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailParams);
        
        // Show success message
        formMessage.className = 'form-message success';
        formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Inquiry sent successfully! We\'ll contact you soon.';
        
        // Reset form
        document.getElementById('inquiryForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        formMessage.className = 'form-message error';
        formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Something went wrong. Please try again.';
    } finally {
        // Enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Send Inquiry</span><i class="fas fa-paper-plane"></i>';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
});

// Gallery Auto-scroll
const galleryTrack = document.querySelector('.gallery-track');
if (galleryTrack) {
    // Clone gallery items for infinite scroll effect
    const items = galleryTrack.innerHTML;
    galleryTrack.innerHTML = items + items;
}

// Smooth scroll for anchor links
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

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const heroVideo = document.getElementById('heroVideo');
    const scrolled = window.pageYOffset;
    if (heroVideo) {
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .payment-card, .sound-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});