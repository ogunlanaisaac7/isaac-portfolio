
/* =========================================
   ISAAC OGUNLANA — PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navItems.forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", (event) => {
            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // =====================================
    // STICKY HEADER
    // =====================================

    const header = document.getElementById("header");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });

    updateHeader();


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element, index) => {

        // Slightly stagger nearby cards
        if (
            element.classList.contains("skill-card") ||
            element.classList.contains("project-card")
        ) {
            element.style.transitionDelay = `${(index % 3) * 100}ms`;
        }

        observer.observe(element);

    });


    // =====================================
    // ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        navItems.forEach((link) => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonText = submitButton.innerHTML;

            const formData = new FormData(contactForm);

            const messageData = {
                name: formData.get("name").trim(),
                email: formData.get("email").trim(),
                subject: formData.get("subject").trim(),
                message: formData.get("message").trim()
            };

            if (
                !messageData.name ||
                !messageData.email ||
                !messageData.subject ||
                !messageData.message
            ) {
                formStatus.textContent = "Please complete all fields.";
                return;
            }

            submitButton.disabled = true;
            submitButton.innerHTML = "Sending...";

            formStatus.textContent = "Sending your message...";

            try {

                const response = await fetch("https://formsubmit.co/ajax/ogunlanaisaac7@gmail.com", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(messageData)

                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "Message could not be sent."
                    );
                }

                formStatus.textContent =
                    "✓ Message received successfully!";

                formStatus.style.color = "#c5ff4a";

                contactForm.reset();

            } catch (error) {

                console.error("Contact form error:", error);

                formStatus.textContent =
            error.message || "Could not send your message. Please try again.";

                formStatus.style.color = "#ff6b8a";

            } finally {

                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;

            }

        });

    }


    // =====================================
    // FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // PORTRAIT MOUSE MOVEMENT
    // =====================================

    const heroVisual = document.querySelector(".hero-visual");
    const profileFrame = document.querySelector(".profile-frame");

    if (
        heroVisual &&
        profileFrame &&
        window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        heroVisual.addEventListener("mousemove", (event) => {

            const bounds = heroVisual.getBoundingClientRect();

            const mouseX =
                (event.clientX - bounds.left) / bounds.width - 0.5;

            const mouseY =
                (event.clientY - bounds.top) / bounds.height - 0.5;

            profileFrame.style.transform =
                `translate(${mouseX * 10}px, ${mouseY * 10}px)`;

        });

        heroVisual.addEventListener("mouseleave", () => {

            profileFrame.style.transform = "translate(0, 0)";

        });

    }


    // =====================================
    // PAGE READY
    // =====================================

    document.body.classList.add("page-loaded");

    console.log("Isaac Portfolio initialized successfully.");

});
