// Selecting Elements

const themeBtn = document.getElementById("themeBtn");
const aboutBtn = document.getElementById("aboutBtn");
const about = document.getElementById("about");
const form = document.getElementById("contactForm");

const error = document.getElementById("error");
const success = document.getElementById("success");


// Dark Mode Function

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );

}


// Load Saved Theme

window.onload = function () {

    if (localStorage.getItem("darkMode") === "true") {

        document.body.classList.add("dark-mode");

    }

};


// Show / Hide About Section

function toggleAbout() {

    about.classList.toggle("hidden");

}


// Show Error

function showError(message) {

    error.innerText = message;
    success.innerText = "";

}


// Show Success

function showSuccess(message) {

    success.innerText = message;
    error.innerText = "";

}


// Form Validation

function validateForm(event) {

    event.preventDefault();

    const userName =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (userName === "") {

        showError("Please enter your name.");
        return;

    }


    if (!email.includes("@")) {

        showError("Please enter a valid email.");
        return;

    }


    if (message.length < 10) {

        showError(
            "Message must contain at least 10 characters."
        );

        return;

    }


    showSuccess("Message sent successfully!");

    form.reset();

}


// Event Listeners

themeBtn.addEventListener(
    "click",
    toggleDarkMode
);

aboutBtn.addEventListener(
    "click",
    toggleAbout
);

form.addEventListener(
    "submit",
    validateForm
);