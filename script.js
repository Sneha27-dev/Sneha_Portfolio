// Mobile menu: open, close, and close after choosing a link
const menu = document.getElementById("menu"),
  nav = document.getElementById("nav");
const setMenu = (o) => {
  nav.classList.toggle("open", o);
  menu.setAttribute("aria-expanded", o);
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") setMenu(false);
});

// Contact form: sends the message with EmailJS
const form = document.getElementById("form"),
  note = document.getElementById("status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fail = () =>
    (note.textContent = "Message not sent. Please email me directly.");
  if (!window.emailjs) return fail();
  note.textContent = "Sending…";
  emailjs
    .sendForm("service_3bc1p3i", "template_53llp29", form, "-JAYxloFqKRQn4m7Q")
    .then(() => {
      note.textContent = "Message sent. Thank you!";
      form.reset();
    }, fail);
});
