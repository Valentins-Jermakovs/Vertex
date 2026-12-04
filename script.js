/* -------------------------
   1. PROJECT DATA
------------------------- */

const projects = [

    {
        id: 1,

        title: "STELLAR",

        description:
            "A CV generation platform with document processing, backend services and multilingual PDF generation.",

        fullDescription:
            "STELLAR is a backend-oriented project focused on CV processing and generation. The application uses FastAPI, PostgreSQL and Redis. It includes document generation, authentication integration and multilingual support.",

        category: "Backend",

        image: "assets/images/projects/stellar.png",

        technologies: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Redis",
            "Docker"
        ],

        github: "https://github.com/Valentins-Jermakovs/Stellar",

        featured: true
    },


    {
        id: 2,

        title: "ORION",

        description:
            "A job search and management platform with backend services and asynchronous data processing.",

        fullDescription:
            "ORION is a backend application built around job search and management. It uses FastAPI, SQLModel, PostgreSQL and Redis. The project explores API architecture, authentication, background processing and external data collection.",

        category: "Backend",

        image: "assets/images/projects/orion.png",

        technologies: [
            "Python",
            "FastAPI",
            "SQLModel",
            "PostgreSQL",
            "Redis"
        ],

        github: "https://github.com/Valentins-Jermakovs/Orion",

        featured: true
    },


    {
        id: 3,

        title: "Meridian",

        description:
            "A cross-platform weather application with a modern dashboard and weather visualisation.",

        fullDescription:
            "Meridian is an authentication and user-management API built with FastAPI. It uses PostgreSQL for persistent data and Redis for caching.",

        category: "Backend",

        image: "assets/images/projects/meridian.png",

        technologies: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Redis"
        ],

        github: "https://github.com/Valentins-Jermakovs/Meridian",

        featured: true
    }

];


/* -------------------------
   2. CERTIFICATE DATA
------------------------- */

const certificates = [

    {
        id: 1,

        title: "Introduction to Python",

        organization: "SoloLearn",

        date: "30 Nov 2024",

        category: "Programming",

        document: "assets/documents/certificates/1059c4f7-42d2-421b-b288-ce9dcb020509.pdf"
    },


    {
        id: 2,

        title: "Introduction to C++",

        organization: "SoloLearn",

        date: "03 Nov 2024",

        category: "Programming",

        document: "assets/documents/certificates/91db6352-902c-41dd-ab27-856685f6fef4.pdf"
    },


    {
        id: 3,

        title: "Introduction to C#",

        organization: "SoloLearn",

        date: "15 Feb 2025",

        category: "Programming",

        document: "assets/documents/certificates/ab67657f-d892-40fd-a718-0cde41b47073.pdf"
    },


    {
        id: 4,

        title: "Introduction to SQL",

        organization: "SoloLearn",

        date: "17 Nov 2024",

        category: "Databases",

        document: "assets/documents/certificates/ddf78bde-6405-4a7a-9b52-4781f1fb80c4.pdf"
    },


    {
        id: 5,

        title: "Introduction to HTML",

        organization: "SoloLearn",

        date: "10 Feb 2025",

        category: "Web development",

        document: "assets/documents/certificates/e76ee31e-8423-4b13-a4e6-a27b395823e6.pdf"
    },


    {
        id: 6,

        title: "Linux Essentials",

        organization: "Cisco Networking Academy · Rēzekne Academy",

        date: "06 Jan 2025",

        category: "Systems",

        document: "assets/documents/certificates/_certificate_vj24011-edu-rta-lv_463c822e-8614-427c-856d-c007758a27d5.pdf"
    },


    {
        id: 7,

        title: "Endpoint Security",

        organization: "Cisco Networking Academy · Rēzekne Academy",

        date: "30 May 2025",

        category: "Security",

        document: "assets/documents/certificates/_certificate_vj24011-edu-rta-lv_8ebd201d-dc1f-4efa-b80b-fad710679b92.pdf"
    },


    {
        id: 8,

        title: "CCNA: Introduction to Networks",

        organization: "Cisco Networking Academy · Rēzekne Academy",

        date: "22 Jan 2025",

        category: "Networking",

        document: "assets/documents/certificates/_certificate_vj24011-edu-rta-lv_b3d1563a-38f7-4cd3-9d50-50b47f1bbce3.pdf"
    },


    {
        id: 9,

        title: "Generative AI Day",

        organization: "RTU Rēzekne Academy · DialogEduShift",

        date: "05 Jun 2025",

        category: "Artificial intelligence",

        document: "assets/documents/certificates/Jermakovs.pdf"
    },


    {
        id: 10,

        title: "Foundational C# with Microsoft",

        organization: "freeCodeCamp · Microsoft",

        date: "10 Jul 2025",

        category: "Programming",

        document: "assets/documents/certificates/Screenshot 2025-07-10 at 15-29-15 .png"
    }

];


/* -------------------------
   3. DOM ELEMENTS
------------------------- */

const projectsGrid = document.getElementById("projects-grid");

const certificatesGrid = document.getElementById("certificates-grid");

const projectCount = document.getElementById("project-count");

const certificateCount = document.getElementById("certificate-count");

const projectFilters = document.getElementById("project-filters");

const projectModal = document.getElementById("project-modal");

const documentModal = document.getElementById("document-modal");

const modalProjectContent = document.getElementById("modal-project-content");

const documentFrame = document.getElementById("document-frame");

const documentTitle = document.getElementById("document-title");

const documentDownload = document.getElementById("document-download");

const documentPreviewImage = document.getElementById("document-preview-image");

const menuToggle = document.getElementById("menu-toggle");

const navigation = document.getElementById("navigation");

const themeToggle = document.getElementById("theme-toggle");

const backToTop = document.getElementById("back-to-top");


/* -------------------------
   4. HELPERS
------------------------- */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


function refreshIcons() {

    if (window.lucide) {
        lucide.createIcons();
    }

}


function applyTheme(theme) {

    const isLight = theme === "light";

    document.documentElement.dataset.theme = theme;

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

    themeToggle.title =
        isLight ? "Switch to dark theme" : "Switch to light theme";

    themeToggle.innerHTML = `
        <i data-lucide="${isLight ? "moon" : "sun"}" aria-hidden="true"></i>
    `;

    document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        isLight ? "#F4F4F4" : "#161616"
    );

    refreshIcons();

}


function initializeTheme() {

    let theme = "dark";

    try {

        const savedTheme = window.localStorage.getItem("vertex-theme");

        if (savedTheme === "light" || savedTheme === "dark") {
            theme = savedTheme;
        }

    } catch (error) {

        console.error("Could not read the saved theme preference.", error);

    }


    applyTheme(theme);


    themeToggle.addEventListener("click", () => {

        const nextTheme =
            document.documentElement.dataset.theme === "light"
                ? "dark"
                : "light";

        applyTheme(nextTheme);

        try {

            window.localStorage.setItem("vertex-theme", nextTheme);

        } catch (error) {

            console.error("Could not save the theme preference.", error);

        }

    });

}


function refreshAnimations() {

    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }

}


function animateElement(element) {

    if (!window.gsap || !element) {
        return;
    }

    gsap.fromTo(
        element,

        {
            opacity: 0,
            y: 20
        },

        {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out"
        }
    );

}


/* -------------------------
   5. PROJECT GENERATION
------------------------- */

function createProjectCard(project) {

    const technologies = project.technologies
        .map(technology => `<span>${escapeHTML(technology)}</span>`)
        .join("");

    return `

        <article class="project-card" data-project-id="${project.id}">

            <div class="project-image-wrapper">

                <img
                    src="${escapeHTML(project.image)}"
                    alt="${escapeHTML(project.title)} project preview"
                    class="project-image"
                    loading="lazy"
                >

                <div class="project-image-overlay"></div>

            </div>


            <div class="project-content">

                <div class="project-meta">

                    <span class="project-category">
                        ${escapeHTML(project.category.toUpperCase())}
                    </span>

                    <span class="project-number">
                        ${String(project.id).padStart(2, "0")}
                    </span>

                </div>


                <h3><i data-lucide="code" class="heading-icon" aria-hidden="true"></i>${escapeHTML(project.title)}</h3>


                <p class="project-description">
                    ${escapeHTML(project.description)}
                </p>


                <div class="project-technologies">

                    ${technologies}

                </div>


                <div class="project-footer">

                    <button
                        class="project-details-button"
                        data-project-details="${project.id}"
                    >
                        EXPLORE PROJECT →
                    </button>


                    <a
                        href="${escapeHTML(project.github)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-github"
                    >

                        GITHUB

                        <i data-lucide="arrow-up-right"></i>

                    </a>

                </div>

            </div>

        </article>

    `;

}


/* -------------------------
   6. RENDER PROJECTS
------------------------- */

function renderProjects(filter = "All") {

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project => project.category === filter);


    if (filteredProjects.length === 0) {

        projectsGrid.innerHTML = `

            <div class="project-empty">

                NO PROJECTS FOUND

            </div>

        `;

    } else {

        projectsGrid.innerHTML = filteredProjects
            .map(createProjectCard)
            .join("");

    }


    projectCount.textContent =
        `${String(filteredProjects.length).padStart(2, "0")} PROJECTS`;


    refreshIcons();

    refreshAnimations();

}


/* -------------------------
   7. PROJECT FILTERS
------------------------- */

projectFilters.addEventListener("click", event => {

    const button = event.target.closest("[data-filter]");

    if (!button) {
        return;
    }


    const filter = button.dataset.filter;


    document.querySelectorAll(".filter-button").forEach(element => {

        element.classList.remove("active");

    });


    button.classList.add("active");


    renderProjects(filter);

});


/* -------------------------
   8. PROJECT MODAL
------------------------- */

function openProjectModal(projectId) {

    const project = projects.find(item => item.id === Number(projectId));

    if (!project) {
        return;
    }


    const technologies = project.technologies
        .map(technology => `<span>${escapeHTML(technology)}</span>`)
        .join("");


    modalProjectContent.innerHTML = `

        <img
            src="${escapeHTML(project.image)}"
            alt="${escapeHTML(project.title)}"
            class="modal-project-image"
        >


        <span class="modal-project-category">

            ${escapeHTML(project.category.toUpperCase())}

        </span>


        <h2 class="modal-project-title" id="modal-project-title">

            <i data-lucide="code" class="heading-icon" aria-hidden="true"></i>
            ${escapeHTML(project.title)}

        </h2>


        <p class="modal-project-description">

            ${escapeHTML(project.fullDescription || project.description)}

        </p>


        <div class="modal-project-tech">

            ${technologies}

        </div>


        <a
            href="${escapeHTML(project.github)}"
            target="_blank"
            rel="noopener noreferrer"
            class="modal-project-link"
        >

            VIEW ON GITHUB

            <i data-lucide="arrow-up-right"></i>

        </a>

    `;


    openModal(projectModal);

    refreshIcons();

}


projectsGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-project-details]");

    if (!button) {
        return;
    }

    openProjectModal(button.dataset.projectDetails);

});


/* -------------------------
   9. CERTIFICATE GENERATION
------------------------- */

function createCertificateCard(certificate) {

    const isImage = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(certificate.document);

    const preview = isImage
        ? `
            <img
                src="${escapeHTML(certificate.document)}"
                alt="${escapeHTML(certificate.title)}"
                class="certificate-image"
                loading="lazy"
            >
        `
        : `
            <div class="certificate-file-preview">
                <span class="certificate-file-label">CERTIFICATE / ${escapeHTML(certificate.date.slice(-4))}</span>
                <span class="certificate-file-seal">V.</span>
                <strong>${escapeHTML(certificate.title)}</strong>
                <span class="certificate-file-issuer">${escapeHTML(certificate.organization)}</span>
            </div>
        `;

    const fileType = isImage
        ? certificate.document.split(".").pop().toUpperCase()
        : "PDF";

    return `

        <article class="certificate-card">

            <div class="certificate-image-wrapper">

                ${preview}

                <span class="certificate-file-type">${escapeHTML(fileType)}</span>

            </div>


            <div class="certificate-content">

                <span class="certificate-category">

                    ${escapeHTML(certificate.category.toUpperCase())}

                </span>


                <h3>

                    <i data-lucide="award" class="heading-icon" aria-hidden="true"></i>
                    ${escapeHTML(certificate.title)}

                </h3>


                <p class="certificate-organization">

                    ${escapeHTML(certificate.organization)}

                </p>


                <span class="certificate-date">

                    ${escapeHTML(certificate.date)}

                </span>


                <div class="certificate-actions">

                    <button
                        class="certificate-button"
                        data-certificate-view="${certificate.id}"
                    >

                        <i data-lucide="eye"></i>

                        VIEW DOCUMENT

                    </button>


                    <a
                        href="${escapeHTML(certificate.document)}"
                        download
                        class="certificate-button"
                    >

                        <i data-lucide="download"></i>

                        DOWNLOAD

                    </a>

                </div>

            </div>

        </article>

    `;

}


/* -------------------------
   10. RENDER CERTIFICATES
------------------------- */

function renderCertificates() {

    certificatesGrid.innerHTML = certificates
        .map(createCertificateCard)
        .join("");


    certificateCount.textContent =
        `${String(certificates.length).padStart(2, "0")} DOCUMENTS`;


    refreshIcons();

    refreshAnimations();

}


/* -------------------------
   11. PDF VIEWER
------------------------- */

function openCertificate(certificateId) {

    const certificate = certificates.find(
        item => item.id === Number(certificateId)
    );

    if (!certificate) {
        return;
    }


    const isImage = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(certificate.document);

    documentTitle.textContent = certificate.title.toUpperCase();

    documentFrame.hidden = isImage;
    documentFrame.src = isImage ? "about:blank" : certificate.document;

    documentPreviewImage.hidden = !isImage;
    documentPreviewImage.src = isImage ? certificate.document : "";
    documentPreviewImage.alt = certificate.title;

    documentDownload.href = certificate.document;

    documentDownload.download =
        certificate.document.split("/").pop();

    openModal(documentModal);

}


certificatesGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-certificate-view]");

    if (!button) {
        return;
    }

    openCertificate(button.dataset.certificateView);

});


/* -------------------------
   12. MODAL CONTROLS
------------------------- */

let previousActiveElement = null;


function openModal(modal) {

    if (!modal) {
        return;
    }

    if (previousActiveElement === null) {
        previousActiveElement = document.activeElement;
    }

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    modal.querySelector(".modal-close")?.focus();

}


function closeModal(modal) {

    if (!modal) {
        return;
    }

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");


    if (!document.querySelector(".modal.active")) {

        document.body.classList.remove("modal-open");

        previousActiveElement?.focus();

        previousActiveElement = null;

    }


    if (modal === documentModal) {
        documentFrame.src = "about:blank";
        documentPreviewImage.src = "";
    }

}


document.querySelectorAll("[data-close-modal]").forEach(element => {

    element.addEventListener("click", () => {

        const modal = element.closest(".modal");

        closeModal(modal);

    });

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.active").forEach(modal => {

            closeModal(modal);

        });

    }

});


/* -------------------------
   13. MOBILE NAVIGATION
------------------------- */

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));


    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';


    refreshIcons();

});


document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        refreshIcons();

    });

});


/* -------------------------
   14. HEADER SCROLL
------------------------- */

window.addEventListener("scroll", () => {

    const header = document.getElementById("header");

    header.classList.toggle("scrolled", window.scrollY > 30);

    backToTop.classList.toggle("visible", window.scrollY > 500);

}, { passive: true });


/* -------------------------
   15. BACK TO TOP
------------------------- */

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* -------------------------
   16. ACTIVE NAVIGATION
------------------------- */

const sections = document.querySelectorAll("main section[id]");

const navLinks = document.querySelectorAll(".nav-link");


if ("IntersectionObserver" in window) {

    const navigationObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }


            const sectionId = entry.target.id;


            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${sectionId}`
                );

            });

        });

    }, {

        rootMargin: "-30% 0px -60% 0px"

    });


    sections.forEach(section => {

        navigationObserver.observe(section);

    });

}


/* -------------------------
   17. GSAP ANIMATIONS
------------------------- */

function initializeAnimations() {

    if (!window.gsap || !window.ScrollTrigger) {
        return;
    }


    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }


    gsap.registerPlugin(ScrollTrigger);


    // Hero introduction

    const heroTimeline = gsap.timeline({

        defaults: {
            ease: "power3.out"
        }

    });


    heroTimeline

        .from(".hero-label", {
            opacity: 0,
            y: 20,
            duration: 0.7
        })

        .from(".hero-title", {
            opacity: 0,
            y: 40,
            duration: 0.9
        }, "-=0.4")

        .from(".hero-description", {
            opacity: 0,
            x: -25,
            duration: 0.7
        }, "-=0.5")

        .from(".hero-actions", {
            opacity: 0,
            y: 20,
            duration: 0.7
        }, "-=0.4")

        .from(".hero-meta", {
            opacity: 0,
            y: 20,
            duration: 0.7
        }, "-=0.4");


    // Computer illustration

    gsap.from(".hero-visual", {

        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3

    });


    // Section headings

    gsap.utils.toArray(".section-heading").forEach(heading => {

        gsap.from(heading, {

            opacity: 0,
            y: 35,
            duration: 0.8,

            scrollTrigger: {

                trigger: heading,
                start: "top 85%",

                once: true

            }

        });

    });


    // About content

    gsap.from(".about-main", {

        opacity: 0,
        x: -35,
        duration: 0.9,

        scrollTrigger: {

            trigger: ".about-grid",
            start: "top 80%",

            once: true

        }

    });


    gsap.from(".about-info", {

        opacity: 0,
        x: 35,
        duration: 0.9,

        scrollTrigger: {

            trigger: ".about-grid",
            start: "top 80%",

            once: true

        }

    });


    // Technology cards

    gsap.from(".stack-card", {

        opacity: 0,
        y: 30,

        duration: 0.6,
        stagger: 0.1,

        scrollTrigger: {

            trigger: ".stack-grid",
            start: "top 85%",

            once: true

        }

    });


    // Contact

    gsap.from(".contact-content", {

        opacity: 0,
        y: 40,
        duration: 0.9,

        scrollTrigger: {

            trigger: ".contact-section",
            start: "top 75%",

            once: true

        }

    });


    // Refresh after page initialization

    ScrollTrigger.refresh();

}


/* -------------------------
   18. FOOTER YEAR
------------------------- */

function updateYear() {

    document.getElementById("current-year").textContent =
        new Date().getFullYear();

}


/* -------------------------
   19. INITIALIZATION
------------------------- */

function initializeVertex() {

    initializeTheme();

    renderProjects();

    renderCertificates();

    updateYear();

    refreshIcons();

    initializeAnimations();

}


document.addEventListener("DOMContentLoaded", initializeVertex);