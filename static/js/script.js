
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
   SIDEBAR ACTIVE NAVIGATION
================================= */

const navLinks = document.querySelectorAll(".nav-link");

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
