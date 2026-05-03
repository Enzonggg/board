let menuBar = document.querySelector(".menu-bar");
let menu = document.querySelector("nav ul");
menuBar.addEventListener("click", () => {
  menuBar.classList.toggle("active");
  menu.classList.toggle("active");
});

let scroller = document.querySelector(".scroller");

window.addEventListener("scroll", () => {
  //?clientHeight >> visible window content
  //?scrollHeight >> entire content height
  //?scrollTop >> the top part scrolled

  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrollTop = document.documentElement.scrollTop;
  scroller.style.width = `${(scrollTop / height) * 100}%`;
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};
ScrollReveal().reveal("header nav ul li , .logo", {
  ...scrollRevealOption,
  origin: "top",
  interval: 200,
  delay: 1500,
});
ScrollReveal().reveal(".hero h1", {
  ...scrollRevealOption,
  origin: "left",
  delay: 500,
});
ScrollReveal().reveal(".hero p", {
  ...scrollRevealOption,
  origin: "top",
  delay: 800,
});
ScrollReveal().reveal(".hero button", {
  ...scrollRevealOption,
  distance: "200px",
  origin: "right",
  delay: 1200,
});
ScrollReveal().reveal(".hero .statistics .card", {
  ...scrollRevealOption,
  origin: "bottom",
  interval: 300,
  delay: 1500,
});
ScrollReveal().reveal(".choose .main-bottom", {
  ...scrollRevealOption,
  distance: "150px",
  origin: "left",
  delay: 3000,
});

ScrollReveal().reveal(".choose .title h2", {
  ...scrollRevealOption,
  origin: "bottom",
});
ScrollReveal().reveal(".choose .title p", {
  ...scrollRevealOption,
  origin: "bottom",
});
ScrollReveal().reveal(".choose .sneak-peeks", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
});
ScrollReveal().reveal(".choose .buttons", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "right",
});
ScrollReveal().reveal(".discover .image", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  delay: 500,
});
ScrollReveal().reveal(".discover .title h3", {
  ...scrollRevealOption,
  distance: "50px",
  origin: "right",
  delay: 600,
});
ScrollReveal().reveal(".discover .title p", {
  ...scrollRevealOption,
  distance: "50px",
  origin: "top",
  delay: 700,
});
ScrollReveal().reveal(".discover .secondry-btn", {
  ...scrollRevealOption,
  distance: "50px",
  origin: "bottom",
  delay: 900,
});
ScrollReveal().reveal(".top-games .toptop-games", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "right",
});
ScrollReveal().reveal(".top-games h2", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "bottom",
  delay: 500,
});
ScrollReveal().reveal(".top-games .primary-btn", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  interval: 300,
  delay: 100,
});
ScrollReveal().reveal(".top-games .secondry-btn", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "right",
  interval: 300,
  delay: 300,
});
ScrollReveal().reveal(".top-games .cards .card", {
  ...scrollRevealOption,
  distance: "50px",
  origin: "bottom",
  interval: 300,
});
ScrollReveal().reveal(".reviews .toptop-games", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
});
ScrollReveal().reveal(".reviews .card", {
  ...scrollRevealOption,
  distance: "150px",
  origin: "bottom",
  interval: 300,
});
ScrollReveal().reveal(".reviews .tag", {
  ...scrollRevealOption,
  distance: "150px",
  origin: "right",
  interval: 300,
});
ScrollReveal().reveal(".reviews .stars", {
  ...scrollRevealOption,
  distance: "300px",
  origin: "right",
  interval: 300,
});
ScrollReveal().reveal(".reviews .card p", {
  ...scrollRevealOption,
  distance: "300px",
  origin: "top",
  interval: 200,
});
ScrollReveal().reveal(".reviews .card .user-name", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  interval: 300,
});
ScrollReveal().reveal(".reviews .card .user-name", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  interval: 300,
});
ScrollReveal().reveal(".reviews .card .verifed", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "right",
  interval: 300,
});
ScrollReveal().reveal(".reviews .pages", {
  ...scrollRevealOption,
  distance: "50px",
  origin: "top",
  interval: 300,
});
ScrollReveal().reveal("footer .toptop-games", {
  ...scrollRevealOption,
  distance: "150px",
  origin: "left",
});
ScrollReveal().reveal("footer .background", {
  ...scrollRevealOption,
  distance: "200px",
  origin: "right",
  delay: 100,
});
ScrollReveal().reveal("footer .footerlogo", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  delay: 300,
});
ScrollReveal().reveal("footer h4", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "left",
  delay: 300,
});
ScrollReveal().reveal("footer p", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "bottom",
  delay: 500,
});
ScrollReveal().reveal("footer h5", {
  ...scrollRevealOption,
  distance: "100px",
  origin: "bottom",
  delay: 500,
  interval: 100,
});
ScrollReveal().reveal("footer .sponsors", {
  ...scrollRevealOption,
  distance: "500px",
  origin: "left",
  delay: 600,
});
ScrollReveal().reveal("footer .copyrights", {
  ...scrollRevealOption,
  distance: "20px",
  origin: "bottom",
  delay: 900,
});
