
// Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close the mobile menu
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after selecting a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Close the menu using the Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" &&
        navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
    }
});

// Project information stored in an array
const projects = [
    {
        title: "Student Website",
        category: "Web Development",
        image: "images/project1.jpg",
        alt: "photo of my Lab 8 student website",
        description: "This website was created as part of my web design course. I learned how to organize website content, create interactive features, and design a responsive layout that adjusts to different screen sizes."
    },
    {
        title: "Budget Tracker",
        category: "UI/UX Design",
        image: "images/project2.jpg",
        alt: "Screenshot of the Budget Track application landing page",
        description: "This interactive application focused on creating a simple and user-friendly budgeting application. The goal was to help users keep track of their spending and manage their finances more easily."
    },
    {
        title: "Java Project",
        category: "Programming",
        image: "images/project3.jpg",
        alt: "Screenshot of my Java programming assignment",
        description: "I developed a Java program that takes and organizes information so users sort data and do calculations. The project shows how programming can make data management simple."
    }
];

// Select the project gallery
const gallery = document.getElementById("project-gallery");

// Generate project cards dynamically
projects.forEach(function (project) {
    const card = document.createElement("article");

    card.classList.add("project-card");

    card.innerHTML = `
        <img src="${project.image}"
            alt="${project.alt}"
            width="400"
            height="250"
            loading="lazy">

        <h3>${project.title}</h3>

        <p class="project-category">
            ${project.category}
        </p>

        <p>${project.description}</p>
    `;

    gallery.appendChild(card);
});

// Contact form elements
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

// Clear previous validation messages
contactForm.addEventListener("input", function () {
    nameInput.setCustomValidity("");
    phoneInput.setCustomValidity("");
    messageInput.setCustomValidity("");
    formMessage.textContent = "";
});

// Display an error for invalid fields
contactForm.addEventListener("invalid", function () {
    formMessage.style.color = "#B22222";

    formMessage.textContent =
        "Please complete all required fields correctly.";
}, true);

// Validate the contact form
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    const contactMethod = document.querySelector(
        'input[name="contact-method"]:checked'
    );

    formMessage.style.color = "#B22222";

    // Validate the name
    if (name.length < 2) {
        nameInput.setCustomValidity(
            "Please enter a valid name."
        );

        contactForm.reportValidity();
        return;
    }

    // Validate the message length
    if (message.length < 10) {
        messageInput.setCustomValidity(
            "Please enter at least 10 characters."
        );

        contactForm.reportValidity();
        return;
    }

    // Require a phone number if phone contact is selected
    if (contactMethod &&
        contactMethod.value === "phone" &&
        phone === "") {

        phoneInput.setCustomValidity(
            "Please enter your phone number."
        );

        contactForm.reportValidity();
        return;
    }

    // Validate the phone number format
    if (phone !== "" &&
        !/^[0-9()+ -]{7,20}$/.test(phone)) {

        phoneInput.setCustomValidity(
            "Please enter a valid phone number."
        );

        contactForm.reportValidity();
        return;
    }

    // Display successful validation
    formMessage.style.color = "#33452E";

    formMessage.textContent =
        "Thank you! Your form was successfully validated. No email was sent.";

    // Reset the form
    contactForm.reset();
});
