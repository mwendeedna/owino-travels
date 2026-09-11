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

quoteForm.addEventListener("submit", (event) => {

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