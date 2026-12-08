/* =================================
   1. MOBILE NAVIGATION MENU
================================= */

// Select HTML elements

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Open and close navigation menu

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    // Change menu icon

    if (navMenu.classList.contains("active")) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


/* =================================
   2. CONTACT FORM VALIDATION
================================= */

// Select contact form

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    // Prevent page from refreshing

    event.preventDefault();

    // Get customer information

    const fullName = contactForm.querySelector(
        'input[type="text"]'
    ).value.trim();

    const email = contactForm.querySelector(
        'input[type="email"]'
    ).value.trim();

    const subject = contactForm.querySelectorAll(
        'input[type="text"]'
    )[1].value.trim();

    const message = contactForm.querySelector(
        "textarea"
    ).value.trim();


    // Check empty fields

    if (
        fullName === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        formMessage.textContent =
            "Please fill in all fields.";

        formMessage.style.color = "red";

        return;

    }


    // Check email format

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;

    }


    // Display success message

    formMessage.textContent =
        "Thank you, " + fullName +
        "! Your message has been prepared successfully.";

    formMessage.style.color = "green";


    // Clear form fields

    contactForm.reset();

});


/* =================================
   3. CURRENT YEAR IN FOOTER
================================= */

const copyright = document.querySelector(".copyright p");

copyright.textContent =
    "© " + new Date().getFullYear() +
    " Nunama Construction. All Rights Reserved.";


/* =================================
   4. BUTTON INTERACTION
================================= */

// Select all buttons that link to contact section

const quoteButtons = document.querySelectorAll(
    'a[href="#contact"]'
);

quoteButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        console.log(
            "Welcome to Nunama Construction!"
        );

    });

});


/* =================================
   5. WEBSITE LOADED MESSAGE
================================= */

console.log(
    "Nunama Construction website loaded successfully!"
);
/* =================================
   6. ACTIVE NAVIGATION ON SCROLL
================================= */

const pageSections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-menu a");

function highlightNavigation() {

    let currentSection = "home";

    pageSections.forEach(function(section) {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 160) {
            currentSection = section.id;
        }

    });

    navItems.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", highlightNavigation);
window.addEventListener("load", highlightNavigation);

// Run once immediately
highlightNavigation();