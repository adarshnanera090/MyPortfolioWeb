/**
 * Adarsh's Portfolio Website Core Logic
 * Handles Typewriter Effect, Mobile Navigation, and Scroll Behaviors
 */

document.addEventListener("DOMContentLoaded", () => {

    // ==================== STICKY HEADER & SCROLL BEHAVIOR ====================

    const header = document.querySelector("header");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-container .links a");

    window.addEventListener("scroll", () => {

        // Sticky Header scroll styling
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active Link Highlighting based on scroll position
        let currentSectionId = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // ==================== MOBILE MENU TOGGLE ====================

    const hamburgMenu = document.querySelector(".hamburg");
    const closeMenu = document.querySelector(".cancel");
    const dropdownMenu = document.querySelector(".dropdown");
    const dropdownLinks = document.querySelectorAll(".dropdown-links a");

    // Open mobile menu
    if (hamburgMenu && dropdownMenu) {

        hamburgMenu.addEventListener("click", () => {
            dropdownMenu.classList.add("active");
        });
    }

    // Close mobile menu via X mark
    if (closeMenu && dropdownMenu) {

        closeMenu.addEventListener("click", () => {
            dropdownMenu.classList.remove("active");
        });
    }

    // Close mobile menu when clicking any link
    dropdownLinks.forEach(link => {

        link.addEventListener("click", () => {
            dropdownMenu.classList.remove("active");
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (event) => {

        if (
            dropdownMenu &&
            dropdownMenu.classList.contains("active")
        ) {

            if (
                !dropdownMenu.contains(event.target) &&
                !hamburgMenu.contains(event.target)
            ) {
                dropdownMenu.classList.remove("active");
            }
        }
    });

    // ==================== TYPEWRITER EFFECT ====================

    const typewriterElement = document.getElementById("typewriter");

    const words = [
        "Aspiring AI/ML Engineer",
        "Data Science Enthusiast",
        "Tech Enthusiast"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (isDeleting) {

            // Remove character
            typewriterElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            typeSpeed = 75;

        } else {

            // Add character
            typewriterElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            typeSpeed = 150;
        }

        // Pause before deleting
        if (!isDeleting && charIndex === currentWord.length) {

            typeSpeed = 2000;
            isDeleting = true;
        }

        // Move to next word
        else if (isDeleting && charIndex === 0) {

            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Start typewriter
    if (typewriterElement) {
        typeEffect();
    }

    // ==================== CONTACT FORM BACKEND CONNECTION ====================

    const portfolioForm = document.getElementById("portfolio-form");

    if (portfolioForm) {

        portfolioForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            try {

                const response = await fetch("http://localhost:5000/contact", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        message
                    })
                });

                const data = await response.json();

                alert(data.message);

                portfolioForm.reset();

            } catch (error) {

                console.log(error);

                alert("Failed to send message");
            }
        });
    }
});