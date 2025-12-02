const menuBtn = document.getElementById("menuBtn")
const navMenu = document.getElementById("navMenu")

menuBtn.addEventListener("click", () => {
    navMenu.style.display =
      navMenu.style.display === "flex" ? "none" : "flex";
});

const form = document.getElementById("contact form");

form.addEventListener("submit", (e) =>{
    e.preventDefault();

    const name = document.getElementById("name").value;
    alert("Thank you, " + name + " Your message has been setInterval.");

    form.reset();
});