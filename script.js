// Toggle mobile menu
function toggleMenu() {
  const nav = document.querySelector('nav');
  nav.classList.toggle('active');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Form validation (optional)
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function (e) {
    const inputs = form.querySelectorAll("input");
    let valid = true;
    inputs.forEach(input => {
      if (input.value.trim() === "") {
        valid = false;
        input.style.border = "2px solid red";
      } else {
        input.style.border = "1px solid #a1a1a1";
      }
    });

    if (!valid) {
      e.preventDefault();
      alert("Please fill in all fields.");
    }
  });
}
