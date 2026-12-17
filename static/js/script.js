// Use a negative shift for decryption. Leave punctuation and spacing intact.
function caesarCipher(text, shift) {
    return text.replace(/[A-Za-z]/g, letter => {
        const base = letter >= "a" ? 97 : 65;
        const offset = (letter.charCodeAt(0) - base + shift + 26) % 26;
        return String.fromCharCode(base + offset);
    });
}

// Keep each operation's text and key when switching between forms.
const modes = document.querySelectorAll(".modes button");
modes.forEach(button => {
    button.addEventListener("click", () => {
        modes.forEach(mode => {
            mode.setAttribute("aria-pressed", mode === button);
            document.getElementById(mode.getAttribute("aria-controls")).hidden = mode !== button;
        });
    });
});

document.querySelectorAll(".cipher-form").forEach(form => {
    const { source, shift, result } = form.elements;
    const status = form.querySelector('[role="status"]');
    const mode = form.dataset.mode;

    function clearResult() {
        result.value = "";
        status.textContent = "";
        source.removeAttribute("aria-invalid");
        shift.removeAttribute("aria-invalid");
    }

    form.addEventListener("input", clearResult);
    form.addEventListener("reset", clearResult);
    form.addEventListener("submit", event => {
        event.preventDefault();
        clearResult();
        if (!source.value.trim() || !shift.validity.valid) {
            const field = source.value.trim() ? shift : source;
            field.setAttribute("aria-invalid", "true");
            status.textContent = field === source
                ? `Enter text to ${mode}.`
                : "Enter a whole number from 1 to 25.";
            field.focus();
            return;
        }

        const key = shift.valueAsNumber;
        result.value = caesarCipher(source.value, mode === "encrypt" ? key : -key);
        status.textContent = `Text ${mode}ed successfully.`;
    });
});

// Validate feedback and prepare a draft in the visitor's email app.
const feedback = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");

feedback.addEventListener("input", event => {
    event.target.removeAttribute("aria-invalid");
    feedbackStatus.textContent = "";
});

feedback.addEventListener("submit", event => {
    event.preventDefault();
    const { visitorName, visitorEmail, feedbackCategory, feedbackRating, feedbackMessage } = feedback.elements;
    const fields = [visitorName, visitorEmail, feedbackCategory, feedbackRating, feedbackMessage];
    for (const field of fields) {
        const invalid = !field.value.trim() || !field.validity.valid;
        field.setAttribute("aria-invalid", invalid);
    }

    const firstError = feedback.querySelector('[aria-invalid="true"]');
    if (firstError) {
        feedbackStatus.textContent = "Complete the highlighted fields and check your email address.";
        firstError.focus();
        return;
    }

    const recipients = "member1@example.com,member2@example.com,member3@example.com";
    const subject = encodeURIComponent("John The Ripper - " + feedbackCategory.value);
    const body = encodeURIComponent([
        "Name: " + visitorName.value.trim(),
        "Email: " + visitorEmail.value.trim(),
        "Category: " + feedbackCategory.value,
        "Rating: " + feedbackRating.value,
        "",
        feedbackMessage.value.trim()
    ].join("\n"));

    feedbackStatus.textContent = "Review your message in your email app before sending.";
    window.location.href = `mailto:${recipients}?subject=${subject}&body=${body}`;
});
