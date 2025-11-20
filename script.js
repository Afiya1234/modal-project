// -------------------------
// PARTICLE BACKGROUND
// -------------------------
const particleWrap = document.getElementById("particle-wrap");

function createParticle() {
  const p = document.createElement("span");
  p.classList.add("particle");

  const size = Math.random() * 6 + 2;
  const posX = Math.random() * window.innerWidth;
  const duration = Math.random() * 5 + 4;

  p.style.width = size + "px";
  p.style.height = size + "px";
  p.style.left = posX + "px";
  p.style.animationDuration = duration + "s";

  particleWrap.appendChild(p);

  setTimeout(() => p.remove(), duration * 1000);
}

setInterval(createParticle, 300);

// -------------------------
// MODAL OPEN / CLOSE
// -------------------------
const openBtn = document.getElementById("openModalBtn");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");

const openSound = document.getElementById("openSound");
const closeSound = document.getElementById("closeSound");
const successSound = document.getElementById("successSound");

openBtn.addEventListener("click", () => {
  overlay.style.display = "flex";
  modal.style.transform = "translateY(0)";
  overlay.style.opacity = "1";
  openSound.play().catch(() => {});
});

closeBtn.addEventListener("click", closeModal);

function closeModal() {
  modal.style.transform = "translateY(-30px)";
  modal.style.opacity = "0";
  closeSound.play().catch(() => {});

  setTimeout(() => {
    overlay.style.opacity = "0";
    setTimeout(() => {
      overlay.style.display = "none";
      modal.style.opacity = "1";
    }, 300);
  }, 200);
}

// Close on clicking overlay
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeModal();
});

// -------------------------
// ESC + SPACE SHORTCUTS
// -------------------------
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
  if (e.key === " ") openBtn.click();
});

// -------------------------
// FORM SUBMISSION
// -------------------------
const form = document.getElementById("missionForm");
const successBox = document.getElementById("successBox");
const closeSuccess = document.getElementById("closeAfterSuccess");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.style.display = "none";
  successBox.style.display = "block";
  successSound.play().catch(() => {});
});

closeSuccess.addEventListener("click", () => {
  successBox.style.display = "none";
  form.style.display = "flex";
  form.reset();
  closeModal();
});

// -------------------------
// BUTTON HOVER PARTICLE EFFECT
// -------------------------
openBtn.addEventListener("mousemove", (e) => {
  const rect = openBtn.getBoundingClientRect();
  const particle = document.createElement("span");
  particle.className = "hover-particle";
  particle.style.left = e.clientX - rect.left + "px";
  particle.style.top = e.clientY - rect.top + "px";
  openBtn.appendChild(particle);
  setTimeout(() => particle.remove(), 600);
});

// -------------------------
// PRELOADER ANIMATION LOGIC
// -------------------------
const preloader = document.getElementById("preloader");
window.addEventListener("load", () => {
  preloader.style.opacity = "0";
  setTimeout(() => preloader.style.display = "none", 600);
});

// -------------------------
// ZOOM-IN MODAL ENTRY EFFECT
// -------------------------
openBtn.addEventListener("click", () => {
  modal.style.transform = "scale(0.8) translateY(0)";
  setTimeout(() => {
    modal.style.transition = "0.4s ease";
    modal.style.transform = "scale(1)";
  }, 50);
});

// -------------------------
// PARALLAX GALAXY EFFECT
// -------------------------
const galaxyLayers = [];
for (let i = 0; i < 3; i++) {
  const layer = document.createElement("div");
  layer.className = "galaxy-layer layer-" + (i + 1);
  particleWrap.appendChild(layer);
  galaxyLayers.push(layer);
}

window.addEventListener("mousemove", (e) => {
  let x = (e.clientX / window.innerWidth - 0.5) * 20;
  let y = (e.clientY / window.innerHeight - 0.5) * 20;

  galaxyLayers.forEach((layer, index) => {
    const depth = (index + 1) * 8;
    layer.style.transform = `translate(${x / depth}px, ${y / depth}px)`;
  });
});

// -------------------------
// BUTTON RIPPLE EFFECT
// -------------------------
openBtn.addEventListener("click", function(e) {
  const circle = document.createElement("span");
  circle.classList.add("ripple");

  const rect = this.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);

  circle.style.width = circle.style.height = size + "px";
  circle.style.left = e.clientX - rect.left - size / 2 + "px";
  circle.style.top = e.clientY - rect.top - size / 2 + "px";

  this.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
});


