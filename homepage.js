/* Homepage JavaScript */


// Dark Mode Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const themeStorageKey = "themePreference";
let savedTheme = null;

try {
    savedTheme = window.localStorage.getItem(themeStorageKey);
} catch (error) {
    console.error("Unable to read the saved theme preference.", error);
}

const darkModeEnabled = savedTheme === "dark";
document.body.classList.toggle("dark-mode", darkModeEnabled);
themeToggle.textContent = darkModeEnabled ? "Light mode" : "Dark mode";

themeToggle.addEventListener("click", function () {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = darkModeEnabled
        ? "Light mode"
        : "Dark mode";

    try {
        window.localStorage.setItem(themeStorageKey, darkModeEnabled ? "dark" : "light");
    } catch (error) {
        console.error("Unable to save the theme preference.", error);
    }
});

const workInProgressModal = document.getElementById("work-in-progress");
const closeNoticeButton = document.getElementById("close-notice");

closeNoticeButton.addEventListener("click", function () {
    workInProgressModal.close();
});

workInProgressModal.showModal();

// Function to display skills and technologies //
function displaySkills() {
    const skills = [
        "JavaScript",
        "HTML",
        "CSS",
        "C#",
        "Basic SQL",
        "Visual Studio Code",
        "GitHub",
        "Graphic Design",
        "Video Editing",
        "Live2D Animation and Rigging",
        "Character Design",
        "Creative Writing",
        "Basic Game Development",
        "RPG Maker MV Proficency"
    ];

    const skillsList = document.getElementById("skills");
    skillsList.innerHTML = ""; // Clear existing content

    for (let i = 0; i < skills.length; i++) {
        const li = document.createElement("li");
        li.textContent = skills[i];
        skillsList.appendChild(li);
    }

};

displaySkills();

const projectStorageKey = "professionalProjects";
const defaultProfessionalProjects = [
    {
        title: "NeonReflections Store Page",
        summary: "A colorful storefront website for the NeonReflections brand.",
        repository: "https://github.com/KeyApo/Website-Design-Project",
        image: "images/NeonReflections_Store.png",
        imageAlt: "Screenshot of the NeonReflections Store website"
    },
    {
        title: "Potion Recipes Website",
        summary: "A website featuring a collection of potion recipes.",
        repository: "https://github.com/KeyApo/Web-Design-2.5-Performance-Assessment-Potion-Recipes"
    }
];

const storedProfessionalProjects = window.sessionStorage.getItem(projectStorageKey);
let professionalProjects;

if (storedProfessionalProjects === null) {
    professionalProjects = defaultProfessionalProjects;
    window.sessionStorage.setItem(
        projectStorageKey,
        JSON.stringify(professionalProjects)
    );
} else {
    professionalProjects = JSON.parse(storedProfessionalProjects);

    if (!Array.isArray(professionalProjects)) {
        throw new TypeError("Stored professional projects must be an array.");
    }
}

// Display professional projects from their project objects.
function displayProfessionalProjects() {
    const projectsSection = document.querySelector("#professional-projects");

    professionalProjects.forEach(function (project) {
        const projectItem = document.createElement("article");
        const title = document.createElement("p");
        const repositoryLink = document.createElement("a");
        const summary = document.createElement("p");

        projectItem.className = "project-item";
        title.className = "description";
        repositoryLink.href = project.repository;
        repositoryLink.target = "_blank";
        repositoryLink.rel = "noopener noreferrer";
        repositoryLink.textContent = project.title;
        title.appendChild(repositoryLink);
        summary.textContent = project.summary;
        projectItem.append(title, summary);

        if (project.image) {
            const imageLink = document.createElement("a");
            const image = document.createElement("img");

            imageLink.href = project.repository;
            imageLink.target = "_blank";
            imageLink.rel = "noopener noreferrer";
            image.src = project.image;
            image.alt = project.imageAlt;
            image.className = "center-image";
            imageLink.appendChild(image);
            projectItem.appendChild(imageLink);
        }

        projectsSection.appendChild(projectItem);
    });
}

displayProfessionalProjects();

// Function to update project sections based on the number of professional projects
function updateProjectSections() {
    const professionalProjects = document.querySelectorAll("#professional-projects .description");
    const universityResources = document.getElementById("university-resources");
    const personalProjects = document.getElementById("personal-projects");

    personalProjects.hidden = false;

    if (professionalProjects.length >= 3) {
        universityResources.hidden = false;
    } else {
        universityResources.hidden = true;
    }
}

updateProjectSections();

// Add an introduction to the personal RPG Maker project
function addPersonalProjectDescription() {
    const personalProjects = document.getElementById("personal-projects");
    const heading = personalProjects.querySelector("h2");
    const description = document.createElement("p");

    description.textContent = "Sweet Indulgence is a Strategy RPG game where you play as a Viscount who needs to relax, but he is a workaholic! You will need to manage your time and resources wisely to ensure that you can complete your work while also taking care of your health and well-being. The game features a time management system where you must balance your work and leisure activities, a simple relationship system with a variety of characters with their own personalities and storylines. The game is heavily inspired by the anime and manga series: Black Butler by Yana Toboso, featuring art and character designs by me.";
    heading.insertAdjacentElement("afterend", description);
}

addPersonalProjectDescription();

// Add a decorative star to each page heading
function addHeadingStars() {
    const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");

    headings.forEach(function (heading) {
        const star = document.createElement("span");
        star.className = "heading-star";
        star.setAttribute("aria-hidden", "true");
        star.textContent = "✦";
        heading.appendChild(star);
    });
}

addHeadingStars();

// Add a compact border around each second-level heading
function addHeadingBorders() {
    const headings = document.querySelectorAll("h2");

    headings.forEach(function (heading) {
        heading.style.display = "inline-block";
        heading.style.padding = "0.15em 0.45em";
        heading.style.border = "1px solid var(--border-color)";
        heading.style.borderRadius = "0.35em";
    });
}

addHeadingBorders();

// Function to submit contact form data
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (submitButton.disabled) {
        return;
    }

    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";
    formStatus.hidden = false;

    window.setTimeout(function () {
        formStatus.textContent = "Thank you for sending me a message!";
        submitButton.disabled = false;
    }, 1500);
});
