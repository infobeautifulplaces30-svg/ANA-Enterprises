document.addEventListener('DOMContentLoaded', () => {

    // --- Sticky Header & Scroll Top Button ---
    const header = document.querySelector('header');
    const scrollTopBtn = document.querySelector('.scroll-top-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('sticky');
            if (scrollTopBtn) scrollTopBtn.style.display = "block";
        } else {
            header.classList.remove('sticky');
            if (scrollTopBtn) scrollTopBtn.style.display = "none";
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });


    // --- Scroll Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('.fade-in-up, .reveal-left, .reveal-right, .reveal-bottom');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));


    // --- Animated Counters ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const wrapper = document.querySelector('#stats');

    let counted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;

                    // Lower inc to slow and higher to slow
                    const inc = target / speed;

                    if (count < target) {
                        // Add inc to count and output in counter
                        counter.innerText = Math.ceil(count + inc);
                        // Call function every ms
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                        // Add + sign for specific counters if needed
                        if (target > 100) counter.innerText += "+";
                    }
                };
                updateCount();
            });
            counted = true;
        }
    }, { threshold: 0.5 });

    if (wrapper) {
        counterObserver.observe(wrapper);
    }


    // --- EMI Calculator ---
    const amountSlider = document.getElementById('amount-slider');
    const rateSlider = document.getElementById('rate-slider');
    const tenureSlider = document.getElementById('tenure-slider');

    const amountInput = document.getElementById('loan-amount');
    const rateInput = document.getElementById('interest-rate');
    const tenureInput = document.getElementById('loan-tenure');

    const monthlyEMI = document.getElementById('monthly-emi');
    const totalInterest = document.getElementById('total-interest');
    const totalAmount = document.getElementById('total-amount');

    const resetBtn = document.getElementById('reset-calc');

    // Sync Sliders and Inputs
    function syncInput(slider, input) {
        slider.addEventListener('input', () => {
            input.value = slider.value;
            calculateEMI();
        });
        input.addEventListener('input', () => {
            slider.value = input.value;
            calculateEMI();
        });
    }

    if (amountSlider && amountInput) syncInput(amountSlider, amountInput);
    if (rateSlider && rateInput) syncInput(rateSlider, rateInput);
    if (tenureSlider && tenureInput) syncInput(tenureSlider, tenureInput);

    function calculateEMI() {
        const P = parseFloat(amountInput.value);
        const r = parseFloat(rateInput.value) / 12 / 100;
        const n = parseFloat(tenureInput.value) * 12;

        if (P > 0 && r > 0 && n > 0) {
            const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const totalPayable = emi * n;
            const interest = totalPayable - P;

            monthlyEMI.innerText = "₹ " + Math.round(emi).toLocaleString('en-IN');
            totalInterest.innerText = "₹ " + Math.round(interest).toLocaleString('en-IN');
            totalAmount.innerText = "₹ " + Math.round(totalPayable).toLocaleString('en-IN');
        } else {
            monthlyEMI.innerText = "₹ 0";
            totalInterest.innerText = "₹ 0";
            totalAmount.innerText = "₹ 0";
        }
    }

    // Initial Calculation
    if (amountInput) calculateEMI();

    // Reset Button
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            amountSlider.value = 500000;
            amountInput.value = 500000;
            rateSlider.value = 10.5;
            rateInput.value = 10.5;
            tenureSlider.value = 5;
            tenureInput.value = 5;
            calculateEMI();
        });
    }


    // --- FAQ Accordion ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Toggle active class
            header.classList.toggle('active');

            // Toggle height for animation
            const content = header.nextElementSibling;
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = 0;
            }

            // Close other open items (Optional - accordion behavior)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = 0;
                }
            });
        });
    });


    // --- Contact Form Submission (WhatsApp) ---
    const contactForms = document.querySelectorAll('.contact-form'); // Target all forms (index + product pages)

    contactForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Select inputs within the specific form being submitted
            // Use general selectors since product pages don't have IDs on inputs
            const nameInput = form.querySelector('input[type="text"]');
            const phoneInput = form.querySelector('input[type="tel"]'); // Ensure product pages use type="tel" for phone
            const emailInput = form.querySelector('input[type="email"]');
            const messageInput = form.querySelector('textarea');
            const loanTypeInput = form.querySelector('#loan-type'); // Only present on index page form

            // Extract values
            const name = nameInput ? nameInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            // Determine Loan Type: Dropdown value (index) or Page Title (product pages)
            let loanType = 'General Inquiry';
            if (loanTypeInput) {
                loanType = loanTypeInput.value;
            } else {
                // Formatting page title e.g. "Car Loan - ANA Enterprises" -> "Car Loan"
                const pageTitle = document.title;
                if (pageTitle.includes(' - ')) {
                    loanType = pageTitle.split(' - ')[0];
                } else {
                    loanType = pageTitle;
                }
            }

            if (name && phone) {
                // Format WhatsApp Message
                const text = `*New Inquiry via Website*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Email:* ${email}%0A` +
                    `*Loan Type:* ${loanType}%0A` +
                    `*Message:* ${message}%0A%0A` +
                    `*Source Page:* ${window.location.href}`;

                // WhatsApp API URL
                const whatsappUrl = `https://wa.me/919664669669?text=${text}`;

                // Open WhatsApp in new tab
                window.open(whatsappUrl, '_blank');

                // Optional: Reset form after sending
                form.reset();
            } else {
                alert('Please fill in at least your Name and Phone Number.');
            }
        });
    });

    // Dynamic Copyright Year
    const yearSpan = document.createElement('span');
    const currentYear = new Date().getFullYear();
    // Assuming you might want to update the year in the footer dynamically
    // But HTML is hardcoded 2026 as per prompt time, so leaving as is or finding selector
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = `&copy; ${currentYear} ANA Enterprises. All Rights Reserved.`;
    }

});
