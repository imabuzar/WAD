document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#form");
  const responseText = document.querySelector(".response-text");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    responseText.textContent = "";
    responseText.classList.add("invalid");

    const emailInput = document.querySelector("input#email");
    const regNumberInput = document.querySelector("input#registration-number");
    const webUrlInput = document.querySelector("input#web-url");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regNumberRegex = /^04072413\d{3}$/;
    const webUrlRegex = /^https:\/\/.+\..+$/;

    if (!emailRegex.test(emailInput.value)) {
      responseText.textContent = "Email address is invalid!";
      emailInput.focus();
      return;
    }

    if (!regNumberRegex.test(regNumberInput.value)) {
      responseText.textContent = "Registration number is invalid!";
      regNumberInput.focus();
      return;
    }

    if (!webUrlRegex.test(webUrlInput.value)) {
      responseText.textContent = "Website URL is invalid!";
      webUrlInput.focus();
      return;
    }

    responseText.classList.remove("invalid");
    responseText.textContent = "All fields are valid!";
  });
});
