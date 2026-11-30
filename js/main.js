
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const recipient = "indhusreecse12@gmail.com";

        const subject = encodeURIComponent("Portfolio Contact");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

        const gmailURL =
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            recipient +
            "&su=" + subject +
            "&body=" + body;

        document.getElementById("form-status").textContent =
            "Opening Gmail to prepare your message.";

        window.open(gmailURL, "_blank");
    });
}
