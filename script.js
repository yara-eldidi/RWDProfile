const dashToggle = document.getElementById("dash-toggle");
const sidebar = document.getElementById("sidebar");
const themeToggle = document.getElementById("theme-toggle");
const navLinks = document.querySelectorAll("#sidebar a");

//hide sidebar
dashToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

//hide sidebar when click on any link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
