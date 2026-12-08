
/* =================================
   FILE UPLOAD
================================= */

const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");

fileInput.addEventListener("change", function () {

    if (this.files.length > 0) {
        fileName.textContent = "Selected: " + this.files[0].name;
    } else {
        fileName.textContent = "No file selected";
    }

});




/* =================================
   LIVE SIDEBAR NAVIGATION
================================= */

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "cipher";

    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (scrollPosition >= sectionTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

// Detect scrolling
window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

// Detect page loading
window.addEventListener("load", updateActiveNavigation);

// Update after clicking navigation
navLinks.forEach(link => {

    link.addEventListener("click", function () {

        setTimeout(updateActiveNavigation, 100);

    });

});


// Observe all three sections

sections.forEach(section => {
    observer.observe(section);
});


// Update active navigation immediately when clicked

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});



/* =================================
   FEEDBACK FORM
================================= */

const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const category = document.getElementById("feedbackCategory").value;
    const rating = document.getElementById("feedbackRating").value;
    const message = document.getElementById("feedbackMessage").value.trim();

    if (!name || !email || !category || !rating || !message) {
        document.getElementById("feedbackStatus").textContent =
            "Please complete all fields.";
        return;
    }

const recipients = [
    "member1@example.com",
    "member2@example.com",
    "member3@example.com"
];

    const subject = encodeURIComponent(
        "John_The_ripper - " + category
    );

    const body = encodeURIComponent(
        "Feedback from John_The_ripper Website\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Category: " + category + "\n" +
        "Rating: " + rating + "\n\n" +
        "Message:\n" + message
    );

    const mailtoLink =
        "mailto:" + recipients.join(",") +
        "?subject=" + subject +
        "&body=" + body;

    document.getElementById("feedbackStatus").textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;

});

// =====================================
// MULTIPLE TXT FILE SELECTION
// =====================================

const fileInput = document.getElementById("file");
const fileList = document.getElementById("file-list");

if (fileInput && fileList) {

    fileInput.addEventListener("change", function () {

        fileList.innerHTML = "";

        const files = Array.from(this.files);

        if (files.length === 0) {
            fileList.textContent = "No files selected";
            return;
        }

        const heading = document.createElement("p");
        heading.textContent = `${files.length} file(s) selected`;
        heading.className = "file-count";

        fileList.appendChild(heading);

        files.forEach(file => {

            const item = document.createElement("div");
            item.className = "selected-file";

            const icon = document.createElement("span");
            icon.textContent = "📄";

            const name = document.createElement("span");
            name.textContent = file.name;

            item.appendChild(icon);
            item.appendChild(name);

            fileList.appendChild(item);
        });

    });
}
