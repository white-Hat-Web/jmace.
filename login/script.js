const correctUsername = "yamf";
const correctPassword = "miggy";

function validateLogin(username, password) {
  if (!username && !password) {
    return "No Username and No Password";
  } else if (username === correctUsername && !password) {
    return "Correct Username but No Password";
  } else if (!username && password === correctPassword) {
    return "No Username but Correct Password";
  } else if (!username && password) {
    return "No Username and Incorrect Password";
  } else if (username && !password) {
    return "Entered Username but No Password";
  } else if (username === correctUsername && password !== correctPassword) {
    return "Correct Username, Incorrect Password";
  } else if (username !== correctUsername && password === correctPassword) {
    return "Incorrect Username, Correct Password";
  } else if (username !== correctUsername && password !== correctPassword) {
    return "Incorrect Username and Incorrect Password";
  } else if (username === correctUsername && password === correctPassword) {
    return "Congratulations!";
  }


}

function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = validateLogin(username, password);

  const messageElement = document.getElementById("login-message");
  messageElement.textContent = message;
  messageElement.style.color = message.includes("Congratulations") ? "green" : "red";
  messageElement.style.display = "block";

  if (message === "Congratulations!") {
    setTimeout(() => {
      redirectToPortfolio();
    }, 1000);
  }
}

function redirectToPortfolio() {
  console.log("Redirecting...");
  window.location.href = "../myeportfolio/index.html";
}

function closeLogin() {
  document.querySelector('.login-container').style.display = 'none';
}
