let otpInputs = document.querySelectorAll(".otp-container input");
let generatedOTP = "";
let timerInterval;

/* -----------------------------------------
   STEP 1: ENABLE CONTINUE IF EMAIL IS VALID
----------------------------------------- */
function validateEmail() {
  const email = document.getElementById("email").value;
  const continueBtn = document.getElementById("continueBtn");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailPattern.test(email)) {
    continueBtn.classList.remove("disabled");
  } else {
    continueBtn.classList.add("disabled");
  }
}

// EMAIL VALIDATION FUNCTION
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

/* -----------------------------------------
   STEP 1: SEND OTP using EmailJS
----------------------------------------- */
function sendOTP() {
  const email = document.getElementById("email").value;

  // Validate Email
  if (!isValidEmail(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // Show Spinner
  document.querySelector(".btn-text").classList.add("hidden");
  document.querySelector(".spinner").classList.remove("hidden");

  // Generate OTP
  generatedOTP = Math.floor(1000 + Math.random() * 9000);

  // EmailJS parameters
  const params = {
    to_email: email,
    otp: generatedOTP,
  };

  emailjs
    .send("service_mtsvxu6", "template_bbo913p", params)
    .then(() => {
      // Hide spinner
      document.querySelector(".spinner").classList.add("hidden");
      document.querySelector(".btn-text").classList.remove("hidden");

      // Go to Step 2
      document.getElementById("step1").classList.add("hidden");
      document.getElementById("step2").classList.remove("hidden");

      startTimer(); // Start timer for resend
    })
    .catch(() => {
      alert("Error sending OTP. Server Is Down");
    });
}

/* -----------------------------------------
   TIMER + RESEND BUTTON
----------------------------------------- */
function startTimer() {
  let time = 30;

  document.getElementById("timer").classList.remove("hidden");
  document.getElementById("resendBtn").classList.add("hidden");

  timerInterval = setInterval(() => {
    time--;

    document.getElementById(
      "timer"
    ).innerHTML = `Resend OTP in <b>${time}</b>s`;

    if (time === 0) {
      clearInterval(timerInterval);
      document.getElementById("timer").classList.add("hidden");
      document.getElementById("resendBtn").classList.remove("hidden");
    }
  }, 1000);
}

// RESEND OTP
function resendOTP() {
  sendOTP();
}

/* -----------------------------------------
   BACK TO HOME
----------------------------------------- */
function showStep1() {
  // Hide other steps
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step3").classList.add("hidden");

  // Show step 1
  document.getElementById("step1").classList.remove("hidden");

  // Reset email input
  document.getElementById("email").value = "";

  // Disable continue button
  const continueBtn = document.getElementById("continueBtn");
  continueBtn.classList.add("disabled");

  // Reset phone number
  phoneInput.value = "";
  if (window.iti) iti.setNumber("");

  // Reset OTP inputs
  otpInputs.forEach((box) => {
    box.value = "";
    box.classList.remove("error");
  });

  // Reset timer
  clearInterval(timerInterval);
  document.getElementById("timer").classList.add("hidden");
  document.getElementById("resendBtn").classList.add("hidden");
}

/* -----------------------------------------
   ONLY NUMBERS + AUTO NEXT INPUT BOX
----------------------------------------- */
otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "");

    if (input.value && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });
});

/* -----------------------------------------
   CONFIRM OTP
----------------------------------------- */
document.getElementById("confirmBtn").addEventListener("click", () => {
  let userOTP = "";
  let valid = true;

  // Check empty boxes
  otpInputs.forEach((box) => {
    if (box.value.trim() === "") {
      box.classList.add("error");
      valid = false;
    } else {
      box.classList.remove("error");
      userOTP += box.value;
    }
  });

  if (!valid) return;

  // Match OTP
  if (userOTP == generatedOTP) {
    clearInterval(timerInterval);
    document.getElementById("step2").classList.add("hidden");
    document.getElementById("step3").classList.remove("hidden");
  } else {
    alert("Incorrect OTP");
  }
});

/* -----------------------------------------
   PHONE INPUT FIELD
----------------------------------------- */
const phoneInput = document.querySelector("#phone");

const iti = window.intlTelInput(phoneInput, {
  initialCountry: "in",
  separateDialCode: true,
  utilsScript:
    "https://cdn.jsdelivr.net/npm/intl-tel-input@18.1.1/build/js/utils.js",
});
