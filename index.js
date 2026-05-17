console.log("Website ishladi!");

const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("meni bos!", () => {
    console.log("Menu bosildi");
  });
});