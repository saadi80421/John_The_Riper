/* =================================
   TYPED-TEXT CAESAR CIPHER
================================= */

// Get each encryption control used by the front card.
const encryptInput = document.getElementById("encryptInput");
const encryptKey = document.getElementById("encryptKey");
const encryptOutput = document.getElementById("encryptOutput");
const encryptStatus = document.getElementById("encryptStatus");
const encryptText = document.getElementById("encryptText");
const clearEncrypt = document.getElementById("clearEncrypt");

// Get each decryption control used by the flipped card.
const decryptInput = document.getElementById("decryptInput");
const decryptKey = document.getElementById("decryptKey");
const decryptOutput = document.getElementById("decryptOutput");
const decryptStatus = document.getElementById("decryptStatus");
const decryptText = document.getElementById("decryptText");
const clearDecrypt = document.getElementById("clearDecrypt");

// Applies a positive or negative Caesar shift and leaves non-letters unchanged.
function caesarCipher(text, key, decrypt) {
    const shift = decrypt ? -key : key;

    // Converts every alphabetic character to a shifted character.
    return text.replace(/[a-z]/gi, function (character) {
        const base = character >= "a" && character <= "z" ? 97 : 65;
        const shiftedCode = ((character.charCodeAt(0) - base + shift + 26) % 26) + base;
        return String.fromCharCode(shiftedCode);
    });
}

// Validates text and key inputs, then processes either encryption or decryption.
function processTypedText(input, keyInput, output, status, decrypt) {
    if (!input || !keyInput || !output || !status) {
        return;
    }

    const text = input.value.trim();
    const key = Number(keyInput.value);

    // Stop if the user has not entered any text.
    if (text === "") {
        output.value = "";
        status.textContent = decrypt
            ? "Enter text to decrypt."
            : "Enter text to encrypt.";
        return;
    }

    // Stop if the key is outside the Caesar shift range.
    if (!Number.isInteger(key) || key < 1 || key > 25) {
        output.value = "";
        status.textContent = "Enter a shift key from 1 to 25.";
        return;
    }

    output.value = caesarCipher(input.value, key, decrypt);
    status.textContent = decrypt
        ? "Text decrypted successfully."
        : "Text encrypted successfully.";
}

// Clears stale encryption output whenever encryption inputs change.
if (encryptInput && encryptKey) {
    [encryptInput, encryptKey].forEach(function (field) {
        field.addEventListener("input", function () {
            if (encryptOutput) encryptOutput.value = "";
            if (encryptStatus) encryptStatus.textContent = "";
        });
    });
}

// Clears stale decryption output whenever decryption inputs change.
if (decryptInput && decryptKey) {
    [decryptInput, decryptKey].forEach(function (field) {
        field.addEventListener("input", function () {
            if (decryptOutput) decryptOutput.value = "";
            if (decryptStatus) decryptStatus.textContent = "";
        });
    });
}

// Starts encryption for the front card.
if (encryptText) {
    encryptText.addEventListener("click", function () {
        processTypedText(encryptInput, encryptKey, encryptOutput, encryptStatus, false);
    });
}

// Starts decryption for the reverse card.
if (decryptText) {
    decryptText.addEventListener("click", function () {
        processTypedText(decryptInput, decryptKey, decryptOutput, decryptStatus, true);
    });
}

// Resets all encryption fields.
if (clearEncrypt) {
    clearEncrypt.addEventListener("click", function () {
        if (encryptInput) encryptInput.value = "";
        if (encryptKey) encryptKey.value = "3";
        if (encryptOutput) encryptOutput.value = "";
        if (encryptStatus) encryptStatus.textContent = "";
    });
}

// Resets all decryption fields.
if (clearDecrypt) {
    clearDecrypt.addEventListener("click", function () {
        if (decryptInput) decryptInput.value = "";
        if (decryptKey) decryptKey.value = "3";
        if (decryptOutput) decryptOutput.value = "";
        if (decryptStatus) decryptStatus.textContent = "";
    });
}

/* =================================
   CARD FLIP WORKSPACE
================================= */

const workspaceToggle = document.getElementById("workspaceToggle");
const encryptWorkspace = document.getElementById("encryptWorkspace");
const decryptWorkspace = document.getElementById("decryptWorkspace");

// Switches between encryption and decryption while rolling both cards.
if (workspaceToggle && encryptWorkspace && decryptWorkspace) {
    workspaceToggle.addEventListener("click", function () {
        const showDecryptWorkspace =
            !decryptWorkspace.classList.contains("is-active");

        encryptWorkspace.classList.remove("rolling-out-left", "rolling-out-right");
        decryptWorkspace.classList.remove("rolling-out-left", "rolling-out-right");

        if (showDecryptWorkspace) {
            encryptWorkspace.classList.add("rolling-out-left");
        } else {
            decryptWorkspace.classList.add("rolling-out-right");
        }

        encryptWorkspace.classList.toggle("is-active", !showDecryptWorkspace);
        decryptWorkspace.classList.toggle("is-active", showDecryptWorkspace);
        encryptWorkspace.setAttribute("aria-hidden", String(showDecryptWorkspace));
        decryptWorkspace.setAttribute("aria-hidden", String(!showDecryptWorkspace));
        workspaceToggle.setAttribute("aria-expanded", String(showDecryptWorkspace));
        workspaceToggle.querySelector(".workspace-toggle-arrow").textContent =
            showDecryptWorkspace ? "←" : "→";
        workspaceToggle.querySelector(".workspace-toggle-label").textContent =
            showDecryptWorkspace
                ? "Back to encryption"
                : "Switch to decryption";
        workspaceToggle.setAttribute(
            "aria-label",
            showDecryptWorkspace
                ? "Switch to encryption"
                : "Switch to decryption"
        );
    });
}

/* =================================
   THEME CONTROL
================================= */

const themeBtn = document.getElementById("themeBtn");

// Toggles light and dark themes and keeps the button label synchronized.
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        const isLightMode = document.body.classList.toggle("light-mode");
        const themeLabel = themeBtn.querySelector(".theme-btn-label");
        const themeIcon = themeBtn.querySelector(".theme-btn-icon");

        if (themeLabel) {
            themeLabel.textContent = isLightMode
                ? "Switch to Dark Mode"
                : "Switch to Light Mode";
        }

        if (themeIcon) {
            themeIcon.textContent = isLightMode ? "☾" : "☼";
        }

        themeBtn.setAttribute("aria-pressed", String(isLightMode));
    });
}

/* =================================
   LIVE SIDEBAR NAVIGATION
================================= */

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link");

// Finds the section below the viewport marker and activates its navigation link.
function updateActiveNavigation() {
    let currentSection = "cipher";
    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    // Checks sections in document order.
    sections.forEach(function (section) {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    // Updates the active navigation state.
    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

// Updates navigation while the page is scrolled.
window.addEventListener("scroll", updateActiveNavigation, { passive: true });

// Updates navigation after the page finishes loading.
window.addEventListener("load", updateActiveNavigation);

// Rechecks navigation shortly after a navigation link is selected.
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        setTimeout(updateActiveNavigation, 100);
    });
});

/* =================================
   FEEDBACK FORM
================================= */

const feedbackForm = document.getElementById("feedbackForm");

// Clears individual field errors and status text during editing.
if (feedbackForm) {
    feedbackForm.querySelectorAll("input, select, textarea").forEach(function (field) {
        ["input", "change"].forEach(function (eventName) {
            field.addEventListener(eventName, function () {
                const errorMessage = document.getElementById(field.id + "Error");
                if (errorMessage) {
                    errorMessage.textContent = "";
                }
                field.setAttribute("aria-invalid", "false");
                const feedbackStatus = document.getElementById("feedbackStatus");
                if (feedbackStatus) {
                    feedbackStatus.textContent = "";
                }
            });
        });
    });

    // Validates feedback and opens a prefilled email application draft.
    feedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const category = document.getElementById("feedbackCategory").value;
        const rating = document.getElementById("feedbackRating").value;
        const message = document.getElementById("feedbackMessage").value.trim();

        const errors = {
            visitorName: name === "" ? "Please enter your name." : "",
            visitorEmail: email === ""
                ? "Please enter your email address."
                : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                    ? ""
                    : "Please enter a valid email address.",
            feedbackCategory: category === "" ? "Please select a feedback category." : "",
            feedbackRating: rating === "" ? "Please select a rating." : "",
            feedbackMessage: message === "" ? "Please enter your message." : ""
        };

        let firstInvalidField = null;

        // Displays each validation result beside or below its field.
        Object.entries(errors).forEach(function (entry) {
            const fieldId = entry[0];
            const error = entry[1];
            const field = document.getElementById(fieldId);
            const errorMessage = document.getElementById(fieldId + "Error");

            if (errorMessage) {
                errorMessage.textContent = error;
            }
            if (field) {
                field.setAttribute("aria-invalid", String(error !== ""));
            }
            if (error !== "" && firstInvalidField === null && field) {
                firstInvalidField = field;
            }
        });

        const feedbackStatus = document.getElementById("feedbackStatus");

        // Stops submission if one or more fields are invalid.
        if (firstInvalidField !== null) {
            if (feedbackStatus) {
                feedbackStatus.textContent = "Please correct the highlighted fields.";
            }
            firstInvalidField.focus();
            return;
        }

        if (feedbackStatus) {
            feedbackStatus.textContent = "";
        }

        const recipients = [
            "member1@example.com",
            "member2@example.com",
            "member3@example.com"
        ];
        const subject = encodeURIComponent("John The Ripper - " + category);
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

        if (feedbackStatus) {
            feedbackStatus.textContent = "Opening your email application...";
        }
        window.location.href = mailtoLink;
    });
}
