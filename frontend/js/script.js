/* =========================================
   JUICE PORTFOLIO
   Main JavaScript
========================================= */


/* =========================================
   1. INITIALISE THE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("JUICE Portfolio: JavaScript loaded successfully.");

    initialiseNavigation();
    initialiseMobileNavigation();
    initialiseSmoothScrolling();
    initialiseFooterYear();
    initialiseContactForm();

});


/* =========================================
   2. NAVIGATION
========================================= */

function initialiseNavigation() {

    const navigationLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    navigationLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });

}


/* =========================================
   3. SMOOTH SCROLLING
========================================= */

function initialiseSmoothScrolling() {

    const anchorLinks = document.querySelectorAll(
        'a[href*="#"]'
    );

    anchorLinks.forEach(link => {

        link.addEventListener("click", event => {

            const linkUrl = new URL(
                link.href,
                window.location.href
            );

            if (
                linkUrl.origin !== window.location.origin ||
                linkUrl.pathname !== window.location.pathname ||
                !linkUrl.hash
            ) {
                return;
            }

            const target = document.querySelector(
                linkUrl.hash
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth",
                block: "start"
            });

            history.pushState(null, "", linkUrl.hash);

        });

    });

}


/* =========================================
   4. AUTOMATIC FOOTER YEAR
========================================= */

function initialiseFooterYear() {

    const footerParagraphs = document.querySelectorAll(
        ".site-footer p"
    );

    footerParagraphs.forEach(paragraph => {

        if (paragraph.textContent.includes("©")) {

            paragraph.textContent =
                `© ${new Date().getFullYear()} JUICE. All rights reserved.`;

        }

    });

}

/* =========================================
   5. MOBILE NAVIGATION
========================================= */

function initialiseMobileNavigation() {

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-navigation");

    if (!menuToggle || !navigation) return;


    function closeMenu() {

        navigation.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    }


    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    document.addEventListener("click", event => {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });

}

/* =========================================
   6. CONTACT FORM
========================================= */

function initialiseContactForm() {

    const contactForm = document.querySelector(
        "#contact-form-element"
    );

    if (!contactForm) return;

    const feedback = document.querySelector(
        "#form-feedback"
    );

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const originalButtonText = submitButton.textContent;

    const CONTACT_API_URL = "/api/v1/contact";


    contactForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();
            return;

        }

        const formData = new FormData(contactForm);

        const messageData = {
            name: formData.get("name").trim(),
            email: formData.get("email").trim(),
            subject: formData.get("subject").trim(),
            message: formData.get("message").trim()
        };

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        feedback.textContent = "Sending your message...";
        feedback.style.color = "var(--secondary)";

        try {

            const response = await fetch(CONTACT_API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(messageData)

            });

            const result = await response.json();

            if (!response.ok) {

                throw new Error(
                    result.detail || "Message delivery failed."
                );

            }

            feedback.textContent =
                "Your message has been sent successfully.";

            feedback.style.color = "#27834A";

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            feedback.textContent =
                "We couldn't send your message. Please try again.";

            feedback.style.color = "#C0392B";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;

        }

    });

}

/* =========================================
   END OF JUICE PORTFOLIO JAVASCRIPT
========================================= */