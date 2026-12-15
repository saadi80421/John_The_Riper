
/* =================================
   FILE UPLOAD
================================= */

const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");
const inputBox = document.getElementById("inputBox");
const outputBox = document.getElementById("outputBox");
const keyInput = document.getElementById("key");
const cipherStatus = document.getElementById("cipherStatus");
const downloadStatus = document.getElementById("downloadStatus");

// Read the selected text file in the browser so its contents can be previewed.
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
                    if (downloadStatus) downloadStatus.textContent = "";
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

// Use a negative shift for decryption; non-letter characters are unchanged.
function caesarCipher(text, key, decrypt) {
    const shift = decrypt ? -key : key;

    return text.replace(/[a-z]/gi, function (character) {
        const base = character >= "a" && character <= "z" ? 97 : 65;
        return String.fromCharCode(((character.charCodeAt(0) - base + shift + 26) % 26) + base);
    });
}

document.querySelectorAll(".file-workspace button[name='operation']").forEach(function (button) {
    button.addEventListener("click", function () {
        if (!inputBox || !keyInput || !outputBox) return;

        // Validate the file and key before changing the displayed output.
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
        if (downloadStatus) downloadStatus.textContent = "";
    });
});

const workspaceToggle = document.getElementById("workspaceToggle");
const fileWorkspace = document.getElementById("fileWorkspace");
const textWorkspace = document.getElementById("textWorkspace");
if (workspaceToggle && fileWorkspace && textWorkspace) {
    workspaceToggle.addEventListener("click", function () {
        // Keep only one workspace active while the panels roll in opposite directions.
        const showTextWorkspace = !textWorkspace.classList.contains("is-active");

        fileWorkspace.classList.remove("rolling-out-left", "rolling-out-right");
        textWorkspace.classList.remove("rolling-out-left", "rolling-out-right");

        if (showTextWorkspace) {
            fileWorkspace.classList.add("rolling-out-left");
        } else {
            textWorkspace.classList.add("rolling-out-right");
        }

        fileWorkspace.classList.toggle("is-active", !showTextWorkspace);
        textWorkspace.classList.toggle("is-active", showTextWorkspace);
        fileWorkspace.setAttribute("aria-hidden", String(showTextWorkspace));
        textWorkspace.setAttribute("aria-hidden", String(!showTextWorkspace));
        workspaceToggle.setAttribute("aria-expanded", String(showTextWorkspace));
        workspaceToggle.querySelector(".workspace-toggle-arrow").textContent =
            showTextWorkspace ? "←" : "→";
        workspaceToggle.querySelector(".workspace-toggle-label").textContent =
            showTextWorkspace
                ? "Back to file encryption"
                : "Switch to typed-text encryption";
    });
}

const textInput = document.getElementById("textInput");
const textKeyInput = document.getElementById("textKey");
const textOutput = document.getElementById("textOutput");
const textCipherStatus = document.getElementById("textCipherStatus");

if (textInput && textKeyInput) {
    [textInput, textKeyInput].forEach(function (field) {
        field.addEventListener("input", function () {
            // Clear stale results whenever the source text or key changes.
            if (textOutput) textOutput.value = "";
            if (textCipherStatus) textCipherStatus.textContent = "";
        });
    });
}

function processTypedText(decrypt) {
    if (!textInput || !textKeyInput || !textOutput || !textCipherStatus) return;

    // Validate typed input and key before running the shared Caesar cipher.
    const key = Number(textKeyInput.value);
    if (!textInput.value.trim()) {
        textOutput.value = "";
        textCipherStatus.textContent = "Enter text to encrypt or decrypt.";
        return;
    }
    if (!Number.isInteger(key) || key < 1 || key > 25) {
        textOutput.value = "";
        textCipherStatus.textContent = "Enter a shift key from 1 to 25.";
        return;
    }

    textOutput.value = caesarCipher(textInput.value, key, decrypt);
    textCipherStatus.textContent = decrypt
        ? "Text decrypted. Copy or download the processed output."
        : "Text encrypted. Copy or download the processed output.";
}

const encryptText = document.getElementById("encryptText");
if (encryptText) {
    encryptText.addEventListener("click", function () {
        processTypedText(false);
    });
}

const decryptText = document.getElementById("decryptText");
if (decryptText) {
    decryptText.addEventListener("click", function () {
        processTypedText(true);
    });
}

const resetTextCipher = document.getElementById("resetTextCipher");
if (resetTextCipher) {
    resetTextCipher.addEventListener("click", function () {
        if (textInput) textInput.value = "";
        if (textKeyInput) textKeyInput.value = "3";
        if (textOutput) textOutput.value = "";
        if (textCipherStatus) textCipherStatus.textContent = "";
    });
}

const downloadTextOutput = document.getElementById("downloadTextOutput");
if (downloadTextOutput) {
    downloadTextOutput.addEventListener("click", function () {
        if (!textOutput || !textOutput.value) {
            if (textCipherStatus) {
                textCipherStatus.textContent = "Process some text before downloading.";
            }
            return;
        }

        // Create a temporary browser download instead of sending text to the server.
        const blob = new Blob([textOutput.value], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "processed_text.txt";
        link.click();
        URL.revokeObjectURL(url);
    });
}

const resetCipher = document.getElementById("resetCipher");
if (resetCipher) {
    resetCipher.addEventListener("click", function () {
        if (fileInput) fileInput.value = "";
        if (fileName) fileName.textContent = "Select a plain or encrypted .txt document";
        if (keyInput) keyInput.value = "3";
        if (inputBox) inputBox.value = "";
        if (outputBox) outputBox.value = "";
        if (cipherStatus) cipherStatus.textContent = "";
        if (downloadStatus) downloadStatus.textContent = "";
    });
}

const downloadOutput = document.getElementById("downloadOutput");
if (downloadOutput) {
    downloadOutput.addEventListener("click", function () {
        if (!outputBox || !outputBox.value) {
            if (downloadStatus) {
                downloadStatus.textContent = "Please process a .txt file before downloading.";
            }
            return;
        }

        if (downloadStatus) downloadStatus.textContent = "";

        // Download the processed file content using a temporary object URL.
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
        // Toggle the theme class and keep the button label/state in sync.
        const isLightMode = document.body.classList.toggle("light-mode");
        const themeLabel = themeBtn.querySelector(".theme-btn-label");
        const themeIcon = themeBtn.querySelector(".theme-btn-icon");
        themeLabel.textContent = isLightMode
            ? "Switch to Dark Mode"
            : "Switch to Light Mode";
        themeIcon.textContent = isLightMode ? "☾" : "☼";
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

    // Use a point just below the top of the viewport to choose the active section.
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
    feedbackForm.querySelectorAll("input, select, textarea").forEach(function (field) {
        ["input", "change"].forEach(function (eventName) {
            field.addEventListener(eventName, function () {
                const errorMessage = document.getElementById(field.id + "Error");
                if (errorMessage) errorMessage.textContent = "";
                field.setAttribute("aria-invalid", "false");
                document.getElementById("feedbackStatus").textContent = "";
            });
        });
    });

    feedbackForm.addEventListener("submit", function (event) {

        // Build an email draft locally; this form does not submit data to the server.
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const category = document.getElementById("feedbackCategory").value;
        const rating = document.getElementById("feedbackRating").value;
        const message = document.getElementById("feedbackMessage").value.trim();

        const errors = {
            visitorName: name ? "" : "Please enter your name.",
            visitorEmail: !email
                ? "Please enter your email address."
                : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                    ? ""
                    : "Please enter a valid email address.",
            feedbackCategory: category ? "" : "Please select a feedback category.",
            feedbackRating: rating ? "" : "Please select a rating.",
            feedbackMessage: message ? "" : "Please enter your message."
        };
        let firstInvalidField = null;

        Object.entries(errors).forEach(function ([fieldId, error]) {
            const field = document.getElementById(fieldId);
            const errorMessage = document.getElementById(fieldId + "Error");
            if (errorMessage) errorMessage.textContent = error;
            field.setAttribute("aria-invalid", String(Boolean(error)));

            if (error && !firstInvalidField) firstInvalidField = field;
        });

        if (firstInvalidField) {
            document.getElementById("feedbackStatus").textContent =
                "Please correct the highlighted fields.";
            firstInvalidField.focus();
            return;
        }

        document.getElementById("feedbackStatus").textContent = "";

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
