// =========================
// Contact Form Validation
// =========================

const contactForm = document.getElementById("contactForm");

// =========================
// Reusable Error Popup
// =========================

function showError(title, message) {
    Swal.fire({
        icon: "error",
        title: title,
        text: message,
        confirmButtonText: "OK",
        confirmButtonColor: "#FEA116"
    });
}

// =========================
// Form Submission & Validation
// =========================

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Name Validation

    if (name === "") {
        showError("Name Required", "Please enter your name.");
        return;
    }

    if (name.length > 50) {
        showError("Name Too Long", "Name cannot exceed 50 characters.");
        return;
    }

    if (!/^[A-Za-z -]+$/.test(name)) {
        showError("Invalid Name", "Name can contain only letters, spaces and hyphens.");
        return;
    }

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        showError("Email Required", "Please enter your email address.");
        return;
    }

    if (!emailPattern.test(email)) {
        showError("Invalid Email", "Please enter a valid email address.");
        return;
    }

    // Subject Validation

    if (subject === "") {
        showError("Subject Required", "Please enter a subject.");
        return;
    }

    if (subject.length > 100) {
        showError("Subject Too Long", "Subject cannot exceed 100 characters.");
        return;
    }

    if (!/^[A-Za-z -]+$/.test(subject)) {
        showError("Invalid Subject", "Subject can contain only letters, spaces and hyphens.");
        return;
    }

    // Message Validation

    if (message === "") {
        showError("Message Required", "Please enter your message.");
        return;
    }

    if (message.length > 250) {
        showError("Message Too Long", "Message cannot exceed 250 characters.");
        return;
    }

    if (!/^[A-Za-z -]+$/.test(message)) {
        showError("Invalid Message", "Message can contain only letters, spaces and hyphens.");
        return;
    }

    // Success Popup

    Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Thank you for contacting us. We will get back to you soon.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
    });

    contactForm.reset();
});