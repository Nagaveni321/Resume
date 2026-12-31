document.addEventListener("DOMContentLoaded", function () {
  console.log("Welcome to Nagaveni Desai's personal portfolio!");
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const name = document.getElementById("name").value.trim();
      document.getElementById("formStatus").textContent =
        "Thank you, " + name + ". Your form details passed validation. Email delivery is not connected yet.";
      form.reset();
    });
  }
});