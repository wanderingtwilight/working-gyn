// Initialize EmailJS
emailjs.init({
    publicKey: "_9TjqOpCJGLKlgMnx",
});

const form = document.getElementById("contactForm");
const status = document.getElementById("status");
const submitBtn = form.querySelector("button");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending...";

    const params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value
    };

    // Email to YOU
    emailjs.send(
        "service_bbwe12m",
        "template_839ezoo",
        params
    )

    .then(function () {

        // Auto Reply to USER
        return emailjs.send(
            "service_bbwe12m",
            "template_g3gin0m",
            params
        );

    })

    .then(function () {

        status.innerHTML = "✅ Thank you! Your message has been sent successfully.";
        status.style.color = "green";

        form.reset();

    })

    .catch(function (error) {

        console.error(error);

        status.innerHTML = "❌ Failed to send message. Please try again.";
        status.style.color = "red";

    })

    .finally(function () {

        submitBtn.disabled = false;
        submitBtn.innerHTML = "Send Message";

        setTimeout(() => {
            status.innerHTML = "";
        }, 5000);

    });

});