// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior: 'smooth'
            });
    });
});
// Navbar shadow on scroll

const hamburger = document.getElementById("hamburger");
const sidePanel = document.getElementById("sidePanel");
const closeBtn = document.getElementById("closeBtn");

hamburger.addEventListener("click", () => {
    sidePanel.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("active");
});