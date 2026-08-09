// ==========================================================================
// WebAcademia — auth page behavior (password toggle + validation)
// ==========================================================================

const EYE_OPEN = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg>';
const EYE_CLOSED = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12A18.7 18.7 0 0 1 5.06 6.06M9.9 4.24A10.4 10.4 0 0 1 12 4C19 4 23 12 23 12A18.7 18.7 0 0 1 19.94 16.06M14.12 14.12A3 3 0 1 1 9.88 9.88" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M1 1L23 23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

document.querySelectorAll(".password-toggle").forEach((btn) => {
  btn.innerHTML = EYE_OPEN;
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-target");
    const input = document.getElementById(targetId);
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    btn.innerHTML = showing ? EYE_OPEN : EYE_CLOSED;
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
});

function setFieldError(input, errorEl, message) {
  if (message) {
    input.classList.add("has-error");
    errorEl.textContent = message;
    errorEl.classList.add("show");
  } else {
    input.classList.remove("has-error");
    errorEl.classList.remove("show");
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showBanner(banner, message, type) {
  banner.textContent = message;
  banner.className = "form-banner show " + type;
}

// ---------------------------- Sign in form ----------------------------

const signinForm = document.getElementById("signinForm");
if (signinForm) {
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const banner = document.getElementById("formBanner");

    let valid = true;

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(email, emailError, "");
    }

    if (password.value.length === 0) {
      setFieldError(password, passwordError, "Password is required.");
      valid = false;
    } else {
      setFieldError(password, passwordError, "");
    }

    if (!valid) {
      showBanner(banner, "Please fix the errors below and try again.", "error");
      return;
    }

    banner.classList.remove("error");
    showBanner(banner, "Signed in successfully! Redirecting…", "success");
    // Hook this up to a real auth endpoint when the backend is ready.
    setTimeout(() => signinForm.reset(), 1200);
  });
}

// ---------------------------- Sign up form ----------------------------

const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const school = document.getElementById("school");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");
    const banner = document.getElementById("formBanner");

    let valid = true;

    if (firstName.value.trim().length === 0) {
      setFieldError(firstName, document.getElementById("firstNameError"), "First name is required.");
      valid = false;
    } else {
      setFieldError(firstName, document.getElementById("firstNameError"), "");
    }

    if (lastName.value.trim().length === 0) {
      setFieldError(lastName, document.getElementById("lastNameError"), "Last name is required.");
      valid = false;
    } else {
      setFieldError(lastName, document.getElementById("lastNameError"), "");
    }

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, document.getElementById("emailError"), "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(email, document.getElementById("emailError"), "");
    }

    if (school.value.trim().length === 0) {
      setFieldError(school, document.getElementById("schoolError"), "School/University is required.");
      valid = false;
    } else {
      setFieldError(school, document.getElementById("schoolError"), "");
    }

    if (password.value.length < 8) {
      setFieldError(password, document.getElementById("passwordError"), "Password must be at least 8 characters.");
      valid = false;
    } else {
      setFieldError(password, document.getElementById("passwordError"), "");
    }

    if (confirmPassword.value !== password.value || confirmPassword.value.length === 0) {
      setFieldError(confirmPassword, document.getElementById("confirmPasswordError"), "Passwords do not match.");
      valid = false;
    } else {
      setFieldError(confirmPassword, document.getElementById("confirmPasswordError"), "");
    }

    if (!terms.checked) {
      valid = false;
      showBanner(banner, "Please agree to the Terms of Service and Privacy Policy.", "error");
      return;
    }

    if (!valid) {
      showBanner(banner, "Please fix the errors below and try again.", "error");
      return;
    }

    banner.classList.remove("error");
    showBanner(banner, "Account created! Redirecting to sign in…", "success");
    // Hook this up to a real auth endpoint when the backend is ready.
    setTimeout(() => signupForm.reset(), 1200);
  });
}