let form = document.getElementById("firstname");
let username = document.getElementById("username");
let error = document.getElementById("error");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop form from submitting

  if (firstname.value === "") {
    error.innerHTML = "First name is required!";
  } else {
    error.innerHTML = "Form submitted successfully!";
  }
});
