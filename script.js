
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values from HTML form
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {
        status.textContent = "Please fill in all fields.";
        return;
    }

    // Validate name (letters and spaces only)
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        status.textContent = "Please enter a valid name using letters only.";
        return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Please enter a valid email address.";
        return;
    }

    // Validate message length
    if (message.length < 10) {
        status.textContent = "Message must contain at least 10 characters.";
        return;
    }

    // Display success message
    status.textContent = "Thank you! Your form is valid.";

    // Clear the form
    form.reset();

});
