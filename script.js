document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    /* ----------------------------------------------------
       MOBILE NAVBAR & MENU TOGGLE
       ---------------------------------------------------- */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ----------------------------------------------------
       SCROLL EFFECTS (NAVBAR & BACK TO TOP)
       ---------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    /* ----------------------------------------------------
       TYPEWRITER EFFECT FOR HERO
       ---------------------------------------------------- */
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Data Analyst", "AI Engineer"];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
        const currentWord = words[wordIdx];

        if (isDeleting) {
            // Remove character
            typewriterElement.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typingDelay = 50; // Delete faster
        } else {
            // Add character
            typewriterElement.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typingDelay = 120; // Normal typing speed
        }

        // Handle word completion or deletion completion
        if (!isDeleting && charIdx === currentWord.length) {
            isDeleting = true;
            typingDelay = 2000; // Pause at full word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            typingDelay = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingDelay);
    }

    if (typewriterElement) {
        setTimeout(typeEffect, 500);
    }

    /* ----------------------------------------------------
       SKILLS FILTERING SYSTEM
       ---------------------------------------------------- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Set active class on button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-tab');

            // Hide/Show category cards
            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    // Small delay to trigger transition smoothly
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ----------------------------------------------------
       INTERSECTION OBSERVER (SCROLL REVEAL)
       ---------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Once animated, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null, // viewport
            threshold: 0.15, // 15% visibility
            rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before/after viewport entry
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    /* ----------------------------------------------------
       ACTIVE NAVIGATION OBSERVER
       ---------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    const navMenuLinks = document.querySelectorAll('.nav-menu a');

    if (sections.length > 0 && navMenuLinks.length > 0) {
        const activeObserverOptions = {
            root: null,
            threshold: 0.2, // Trigger when 20% of section is visible
            rootMargin: '-20% 0px -30% 0px' // offset focus zone
        };

        const activeObserverCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    navMenuLinks.forEach(link => {
                        const href = link.getAttribute('href');
                        if (href === `#${activeId}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        };

        const activeObserver = new IntersectionObserver(activeObserverCallback, activeObserverOptions);
        sections.forEach(section => {
            activeObserver.observe(section);
        });
    }

    /* ----------------------------------------------------
       COPY TO CLIPBOARD MICRO-INTERACTION
       ---------------------------------------------------- */
    const copyBtns = document.querySelectorAll('.copy-btn');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');

            navigator.clipboard.writeText(textToCopy).then(() => {
                // Change copy icon to check mark icon
                const iconWrapper = btn.querySelector('.copy-icon-wrapper');
                if (iconWrapper) {
                    iconWrapper.innerHTML = '<i data-lucide="check" class="green-icon"></i>';
                    lucide.createIcons(); // Re-instantiate icons

                    btn.style.borderColor = '#10b981';

                    // Revert after 2 seconds
                    setTimeout(() => {
                        iconWrapper.innerHTML = '<i data-lucide="copy" class="copy-icon"></i>';
                        lucide.createIcons();
                        btn.style.borderColor = '';
                    }, 2000);
                }
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    });

    /* ----------------------------------------------------
       CONTACT FORM VALIDATION, SUBMISSION & EMAILJS
       ---------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastClose = document.getElementById('toast-close');
    const submitBtn = document.getElementById('submit-btn');

    // =========================================================================
    // ⚙️ EMAILJS CREDENTIALS (PASTE YOUR KEYS HERE)
    // =========================================================================
    const EMAILJS_PUBLIC_KEY = "SZgse5PdCC-8g7IH3";   // Paste your Public Key
    const EMAILJS_SERVICE_ID = "service_jq7v81v";   // Paste your Service ID
    const EMAILJS_TEMPLATE_ID = "template_vyxgo9e"; // Paste your Template ID
    // =========================================================================

    // Initialize EmailJS Browser SDK with Public Key
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY
        });
    }

    // Email Validation Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(input, errorElement, validationFn) {
        const isValid = validationFn(input.value.trim());
        if (!isValid) {
            input.classList.add('invalid');
            errorElement.classList.add('visible');
            return false;
        } else {
            input.classList.remove('invalid');
            errorElement.classList.remove('visible');
            return true;
        }
    }

    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        // Clear error styling on input change
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('invalid');
                const errId = `${input.id}-error`;
                const errElement = document.getElementById(errId);
                if (errElement) errElement.classList.remove('visible');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform Validations
            const isNameValid = validateField(nameInput, nameError, val => val.length > 0);
            const isEmailValid = validateField(emailInput, emailError, val => emailRegex.test(val));
            const isSubjectValid = validateField(subjectInput, subjectError, val => val.length > 0);
            const isMessageValid = validateField(messageInput, messageError, val => val.length > 0);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Change submit button state to loading
                const btnText = submitBtn.querySelector('span');
                const originalText = btnText.textContent;

                submitBtn.disabled = true;
                btnText.textContent = 'Sending...';
                submitBtn.style.opacity = '0.7';

                // Check if keys are set, otherwise simulate frontend flow
                if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
                    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
                        .then(() => {
                            // Re-enable submit button
                            submitBtn.disabled = false;
                            btnText.textContent = originalText;
                            submitBtn.style.opacity = '1';

                            // Clear / Reset Form fields
                            contactForm.reset();

                            // Show Success Toast
                            showToast(true);
                        })
                        .catch((error) => {
                            console.error('EmailJS Send Error:', error);

                            // Re-enable submit button
                            submitBtn.disabled = false;
                            btnText.textContent = originalText;
                            submitBtn.style.opacity = '1';

                            // Show Error Toast
                            showToast(false);
                        });
                } else {
                    // Simulation Mode (if credentials are still placeholders)
                    console.log("EmailJS credentials not configured yet. Simulating submission...");
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        btnText.textContent = originalText;
                        submitBtn.style.opacity = '1';
                        contactForm.reset();
                        showToast(true);
                    }, 1000);
                }
            }
        });
    }

    function showToast(isSuccess = true) {
        if (toast) {
            const toastIcon = toast.querySelector('.toast-icon');
            const toastTitle = toast.querySelector('.toast-title');
            const toastMsg = toast.querySelector('.toast-msg');

            if (isSuccess) {
                toastIcon.innerHTML = '<i data-lucide="check-circle" class="green-icon"></i>';
                toastTitle.textContent = "Message Sent!";
                toastMsg.textContent = "Thank you for reaching out. I'll get back to you shortly.";
                toast.style.borderLeft = "4px solid #10b981";
            } else {
                toastIcon.innerHTML = '<i data-lucide="alert-circle" style="color: #ef4444;"></i>';
                toastTitle.textContent = "Sending Failed";
                toastMsg.textContent = "Something went wrong. Please email me directly at vaishnavishenvi77@gmail.com.";
                toast.style.borderLeft = "4px solid #ef4444";
            }

            // Render new Lucide icons inside toast
            lucide.createIcons();

            toast.classList.add('show');

            // Auto hide after 6 seconds
            setTimeout(() => {
                hideToast();
            }, 6000);
        }
    }

    function hideToast() {
        if (toast) {
            toast.classList.remove('show');
        }
    }

    if (toastClose) {
        toastClose.addEventListener('click', hideToast);
    }
});
