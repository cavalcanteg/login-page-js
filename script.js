const email = document.getElementById("email");
const password = document.getElementById("password");
const button = document.getElementById("login-btn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  if (email.value === "" || password.value === "") {
    message.style.color = "red";
    message.textContent = "Preencha todos os campos!";
  } else {
    message.style.color = "green";
    message.textContent = "Login realizado com sucesso!";
  }
});
