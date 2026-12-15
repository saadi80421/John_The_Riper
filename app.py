
from flask import Flask, render_template, request, send_file
from cipher import caesar_encrypt, caesar_decrypt

import io

app = Flask(__name__)


@app.route("/")
def home():
    """Render the main page containing both encryption tools."""
    return render_template("index.html")


@app.route("/process", methods=["POST"])
def process_file():
    """Validate an uploaded text file, process it, and return a download."""
    uploaded_file = request.files.get("file")
    key = request.form.get("key")
    operation = request.form.get("operation")

    # Reject missing uploads before reading the submitted file.
    if not uploaded_file or uploaded_file.filename == "":
        return "Please select a file!"

    # Convert the key to an integer and limit it to a Caesar alphabet shift.
    try:
        key = int(key)
        if not 1 <= key <= 25:
            return "Key must be between 1 and 25!"
    except (ValueError, TypeError):
        return "Please enter a valid secret key!"

    # The cipher operates on text, so decode the uploaded bytes as UTF-8.
    try:
        text = uploaded_file.read().decode("utf-8")
    except UnicodeDecodeError:
        return "Please upload a valid UTF-8 text file!"

    # Apply the requested operation and label the downloaded result.
    if operation == "encrypt":
        result = caesar_encrypt(text, key)
        filename = "encrypted_" + uploaded_file.filename

    elif operation == "decrypt":
        result = caesar_decrypt(text, key)
        filename = "decrypted_" + uploaded_file.filename

    else:
        return "Invalid operation!"

    # Wrap the result in memory so it can be sent without creating a disk file.
    file_data = io.BytesIO(result.encode("utf-8"))

    return send_file(
        file_data,
        as_attachment=True,
        download_name=filename,
        mimetype="text/plain"
    )


if __name__ == "__main__":
    app.run(debug=True)
