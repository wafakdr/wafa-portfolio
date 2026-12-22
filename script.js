
// 1. Select the menu button
const menuToggle = document.getElementById("menu-toggle");

// 2. Select the navigation links
const navLinks = document.querySelector(".nav-links");

// 3. Open and close the mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// 4. Close the menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// 5. Display the current year automatically
document.querySelector("footer p").textContent =
    `© ${new Date().getFullYear()} Wafa. All Rights Reserved.`;

console.log("Wafa Portfolio loaded successfully!");
