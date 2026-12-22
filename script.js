
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const yearInput = document.getElementById("year");
const termsInput = document.getElementById("terms");

const successMessage = document.getElementById("successMessage");
const summary = document.getElementById("summary");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous errors
    document.querySelectorAll(".error").forEach(function (error) {
        error.textContent = "";
    });

    successMessage.hidden = true;

    let isValid = true;

    // Name validation
    if (nameInput.value.trim() === "") {
        document.getElementById("nameError").textContent =
            "❌ Please enter your name.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        document.getElementById("emailError").textContent =
            "❌ Enter a valid email address.";
        isValid = false;
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phoneInput.value.trim())) {
        document.getElementById("phoneError").textContent =
            "❌ Phone number must contain 10 digits.";
        isValid = false;
    }

    // Year validation
    if (yearInput.value === "") {
        document.getElementById("yearError").textContent =
            "❌ Please select your year of study.";
        isValid = false;
    }

    // Workshop validation
    const selectedWorkshop = document.querySelector(
        'input[name="workshop"]:checked'
    );

    if (!selectedWorkshop) {
        document.getElementById("workshopError").textContent =
            "❌ Please choose a workshop.";
        isValid = false;
    }

    // Terms validation
    if (!termsInput.checked) {
        document.getElementById("termsError").textContent =
            "❌ Please accept the terms and conditions.";
        isValid = false;
    }

    // Success message
    if (isValid) {
        summary.innerHTML = `
            <p>👤 <strong>Name:</strong> ${nameInput.value}</p>
            <p>📧 <strong>Email:</strong> ${emailInput.value}</p>
            <p>📱 <strong>Phone:</strong> ${phoneInput.value}</p>
            <p>🎓 <strong>Year:</strong> ${yearInput.value}</p>
            <p>💻 <strong>Workshop:</strong> ${selectedWorkshop.value}</p>
            <p>✅ <strong>Terms:</strong> Accepted</p>
        `;

        successMessage.hidden = false;
        form.reset();
    }
});
