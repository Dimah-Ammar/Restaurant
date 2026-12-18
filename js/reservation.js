// =========================
// Reservation Form Validation
// =========================

const reservationForm = document.getElementById("reservationForm");
const reservationDateInput = document.getElementById("reservationDate");
const reservationTimeInput = document.getElementById("reservationTime");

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
// Prevent Selecting Past Dates
// =========================

function setMinimumDate() {
    const now = new Date();

    const localToday = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    reservationDateInput.min = localToday;
}

setMinimumDate();

// =========================
// Update Available Reservation Times
// =========================

function updateAvailableTimes() {

    const selectedDate = reservationDateInput.value;
    const now = new Date();

    const localToday = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    const isToday = selectedDate === localToday;

    // Current time converted into minutes
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    reservationTimeInput.querySelectorAll("option").forEach(function(option) {

        // Keep the placeholder enabled
        if (option.value === "") {
            return;
        }

        // Reset availability
        option.disabled = false;

        if (isToday) {

            const timeParts = option.value.split(" ");
            const time = timeParts[0];
            const period = timeParts[1];

            let timeValues = time.split(":");
            let hours = Number(timeValues[0]);
            let minutes = Number(timeValues[1]);

            // Convert 12-hour time into 24-hour time
            if (period === "PM" && hours !== 12) {
                hours = hours + 12;
            }

            if (period === "AM" && hours === 12) {
                hours = 0;
            }

            const optionMinutes = hours * 60 + minutes;

            // Disable past and current time slots
            if (optionMinutes <= currentMinutes) {
                option.disabled = true;
            }
        }
    });

    // Clear the selection if the selected time is unavailable
    const selectedOption = reservationTimeInput.selectedOptions[0];

    if (selectedOption && selectedOption.disabled) {
        reservationTimeInput.value = "";
    }
}

// Update times when the selected date changes
reservationDateInput.addEventListener("change", updateAvailableTimes);

// Run when the page loads
updateAvailableTimes();

// Refresh availability every 30 seconds
setInterval(function() {
    setMinimumDate();
    updateAvailableTimes();
}, 30000);

// =========================
// Form Submission & Validation
// =========================

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Recheck date and time availability
    setMinimumDate();
    updateAvailableTimes();

    const name = document.getElementById("reservationName").value.trim();
    const email = document.getElementById("reservationEmail").value.trim();
    const date = reservationDateInput.value;
    const time = reservationTimeInput.value;
    const people = document.getElementById("reservationPeople").value;
    const request = document.getElementById("specialRequest").value.trim();

    // =========================
    // Name Validation
    // =========================

    if (name === "") {
        showError("Name Required", "Please enter your full name.");
        return;
    }

    if (name.length > 50) {
        showError("Name Too Long", "Your name cannot exceed 50 characters.");
        return;
    }

    if (/\d/.test(name)) {
        showError("Invalid Name", "Name cannot contain numbers. Please use letters only.");
        return;
    }

    if (!/^[A-Za-z -]+$/.test(name)) {
        showError("Invalid Name", "Name can contain only letters, spaces and hyphens.");
        return;
    }

    // =========================
    // Email Validation
    // =========================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        showError("Email Required", "Please enter your email address.");
        return;
    }

    if (!emailPattern.test(email)) {
        showError("Invalid Email", "Please enter a valid email address, such as name@example.com.");
        return;
    }

    // =========================
    // Date Validation
    // =========================

    if (date === "") {
        showError("Date Required", "Please select your reservation date.");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const currentDate = new Date();

    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate < currentDate) {
        showError("Invalid Date", "Please select today or a future date.");
        return;
    }

    // =========================
    // Time Validation
    // =========================

    if (time === "") {
        showError("Time Required", "Please select an available reservation time.");
        return;
    }

    // =========================
    // Number of Guests Validation
    // =========================

    if (people === "" || !Number.isInteger(Number(people)) || Number(people) < 1) {
        showError("Invalid Number of Guests", "Please enter a valid number of guests (at least 1).");
        return;
    }

    // =========================
    // Special Request Validation
    // =========================

    if (request.length > 250) {
        showError("Request Too Long", "Your special request cannot exceed 250 characters.");
        return;
    }

    if (!/^[A-Za-z -]*$/.test(request)) {
        showError("Invalid Special Request", "Special request can contain only letters, spaces and hyphens.");
        return;
    }

    // =========================
    // Successful Reservation
    // =========================

    Swal.fire({
        icon: "success",
        title: "Reservation Successful!",
        text: "Your table has been reserved successfully.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
    });

    reservationForm.reset();

    // Restore today's minimum date and update available times
    setMinimumDate();
    updateAvailableTimes();
});