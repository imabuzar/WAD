document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#form");
  const responseText = document.querySelector(".response-text");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    responseText.textContent = "";
    responseText.classList.add("invalid");

    const dateOfBirthInput = document.querySelector("input#date-of-birth");
    const cnicInput = document.querySelector("input#cnic");
    const contactNumberInput = document.querySelector("input#contact-number");

    const dateOfBirthRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
    const cnicRegex = /^\d{5}-\d{7}-\d$/;
    const contactNumberRegex = /^03\d{2}-?\d{7}$/;

    if (!dateOfBirthRegex.test(dateOfBirthInput.value)) {
      responseText.textContent =
        "Date of birth is invalid! Use the YYYY-MM-DD format.";
      dateOfBirthInput.focus();
      return;
    }

    if (!cnicRegex.test(cnicInput.value)) {
      responseText.textContent =
        "CNIC is invalid! Use the 12345-1234567-1 format.";
      cnicInput.focus();
      return;
    }

    if (!contactNumberRegex.test(contactNumberInput.value)) {
      responseText.textContent =
        "Contact number is invalid! Use the 0312-1234567 format.";
      contactNumberInput.focus();
      return;
    }

    responseText.classList.remove("invalid");
    responseText.textContent = "All fields are valid!";
  });
});
