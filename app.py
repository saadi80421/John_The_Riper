
from flask import Flask, render_template, request, send_file
from cipher import caesar_encrypt, caesar_decrypt

import os
import io

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
OUTPUT_FOLDER = "outputs"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/process", methods=["POST"])
def process_file():

    uploaded_file = request.files.get("file")
    key = request.form.get("key")
    operation = request.form.get("operation")

    # Check file
    if not uploaded_file or uploaded_file.filename == "":
        return "Please select a file!"

    # Check key
    try:
        key = int(key)

        if not 1 <= key <= 25:
            return "Key must be between 1 and 25!"

    except (ValueError, TypeError):
        return "Please enter a valid secret key!"

    # Read file
    try:
        text = uploaded_file.read().decode("utf-8")
    except UnicodeDecodeError:
        return "Please upload a valid UTF-8 text file!"

    # Encryption / Decryption
    if operation == "encrypt":
        result = caesar_encrypt(text, key)
        filename = "encrypted_" + uploaded_file.filename

    elif operation == "decrypt":
        result = caesar_decrypt(text, key)
        filename = "decrypted_" + uploaded_file.filename

    else:
        return "Invalid operation!"

    # Create downloadable file
    file_data = io.BytesIO(result.encode("utf-8"))
    file_data.seek(0)

    return send_file(
        file_data,
        as_attachment=True,
        download_name=filename,
        mimetype="text/plain"
    )


if __name__ == "__main__":
    app.run(debug=True)
