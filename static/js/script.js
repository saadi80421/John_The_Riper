
const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");

fileInput.addEventListener("change", function () {

    if (this.files.length > 0) {

        fileName.textContent = "Selected: " + this.files[0].name;

    } else {

        fileName.textContent = "Only .txt files supported";

    }

});
