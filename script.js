
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    try {
        const response = await fetch("https://my-portfolio-api-jke8.onrender.com/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            status.textContent = result.message;
            form.reset();
        } else {
            status.textContent = "Something went wrong. Please try again.";
        }

    } catch (error) {
        status.textContent = "Unable to connect to the server.";
        console.error(error);
    }
});
