// Project data
const projects = [
  { title: "FIU Welcome Website", description: "A responsive welcome website made with HTML, CSS and JavaScript.", image: "images/project1.jpg", alt: "Fake FIU welcome website with purple header" },
  { title: "Introductory page", description: "An introductory page of Jose Castillo.", image: "images/project2.jpg", alt: "Introductory page of Jose Castillo with a white background" },
  { title: "Optimized Website", description: "A page used to practice Lighthouse testing, image sizingm and SEO", image: "images/project3.jpg", alt: "Web page titled Optimized Website with a photo of a laptop " }
];

// Turn the array into a JSON string and back into an array
const projectText = JSON.stringify(projects);
const projectList = JSON.parse(projectText);

// Build the project gallery
function showProjects(list) {
  const gallery = document.getElementById("gallery");
  for (let i = 0; i < list.length; i++) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${list[i].image}" alt="${list[i].alt}" width="600" height="400" loading="lazy">
      <h3>${list[i].title}</h3>
      <p>${list[i].description}</p>`;
    gallery.appendChild(card);
  }
}
showProjects(projectList);

// Mobile menu
const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");

function setMenu(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", function () {
  setMenu(!navMenu.classList.contains("open"));
});
navMenu.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    setMenu(false);
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navMenu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Dark and light theme
const themeButton = document.getElementById("theme-button");
themeButton.addEventListener("click", function () {
  const isLight = document.body.classList.toggle("light");
  themeButton.textContent = isLight ? "Dark Mode" : "Light Mode";
});

// Form validation
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const fields = form.querySelectorAll("input, select, textarea");

function checkField(field) {
  let message = "";
  const value = field.value.trim();

  if (field.type === "checkbox") {
    if (!field.checked) message = "Please check this box.";
  } else if (value === "") {
    message = "This field is required.";
  } else if (field.minLength > 0 && value.length < field.minLength) {
    message = "Please enter at least " + field.minLength + " characters.";
  } else if (!field.validity.valid) {
    message = field.type === "email" ? "Enter an email like name@example.com." : "Please enter a valid value.";
  }

  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let firstBad = null;
  for (const field of fields) {
    if (!checkField(field) && firstBad === null) {
      firstBad = field;
    }
  }

  if (firstBad) {
    formStatus.textContent = "Please fix the errors above.";
    firstBad.focus();
  } else {
    formStatus.textContent = "Thank you! Your message passed all checks.";
    form.reset();
  }
});
