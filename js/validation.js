// validation.js

// Ticket form validation

// ===== 1. Get form elements =====
const form = document.getElementById("ticket-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const quantityInput = document.getElementById("quantity");
const typeSelect = document.getElementById("ticket-type");
const termsInput = document.getElementById("terms");
const radios = document.querySelectorAll(".payment-radio");
const totalText = document.getElementById("total");
const confirmation = document.getElementById("confirmation");
const confirmationText = document.getElementById("confirmation-text");

// ===== 2. Error messages =====

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.className = "invalid";
}

function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.className = "";
}

// ===== 3. Form validation =====

function validateName() {
    const value = nameInput.value.trim();

    if (value === "") {
        showError(nameInput, "name-error", "Please enter your full name.");
        return false;
    }
    if (value.length < 2) {
        showError(nameInput, "name-error", "Your name must have at least 2 characters.");
        return false;
    }
    clearError(nameInput, "name-error");
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const atPosition = value.indexOf("@");
    const lastDot = value.lastIndexOf(".");

    if (value === "") {
        showError(emailInput, "email-error", "Please enter your email address.");
        return false;
    }
    if (atPosition < 1 || atPosition !== value.lastIndexOf("@") ||
        lastDot < atPosition + 2 || lastDot === value.length - 1 ||
        value.includes(" ")) {
        showError(emailInput, "email-error", "Please enter a valid email, for example name@example.com.");
        return false;
    }
    clearError(emailInput, "email-error");
    return true;
}

function validatePhone() {
    const value = phoneInput.value.trim();
    let digits = 0;
    let onlyAllowed = true;

    if (value === "") {
        showError(phoneInput, "phone-error", "Please enter your phone number.");
        return false;
    }

    for (let i = 0; i < value.length; i++) {
        const character = value.charAt(i);
        if ("0123456789".includes(character)) {
            digits = digits + 1;
        } else if (!" +-()".includes(character)) {
            onlyAllowed = false;
        }
    }

    if (onlyAllowed === false) {
        showError(phoneInput, "phone-error", "The phone number can only contain digits, spaces, +, - and ().");
        return false;
    }
    if (digits < 9 || digits > 15) {
        showError(phoneInput, "phone-error", "The phone number must have between 9 and 15 digits.");
        return false;
    }
    clearError(phoneInput, "phone-error");
    return true;
}

function validateQuantity() {
    const quantity = Number(quantityInput.value);

    if (quantityInput.value === "" || quantity < 1 || quantity > 10 || quantity !== Math.floor(quantity)) {
        showError(quantityInput, "quantity-error", "Please choose a whole number between 1 and 10.");
        return false;
    }
    clearError(quantityInput, "quantity-error");
    return true;
}

function validateTicketType() {
    if (typeSelect.value === "") {
        showError(typeSelect, "ticket-type-error", "Please select a ticket type.");
        return false;
    }
    clearError(typeSelect, "ticket-type-error");
    return true;
}

function getSelectedPayment() {
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            return radios[i];
        }
    }
    return null;
}

function validatePayment() {
    if (getSelectedPayment() === null) {
        document.getElementById("payment-error").textContent = "Please choose a payment method.";
        return false;
    }
    document.getElementById("payment-error").textContent = "";
    return true;
}

function validateTerms() {
    if (termsInput.checked === false) {
        document.getElementById("terms-error").textContent = "You must agree to the terms and conditions.";
        return false;
    }
    document.getElementById("terms-error").textContent = "";
    return true;
}

// ===== 4. Ticket prices and total =====

function getUnitPrice() {
    const type = typeSelect.value;
    if (type === "general") {
        return 150;
    } else if (type === "vip") {
        return 350;
    } else if (type === "pass") {
        return 400;
    } else {
        return 0;
    }
}

function getTicketName() {
    const type = typeSelect.value;
    if (type === "general") {
        return "General (1 day)";
    } else if (type === "vip") {
        return "VIP (1 day)";
    } else {
        return "3-day pass";
    }
}

function updateTotal() {
    const price = getUnitPrice();
    const quantity = Number(quantityInput.value);

    if (price > 0 && quantity >= 1 && quantity <= 10) {
        totalText.textContent = "Total: S/ " + price * quantity;
    } else {
        totalText.textContent = "";
    }
}

// ===== 5. Event listeners =====

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);

quantityInput.addEventListener("change", function () {
    validateQuantity();
    updateTotal();
});

typeSelect.addEventListener("change", function () {
    validateTicketType();
    updateTotal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    confirmation.style.display = "none";

    const nameOk = validateName();
    const emailOk = validateEmail();
    const phoneOk = validatePhone();
    const quantityOk = validateQuantity();
    const typeOk = validateTicketType();
    const paymentOk = validatePayment();
    const termsOk = validateTerms();

    if (nameOk && emailOk && phoneOk && quantityOk && typeOk && paymentOk && termsOk) {
        const total = getUnitPrice() * Number(quantityInput.value);

        confirmationText.textContent = "Thank you, " + nameInput.value.trim() + ". " +
            quantityInput.value + " x " + getTicketName() + ", payment by " +
            getSelectedPayment().value + ". Total: S/ " + total + ".";
        confirmation.style.display = "block";
    }
});

form.addEventListener("reset", function () {
    clearError(nameInput, "name-error");
    clearError(emailInput, "email-error");
    clearError(phoneInput, "phone-error");
    clearError(quantityInput, "quantity-error");
    clearError(typeSelect, "ticket-type-error");
    document.getElementById("payment-error").textContent = "";
    document.getElementById("terms-error").textContent = "";
    totalText.textContent = "";
    confirmation.style.display = "none";
});
