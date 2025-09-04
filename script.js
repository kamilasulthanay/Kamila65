
// Toggle mobile menu

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("show");

});

// Simple contact form validation

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if (name && email && message) {

    formStatus.textContent = "Message sent successfully!";

    formStatus.style.color = "#28a745"; // green success

    contactForm.reset();

  } else {

    formStatus.textContent = "Please fill in all fields.";

    formStatus.style.color = "#e63946"; // red error

  }

});

// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href"))

      .scrollIntoView({ behavior: "smooth" });

  });

});