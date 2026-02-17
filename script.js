/* ===================================
   Phoenix Tech - JavaScript Functionality
   Complete Rebuild - Clean Architecture
   =================================== */

// ===================================
// 1. NAVIGATION
// ===================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });

            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// 2. SMART CALCULATOR
// ===================================
const businessTypeInput = document.getElementById('businessType');
const avgTicketInput = document.getElementById('avgTicket');
const monthlyAppointmentsInput = document.getElementById('monthlyAppointments');
const noShowRateInput = document.getElementById('noShowRate');
const calculateBtn = document.getElementById('calculateBtn');
const resultsDiv = document.getElementById('results');
const calculatorCta = document.getElementById('calculatorCta');
const yearlyLossSpan = document.getElementById('yearlyLoss');
const recoverableRevenueSpan = document.getElementById('recoverableRevenue');

// Business type configurations with keywords
const businessConfigs = [
    {
        keywords: ['зъболекар', 'дентал', 'dental', 'зъб', 'стоматолог'],
        avgTicket: 150,
        noShowRate: 12,
        name: 'Зъболекарска Клиника'
    },
    {
        keywords: ['автосервиз', 'auto', 'сервиз', 'автомобил', 'кола', 'механик'],
        avgTicket: 200,
        noShowRate: 10,
        name: 'Автосервиз'
    },
    {
        keywords: ['фризьор', 'beauty', 'салон', 'красота', 'маникюр', 'козметика'],
        avgTicket: 60,
        noShowRate: 20,
        name: 'Салон за Красота'
    },
    {
        keywords: ['адвокат', 'legal', 'юрист', 'право', 'консултант'],
        avgTicket: 250,
        noShowRate: 8,
        name: 'Адвокатска Кантора'
    },
    {
        keywords: ['лекар', 'medical', 'медицин', 'клиника', 'доктор'],
        avgTicket: 120,
        noShowRate: 15,
        name: 'Медицински Кабинет'
    }
];

// Auto-fill based on business type
businessTypeInput.addEventListener('input', () => {
    const input = businessTypeInput.value.toLowerCase().trim();

    if (input.length < 3) return;

    // Find matching business config
    const matchedConfig = businessConfigs.find(config =>
        config.keywords.some(keyword => input.includes(keyword))
    );

    if (matchedConfig) {
        // Add highlight effect
        avgTicketInput.parentElement.classList.add('highlight-change');
        noShowRateInput.parentElement.classList.add('highlight-change');

        // Set values
        avgTicketInput.value = matchedConfig.avgTicket;
        noShowRateInput.value = matchedConfig.noShowRate;

        // Remove highlight after animation
        setTimeout(() => {
            avgTicketInput.parentElement.classList.remove('highlight-change');
            noShowRateInput.parentElement.classList.remove('highlight-change');
        }, 1000);
    }
});

// Calculate revenue loss
calculateBtn.addEventListener('click', () => {
    const avgTicket = parseFloat(avgTicketInput.value) || 0;
    const monthlyAppointments = parseFloat(monthlyAppointmentsInput.value) || 0;
    const noShowRate = parseFloat(noShowRateInput.value) || 0;

    if (avgTicket === 0 || monthlyAppointments === 0 || noShowRate === 0) {
        alert('Моля, попълнете всички полета!');
        return;
    }

    // Calculate yearly loss
    const yearlyAppointments = monthlyAppointments * 12;
    const noShows = yearlyAppointments * (noShowRate / 100);
    const yearlyLoss = noShows * avgTicket;

    // Calculate recoverable revenue (assuming 80% reduction in no-shows)
    const recoverable = yearlyLoss * 0.8;

    // Display results
    yearlyLossSpan.textContent = formatCurrency(yearlyLoss);
    recoverableRevenueSpan.textContent = formatCurrency(recoverable);

    // Show results with animation
    resultsDiv.style.display = 'grid';
    calculatorCta.style.display = 'block';

    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Format currency
function formatCurrency(amount) {
    return Math.round(amount).toLocaleString('bg-BG') + ' лв';
}

// ===================================
// 3. USE CASE TABS
// ===================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// ===================================
// 4. FAQ ACCORDION
// ===================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all FAQ items
        faqItems.forEach(faq => faq.classList.remove('active'));

        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ===================================
// 5. CONTACT FORM
// ===================================
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const businessType = formData.get('businessType');
    const message = formData.get('message');

    // Basic validation
    if (!name || !phone) {
        alert('Моля, попълнете задължителните полета!');
        return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        alert('Моля, въведете валиден телефонен номер!');
        return;
    }

    // Simulate form submission
    console.log('Form submitted:', { name, phone, businessType, message });

    // Hide form and show success message
    contactForm.style.display = 'none';
    contactSuccess.style.display = 'block';

    // Scroll to success message
    contactSuccess.scrollIntoView({ behavior: 'smooth' });

    // Optional: Reset form after 5 seconds
    setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        contactSuccess.style.display = 'none';
    }, 5000);
});

// ===================================
// 6. STATS COUNTER ANIMATION
// ===================================
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };

        updateCounter();
    });
}

// Trigger stats animation on scroll
const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===================================
// 7. SCROLL ANIMATIONS
// ===================================
const fadeElements = document.querySelectorAll('.problem-card, .solution-card, .timeline-item, .testimonial-card');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            entry.target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';

            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ===================================
// 8. SMOOTH SCROLL FOR ALL LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if it's just "#"
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// 9. INITIALIZE ON LOAD
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Phoenix Tech website loaded successfully!');

    // Add initial fade-in to hero
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroContent && heroVisual) {
        heroContent.style.opacity = '0';
        heroVisual.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroVisual.style.transform = 'translateY(30px)';

        setTimeout(() => {
            heroContent.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            heroVisual.style.transition = 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s';
            heroContent.style.opacity = '1';
            heroVisual.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
            heroVisual.style.transform = 'translateY(0)';
        }, 100);
    }
});
