const root = document.documentElement;
const themeBtn = document.querySelector(".theme-btn");
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");

// Light / dark mode
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.innerHTML = theme === "light" ? "&#9790; Dark" : "&#9728; Light";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}
let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(saved);
themeBtn.addEventListener("click", () => {
  setTheme(root.dataset.theme === "light" ? "dark" : "light");
});

// Mobile menu
menuBtn.addEventListener("click", () => menu.classList.toggle("open"));
links.forEach(link => link.addEventListener("click", () => menu.classList.remove("open")));

// Highlight the nav link of the section on screen
function highlight() {
  let current = "home";
  document.querySelectorAll("main section").forEach(section => {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  links.forEach(link => link.classList.toggle("active", link.hash === "#" + current));
}

// Glowing "portfolio" text that follows the cursor
function initSignature() {
  const card = document.getElementById("sig-card");
  if (!card) return;
  const glow = card.querySelector(".sig-glow");
  let targetX = -500, targetY = -500, x = -500, y = -500, started = false;

  card.addEventListener("pointermove", event => {
    const box = glow.getBoundingClientRect();
    targetX = event.clientX - box.left;
    targetY = event.clientY - box.top;
    if (!started) { x = targetX; y = targetY; started = true; }
    card.classList.add("active");
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("active");
    started = false;
  });

  // Move the light a little each frame, so it glides like liquid
  function animate() {
    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
    glow.style.setProperty("--x", x + "px");
    glow.style.setProperty("--y", y + "px");
    requestAnimationFrame(animate);
  }
  animate();
}

// Load every section file into the page
async function loadSections() {
  const boxes = document.querySelectorAll("[data-include]");
  try {
    await Promise.all([...boxes].map(async box => {
      const response = await fetch(box.dataset.include);
      if (!response.ok) throw new Error(box.dataset.include);
      box.outerHTML = await response.text();
    }));
  } catch (error) {
    document.querySelector("main").innerHTML =
      "<p style='padding:40px'>Sections did not load. Open this page with Live Server in VS Code.</p>";
    return;
  }
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();

  // Fade sections in as they scroll into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  window.addEventListener("scroll", highlight);
  highlight();

  // Contact form opens the visitor's email app
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
    location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
  });

  initSignature();
}
loadSections();