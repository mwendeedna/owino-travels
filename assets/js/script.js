const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

});

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

    });

});
// ==========================
// Back to Top Button
// ==========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================
// Quote Request Form
// ==========================

const quoteForm = document.getElementById("quoteForm");

quoteForm?.addEventListener("submit", (event) => {

    event.preventDefault();

    const formData = new FormData(quoteForm);

    const fullName = formData.get("fullName");
    const company = formData.get("company");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const travelDate = formData.get("travelDate");
    const pickupLocation = formData.get("pickupLocation");
    const destination = formData.get("destination");
    const passengers = formData.get("passengers");
    const message = formData.get("message");

    fetch("https://script.google.com/macros/s/AKfycbxN18_ai27s0_jf5yTUsKCg2Y5iwRu6bA9n8ZOClMoKqbEz6KgKrqXwcWQbhrxVHKlIig/exec", {
        method: "POST",
        body: JSON.stringify({
            fullName,
            company,
            email,
            phone,
            service,
            travelDate,
            pickupLocation,
            destination,
            passengers,
            message
        })
    })
    .then(response => response.json())
    .then(data => {

        console.log("Quote request submitted:", data);

        alert("Thank you! Your quote request has been submitted.");

        quoteForm.reset();

    })
    .catch(error => {

        console.error("Error submitting quote request:", error);

        alert("Sorry, there was a problem submitting your request. Please try again.");

    });

});

/* =========================================================
   TESTIMONIAL CAROUSEL
   ========================================================= */

const testimonialStack = document.querySelector(".testimonial-stack");

if (testimonialStack) {

    const testimonialCards = Array.from(
        testimonialStack.querySelectorAll(".testimonial-card")
    );

    const testimonialDots = Array.from(
        document.querySelectorAll(".testimonial-dot")
    );

    const prevButton = document.querySelector(".testimonial-prev");
    const nextButton = document.querySelector(".testimonial-next");

    let currentIndex = 0;
    let autoRotate;

    function updateTestimonials() {

        testimonialCards.forEach((card, index) => {

            card.classList.remove(
                "testimonial-active",
                "testimonial-middle",
                "testimonial-back",
                "testimonial-out"
            );

            const position =
                (index - currentIndex + testimonialCards.length)
                % testimonialCards.length;

            if (position === 0) {
                card.classList.add("testimonial-active");
            }

            else if (position === 1) {
                card.classList.add("testimonial-middle");
            }

            else if (position === 2) {
                card.classList.add("testimonial-back");
            }

            else {
                card.classList.add("testimonial-out");
            }

        });

        testimonialDots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === currentIndex
            );
        });
    }

    function goToNextTestimonial() {
        currentIndex =
            (currentIndex + 1) % testimonialCards.length;

        updateTestimonials();
    }

    function goToPreviousTestimonial() {
        currentIndex =
            (currentIndex - 1 + testimonialCards.length)
            % testimonialCards.length;

        updateTestimonials();
    }

    function startAutoRotation() {

        clearInterval(autoRotate);

        autoRotate = setInterval(
            goToNextTestimonial,
            6000
        );
    }

    function stopAutoRotation() {
        clearInterval(autoRotate);
    }

    nextButton?.addEventListener(
        "click",
        () => {
            goToNextTestimonial();
            startAutoRotation();
        }
    );

    prevButton?.addEventListener(
        "click",
        () => {
            goToPreviousTestimonial();
            startAutoRotation();
        }
    );

    testimonialDots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            currentIndex = index;

            updateTestimonials();
            startAutoRotation();

        });

    });

    testimonialStack.addEventListener(
        "mouseenter",
        stopAutoRotation
    );

    testimonialStack.addEventListener(
        "mouseleave",
        startAutoRotation
    );

    updateTestimonials();
    startAutoRotation();
}