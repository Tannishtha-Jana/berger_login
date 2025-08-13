// Select form, username, and password fields
const form = document.querySelector(".login-card");
const usernameField = document.querySelector("#username");
const passwordField = document.querySelector("#password");

// Prevent form submission and log values
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop page reload / server request
  console.log("Form Submitted!");
  console.log("Username:", usernameField.value);
  console.log("Password:", passwordField.value);
});

// Also log while typing
// usernameField.addEventListener("input", () => {
//   console.log("Username typing:", usernameField.value);
// });
// passwordField.addEventListener("input", () => {
//   console.log("Password typing:", passwordField.value);
// })
;
