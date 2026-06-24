const form = document.getElementById("birthday-form");
const welcomeScreen = document.getElementById("welcome-screen");
const birthdayScreen = document.getElementById("birthday-screen");
const greeting = document.getElementById("greeting");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  if (!name) {
    alert("Please enter your name");
    return;
  }

  greeting.textContent = `🎂 Happy Birthday, ${name}! 🎂`;

  welcomeScreen.classList.add("hidden");
  birthdayScreen.classList.remove("hidden");
});