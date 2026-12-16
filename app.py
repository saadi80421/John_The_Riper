
from flask import Flask, jsonify, render_template, request
from cipher import caesar_encrypt, caesar_decrypt

app = Flask(__name__)


@app.route("/")
def home():
    """Render the main page containing both encryption tools."""
    return render_template("index.html")


@app.route("/process-text", methods=["POST"])
def process_text():
    """Process typed text with an if-else operation check and no file handling."""
    data = request.get_json(silent=True)

    if data is None:
        return jsonify(error="Please provide text data."), 400

    text = data.get("text")
    key = data.get("key")
    operation = data.get("operation")

    if text is None or text.strip() == "":
        return jsonify(error="Please enter text to process."), 400

    if isinstance(key, bool):
        return jsonify(error="Enter a shift key from 1 to 25."), 400

    if not isinstance(key, int):
        if isinstance(key, str):
            if key.isdigit():
                key = int(key)
            else:
                return jsonify(error="Enter a shift key from 1 to 25."), 400
        else:
            return jsonify(error="Enter a shift key from 1 to 25."), 400

    if key < 1 or key > 25:
        return jsonify(error="Enter a shift key from 1 to 25."), 400

    if operation == "encrypt":
        result = caesar_encrypt(text, key)
    elif operation == "decrypt":
        result = caesar_decrypt(text, key)
    else:
        return jsonify(error="Invalid operation."), 400

    return jsonify(result=result)


if __name__ == "__main__":
    app.run(debug=True)
