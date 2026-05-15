console.log("Website ishladi!");

// Navbar link bosilganda alert
const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("click", () => {
    console.log("Menu bosildi");
  });
});