```javascript
// Smooth Scrolling
document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// Fade-in Animation
const sections = document.querySelectorAll("section");

function showSections() {
    sections.forEach(function (section) {
        const position = section.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
}

// Run animation when scrolling
window.addEventListener("scroll", showSections);

// Run animation when page loads
window.addEventListener("load", showSections);
```
