
/* =================================
   FILE UPLOAD
================================= */

const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");
const inputBox = document.getElementById("inputBox");
const outputBox = document.getElementById("outputBox");
const keyInput = document.getElementById("key");
const cipherStatus = document.getElementById("cipherStatus");

if (fileInput && fileName) {

    fileInput.addEventListener("change", function () {

        if (this.files.length > 0) {
            fileName.textContent = "Selected: " + this.files[0].name;
            if (inputBox) {
                const reader = new FileReader();
                reader.onload = function () {
                    inputBox.value = typeof reader.result === "string" ? reader.result : "";
                    if (outputBox) outputBox.value = "";
                    if (cipherStatus) cipherStatus.textContent = "";
                };
                reader.onerror = function () {
                    if (inputBox) inputBox.value = "";
                    if (cipherStatus) cipherStatus.textContent = "The selected file could not be read.";
                };
                reader.readAsText(this.files[0]);
            }
        } else {
            fileName.textContent = "Select a plain or encrypted .txt document";
            if (inputBox) inputBox.value = "";
            if (outputBox) outputBox.value = "";
        }

    });

}

function caesarCipher(text, key, decrypt) {
    const shift = decrypt ? -key : key;

    return text.replace(/[a-z]/gi, function (character) {
        const base = character >= "a" && character <= "z" ? 97 : 65;
        return String.fromCharCode(((character.charCodeAt(0) - base + shift + 26) % 26) + base);
    });
}

document.querySelectorAll(".cipher-card button[name='operation']").forEach(function (button) {
    button.addEventListener("click", function () {
        if (!inputBox || !keyInput || !outputBox) return;

        const key = Number(keyInput.value);
        if (!fileInput || !fileInput.files.length) {
            if (cipherStatus) cipherStatus.textContent = "Choose a .txt file using the upload control first.";
            return;
        }
        if (!/\.txt$/i.test(fileInput.files[0].name)) {
            if (cipherStatus) cipherStatus.textContent = "Please choose a .txt file.";
            return;
        }
        if (!Number.isInteger(key) || key < 1 || key > 25) {
            if (cipherStatus) cipherStatus.textContent = "Enter a shift key from 1 to 25.";
            return;
        }
        if (!inputBox.value) {
            outputBox.value = "";
            if (cipherStatus) cipherStatus.textContent = "The selected file has no readable text.";
            return;
        }

        outputBox.value = caesarCipher(
            inputBox.value,
            key,
            button.value === "decrypt"
        );
        if (cipherStatus) {
            cipherStatus.textContent = button.value === "encrypt"
                ? "File encrypted. Download the processed output when ready."
                : "File decrypted. Download the processed output when ready.";
        }
    });
});

const resetCipher = document.getElementById("resetCipher");
if (resetCipher) {
    resetCipher.addEventListener("click", function () {
        if (fileInput) fileInput.value = "";
        if (fileName) fileName.textContent = "Select a plain or encrypted .txt document";
        if (keyInput) keyInput.value = "3";
        if (inputBox) inputBox.value = "";
        if (outputBox) outputBox.value = "";
        if (cipherStatus) cipherStatus.textContent = "";
    });
}

const downloadOutput = document.getElementById("downloadOutput");
if (downloadOutput) {
    downloadOutput.addEventListener("click", function () {
        if (!outputBox || !outputBox.value) {
            alert("Process a .txt file before downloading.");
            return;
        }

        const blob = new Blob([outputBox.value], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "processed_cipher_output.txt";
        link.click();
        URL.revokeObjectURL(url);
    });
}

const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        const isLightMode = document.body.classList.toggle("light-mode");
        themeBtn.textContent = isLightMode
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
        themeBtn.setAttribute("aria-pressed", String(isLightMode));
    });
}


/* =================================
   LIVE SIDEBAR NAVIGATION
================================= */

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "cipher";

    const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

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


/* =================================
   FEEDBACK FORM
================================= */

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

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
            "John The Ripper - " + category
        );

        const body = encodeURIComponent(
            "Feedback from John The Ripper Website\n\n" +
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

}
