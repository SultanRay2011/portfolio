
const contactBtn = document.getElementById("contactBtn");
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// Contact button
contactBtn.addEventListener("click", function() {
    alert("Hello! Thanks for visiting my portfolio.");
});

// Mobile navigation
menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
const navLinks= navbar.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});
