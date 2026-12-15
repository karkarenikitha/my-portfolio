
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
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll(".content-section");

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const targetId = this.getAttribute("href").substring(1);

        sections.forEach(section => {
            section.classList.remove("active");
        });

        const selectedSection = document.getElementById(targetId);

        if (selectedSection) {
            selectedSection.classList.add("active");

            selectedSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});