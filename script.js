
/* =========================================
   1. GLOBAL VARIABLES
========================================= */

let tabs = [
    "profile",
    "skills",
    "projects",
    "achievements",
    "contact"
];

let currentTab = 0;
let currentSubsection = 0;
let currentImageIndex = 0;

let currentImages = [];


/* =========================================
   2. HTML ELEMENT REFERENCES
========================================= */

let mainButtons = document.querySelectorAll("#main-navigation button");
let subNavigation = document.getElementById("sub-navigation");

let displayPicture = document.querySelector(".display-picture");
let previousImage = document.getElementById("previous-image");
let nextImage = document.getElementById("next-image");

const pageTitle = document.getElementById("page-title");

let mainNavigation = document.getElementById("main-navigation");
const highlight = document.getElementById("navigation-highlight");


/* =========================================
   3. SOUND EFFECTS
========================================= */

const sounds = {
    background: new Audio("assets/sound/background.mp3"),
    hover: new Audio("assets/sound/hover.mp3"),
    main: new Audio("assets/sound/main.mp3"),
    press: new Audio("assets/sound/press.mp3"),
    reject: new Audio("assets/sound/reject.mp3")
};

/* SOUND VOLUMES */
sounds.background.loop = true;
sounds.background.volume = 0.35;

sounds.hover.volume = 0.10;
sounds.press.volume = 0.05;
sounds.main.volume = 0.10;


/* PLAY SOUND */
function playSound(name) {

    const sound = sounds[name];

    sound.pause();
    sound.currentTime = 0;

    sound.play().catch(() => {});
}


/* START BACKGROUND MUSIC */
let backgroundStarted = false;

function startBackgroundMusic() {

    if (backgroundStarted) return;

    backgroundStarted = true;

    sounds.background.play().catch(() => {});
}

document.addEventListener("pointerdown", startBackgroundMusic);
document.addEventListener("keydown", startBackgroundMusic);


/* HOVER SOUND */
document.addEventListener("pointerover", function(event) {

    const element = event.target.closest(
        "button, a, [role='button']"
    );

    if (!element || element.contains(event.relatedTarget)) return;

    /* IGNORE ALREADY-SELECTED NAVIGATION */
    if (
        element.classList.contains("active") &&
        (
            element.closest("#main-navigation") ||
            element.closest("#sub-navigation")
        )
    ) {
        return;
    }

    playSound("hover");
});


/* =========================================
   4. PAGE TITLE DATA
========================================= */

const pageTitles = {
    profile: "Profile",
    skills: "Skills",
    projects: "Projects",
    achievements: "Achievements",
    contact: "Contact Information"
};


/* =========================================
   5. IMAGE COLLECTIONS
========================================= */

let imageFiles = {

    /* PROFILE */
    profile: {

        "Personal Introduction": [
            "profile_personal_introduction.png"
        ],

        "Personal Background": [
            "personal_background.png"
        ],

        "Education": [
            "profile_education_1_yam.png",
            "profile_education_2_pisq.png",
            "profile_education_3_cklc.png",
            "profile_education_4_pcnhs.png",
            "profile_education_5_pcshs.png",
            "profile_education_6_pupsp.png"
        ],

        "Interests & Hobbies": [
            "profile_interests_&_hobbies_1_drawing.png",
            "profile_interests_&_hobbies_2_basketball.png",
            "profile_interests_&_hobbies_3_organize.png",
            "profile_interests_&_hobbies_4_music.png",
            "profile_interests_&_hobbies_5_stand_up.png",
            "profile_interests_&_hobbies_6_superhero.png",
            "profile_interests_&_hobbies_7_gaming.png"
        ]
    },


    /* PROJECTS */
    projects: {

        "money lite": [
            "project_1_money_lite.png"
        ],

        "shopping list": [
            "project_2_shopping_list.png"
        ],

        "Ellie": [
            "project_3_ellie.png"
        ],

        "Overseer": [
            "project_4_overseer.jpg"
        ]
    },


    /* ACHIEVEMENTS */
    achievements: {

        "CODESPARK 2026": [
            "achievements_1_codespark.png"
        ],

        "GAME JAM+ MANILA": [
            "achievements_2_game_jam_manila.png"
        ],

        "GAME JAM 2026": [
            "achievements_3_game_jam.png"
        ],

        "PayPal AI Hackaton": [
            "achievements_4_paypal_ai_hackaton.png"
        ],

        "#HackLaguna": [
            "achievements_5_hack_laguna.png"
        ],

        "#BuildHybridAI 2026": [
            "achievements_6_firebase_ai_logic.png"
        ]
    }
};


/* =========================================
   6. MAIN TAB NAVIGATION
========================================= */

/* SHOW MAIN TAB */
function showTab(index) {

    if (index < 0 || index >= tabs.length) {
        return;
    }

    if (index !== currentTab) {
        playSound("main");
    }

    currentTab = index;
    currentSubsection = 0;
    currentImageIndex = 0;


    /* HIDE ALL SECTIONS */
    let sections = document.querySelectorAll(".portfolio-section");

    sections.forEach(function(section) {
        section.classList.add("hidden");
    });


    /* SHOW ACTIVE SECTION */
    let activeSection = document.getElementById(tabs[currentTab]);

    activeSection.classList.remove("hidden");


    /* UPDATE MAIN NAVIGATION */
    mainButtons.forEach(function(button, i) {
        button.classList.toggle("active", i === currentTab);
    });


    /* UPDATE SLIDING HIGHLIGHT */
    updateNavigationHighlight();


    /* UPDATE PAGE TITLE */
    pageTitle.textContent = pageTitles[tabs[currentTab]];


    /* CHECK FOR SIMPLE LAYOUT */
    let simpleLayout =
        tabs[currentTab] === "skills" ||
        tabs[currentTab] === "contact";

    document.getElementById("portfolio-layout")
        .classList.toggle("no-gallery-layout", simpleLayout);


    if (simpleLayout) {

        /* CLEAR SECONDARY NAVIGATION */
        subNavigation.innerHTML = "";


        /* SHOW ALL SUBSECTIONS */
        let subsections = activeSection.querySelectorAll(".subsection");

        subsections.forEach(function(subsection) {
            subsection.classList.remove("hidden");
        });


        /* HIDE IMAGE GALLERY */
        currentImages = [];

        displayPicture.style.visibility = "hidden";
        previousImage.style.display = "none";
        nextImage.style.display = "none";

    } else {

        createSubNavigation();
        showSubsection(0);
    }
}


/* =========================================
   7. NAVIGATION SLIDING HIGHLIGHT
========================================= */

function updateNavigationHighlight() {

    const activeButton = mainButtons[currentTab];

    if (!activeButton || !highlight) return;

    highlight.style.width = activeButton.offsetWidth + "px";
    highlight.style.height = activeButton.offsetHeight + "px";

    highlight.style.transform =
        `translate(${activeButton.offsetLeft}px, -50%)`;
}


/* NAVIGATION RESIZE HANDLER */
let resizeTimeout;

window.addEventListener("resize", function() {

    mainNavigation.classList.add("resizing");

    requestAnimationFrame(updateNavigationHighlight);

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(function() {
        updateNavigationHighlight();
        mainNavigation.classList.remove("resizing");
    }, 150);

});


/* =========================================
   8. SECONDARY NAVIGATION
========================================= */

/* CREATE SUBSECTION NAVIGATION */
function createSubNavigation() {

    subNavigation.innerHTML = "";

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");

    subsections.forEach(function(subsection, index) {

        let button = document.createElement("button");

        button.textContent = subsection.dataset.label;

        button.addEventListener("click", function() {
            playSound("press");
            showSubsection(index);
        });

        subNavigation.appendChild(button);
    });
}


/* SHOW SUBSECTION */
function showSubsection(index) {

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");
    let buttons = subNavigation.querySelectorAll("button");

    if (index < 0 || index >= subsections.length) {
        return;
    }

    currentSubsection = index;
    currentImageIndex = 0;


    /* SHOW SELECTED SUBSECTION */
    subsections.forEach(function(subsection, i) {
        subsection.classList.toggle("hidden", i !== currentSubsection);
    });


    /* UPDATE SECONDARY NAVIGATION */
    buttons.forEach(function(button, i) {
        button.classList.toggle("active", i === currentSubsection);
    });

    updateImageGallery();
}


/* =========================================
   9. IMAGE GALLERY
========================================= */

function updateImageGallery() {

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");

    let subsectionLabel = subsections[currentSubsection].dataset.label;

    currentImages = imageFiles[tabs[currentTab]]?.[subsectionLabel] || [];


    /* CHECK FOR IMAGE-FREE ACHIEVEMENTS */
    let isImageFreeAchievement =
        tabs[currentTab] === "achievements" &&
        currentSubsection >= 6;

    let noImageLayout =
        currentImages.length === 0 || isImageFreeAchievement;

    let portfolioLayout = document.getElementById("portfolio-layout");


    /* CONTROL COLUMN LAYOUT */
    portfolioLayout.classList.toggle("no-image-layout", noImageLayout);


    /* CONTROL IMAGE VISIBILITY */
    if (!noImageLayout && currentImages.length > 0) {

        displayPicture.src =
            "assets/content/" + currentImages[currentImageIndex];

        displayPicture.style.visibility = "visible";

    } else {

        displayPicture.style.visibility = "hidden";
    }


    /* CONTROL GALLERY ARROWS */
    let showArrows =
        !noImageLayout && currentImages.length > 1;

    previousImage.style.display = showArrows ? "block" : "none";
    nextImage.style.display = showArrows ? "block" : "none";
}


/* CHANGE DISPLAYED IMAGE */
function changeImage(direction) {

    if (currentImages.length <= 1) {
        playSound("reject");
        return;
    }

    playSound("press");

    currentImageIndex =
        (currentImageIndex + direction + currentImages.length)
        % currentImages.length;

    updateImageGallery();


    /* ACTIVATE ARROW GLOW */
    const arrow = direction === -1
        ? previousImage
        : nextImage;

    arrow.classList.add("glow");

    setTimeout(() => {
        arrow.classList.remove("glow");
    }, 250);
}


/* =========================================
   10. MAIN NAVIGATION BUTTON EVENTS
========================================= */

mainButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {
        showTab(index);
    });

});


/* =========================================
   11. IMAGE GALLERY BUTTON EVENTS
========================================= */

previousImage.addEventListener("click", function() {
    changeImage(-1);
});

nextImage.addEventListener("click", function() {
    changeImage(1);
});


/* =========================================
   12. LINK CLICK SOUND
========================================= */

document.addEventListener("click", function(event) {

    const link = event.target.closest("a");

    if (link) {
        playSound("press");
    }

});


/* =========================================
   13. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function(event) {

    /* IGNORE KEYBOARD CONTROLS WHILE TYPING */
    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {
        return;
    }

    let key = event.key.toLowerCase();


    /* MAIN NAVIGATION: Q / E */

    if (key === "q") {

        if (currentTab > 0) {
            showTab(currentTab - 1);
        } else {
            playSound("reject");
        }
    }

    if (key === "e") {

        if (currentTab < tabs.length - 1) {
            showTab(currentTab + 1);
        } else {
            playSound("reject");
        }
    }


    /* SUBSECTION NAVIGATION: W / S */

    if (key === "w" || key === "s") {

        let activeSection = document.getElementById(tabs[currentTab]);
        let subsections = activeSection.querySelectorAll(".subsection");

        let nextIndex = key === "w"
            ? currentSubsection - 1
            : currentSubsection + 1;

        if (nextIndex >= 0 && nextIndex < subsections.length) {
            playSound("press");
            showSubsection(nextIndex);
        } else {
            playSound("reject");
        }
    }


    /* IMAGE GALLERY: A / D */

    if (key === "a") {
        changeImage(-1);
    }

    if (key === "d") {
        changeImage(1);
    }

});


/* =========================================
   14. INITIALIZE PORTFOLIO
========================================= */

showTab(0);


/* =========================================
   15. LIGHT MODE TOGGLE
========================================= */

const lightModeToggle = document.getElementById("light-mode-toggle");

lightModeToggle.addEventListener("click", function(event) {

    event.preventDefault();

    document.body.classList.toggle("light-mode");

    lightModeToggle.textContent =
        document.body.classList.contains("light-mode")
            ? "Dark Mode"
            : "Light Mode";

});


