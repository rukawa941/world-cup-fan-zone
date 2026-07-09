const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}
 
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const greeting = document.getElementById("greeting");
const liveDateTime = document.getElementById("liveDateTime");

function updateHomeInfo() {
  const now = new Date();
  const hour = now.getHours();

  let message = "Welcome, football fan!";
  if (hour < 12) {
    message = "Good morning, football fan!";
  } else if (hour < 18) {
    message = "Good afternoon, football fan!";
  } else {
    message = "Good evening, football fan!";
  }

  if (greeting) {
    greeting.textContent = message;
  }

  if (liveDateTime) {
    liveDateTime.textContent = `Current date and time: ${now.toLocaleString()}`;
  }
}

updateHomeInfo();
setInterval(updateHomeInfo, 1000);


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const favoriteTeamInput = document.getElementById("favoriteTeam");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const teamError = document.getElementById("teamError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    teamError.textContent = "";
    messageError.textContent = "";
    formSuccess.textContent = "";

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const teamValue = favoriteTeamInput.value.trim();
    const messageValue = messageInput.value.trim();

    if (nameValue.length < 3) {
      nameError.textContent = "Please enter at least 3 characters for your name.";
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (teamValue.length < 3) {
      teamError.textContent = "Please enter your favorite team.";
      valid = false;
    }

    if (messageValue.length < 10) {
      messageError.textContent = "Your message must be at least 10 characters long.";
      valid = false;
    }

    if (valid) {
      formSuccess.textContent = "Your message has been sent successfully!";
      contactForm.reset();
    }
  });
}