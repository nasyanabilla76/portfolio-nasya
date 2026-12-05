
/* ==============================
   NASYA'S PASTEL GALAXY PORTFOLIO
============================== */


/* 1. GALAXY FLOATING STARS */

const galaxy = document.createElement("div");
galaxy.className = "galaxy-stars";

document.body.appendChild(galaxy);

const starSymbols = ["✦", "✧", "⋆", "✩", "♡"];

for (let i = 0; i < 35; i++) {

    const star = document.createElement("span");

    star.className = "floating-star";

    star.innerHTML =
        starSymbols[Math.floor(Math.random() * starSymbols.length)];

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 5 + "s";

    galaxy.appendChild(star);
}


/* 2. TYPING EFFECT */

const typingText = document.querySelector(".home-section h4");

const words = [
    "IT Student ✨",
    "Aspiring Software Engineer ♡",
    "Web Developer ☁",
    "Tech Enthusiast 🌷"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingAnimation() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typingAnimation, speed);
}

typingAnimation();


/* 3. SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".section-title, .skill-card, .portfolio-card, #about .row"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* 4. ACTIVE NAVBAR */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* 5. BACK TO TOP BUTTON */

const topButton = document.createElement("button");

topButton.innerHTML = '<i class="bi bi-arrow-up"></i>';
topButton.className = "back-to-top";
topButton.setAttribute("aria-label", "Kembali ke atas");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* 6. MOBILE NAVBAR */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        const navbarMenu = document.querySelector(
            ".navbar-collapse"
        );

        if (
            navbarMenu.classList.contains("show") &&
            typeof bootstrap !== "undefined"
        ) {

            const collapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            collapse.hide();

        }

    });

});


/* 7. CURRENT YEAR */

const footerYear = document.querySelector("footer .mb-0");

if (footerYear) {
    footerYear.innerHTML =
        `&copy; ${new Date().getFullYear()} Nasya Nabilla. All Rights Reserved.`;
}
