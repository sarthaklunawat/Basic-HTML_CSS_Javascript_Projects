
// Get HTML Elements

const close = document.getElementById("close");

const open = document.getElementById("open");

const model = document.getElementById("model");

const signupForm = document.getElementById("signupForm");


// Open Signup Popup

open.addEventListener("click", () => {

    model.classList.add("show-model");

});


// Close Signup Popup

close.addEventListener("click", () => {

    model.classList.remove("show-model");

});


// Close Popup by Clicking Outside

window.addEventListener("click", (e) => {

    if (e.target === model) {

        model.classList.remove("show-model");

    }

});


// Signup Form Validation

signupForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const password = document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check Password

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;

    }


    alert("Signup Successful!");

    signupForm.reset();

    model.classList.remove("show-model");

});
