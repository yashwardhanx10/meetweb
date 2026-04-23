/**
 * Meetster Global Script
 * Handles scroll-reveal animations and progress bar
 */

function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });

    // Scroll Progress Bar logic
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progBar = document.getElementById("myBar");
    if (progBar) {
        progBar.style.width = scrolled + "%";
    }
}

// Event Listeners
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
document.addEventListener("DOMContentLoaded", reveal);

// FAQ Toggle
function toggleFAQ(element) {
    element.classList.toggle("active");
}
