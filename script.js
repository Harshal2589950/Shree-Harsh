document.addEventListener('DOMContentLoaded', function(){
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(!toggle || !navLinks) return;

    toggle.addEventListener('click', function(){
        navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
});
// Smooth scrolling when clicking in-page links (#contact etc)
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (e) {
            const section = document.querySelector(this.getAttribute("href"));
            if (section) {
                e.preventDefault();
                section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // If page opened with a #hash, auto scroll smoothly
    if (location.hash) {
        const section = document.querySelector(location.hash);
        if (section) {
            setTimeout(() => {
                section.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }
    }
});

// Auto Add ACTIVE class to current page link
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-links a");
    const current = location.pathname.split("/").pop().toLowerCase();

    links.forEach(link => {
        const linkPage = link.getAttribute("href").toLowerCase();
        if (linkPage.includes(current)) {
            link.classList.add("active");
        }
    });
});