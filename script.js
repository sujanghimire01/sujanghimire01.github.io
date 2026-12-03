// ===========================
// SUJAN GHIMIRE PORTFOLIO JS
// ===========================


// 1. TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "App Developer",
    "Flutter Developer",
    "Software Developer",
    "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();


// 2. NEPALI / ENGLISH LANGUAGE SWITCH

const langBtn = document.getElementById("langBtn");

let currentLanguage = "en";

const translations = {

    en: {
        welcome: "HELLO, WELCOME TO MY PORTFOLIO",
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",
        heroTitle: "I'm",
        heroRole: "I'm a",
        description:
            "I build modern mobile applications, creative digital experiences and powerful solutions using technology.",
        explore: "Explore Projects",
        contactMe: "Contact Me",
        aboutTitle: "About Me",
        aboutText:
            "My name is Sujan Ghimire. I am an App Developer passionate about Flutter, Firebase and modern technology. I enjoy creating useful applications and exploring new technologies.",
        skillsTitle: "My Skills",
        projectsTitle: "My Projects",
        nepalflix: "Movie Streaming Application",
        weather: "Nepal Weather Application",
        foodflow: "Food Delivery Application",
        calculator: "Smart Utility Application",
        connect: "Connect With Me",
        connectText: "Let's build something amazing together!",
        github: "GitHub Profile",
        email: "Send Me an Email"
    },

    ne: {
        welcome: "मेरो पोर्टफोलियोमा स्वागत छ",
        home: "गृहपृष्ठ",
        about: "मेरो बारेमा",
        skills: "सीपहरू",
        projects: "प्रोजेक्टहरू",
        contact: "सम्पर्क",
        heroTitle: "म हुँ",
        heroRole: "म एक",
        description:
            "म आधुनिक मोबाइल एप्लिकेसन, डिजिटल अनुभव र प्रविधिमा आधारित उपयोगी समाधानहरू निर्माण गर्छु।",
        explore: "प्रोजेक्टहरू हेर्नुहोस्",
        contactMe: "सम्पर्क गर्नुहोस्",
        aboutTitle: "मेरो बारेमा",
        aboutText:
            "मेरो नाम सुजन घिमिरे हो। म Flutter, Firebase र आधुनिक प्रविधिमा रुचि राख्ने App Developer हुँ। उपयोगी एप्लिकेसन निर्माण गर्न मलाई मन पर्छ।",
        skillsTitle: "मेरा सीपहरू",
        projectsTitle: "मेरा प्रोजेक्टहरू",
        nepalflix: "चलचित्र स्ट्रिमिङ एप्लिकेसन",
        weather: "नेपाल मौसम एप्लिकेसन",
        foodflow: "खाना डेलिभरी एप्लिकेसन",
        calculator: "स्मार्ट युटिलिटी एप्लिकेसन",
        connect: "मसँग सम्पर्क गर्नुहोस्",
        connectText: "सँगै केही उत्कृष्ट निर्माण गरौँ!",
        github: "GitHub प्रोफाइल",
        email: "इमेल पठाउनुहोस्"
    }
};


function changeLanguage() {

    currentLanguage = currentLanguage === "en" ? "ne" : "en";

    const t = translations[currentLanguage];

    langBtn.textContent = currentLanguage === "en" ? "नेपाली" : "English";

    const navLinks = document.querySelectorAll(".nav-links a");

    const navKeys = ["home", "about", "skills", "projects", "contact"];

    navLinks.forEach((link, index) => {
        link.textContent = t[navKeys[index]];
    });

    document.querySelector(".welcome").textContent = t.welcome;

    document.querySelector(".hero h1").innerHTML =
        `${t.heroTitle} <span>Sujan Ghimire</span>`;

    document.querySelector(".hero h2").innerHTML =
        `${t.heroRole} <span id="typing"></span>`;

    typingElement = document.getElementById("typing");

    document.querySelector(".hero-description").textContent = t.description;

    const heroButtons = document.querySelectorAll(".hero-buttons a");
    heroButtons[0].textContent = t.explore;
    heroButtons[1].textContent = t.contactMe;

    const sectionHeadings = document.querySelectorAll(".section h2");

    sectionHeadings[0].textContent = t.aboutTitle;
    sectionHeadings[1].textContent = t.skillsTitle;
    sectionHeadings[2].textContent = t.projectsTitle;
    sectionHeadings[3].textContent = t.connect;

    document.querySelector("#about p").textContent = t.aboutText;

    const projectCards = document.querySelectorAll("#projects .card p");

    projectCards[0].textContent = t.nepalflix;
    projectCards[1].textContent = t.weather;
    projectCards[2].textContent = t.foodflow;
    projectCards[3].textContent = t.calculator;

    document.querySelector("#contact > p").textContent = t.connectText;

    const contactButtons = document.querySelectorAll(".contact-buttons a");

    contactButtons[0].textContent = t.github;
    contactButtons[1].textContent = t.email;

    document.documentElement.lang = currentLanguage;
}

if (langBtn) {
    langBtn.addEventListener("click", changeLanguage);
}


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".section, .hero-content, .hero-visual");

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 4. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});