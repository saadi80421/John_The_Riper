JOHN THE RIPPER - COMPLETE PROJECT WORKING GUIDE
================================================

1. PROJECT SUMMARY
------------------

Project Name:
John The Ripper

Project Type:
Academic Information and Communication Technology project.

Main Purpose:
The project provides a browser-based Caesar Cipher tool for encrypting and
decrypting text. The application uses Python, Flask, HTML, CSS, and JavaScript.

Current Features:
- Encryption of typed text.
- Decryption of typed text.
- Encryption and decryption sides displayed as flippable cards.
- Secret key selection from 1 to 25.
- Uppercase and lowercase alphabet support.
- Non-letter characters remain unchanged.
- Dark and light theme switching.
- Live sidebar navigation.
- Technology information accordions.
- Feedback form validation.
- Prefilled email application launch.
- Responsive layouts for desktop, tablet, and mobile screens.

Removed Features:
- File upload controls.
- Uploaded file reading.
- File download controls.
- Server file handling.
- File-send or file-download Flask routes.
- Python try-except exception blocks.


2. PROJECT STRUCTURE
--------------------

app.py
The Flask application entry point. It creates the app, renders index.html,
and provides a JSON text-processing endpoint.

cipher.py
Contains the reusable Caesar Cipher encryption and decryption functions.

requirements.txt
Contains the Python packages needed by the project. It currently includes Flask.

templates/index.html
Contains the complete page structure, cipher cards, sidebar, about section,
technologies section, contact section, feedback form, and footer.

static/css/style.css
Contains all global tokens, layout rules, card styles, cipher styles, theme
styles, responsive styles, animations, and media queries.

static/js/script.js
Contains browser-side cipher logic, card flipping, validation, theme switching,
live navigation, and feedback form behavior.

static/images/
Contains the background image and favicon used by the website.

PROJECT_WORKING_GUIDE.txt
This document. It explains the project from setup through backend and frontend
behavior.


3. TECHNOLOGY STACK
-------------------

Python:
Used for the Flask server and Caesar Cipher calculation functions.

Flask:
Used to serve the index.html template and provide text-processing JSON responses.

HTML5:
Provides page structure and semantic controls such as text areas, inputs,
buttons, sections, navigation links, details elements, and forms.

CSS3:
Provides the responsive layout, global variables, colors, card animations,
theme styles, and control appearance.

JavaScript:
Provides browser-side text processing and interface interactions.


4. APPLICATION ARCHITECTURE
---------------------------

The application follows this basic flow:

1. Flask receives a browser request for the root URL.
2. app.py renders templates/index.html.
3. index.html loads style.css and script.js.
4. JavaScript obtains the cipher controls from the HTML document.
5. The user enters text and a key from 1 to 25.
6. JavaScript validates the input.
7. The browser executes caesarCipher().
8. Encryption or decryption output appears in the corresponding text area.
9. A separate Flask route, /process-text, can also process text through JSON.

The browser cipher is currently responsible for the visible UI. The Python
backend route is available for API-style text processing and uses the same
logical cipher behavior.


5. BACKEND ENTRY POINT: app.py
------------------------------

Imports:
The app imports Flask, jsonify, render_template, and request.
The cipher functions caesar_encrypt and caesar_decrypt are imported from
cipher.py.

App Creation:
app = Flask(__name__) creates the Flask application.

Home Route:
@app.route("/")
def home():
    return render_template("index.html")

This route:
- Accepts a GET request.
- Searches for templates/index.html.
- Sends the page and its template assets to the browser.

Text Processing Route:
@app.route("/process-text", methods=["POST"])

This route:
- Accepts JSON text data.
- Checks that JSON data was provided.
- Reads text, key, and operation values.
- Checks that text is not empty.
- Checks that the key is an integer from 1 to 25.
- Checks that the operation is encrypt or decrypt.
- Calls cipher.py.
- Returns JSON containing the processed result or an error.

The route does not receive files and does not create or download files.

Example JSON Request:
{
    "text": "Hello",
    "key": 3,
    "operation": "encrypt"
}

Example Success Response:
{
    "result": "Khoor"
}

Example Missing Data Response:
HTTP status: 400
{
    "error": "Please provide text data."
}

Example Invalid Key Response:
HTTP status: 400
{
    "error": "Enter a shift key from 1 to 25."
}

No try-except blocks are used. Validation is performed with if and elif
statements so invalid inputs have predictable responses.

Development Server:
if __name__ == "__main__":
    app.run(debug=True)

This starts Flask on the development server. Debug mode must be disabled before
deployment to a public server.


6. CIPHER BACKEND: cipher.py
----------------------------

caesar_encrypt(text, key):

Purpose:
Moves every alphabetic character forward by the supplied key.

Algorithm:
1. Start with an empty encrypted-text string.
2. Read each character one at a time.
3. If it is uppercase, convert it using positions 65 through 90.
4. If it is lowercase, convert it using positions 97 through 122.
5. If it is not an alphabetic character, copy it unchanged.
6. Join all converted characters into the result.

Uppercase Formula:
chr((ord(character) - 65 + key) % 26 + 65)

Lowercase Formula:
chr((ord(character) - 97 + key) % 26 + 97)

Example:
Input: "Hello, World!"
Key: 3
Output: "Khoor, Zruog!"

Non-Letter Example:
Input: "A-Z 123!"
Key: 2
Output: "C-B 123!"

The % 26 operation wraps Z back to A and wraps z back to a.

caesar_decrypt(text, key):

Purpose:
Applies the encryption function with a negative key.

Example:
caesar_encrypt("Khoor", -3) produces "Hello".

Decryption is therefore not duplicated as a separate character algorithm.


7. FRONTEND PAGE STRUCTURE: index.html
--------------------------------------

Document Head:
- Sets UTF-8 character encoding.
- Defines a responsive viewport.
- Sets the browser title to John The Ripper.
- Loads the favicon.
- Loads static/css/style.css through Flask's url_for helper.

Sidebar:
- Displays the brand icon and project title.
- Provides links to Cipher, About, and Contact sections.
- Displays the system status.
- Contains a theme button.
- Displays project version and academic project information.

Cipher Section:
- Contains a centered section heading.
- Shows the encryption card in the initial state.
- Contains a separate decryption card in the flipped state.
- Contains a workspace toggle button.

Encryption Card:
- encryptInput accepts readable text.
- encryptKey accepts a number from 1 to 25.
- encryptText starts browser-side encryption.
- encryptOutput displays the encrypted text.
- clearEncrypt resets the encryption inputs and output.
- encryptStatus displays validation or success messages.

Decryption Card:
- decryptInput accepts encrypted text.
- decryptKey accepts a number from 1 to 25.
- decryptText starts browser-side decryption.
- decryptOutput displays readable text.
- clearDecrypt resets the decryption inputs and output.
- decryptStatus displays validation or success messages.

About Section:
- Displays project overview information.
- Displays project name and purpose.
- Displays team details.
- Displays project objectives.
- Explains how the Caesar Cipher works.
- Lists team members.
- Uses details elements to show technology explanations.

Technology Details:
- Python
- Flask
- HTML5
- CSS3
- JavaScript

Contact Section:
- Displays contact information.
- Provides member email links.
- Contains a feedback form.

Feedback Fields:
- Visitor name.
- Email address.
- Feedback category.
- Experience rating.
- Feedback message.

Footer:
- Displays the project name.
- Displays the ICT project label.
- Displays Python and Flask usage.

The final script tag loads static/js/script.js.


8. FRONTEND CIPHER LOGIC: script.js
-----------------------------------

Control Lookup:
The JavaScript obtains each cipher element using document.getElementById().
This lets the script reference text areas, number inputs, buttons, and status
messages without using global form submission.

caesarCipher(text, key, decrypt):

Purpose:
Converts text in the browser.

Behavior:
- If decrypt is false, shift is positive.
- If decrypt is true, shift is negative.
- Uppercase and lowercase characters use separate ASCII ranges.
- Characters outside A-Z and a-z remain unchanged.
- Modulo 26 wraps characters within the alphabet.

processTypedText(input, keyInput, output, status, decrypt):

Purpose:
Validates and processes the front or reverse cipher card.

Validation Order:
1. Confirm that all required elements exist.
2. Trim text to check whether the field is empty.
3. Convert the key to a number.
4. Confirm that the key is an integer.
5. Confirm that the key is at least 1.
6. Confirm that the key is at most 25.
7. Run caesarCipher().
8. Update output and status text.

If text is empty, the output is cleared and an appropriate status message is
shown. If the key is invalid, the output is cleared and the key range is shown.

Stale Output Handling:
Encryption output is cleared when encryption text or key changes.
Decryption output is cleared when decryption text or key changes.

Reset Handling:
clearEncrypt clears encryptInput and encryptOutput and restores key 3.
clearDecrypt clears decryptInput and decryptOutput and restores key 3.


9. CARD FLIP BEHAVIOR
---------------------

The encryption card starts active.
The decryption card starts hidden and rotated on the reverse side.

When the workspace toggle is clicked:
1. The script determines which card should become active.
2. It removes previous rolling classes.
3. The outgoing card receives a left or right rolling class.
4. The is-active class moves to the selected card.
5. aria-hidden is updated for accessibility.
6. aria-expanded is updated on the toggle.
7. The arrow changes direction.
8. The toggle label changes to the other operation.

The same algorithm is used for switching in both directions.

The CSS uses 3D transform, opacity, visibility, and perspective properties to
create the rolling card effect.


10. THEME SWITCHING
-------------------

The theme button is identified as themeBtn.

When it is clicked:
1. The light-mode class is added to or removed from document.body.
2. The button label is updated.
3. The icon changes.
4. aria-pressed is synchronized with the theme state.

CSS light mode overrides shared color variables and major surfaces.
The default state is dark mode.


11. LIVE SIDEBAR NAVIGATION
---------------------------

The script obtains:
- Every .page-section element.
- Every .nav-link element.

updateActiveNavigation() calculates:
window.scrollY + (window.innerHeight * 0.35)

Each section is compared with this viewport position.
The nearest section above the marker becomes the current section.
The active class is removed from all links and added to the matching link.

Navigation is updated on:
- Page scroll.
- Page load.
- Navigation link click.


12. FEEDBACK FORM
-----------------

The feedback form uses novalidate in HTML so JavaScript controls validation.

Field listeners clear stale errors when input or selection changes.

Validation rules:
- Name cannot be empty.
- Email cannot be empty.
- Email must contain a valid basic email pattern.
- Category must be selected.
- Rating must be selected.
- Message cannot be empty.

If validation fails:
- Each field receives aria-invalid="true" or "false".
- Error messages appear next to invalid fields.
- The status message asks the user to correct fields.
- Focus moves to the first invalid field.

If validation passes:
- A mailto link is constructed.
- Recipient addresses are joined.
- Category becomes the email subject.
- Name, email, category, rating, and message become email body text.
- The browser opens the user's email application.

The form does not send feedback data to a Flask database or API.


13. FRONTEND CSS: style.css
---------------------------

The stylesheet begins with global CSS variables.

Main Variables:
--bg: page background.
--sidebar: sidebar surface.
--panel: card surface.
--panel-light: lighter panel surface.
--border: shared border color.
--text: main text color.
--muted: secondary text color.
--cyan: primary accent.
--blue: secondary accent.
--danger: validation error color.
--radius-sm: small control radius.
--radius-md: card radius.
--space-sm: small spacing.
--space-md: medium spacing.
--space-lg: large spacing.

Global Reset:
The universal selector removes browser margin and padding.
box-sizing is set to border-box.
scroll-behavior is set to smooth.

Main Layout Rules:
- The sidebar is fixed at 240 pixels on desktop.
- The main content receives a left margin of 240 pixels.
- Cipher cards use a maximum width and centered margin.
- Cipher controls use a two-column grid.
- Each card surface uses a shared border and radius pattern.

Control Rules:
- Inputs and text areas fill their containers.
- Form controls use the shared border, text, and surface colors.
- Focused controls receive the cyan border.
- Placeholder text uses a muted color.

Card Rules:
- Workspace panels occupy the same grid area.
- 3D transforms create the rolling effect.
- Hidden panels do not receive pointer events.
- Active panels remain visible above hidden panels.

Responsive Rules:
- Contact cards stack below 1050 pixels.
- Team cards stack and technology panels use two columns below 900 pixels.
- The sidebar becomes top navigation below 700 pixels.
- Cipher grids and button grids become one column on mobile.
- Card padding and heading sizes decrease on mobile.
- Technology panels use one column below 550 pixels.

Reduced Motion:
CSS disables workspace transitions and animations when the browser requests
reduced motion.


14. CURRENT DATA FLOW
---------------------

Visible Frontend Cipher Flow:
1. index.html creates an encryption or decryption card.
2. Browser JavaScript reads the text and key.
3. JavaScript validates the values.
4. JavaScript calls caesarCipher().
5. Output is inserted into the read-only text area.
6. Status text is updated.

Optional Backend Cipher Flow:
1. Client sends POST JSON to /process-text.
2. app.py reads text, key, and operation.
3. app.py validates values with if statements.
4. app.py calls caesar_encrypt or caesar_decrypt.
5. app.py returns JSON result or error.

Both cipher implementations use the same Caesar alphabet behavior.


15. INSTALLATION AND RUNNING
----------------------------

Windows Setup:
1. Open a terminal in the project directory.
2. Create a virtual environment:
   py -m venv .venv

3. Activate the environment:
   .venv\Scripts\activate

4. Install dependencies:
   pip install -r requirements.txt

5. Run the application:
   python app.py

6. Open a browser and visit:
   http://127.0.0.1:5000

Alternative Flask command:
flask --app app run

Before Running:
- Make sure app.py is at the project root.
- Make sure cipher.py is at the project root.
- Make sure templates/index.html exists.
- Make sure static/css/style.css exists.
- Make sure static/js/script.js exists.
- Make sure static/images contains the required assets.


16. MANUAL TEST CASES
---------------------

Encryption Test:
Text: Hello
Key: 3
Expected: Khoor

Decryption Test:
Text: Khoor
Key: 3
Expected: Hello

Uppercase Test:
Text: ABC XYZ
Key: 1
Expected: BCD YZA

Lowercase Test:
Text: abc xyz
Key: 1
Expected: bcd yza

Wrapping Test:
Text: Z z
Key: 1
Expected: A a

Non-Letter Test:
Text: A-Z 123!
Key: 2
Expected: C-B 123!

Empty Text Test:
Text: blank or whitespace
Expected: enter-text status message.

Invalid Key Tests:
Key: 0
Key: 26
Key: empty
Expected: key range status message.

Card Flip Test:
1. Open the page.
2. Confirm encryption is visible.
3. Click Switch to decryption.
4. Confirm encryption rolls away.
5. Confirm decryption becomes visible.
6. Click Back to encryption.
7. Confirm encryption becomes visible again.

Theme Test:
1. Click Switch to Light Mode.
2. Confirm page surfaces become light.
3. Confirm button changes to Switch to Dark Mode.
4. Click again and confirm dark mode returns.

Feedback Test:
1. Submit an empty form.
2. Confirm validation status appears.
3. Enter invalid email.
4. Confirm email validation appears.
5. Complete all fields.
6. Confirm the email application can open.


17. PYTHON AND JAVASCRIPT CONSISTENCY
-------------------------------------

The Python functions use 65 and 97 as uppercase and lowercase ASCII bases.
The JavaScript function uses the same values.

Python encryption formula:
(ord(character) - base + key) % 26

JavaScript encryption formula:
(character.charCodeAt(0) - base + shift + 26) % 26

JavaScript adds 26 before modulo to make negative decryption shifts safe.
Python also supports negative keys and naturally performs modulo wrapping.

Both implementations leave punctuation, numbers, symbols, and spaces unchanged.


18. SECURITY AND PRACTICAL LIMITATIONS
--------------------------------------

The Caesar Cipher is educational, not secure cryptography.
It uses only 25 possible meaningful shifts.
Ciphertext can be broken quickly by testing all shifts.
It does not provide modern encryption features such as authentication,
salt, secure key storage, or randomized encryption.
Do not use this implementation for passwords, private documents, banking data,
or medical records.

The feedback form opens an email draft; it does not secure or store submissions.
The Flask development server is not production configuration.


19. COMMON TROUBLESHOOTING
--------------------------

Page does not open:
- Confirm app.py is running.
- Confirm port 5000 is available.
- Open http://127.0.0.1:5000.

ModuleNotFoundError: No module named flask:
- Activate the virtual environment.
- Run pip install -r requirements.txt.

Template not found:
- Confirm templates/index.html exists.
- Confirm app.py runs from the project root.

Static assets not loading:
- Confirm static/css/style.css exists.
- Confirm static/js/script.js exists.
- Confirm static/images contains the required files.
- Use Flask url_for paths instead of hard-coded paths.

Cipher output is blank:
- Confirm text was entered.
- Confirm key is from 1 to 25.
- Open the browser developer console for JavaScript errors.

Decryption does not restore original text:
- Use the same key used during encryption.
- Confirm the output text was copied exactly.
- Remember that non-letter characters remain unchanged.

Card does not flip:
- Confirm id="workspaceToggle" exists.
- Confirm id="encryptWorkspace" exists.
- Confirm id="decryptWorkspace" exists.
- Confirm style.css contains workspace-panel classes.
- Open the browser console to find JavaScript errors.


20. FUTURE IMPROVEMENTS
-----------------------

Possible enhancements include:
- Automatically copy encrypted or decrypted text.
- Add separate Copy buttons.
- Preserve theme choice using localStorage.
- Add keyboard shortcut support.
- Add stronger input status icons.
- Connect JavaScript directly to /process-text.
- Add unit tests for cipher.py.
- Add JavaScript browser tests.
- Add Flask route tests.
- Add a production-ready server configuration.
- Add a modern encryption algorithm for real data protection.
- Add accessibility announcements for card changes.
- Add language support and international text handling.

Any production-level cipher feature should use a maintained cryptographic
library rather than implementing new security algorithms manually.


21. FINAL PROJECT SUMMARY
-------------------------

John The Ripper is now structured as a typed-text Caesar Cipher website.
The project does not upload or download files.
The user enters plain or encrypted text in a card.
The encryption card converts text forward through the Caesar alphabet.
The decryption card converts text backward through the Caesar alphabet.
The same key is used for matching encryption and decryption operations.
Python, Flask, HTML, CSS, and JavaScript work together to present a complete
interactive academic project.
