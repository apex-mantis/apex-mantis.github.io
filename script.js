// ACTIVE NAVIGATION EFFECT

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {

            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `nav a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });
}, {
    threshold: 0.3
});

sections.forEach((section) => {
    observer.observe(section);
});

// APEX MANTIS LOADING SCREEN

window.addEventListener("load", function () {
    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.add("loader-hidden");

        setTimeout(function () {
            loader.remove();
        }, 700);
    }
});

// APEX MANTIS TYPING EFFECT

const typingText = document.getElementById("typing-text");

const typingWords = [
    "Aspiring AI Engineer",
    "Technology Enthusiast",
    "Python Programmer",
    "Future Innovator"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = typingWords[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentWord.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// APEX MANTIS LIVE DIGITAL CLOCK AND DATE

function startDigitalClock() {

    const clock = document.getElementById("live-clock");
    const date = document.getElementById("live-date");

    if (!clock || !date) return;

    function updateClock() {

        const now = new Date();

        // Update Ghana time
        clock.textContent = now.toLocaleTimeString("en-GB", {
            timeZone: "Africa/Accra",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        // Update Ghana date
        date.textContent = now.toLocaleDateString("en-GB", {
            timeZone: "Africa/Accra",
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).toUpperCase();
    }

    updateClock();
    setInterval(updateClock, 1000);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startDigitalClock);
} else {
    startDigitalClock();
}

// APEX MANTIS FLOATING PARTICLES

const particlesContainer = document.getElementById("particles-container");

if (
    particlesContainer &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        // Random horizontal position
        particle.style.left = Math.random() * 100 + "%";

        // Random animation duration
        particle.style.animationDuration =
            (10 + Math.random() * 15) + "s";

        // Random starting delay
        particle.style.animationDelay =
            (Math.random() * 15) + "s";

        // Random particle size
        const size = 2 + Math.random() * 4;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particlesContainer.appendChild(particle);
    }
}

// APEX MANTIS INTERACTIVE MOUSE GLOW

const hero = document.querySelector(".hero");
const mouseGlow = document.getElementById("mouse-glow");

if (hero && mouseGlow) {

    hero.addEventListener("mousemove", function (event) {

        const rect = hero.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        mouseGlow.style.left = x + "px";
        mouseGlow.style.top = y + "px";

        mouseGlow.style.opacity = "1";
    });

    hero.addEventListener("mouseleave", function () {
        mouseGlow.style.opacity = "0";
    });
}

// APEX MANTIS SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    "section:not(.hero) .section-container, .project-card, .timeline-item, .stat-card"
);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} 

// APEX MANTIS SCROLL PROGRESS

const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", function () {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    if (scrollProgress) {
        scrollProgress.style.width = progress + "%";
    }

});

// APEX MANTIS BACK-TO-TOP BUTTON

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }

    });

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// APEX MANTIS SKILL INDICATOR ANIMATION

const skillCards = document.querySelectorAll(".skill-card");

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    skillCards.forEach(card => {
        card.classList.add("animate-indicators");
    });

} else {

    const skillObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("animate-indicators");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.3
    });

    skillCards.forEach(card => {
        skillObserver.observe(card);
    });

}

// APEX MANTIS PROJECT FILTERING AND SEARCH

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectSearch = document.getElementById("project-search");

let selectedFilter = "all";

// FILTER PROJECTS
function filterProjects() {

    const searchTerm = projectSearch
        ? projectSearch.value.toLowerCase().trim()
        : "";

    projectCards.forEach(card => {

        const category = card.dataset.category;
        const projectContent = card.textContent.toLowerCase();

        const matchesCategory =
            selectedFilter === "all" || category === selectedFilter;

        const matchesSearch =
            projectContent.includes(searchTerm);

        if (matchesCategory && matchesSearch) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });

}

// FILTER BUTTONS
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterProjects();

    });

});

// SEARCH INPUT
if (projectSearch) {
    projectSearch.addEventListener("input", filterProjects);
}

// PROJECT DETAILS POPUP

const detailsButtons = document.querySelectorAll(".details-btn");
const projectModal = document.getElementById("project-modal");
const closeModal = document.getElementById("close-modal");

const projectDetails = {
    calculator: {
        title: "Python Calculator",
        description: "A beginner Python project demonstrating mathematical operations, functions and programming fundamentals.",
        technologies: ["Python", "Functions", "Conditionals"],
        status: "Completed",
        github: "https://github.com/apex-mantis/python-learning-journey"
    },

    dice: {
        title: "Dice Rolling Game",
        description: "A Python game that simulates rolling dice using random number generation. It demonstrates loops, user interaction and the random module.",
        technologies: ["Python", "Random Module", "Loops"],
        status: "Completed",
        github: "https://github.com/apex-mantis/dice-rolling-game"
    },

         rps: {
    title: "Rock Paper Scissors",
    description: "An interactive Python game featuring random computer selections, score tracking, input validation and Best-of-5 gameplay with early victory detection.",
    technologies: ["Python", "Random Module", "While Loops", "Conditionals", "Logical Operators"],
    status: "Completed",
    github: "https://github.com/apex-mantis/rock-paper-scissors"
},

studentAnalyzer: {
    title: "Student Performance Analyzer",
    description: "A Python application that registers student records, validates scores, calculates averages, assigns grades, determines pass or fail status, ranks students and generates class summaries. Student records are saved using JSON.",
    technologies: ["Python", "JSON", "Functions", "Data Management", "Exception Handling"],
    status: "Completed",
    github: "https://github.com/apex-mantis/student-performance-analyzer"
},

        futureAI: {
        title: "Future AI Project",
        description: "An upcoming project focused on exploring artificial intelligence, machine learning and the development of intelligent solutions.",
        technologies: ["Python", "Artificial Intelligence", "Machine Learning"],
        status: "Coming Soon",
        github: "https://github.com/apex-mantis"
    }
};

detailsButtons.forEach(button => {
    button.addEventListener("click", function () {

        const project = projectDetails[this.dataset.project];

        if (!project) return;

        document.getElementById("modal-title").textContent = project.title;
        document.getElementById("modal-description").textContent = project.description;
        document.getElementById("modal-status").textContent = project.status;

        const technologies = document.getElementById("modal-technologies");

        technologies.innerHTML = "";

        project.technologies.forEach(tech => {
            const span = document.createElement("span");
            span.textContent = tech;
            technologies.appendChild(span);
        });

        document.getElementById("modal-github").href = project.github;

        projectModal.classList.add("active");
        closeModal.focus();
    });
});

let lastFocusedButton = null;

detailsButtons.forEach(button => {
    button.addEventListener("click", function () {
        lastFocusedButton = this;
    });
});

function closeProjectModal() {
    projectModal.classList.remove("active");

    if (lastFocusedButton) {
        lastFocusedButton.focus();
    }
}

closeModal.addEventListener("click", closeProjectModal);

projectModal.addEventListener("click", function (event) {
    if (event.target === projectModal) {
        closeProjectModal();
    }
});

// CLOSE PROJECT POPUP WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && projectModal.classList.contains("active")) {
        closeProjectModal();
    }
});

// PROJECT POPUP KEYBOARD NAVIGATION

projectModal.addEventListener("keydown", function (event) {

    if (event.key === "Tab") {

        const focusableElements = projectModal.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        }

        else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});

// CUSTOM CURSOR

const customCursor = document.getElementById("custom-cursor");

if (customCursor) {

    document.addEventListener("mousemove", function (event) {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });

    const hoverElements = document.querySelectorAll(
        "a, button, input, textarea"
    );

    hoverElements.forEach(element => {

        element.addEventListener("mouseenter", function () {
            customCursor.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", function () {
            customCursor.classList.remove("cursor-hover");
        });

    });
}

// APEX MANTIS SOUND SYSTEM

const soundToggle = document.getElementById("sound-toggle");

let soundEnabled = false;
let audioContext = null;

function playClickSound() {

    if (!soundEnabled) return;

    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
        300,
        audioContext.currentTime + 0.1
    );

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.1
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

if (soundToggle) {

    soundToggle.addEventListener("click", function () {

        soundEnabled = !soundEnabled;

        soundToggle.textContent = soundEnabled
            ? "🔊 Sound ON"
            : "🔇 Sound OFF";

        soundToggle.setAttribute(
            "aria-label",
            soundEnabled ? "Turn sound off" : "Turn sound on"
        );

        if (soundEnabled) {
            playClickSound();
        }

    });

    document.querySelectorAll("a, button").forEach(element => {

        if (element === soundToggle) return;

        element.addEventListener("click", playClickSound);

    });

}

// APEX MANTIS THEME SWITCHER

const themeButtons = document.querySelectorAll(".theme-btn");

themeButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedTheme = this.dataset.theme;

        // Apply selected theme
        if (selectedTheme === "purple") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute(
                "data-theme",
                selectedTheme
            );
        }

        // Update active button
        themeButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        // Remember the selected theme
        localStorage.setItem("apex-mantis-theme", selectedTheme);

    });

});

// LOAD SAVED THEME

const savedTheme = localStorage.getItem("apex-mantis-theme");

if (savedTheme) {

    if (savedTheme === "purple") {
        document.documentElement.removeAttribute("data-theme");
    } else {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    themeButtons.forEach(button => {
        const isActive = button.dataset.theme === savedTheme;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

}

// AUTOMATIC PROJECT STATISTICS

function updateProjectStats() {
    const projects = document.querySelectorAll(".project-card");

    let completed = 0;
    let inProgress = 0;
    let upcoming = 0;

    const technologies = new Set();

    projects.forEach(project => {
        const status = project.querySelector(".project-status");

        if (!status) return;

        const projectStatus = status.textContent.trim().toLowerCase();

        if (projectStatus === "completed") {
    completed++;
} else if (projectStatus === "in progress") {
    inProgress++;
} else if (
    projectStatus === "planned" ||
    projectStatus === "upcoming" ||
    projectStatus === "coming soon"
) {
    upcoming++;
}

        project.querySelectorAll(".project-tech span").forEach(tech => {
            technologies.add(tech.textContent.trim());
        });
    });

    document.getElementById("completed-count").textContent =
        String(completed).padStart(2, "0");

    document.getElementById("progress-count").textContent =
        String(inProgress).padStart(2, "0");

    document.getElementById("upcoming-count").textContent =
        String(upcoming).padStart(2, "0");

    document.getElementById("technology-count").textContent =
        String(technologies.size).padStart(2, "0");
}

document.addEventListener("DOMContentLoaded", updateProjectStats);

// APEX MANTIS - AUTOMATIC PROJECT STATISTICS

function updateProjectStats() {
    const projects = document.querySelectorAll(".project-card");

    let completed = 0;
    let inProgress = 0;
    let upcoming = 0;

    const technologies = new Set();

    projects.forEach(project => {
        const status = project.querySelector(".project-status");

        if (!status) return;

        const projectStatus = status.textContent.trim().toLowerCase();

        if (projectStatus === "completed") {
            completed++;
        } else if (projectStatus === "in progress") {
            inProgress++;
        } else if (
            projectStatus === "planned" ||
            projectStatus === "upcoming" ||
            projectStatus === "coming soon"
        ) {
            upcoming++;
        }

        project.querySelectorAll(".project-tech span").forEach(tech => {
            technologies.add(tech.textContent.trim());
        });
    });

    document.getElementById("completed-count").textContent =
        String(completed).padStart(2, "0");

    document.getElementById("progress-count").textContent =
        String(inProgress).padStart(2, "0");

    document.getElementById("upcoming-count").textContent =
        String(upcoming).padStart(2, "0");

    document.getElementById("technology-count").textContent =
        String(technologies.size).padStart(2, "0");
}

updateProjectStats();