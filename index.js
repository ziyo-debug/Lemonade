const form = document.getElementById("Login");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  if (email === "example@gmail.com" && password === "1234") {
    window.location.href = "main.html";
  } else {
    alert("Wrong email or password");
  }
});