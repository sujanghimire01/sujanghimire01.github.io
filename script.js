const typingElement = document.getElementById("typing");

const roles = [
  "App Developer",
  "Flutter Developer",
  "Software Developer",
  "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentRole.substring(0, charIndex);

  let speed = deleting ? 55 : 100;

  if (!deleting && charIndex === currentRole.length) {
    deleting = true;
    speed = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();