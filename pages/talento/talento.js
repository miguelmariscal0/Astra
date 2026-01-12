// Add console log to check if script is running
console.log("Script loaded successfully");

// Menu toggle with improved functionality
const menuIcon = document.getElementById("menu-icon");
const sideMenu = document.getElementById("side-menu");
const menuOverlay = document.getElementById("menu-overlay");

console.log("Menu elements:", { menuIcon, sideMenu, menuOverlay });

menuIcon.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", closeMenu);

function toggleMenu() {
  console.log("Toggle menu clicked");
  menuIcon.classList.toggle("active");
  sideMenu.classList.toggle("active");
  menuOverlay.classList.toggle("active");

  // Prevent body scrolling when menu is open
  document.body.style.overflow = sideMenu.classList.contains("active")
    ? "hidden"
    : "";

  console.log("Menu active:", sideMenu.classList.contains("active"));
}

function closeMenu() {
  console.log("Close menu called");
  menuIcon.classList.remove("active");
  sideMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// Link click handling
const links = sideMenu.querySelectorAll("a");
links.forEach((link) => {
  link.addEventListener("click", () => {
    // Remove active class from all links
    links.forEach((l) => l.classList.remove("active"));
    // Add active class to clicked link
    link.classList.add("active");
    // Close menu on mobile after clicking a link
    if (window.innerWidth <= 768) {
      closeMenu();
    }
  });
});

// Handle window resize to reset menu state on larger screens
window.addEventListener("resize", () => {
  if (window.innerWidth > 768 && sideMenu.classList.contains("active")) {
    closeMenu();
  }
});
