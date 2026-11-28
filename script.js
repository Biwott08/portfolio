const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Change menu icon
    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";

    });

});


const footer = document.querySelector("footer p");

footer.innerHTML =
    "&copy; " + new Date().getFullYear() +
    " Biwott Kennedy. All Rights Reserved.";


console.log("Welcome to Biwott Kennedy's Portfolio!");
console.log("Website loaded successfully.");
